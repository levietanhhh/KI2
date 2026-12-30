/* ==========================================================================
   Global Command Palette Search (Ctrl+K)
   Vietnamese accent-insensitive instant search across all 5 subjects:
   chapters, key points, exercise guides, formulas, exam bank, flashcards.
   ========================================================================== */
(function () {
  let index = [];
  let selectedSubject = "ALL";
  let activeResultIdx = 0;

  function normalizeVN(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function buildIndex() {
    index = [];
    const subjects = Object.values(window.STUDY_SUBJECTS || {});
    subjects.forEach((s) => {
      (s.theoryChapters || []).forEach((ch) => {
        const textParts = [ch.number, ch.title, ch.overview || ""];
        (ch.keyPoints || []).forEach((kp) => {
          textParts.push(kp.title || "");
          (kp.blocks || []).forEach((b) => {
            if (b.term) textParts.push(b.term);
            if (b.content) textParts.push(b.content);
            if (b.title) textParts.push(b.title);
            if (b.latex) textParts.push(b.latex);
            if (b.items) textParts.push(b.items.join(" "));
          });
        });
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "theory",
          anchorId: `ch-${ch.id}`,
          type: "Lý thuyết",
          title: `${ch.number}: ${ch.title}`,
          snippet: ch.overview || "",
          haystack: normalizeVN(textParts.join(" "))
        });
      });

      (s.exerciseGuides || []).forEach((ex) => {
        const textParts = [
          ex.tag, ex.title, ex.recognition, ex.presentationTemplate,
          ...(ex.mnemonics || []), ...(ex.commonTraps || []),
          ...(ex.coreFormulas || []).map((f) => `${f.name} ${f.latex}`)
        ];
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "exercises",
          anchorId: `ex-${ex.id}`,
          type: "Cách làm bài tập",
          title: `${ex.tag}: ${ex.title}`,
          snippet: ex.recognition || "",
          haystack: normalizeVN(textParts.join(" "))
        });
      });

      ((s.cheatSheet && s.cheatSheet.formulaGroups) || []).forEach((fg, gi) => {
        (fg.items || []).forEach((it) => {
          index.push({
            subjectId: s.id,
            subjectName: s.shortName,
            accent: s.accent,
            tab: "cheatsheet",
            anchorId: `fg-${gi}`,
            type: "Công thức",
            title: it.name,
            snippet: `${it.whenToUse || ""} · ${it.quickTip || ""}`,
            haystack: normalizeVN(`${fg.groupTitle} ${it.name} ${it.latex} ${it.whenToUse} ${it.quickTip}`)
          });
        });
      });

      const bank = s.examBank || {};
      (bank.mcqs || []).forEach((q) => {
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "exam",
          examSub: "mcq",
          anchorId: `item-${q.id}`,
          type: `Trắc nghiệm (${q.topic || "Tổng hợp"})`,
          title: q.question.slice(0, 120),
          snippet: q.explanation || "",
          haystack: normalizeVN(`${q.topic || ""} ${q.question} ${(q.options || []).join(" ")} ${q.explanation || ""}`)
        });
      });

      (bank.essayQuestions || []).forEach((q) => {
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "exam",
          examSub: "essay",
          anchorId: `item-${q.id}`,
          type: q.category || "Đề cương",
          title: q.question.slice(0, 120),
          snippet: (q.keyPointsSummary || []).join(" · "),
          haystack: normalizeVN(`${q.question} ${q.answer} ${(q.keyPointsSummary || []).join(" ")}`)
        });
      });

      (bank.codingProblems || []).forEach((p) => {
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "exam",
          examSub: "code",
          anchorId: `item-${p.id}`,
          type: `Bài Code (${p.level})`,
          title: p.title,
          snippet: p.approach || "",
          haystack: normalizeVN(`${p.title} ${p.problemStatement} ${p.approach}`)
        });
      });

      (bank.vivaQuestions || []).forEach((v) => {
        index.push({
          subjectId: s.id,
          subjectName: s.shortName,
          accent: s.accent,
          tab: "exam",
          examSub: "viva",
          anchorId: `item-${v.id}`,
          type: `Vấn đáp (${v.level})`,
          title: v.question,
          snippet: v.answer.slice(0, 130),
          haystack: normalizeVN(`${v.question} ${v.answer}`)
        });
      });
    });
  }

  function initSearch(onNavigate) {
    buildIndex();
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("globalSearchInput");
    const resultsEl = document.getElementById("globalSearchResults");
    const filtersEl = document.getElementById("searchSubjectFilters");

    function renderFilters() {
      const ORDER = ["recsys", "bigdata", "nlp", "timeseries", "ir", "dl"];
      const map = window.STUDY_SUBJECTS || {};
      const subjects = ORDER.map((id) => map[id]).filter(Boolean);
      filtersEl.innerHTML =
        `<button class="search-filter-chip ${selectedSubject === "ALL" ? "active" : ""}" data-sf="ALL" style="--chip-accent:#2563eb;">Tất cả (6 môn)</button>` +
        subjects
          .map(
            (s) =>
              `<button class="search-filter-chip ${selectedSubject === s.id ? "active" : ""}" data-sf="${s.id}" style="--chip-accent:${s.accent};"><span class="subject-dot" style="background:${s.accent};width:7px;height:7px;"></span>${window.StudyMD.escapeHtml(s.shortName)}</button>`
          )
          .join("");
      filtersEl.querySelectorAll("[data-sf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSubject = btn.getAttribute("data-sf");
          renderFilters();
          runQuery();
        });
      });
    }

    let currentMatches = [];
    function runQuery() {
      const q = normalizeVN(input.value.trim());
      const tokens = q.split(/\s+/).filter(Boolean);
      const pool = selectedSubject === "ALL" ? index : index.filter((item) => item.subjectId === selectedSubject);

      if (!tokens.length) {
        currentMatches = pool.slice(0, 14);
      } else {
        currentMatches = pool
          .filter((item) => tokens.every((t) => item.haystack.includes(t)))
          .sort((a, b) => {
            const aTitle = normalizeVN(a.title).includes(q) ? 1 : 0;
            const bTitle = normalizeVN(b.title).includes(q) ? 1 : 0;
            return bTitle - aTitle;
          })
          .slice(0, 30);
      }
      activeResultIdx = 0;
      paintResults();
    }

    function paintResults() {
      if (!currentMatches.length) {
        resultsEl.innerHTML = `<div style="padding:28px;text-align:center;color:var(--text-muted);font-size:0.9rem;">Không tìm thấy kết quả phù hợp. Thử từ khóa khác (VD: <em>Viterbi, TF-IDF, PageRank, ARIMA, LightGCN, BM25</em>).</div>`;
        return;
      }
      resultsEl.innerHTML = currentMatches
        .map(
          (m, i) => `
          <button class="search-result-item ${i === activeResultIdx ? "active" : ""}" data-res-idx="${i}">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
              <span class="subject-dot" style="background:${m.accent};"></span>
              <span style="font-size:0.73rem;font-weight:700;color:var(--text-muted);">${window.StudyMD.escapeHtml(m.subjectName)}</span>
              <span class="badge badge-neutral" style="font-size:0.68rem;padding:1px 6px;">${window.StudyMD.escapeHtml(m.type)}</span>
            </div>
            <div class="search-result-title">${window.StudyMD.escapeHtml(m.title)}</div>
            ${m.snippet ? `<div class="search-result-snippet">${window.StudyMD.escapeHtml(m.snippet)}</div>` : ""}
          </button>
        `
        )
        .join("");

      resultsEl.querySelectorAll("[data-res-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = currentMatches[Number(btn.getAttribute("data-res-idx"))];
          close();
          onNavigate(item);
        });
      });
    }

    function open() {
      buildIndex();
      renderFilters();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      input.value = "";
      runQuery();
      setTimeout(() => input.focus(), 30);
    }

    function close() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    document.getElementById("openSearchBtn")?.addEventListener("click", open);
    document.getElementById("mobileSearchBtn")?.addEventListener("click", open);
    document.getElementById("closeSearchBtn")?.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    input.addEventListener("input", runQuery);

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.classList.contains("open")) close();
        else open();
      } else if (modal.classList.contains("open")) {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (currentMatches.length) {
            activeResultIdx = (activeResultIdx + 1) % currentMatches.length;
            paintResults();
            resultsEl.querySelector(".search-result-item.active")?.scrollIntoView({ block: "nearest" });
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (currentMatches.length) {
            activeResultIdx = (activeResultIdx - 1 + currentMatches.length) % currentMatches.length;
            paintResults();
            resultsEl.querySelector(".search-result-item.active")?.scrollIntoView({ block: "nearest" });
          }
        } else if (e.key === "Enter" && currentMatches[activeResultIdx]) {
          e.preventDefault();
          const item = currentMatches[activeResultIdx];
          close();
          onNavigate(item);
        }
      }
    });

    return { open, close, rebuild: buildIndex };
  }

  window.StudySearch = { initSearch };
})();
