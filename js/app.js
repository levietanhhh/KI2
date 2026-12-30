/* ==========================================================================
   Main Application Router & View Renderer
   Academic Editorial Study Hub — PTIT Kì 2
   ========================================================================== */
(function () {
  const SUBJECT_ORDER = ["recsys", "bigdata", "nlp", "timeseries", "ir", "dl"];
  const SUBJECT_PDF_FILES = {
    recsys: "CamNang_HeKhuyenNghi.pdf",
    bigdata: "CamNang_KhaiPhaDuLieuLon.pdf",
    nlp: "CamNang_NLP.pdf",
    timeseries: "CamNang_ChuoiThoiGian.pdf",
    ir: "CamNang_TruyXuatThongTin.pdf",
    dl: "CamNang_HocSau.pdf"
  };

  function getSubjectPdf(subjectId) {
    const file = SUBJECT_PDF_FILES[subjectId];
    return file ? { file, href: `assets/${file}` } : null;
  }

  const ICONS = {
    sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    database: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
    message: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    trending: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
  };

  let currentRoute = { page: "home", subjectId: null, tab: "theory" };

  function isRemoteHosted() {
    return (location.protocol === "http:" || location.protocol === "https:") && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
  }

  function getSubjectsList() {
    const map = window.STUDY_SUBJECTS || {};
    return SUBJECT_ORDER.map((id) => map[id]).filter(Boolean);
  }

  function showToast(msg) {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
  window.StudyToast = showToast;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    window.StudyStorage.setTheme(theme);
    const isDark = theme === "dark";
    const sunSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
    const moonSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    const iconWrap = document.getElementById("themeIconWrap");
    const label = document.getElementById("themeLabel");
    const mobileBtn = document.getElementById("mobileThemeBtn");
    if (iconWrap) iconWrap.innerHTML = isDark ? sunSvg : moonSvg;
    if (label) label.textContent = isDark ? "Giao diện Sáng" : "Giao diện Tối";
    if (mobileBtn) mobileBtn.innerHTML = isDark ? sunSvg : moonSvg;
  }

  function setAccent(accent, accentSoft) {
    const root = document.documentElement;
    root.style.setProperty("--accent", accent || "#2563eb");
    root.style.setProperty("--accent-soft", accentSoft || "rgba(37, 99, 235, 0.10)");
  }

  function renderSidebarSubjects() {
    const listEl = document.getElementById("subjectNavList");
    if (!listEl) return;
    const subjects = getSubjectsList();
    listEl.innerHTML = subjects
      .map((s) => {
        const prog = window.StudyStorage.getSubjectProgress(s);
        const isActive = currentRoute.page === "subject" && currentRoute.subjectId === s.id;
        return `
          <button class="nav-item ${isActive ? "active" : ""}" data-subject-nav="${s.id}">
            <span class="subject-dot" style="background:${s.accent};"></span>
            <span class="nav-item-text">
              <span class="nav-item-name">${window.StudyMD.escapeHtml(s.shortName)}</span>
              <span class="nav-item-meta">
                <span>${(s.theoryChapters || []).length} chương</span>
                <span>·</span>
                <span>${prog.pct}%</span>
              </span>
            </span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-subject-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobilePanels();
        navigate({ page: "subject", subjectId: btn.getAttribute("data-subject-nav"), tab: "theory" });
      });
    });

    // Update top nav active state
    document.querySelectorAll(".sidebar-nav [data-route]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-route") === currentRoute.page);
    });

    const bmBadge = document.getElementById("bookmarkCountBadge");
    if (bmBadge) bmBadge.textContent = String(window.StudyStorage.getBookmarkCount());
  }
  window.StudyRefreshBadges = renderSidebarSubjects;

  let tocObserver = null;
  function setTOC(items) {
    const tocEl = document.getElementById("tocSidebar");
    const tocInner = document.getElementById("tocInner");
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    if (!tocEl || !tocInner) return;
    if (!items || !items.length) {
      tocEl.classList.remove("visible");
      tocInner.innerHTML = "";
      return;
    }
    tocEl.classList.add("visible");
    tocInner.innerHTML =
      `<div class="toc-title">Mục lục nhanh</div>` +
      items
        .map(
          (it, idx) =>
            `<a href="#${window.StudyMD.escapeHtml(it.id)}" class="toc-link ${it.sub ? "sub" : ""} ${idx === 0 ? "active" : ""}" data-toc-target="${window.StudyMD.escapeHtml(it.id)}">${window.StudyMD.escapeHtml(it.label)}</a>`
        )
        .join("");

    tocInner.querySelectorAll("[data-toc-target]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(a.getAttribute("data-toc-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    if (typeof IntersectionObserver !== "undefined") {
      setTimeout(() => {
        tocObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                tocInner.querySelectorAll(".toc-link").forEach((l) => {
                  l.classList.toggle("active", l.getAttribute("data-toc-target") === en.target.id);
                });
              }
            });
          },
          { rootMargin: "-15% 0px -70% 0px" }
        );
        items.forEach((it) => {
          const el = document.getElementById(it.id);
          if (el) tocObserver.observe(el);
        });
      }, 80);
    }
  }

  /* ---------- Block Renderer for Tab 1 (Lý thuyết thuần) ---------- */
  function renderBlock(b) {
    if (!b || !b.type) return "";
    const MD = window.StudyMD;
    switch (b.type) {
      case "definition":
        return `
          <div class="block-def">
            <div class="block-def-term">${MD.renderInline(b.term || "Định nghĩa")}</div>
            <div>${MD.renderMarkdown(b.content)}</div>
          </div>
        `;
      case "text":
        return `<div class="block-text">${MD.renderMarkdown(b.content)}</div>`;
      case "bullets":
        return `
          <div class="block-bullets">
            ${b.title ? `<div class="block-bullets-title">${MD.renderInline(b.title)}</div>` : ""}
            <ul>${(b.items || []).map((it) => `<li>${MD.renderInline(it)}</li>`).join("")}</ul>
          </div>
        `;
      case "formula":
        return `
          <div class="block-formula">
            <div class="block-formula-head">
              <span class="block-formula-title">${MD.escapeHtml(b.title || "Công thức")}</span>
              <button class="btn btn-sm btn-ghost" data-copy-text="${MD.escapeHtml(b.latex || "")}">Copy LaTeX</button>
            </div>
            <div class="formula-math">${MD.renderLatexDisplay(b.latex)}</div>
            ${
              (b.legend || []).length
                ? `<ul class="formula-legend">${b.legend.map((l) => `<li>${MD.renderInline(l)}</li>`).join("")}</ul>`
                : ""
            }
          </div>
        `;
      case "table":
        return `
          <div class="block-table-wrap">
            ${b.caption ? `<div class="block-table-caption">${MD.renderInline(b.caption)}</div>` : ""}
            <table class="data-table">
              <thead><tr>${(b.headers || []).map((h) => `<th>${MD.renderInline(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${(b.rows || [])
                  .map((row) => `<tr>${row.map((cell) => `<td>${MD.renderInline(cell)}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      case "diagram":
        return `
          <div class="block-diagram">
            ${b.title ? `<div class="block-diagram-title">${MD.escapeHtml(b.title)}</div>` : ""}
            <pre>${MD.escapeHtml(b.content || "")}</pre>
          </div>
        `;
      case "callout": {
        const v = b.variant || "note";
        const iconMap = { exam: "★ ", warning: "⚠ ", tip: "💡 ", note: "ℹ " };
        return `
          <div class="block-callout callout-${v}">
            <div class="block-callout-title">${iconMap[v] || ""}${MD.escapeHtml(b.title || "Lưu ý")}</div>
            <div>${MD.renderMarkdown(b.content)}</div>
          </div>
        `;
      }
      case "code":
        return `
          <div class="block-code">
            <div class="block-code-head">
              <span>${MD.escapeHtml(b.language || "python")} · ${MD.escapeHtml(b.title || "Code minh họa")}</span>
              <button class="copy-code-btn">Sao chép</button>
            </div>
            <pre><code>${MD.escapeHtml(b.code || "")}</code></pre>
          </div>
        `;
      default:
        return "";
    }
  }

  /* ---------- Interactive Item Controls (Done / Bookmark / Note) ---------- */
  function renderItemControls(storeKey, meta) {
    const done = window.StudyStorage.isDone(storeKey);
    const bm = window.StudyStorage.isBookmarked(storeKey);
    const note = window.StudyStorage.getNote(storeKey);
    return `
      <div class="item-controls">
        <button class="ctrl-chip ${done ? "is-done" : ""}" data-act-done="${storeKey}" title="Đánh dấu đã học xong">
          ${done ? "✓ Đã học" : "○ Đánh dấu xong"}
        </button>
        <button class="ctrl-chip ${bm ? "is-bookmarked" : ""}" data-act-bm="${storeKey}" data-bm-meta="${window.StudyMD.escapeHtml(JSON.stringify(meta))}" title="Đánh dấu cần ôn kỹ">
          ${bm ? "★ Đã lưu" : "☆ Lưu"}
        </button>
        <button class="ctrl-chip ${note ? "has-note" : ""}" data-act-note="${storeKey}" title="Ghi chú cá nhân">
          ✎ ${note ? "Có ghi chú" : "Ghi chú"}
        </button>
      </div>
    `;
  }

  function renderNoteBox(storeKey) {
    const note = window.StudyStorage.getNote(storeKey);
    return `
      <div class="note-box" id="notebox-${storeKey.replace(/[^a-zA-Z0-9_-]/g, "_")}">
        <textarea data-note-input="${storeKey}" placeholder="Viết ghi chú cá nhân, mẹo riêng hoặc phần thầy/cô nhấn mạnh trên lớp (tự động lưu)...">${window.StudyMD.escapeHtml(note)}</textarea>
        <div class="note-box-hint">Tự động lưu trên trình duyệt của bạn · Xem lại tại mục "Đã lưu & Ghi chú".</div>
      </div>
    `;
  }

  function wireItemControls(root) {
    root.querySelectorAll("[data-act-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-act-done");
        const nowDone = window.StudyStorage.toggleDone(key);
        btn.classList.toggle("is-done", nowDone);
        btn.textContent = nowDone ? "✓ Đã học" : "○ Đánh dấu xong";
        renderSidebarSubjects();
      });
    });

    root.querySelectorAll("[data-act-bm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-act-bm");
        const meta = JSON.parse(btn.getAttribute("data-bm-meta") || "{}");
        const saved = window.StudyStorage.toggleBookmark(key, meta);
        btn.classList.toggle("is-bookmarked", saved);
        btn.textContent = saved ? "★ Đã lưu" : "☆ Lưu";
        renderSidebarSubjects();
        showToast(saved ? "Đã thêm vào mục Đã lưu" : "Đã bỏ khỏi mục Đã lưu");
      });
    });

    root.querySelectorAll("[data-act-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-act-note");
        const box = document.getElementById(`notebox-${key.replace(/[^a-zA-Z0-9_-]/g, "_")}`);
        if (box) {
          box.classList.toggle("open");
          if (box.classList.contains("open")) box.querySelector("textarea")?.focus();
        }
      });
    });

    root.querySelectorAll("[data-note-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const key = ta.getAttribute("data-note-input");
        window.StudyStorage.setNote(key, ta.value);
        const btn = root.querySelector(`[data-act-note="${key}"]`);
        if (btn) {
          const has = !!ta.value.trim();
          btn.classList.toggle("has-note", has);
          btn.textContent = has ? "✎ Có ghi chú" : "✎ Ghi chú";
        }
      });
    });
  }

  /* ---------- Views ---------- */
  function renderHome(mainEl) {
    setAccent("#2563eb", "rgba(37, 99, 235, 0.10)");
    setTOC([]);
    const subjects = getSubjectsList();

    let totalChapters = 0, totalExercises = 0, totalQuestions = 0, totalDone = 0, totalItems = 0;
    subjects.forEach((s) => {
      totalChapters += (s.theoryChapters || []).length;
      totalExercises += (s.exerciseGuides || []).length;
      const b = s.examBank || {};
      totalQuestions += (b.mcqs || []).length + (b.essayQuestions || []).length + (b.vivaQuestions || []).length + (b.codingProblems || []).length;
      const p = window.StudyStorage.getSubjectProgress(s);
      totalDone += p.done;
      totalItems += p.total;
    });
    const overallPct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

    mainEl.innerHTML = `
      <section class="hero-banner">
        <div class="hero-top">
          <div>
            <div class="hero-eyebrow">PTIT · Học kỳ 2 · Khoa Công nghệ thông tin 1</div>
            <h1 class="hero-title">Trung tâm Ôn tập & Giải bài tập Kì 2</h1>
            <p class="hero-desc">
              Tổng hợp trọn bộ <strong>6 môn học</strong> từ slide giảng viên, giáo trình và đề cương gốc: Lý thuyết thuần cô đọng chuẩn xác, Cẩm nang giải bài tập từng dạng, Cheat Sheet công thức in được, Ngân hàng luyện thi theo đúng hình thức từng môn và Phòng Lab tính toán offline.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="heroOpenLabBtn">Mở Phòng Lab Tính toán</button>
            <button class="btn" id="heroOpenSearchBtn">Tìm kiếm (Ctrl+K)</button>
          </div>
        </div>

        <div class="stats-strip">
          <div class="stat-tile">
            <div class="stat-val">${subjects.length} môn</div>
            <div class="stat-label">${totalChapters} chương lý thuyết thuần</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val">${totalExercises} dạng</div>
            <div class="stat-label">Cẩm nang giải bài tập chi tiết</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val">${totalQuestions}+ câu</div>
            <div class="stat-label">Trắc nghiệm, Đề cương, Code & Vấn đáp</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val" style="color:var(--success);">${overallPct}%</div>
            <div class="stat-label">Tiến độ đã hoàn thành (${totalDone}/${totalItems})</div>
          </div>
        </div>
      </section>

      <div class="section-heading">
        <h2>6 Môn học trong học kỳ</h2>
        <span style="font-size:0.82rem;color:var(--text-muted);">Chọn một môn để vào học ngay</span>
      </div>

      <div class="subject-grid">
        ${subjects
          .map((s) => {
            const p = window.StudyStorage.getSubjectProgress(s);
            const examFmt = (s.examProfile && s.examProfile.finalExamFormat) || "Lý thuyết & Bài tập";
            return `
              <article class="subject-card" style="--card-accent:${s.accent};" data-open-subject="${s.id}">
                <div class="subject-card-bar"></div>
                <div class="subject-card-head">
                  <div>
                    <h3 class="subject-card-title">${window.StudyMD.escapeHtml(s.name)}</h3>
                    <div class="subject-card-en">${window.StudyMD.escapeHtml(s.englishName || "")}${s.code ? ` · ${s.code}` : ""}</div>
                  </div>
                  <div class="subject-icon-box" style="background:${s.accentSoft};color:${s.accent};">
                    ${ICONS[s.icon] || ICONS.sparkles}
                  </div>
                </div>
                <p class="subject-card-desc">${window.StudyMD.escapeHtml(s.description || "")}</p>
                <div class="subject-card-meta">
                  <span class="badge" style="background:${s.accentSoft};color:${s.accent};">${window.StudyMD.escapeHtml(examFmt.split("(")[0].trim().slice(0, 34))}</span>
                  <span class="badge badge-neutral">${(s.theoryChapters || []).length} chương</span>
                  <span class="badge badge-neutral">${(s.exerciseGuides || []).length} dạng BT</span>
                  <span class="badge badge-neutral">${(s.flashcards || []).length} thẻ</span>
                </div>
                <div class="progress-bar-wrap">
                  <div class="progress-bar-fill" style="width:${p.pct}%;background:${s.accent};"></div>
                </div>
                <div class="subject-card-foot">
                  <span>Hoàn thành: <strong>${p.done}/${p.total}</strong> (${p.pct}%)</span>
                  <div style="display:flex;gap:10px;align-items:center;">
                    ${(() => {
                      const pdf = getSubjectPdf(s.id);
                      return pdf
                        ? `<a class="btn btn-sm" href="${pdf.href}" download="${pdf.file}" target="_blank" rel="noopener" data-stop-card="1" title="Tải sách PDF LaTeX môn ${window.StudyMD.escapeHtml(s.shortName)}">Tải PDF</a>`
                        : "";
                    })()}
                    <span style="color:${s.accent};font-weight:600;">Vào học →</span>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    mainEl.querySelectorAll("[data-stop-card]").forEach((a) => {
      a.addEventListener("click", (e) => e.stopPropagation());
    });
    mainEl.querySelectorAll("[data-open-subject]").forEach((card) => {
      card.addEventListener("click", () => {
        navigate({ page: "subject", subjectId: card.getAttribute("data-open-subject"), tab: "theory" });
      });
    });
    mainEl.querySelector("#heroOpenLabBtn")?.addEventListener("click", () => navigate({ page: "lab" }));
    mainEl.querySelector("#heroOpenSearchBtn")?.addEventListener("click", () => {
      document.getElementById("openSearchBtn")?.click();
    });
  }

  function renderSubjectView(mainEl, subject, tab, examSub) {
    setAccent(subject.accent, subject.accentSoft);
    const MD = window.StudyMD;
    const bank = subject.examBank || {};
    const examTotal =
      (bank.mcqs || []).length +
      (bank.essayQuestions || []).length +
      (bank.vivaQuestions || []).length +
      (bank.codingProblems || []).length;

    mainEl.innerHTML = `
      <header class="subject-header">
        <div class="subject-header-top">
          <div>
            <div class="subject-breadcrumb">
              <a href="#home" id="bcHomeLink">Tổng quan</a>
              <span>/</span>
              <span>${MD.escapeHtml(subject.englishName || subject.name)}</span>
              ${subject.code ? `<span class="badge badge-accent">${MD.escapeHtml(subject.code)}</span>` : ""}
            </div>
            <h1 class="subject-title">${MD.escapeHtml(subject.name)}</h1>
            <p class="subject-subtitle">${MD.escapeHtml(subject.instructor || "")}</p>
          </div>
          <div class="subject-actions no-print">
            <button class="btn btn-sm" id="openFilesDrawerBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              Tài liệu gốc (${(subject.sourceFiles || []).length})
            </button>
            ${(() => {
              const pdf = getSubjectPdf(subject.id);
              return pdf
                ? `<a class="btn btn-primary btn-sm" href="${pdf.href}" download="${pdf.file}" target="_blank" rel="noopener">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Tải PDF LaTeX
                  </a>`
                : "";
            })()}
          </div>
        </div>
      </header>

      <div class="tabs-bar no-print" role="tablist">
        <button class="tab-btn ${tab === "theory" ? "active" : ""}" data-tab="theory">
          Lý thuyết thuần <span class="tab-count">${(subject.theoryChapters || []).length}</span>
        </button>
        <button class="tab-btn ${tab === "exercises" ? "active" : ""}" data-tab="exercises">
          Cách làm bài tập <span class="tab-count">${(subject.exerciseGuides || []).length}</span>
        </button>
        <button class="tab-btn ${tab === "cheatsheet" ? "active" : ""}" data-tab="cheatsheet">
          Công thức & Mẹo nhớ
        </button>
        <button class="tab-btn ${tab === "exam" ? "active" : ""}" data-tab="exam">
          Chiến lược & Luyện thi <span class="tab-count">${examTotal}</span>
        </button>
        <button class="tab-btn ${tab === "flashcards" ? "active" : ""}" data-tab="flashcards">
          Flashcards <span class="tab-count">${(subject.flashcards || []).length}</span>
        </button>
      </div>

      <div id="subjectTabPanel"></div>
    `;

    mainEl.querySelector("#bcHomeLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigate({ page: "home" });
    });
    mainEl.querySelector("#openFilesDrawerBtn")?.addEventListener("click", () => openFilesDrawer(subject));
    mainEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate({ page: "subject", subjectId: subject.id, tab: btn.getAttribute("data-tab") });
      });
    });

    const panel = mainEl.querySelector("#subjectTabPanel");

    if (tab === "theory") {
      const chapters = subject.theoryChapters || [];
      setTOC(chapters.map((c) => ({ id: `ch-${c.id}`, label: `${c.number}: ${c.title}` })));
      panel.innerHTML = chapters
        .map((ch) => {
          const storeKey = `${subject.id}:theory:${ch.id}`;
          return `
            <article class="chapter-card" id="ch-${ch.id}">
              <div class="chapter-head">
                <div style="flex:1;min-width:220px;">
                  <div class="chapter-num">${MD.escapeHtml(ch.number)}</div>
                  <h2 class="chapter-title">${MD.escapeHtml(ch.title)}</h2>
                  ${ch.overview ? `<p class="chapter-overview">${MD.renderInline(ch.overview)}</p>` : ""}
                  ${
                    ch.sourceFile
                      ? isRemoteHosted()
                        ? `<div style="margin-top:8px;"><span class="badge badge-neutral">Slide nguồn (bản local): ${window.StudyMD.escapeHtml(ch.sourceLabel || ch.sourceFile)}</span></div>`
                        : `<div style="margin-top:8px;"><a class="badge badge-neutral" href="${encodeURI(ch.sourceFile)}" target="_blank" rel="noopener">Mở slide gốc: ${MD.escapeHtml(ch.sourceLabel || ch.sourceFile)} ↗</a></div>`
                      : ""
                  }
                </div>
                ${renderItemControls(storeKey, {
                  subjectId: subject.id,
                  tab: "theory",
                  anchorId: `ch-${ch.id}`,
                  title: `${ch.number}: ${ch.title}`,
                  type: "Lý thuyết"
                })}
              </div>
              ${renderNoteBox(storeKey)}
              <div class="chapter-body">
                ${(ch.keyPoints || [])
                  .map(
                    (kp) => `
                    <section class="keypoint-section" id="${MD.escapeHtml(kp.id || "")}">
                      <h3 class="keypoint-title">${MD.renderInline(kp.title)}</h3>
                      ${(kp.blocks || []).map(renderBlock).join("")}
                    </section>
                  `
                  )
                  .join("")}
              </div>
            </article>
          `;
        })
        .join("");

      MD.renderMath(panel);
      MD.wireCopyButtons(panel);
      wireItemControls(panel);
    } else if (tab === "exercises") {
      const guides = subject.exerciseGuides || [];
      setTOC(guides.map((g) => ({ id: `ex-${g.id}`, label: `${g.tag}: ${g.title}` })));
      panel.innerHTML = guides
        .map((ex) => {
          const storeKey = `${subject.id}:ex:${ex.id}`;
          const diffCls = /cơ bản|dễ/i.test(ex.difficulty)
            ? "badge-easy"
            : /nâng cao|khó/i.test(ex.difficulty)
            ? "badge-hard"
            : "badge-medium";
          return `
            <article class="exercise-card" id="ex-${ex.id}">
              <div class="chapter-head">
                <div style="flex:1;min-width:220px;">
                  <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
                    <span class="badge badge-accent">${MD.escapeHtml(ex.tag)}</span>
                    <span class="badge ${diffCls}">${MD.escapeHtml(ex.difficulty || "Trọng tâm thi")}</span>
                    ${ex.relatedChapter ? `<span class="badge badge-neutral">${MD.escapeHtml(ex.relatedChapter)}</span>` : ""}
                  </div>
                  <h2 class="chapter-title">${MD.escapeHtml(ex.title)}</h2>
                </div>
                ${renderItemControls(storeKey, {
                  subjectId: subject.id,
                  tab: "exercises",
                  anchorId: `ex-${ex.id}`,
                  title: `${ex.tag}: ${ex.title}`,
                  type: "Cách làm bài tập"
                })}
              </div>
              ${renderNoteBox(storeKey)}

              <div class="exercise-section">
                <div class="ex-label">1. Nhận diện dạng bài</div>
                <div>${MD.renderMarkdown(ex.recognition)}</div>
              </div>

              ${
                (ex.coreFormulas || []).length
                  ? `<div class="exercise-section">
                      <div class="ex-label">2. Công thức cốt lõi</div>
                      ${ex.coreFormulas
                        .map(
                          (f) => `
                          <div class="block-formula" style="margin:10px 0;">
                            <div class="block-formula-head">
                              <span class="block-formula-title">${MD.escapeHtml(f.name)}</span>
                              <button class="btn btn-sm btn-ghost" data-copy-text="${MD.escapeHtml(f.latex)}">Copy LaTeX</button>
                            </div>
                            <div class="formula-math">${MD.renderLatexDisplay(f.latex)}</div>
                            ${f.note ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">${MD.renderInline(f.note)}</div>` : ""}
                          </div>
                        `
                        )
                        .join("")}
                    </div>`
                  : ""
              }

              <div class="exercise-section">
                <div class="ex-label">3. Quy trình giải từng bước</div>
                <div class="step-list">
                  ${(ex.steps || [])
                    .map(
                      (st, i) => `
                      <div class="step-item">
                        <div class="step-num">${i + 1}</div>
                        <div>
                          <strong>${MD.renderInline(st.step)}</strong>
                          <div style="font-size:0.9rem;color:var(--text-secondary);margin-top:2px;">${MD.renderMarkdown(st.detail)}</div>
                        </div>
                      </div>
                    `
                    )
                    .join("")}
                </div>
              </div>

              ${
                ex.presentationTemplate
                  ? `<div class="exercise-section">
                      <div class="ex-label">4. Mẫu trình bày chuẩn ăn điểm tối đa</div>
                      <div class="presentation-box">${MD.renderMarkdown(ex.presentationTemplate)}</div>
                    </div>`
                  : ""
              }

              ${
                (ex.workedExamples || []).length
                  ? `<div class="exercise-section">
                      <div class="ex-label">5. Ví dụ mẫu giải chi tiết từng bước</div>
                      ${ex.workedExamples
                        .map(
                          (we) => `
                          <div class="worked-example">
                            <div class="worked-example-head">${MD.renderInline(we.title)}</div>
                            <div class="worked-example-body">
                              <div style="margin-bottom:10px;"><strong>Đề bài:</strong> ${MD.renderMarkdown(we.problem)}</div>
                              <div><strong>Lời giải chi tiết:</strong></div>
                              ${(we.solutionSteps || []).map((s) => `<div class="worked-solution-step">${MD.renderMarkdown(s)}</div>`).join("")}
                              ${we.finalAnswer ? `<div class="worked-final">✓ ${MD.renderInline(we.finalAnswer)}</div>` : ""}
                            </div>
                          </div>
                        `
                        )
                        .join("")}
                    </div>`
                  : ""
              }

              ${
                ex.pythonTemplate
                  ? `<div class="exercise-section">
                      <div class="ex-label">Code Python mẫu chuẩn thi lập trình</div>
                      <div class="block-code" style="margin:6px 0 0;">
                        <div class="block-code-head">
                          <span>python3 · template_${MD.escapeHtml(ex.id)}.py</span>
                          <button class="copy-code-btn">Sao chép code</button>
                        </div>
                        <pre><code>${MD.escapeHtml(ex.pythonTemplate)}</code></pre>
                      </div>
                    </div>`
                  : ""
              }

              <div class="exercise-section">
                <div class="two-col-tips">
                  <div class="block-callout callout-tip" style="margin:0;">
                    <div class="block-callout-title">💡 Mẹo nhớ nhanh</div>
                    <ul style="margin:6px 0 0;padding-left:18px;">
                      ${(ex.mnemonics || []).map((m) => `<li>${MD.renderInline(m)}</li>`).join("")}
                    </ul>
                  </div>
                  <div class="block-callout callout-warning" style="margin:0;">
                    <div class="block-callout-title">⚠ Bẫy hay mất điểm</div>
                    <ul style="margin:6px 0 0;padding-left:18px;">
                      ${(ex.commonTraps || []).map((t) => `<li>${MD.renderInline(t)}</li>`).join("")}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      MD.renderMath(panel);
      MD.wireCopyButtons(panel);
      wireItemControls(panel);
    } else if (tab === "cheatsheet") {
      const cs = subject.cheatSheet || {};
      const groups = cs.formulaGroups || [];
      const toc = groups.map((g, gi) => ({ id: `fg-${gi}`, label: g.groupTitle }));
      if (cs.decisionMatrix) toc.push({ id: "cs-decision", label: "Sơ đồ chọn phương pháp" });
      if ((cs.memoryTricks || []).length) toc.push({ id: "cs-tricks", label: "Mẹo nhớ nhanh" });
      setTOC(toc);

      panel.innerHTML = `
        <div class="block-callout callout-note no-print" style="margin-top:0;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div><strong>Cheat Sheet 1 trang:</strong> Tổng hợp toàn bộ công thức & sơ đồ quyết định của môn <strong>${MD.escapeHtml(subject.shortName)}</strong> — tra cứu nhanh trước phòng thi hoặc tải bản sách PDF LaTeX đầy đủ của môn này.</div>
          ${(() => {
            const pdf = getSubjectPdf(subject.id);
            return pdf
              ? `<a class="btn btn-primary btn-sm" href="${pdf.href}" download="${pdf.file}" target="_blank" rel="noopener">Tải PDF môn ${MD.escapeHtml(subject.shortName)}</a>`
              : "";
          })()}
        </div>

        ${groups
          .map(
            (g, gi) => `
            <section id="fg-${gi}" style="margin-bottom:26px;">
              <h2 style="font-size:1.12rem;margin:0 0 12px;color:var(--text);">${MD.escapeHtml(g.groupTitle)}</h2>
              <div class="cheat-grid">
                ${(g.items || [])
                  .map(
                    (it) => `
                    <div class="cheat-formula-card">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                        <span class="cheat-formula-name">${MD.escapeHtml(it.name)}</span>
                        <button class="btn btn-sm btn-ghost no-print" data-copy-text="${MD.escapeHtml(it.latex)}">Copy</button>
                      </div>
                      <div class="cheat-formula-math">${MD.renderLatexDisplay(it.latex)}</div>
                      <div class="cheat-formula-meta"><strong>Khi nào dùng:</strong> ${MD.renderInline(it.whenToUse || "")}</div>
                      ${it.quickTip ? `<div class="cheat-formula-meta"><strong>Mẹo:</strong> ${MD.renderInline(it.quickTip)}</div>` : ""}
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </section>
          `
          )
          .join("")}

        ${
          cs.decisionMatrix
            ? `<section id="cs-decision" style="margin-bottom:26px;">
                <h2 style="font-size:1.12rem;margin:0 0 10px;">${MD.escapeHtml(cs.decisionMatrix.title || "Sơ đồ chọn nhanh phương pháp")}</h2>
                <div class="block-table-wrap">
                  <table class="data-table">
                    <thead><tr>${(cs.decisionMatrix.headers || []).map((h) => `<th>${MD.renderInline(h)}</th>`).join("")}</tr></thead>
                    <tbody>
                      ${(cs.decisionMatrix.rows || [])
                        .map((r) => `<tr>${r.map((c) => `<td>${MD.renderInline(c)}</td>`).join("")}</tr>`)
                        .join("")}
                    </tbody>
                  </table>
                </div>
              </section>`
            : ""
        }

        ${
          (cs.memoryTricks || []).length
            ? `<section id="cs-tricks">
                <h2 style="font-size:1.12rem;margin:0 0 10px;">Tổng hợp Mẹo nhớ & Câu thần chú ôn thi</h2>
                <div class="cheat-grid">
                  ${cs.memoryTricks
                    .map(
                      (tr) => `
                      <div class="block-callout callout-tip" style="margin:0;">
                        <div class="block-callout-title">💡 ${MD.escapeHtml(tr.title)}</div>
                        <div>${MD.renderMarkdown(tr.content)}</div>
                      </div>
                    `
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }
      `;

      MD.renderMath(panel);
      MD.wireCopyButtons(panel);
    } else if (tab === "exam") {
      setTOC([{ id: "exam-profile", label: "Hồ sơ & Hình thức thi" }, { id: "examSubtabs", label: "Ngân hàng luyện thi" }]);
      window.StudyQuiz.renderExamTab(panel, subject, examSub);
    } else if (tab === "flashcards") {
      setTOC([]);
      window.StudyFlashcards.renderFlashcardsTab(panel, subject);
    }
  }

  function renderBookmarksPage(mainEl) {
    setAccent("#2563eb", "rgba(37, 99, 235, 0.10)");
    setTOC([]);
    const bms = window.StudyStorage.getBookmarks();
    const notes = window.StudyStorage.getAllNotes();
    const subjectsMap = window.STUDY_SUBJECTS || {};

    mainEl.innerHTML = `
      <div class="subject-header">
        <div class="subject-header-top">
          <div>
            <div class="subject-breadcrumb">KÌ 2 · Study Hub / Cá nhân hóa</div>
            <h1 class="subject-title">Mục đã lưu & Ghi chú cá nhân</h1>
            <p class="subject-subtitle">Toàn bộ tiến độ, mục đánh dấu "Cần ôn kỹ" và ghi chú của bạn được lưu cục bộ trên trình duyệt.</p>
          </div>
          <div class="subject-actions">
            <button class="btn btn-sm" id="exportDataBtn">Xuất sao lưu (.json)</button>
            <label class="btn btn-sm" style="cursor:pointer;">
              Nhập sao lưu
              <input type="file" id="importDataInput" accept=".json" style="display:none;" />
            </label>
          </div>
        </div>
      </div>

      <div class="section-heading"><h2>Mục đánh dấu cần ôn kỹ (${bms.length})</h2></div>
      ${
        !bms.length
          ? `<div class="exam-profile-card"><p style="margin:0;color:var(--text-muted);">Bạn chưa đánh dấu mục nào. Hãy nhấn nút <strong>☆ Lưu</strong> ở bất kỳ chương lý thuyết, dạng bài tập hay câu hỏi thi nào để gom vào đây ôn tập nước rút.</p></div>`
          : bms
              .map((b) => {
                const subj = subjectsMap[b.subjectId];
                return `
                  <div class="mcq-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                    <div>
                      <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;">
                        ${subj ? `<span class="badge" style="background:${subj.accentSoft};color:${subj.accent};">${window.StudyMD.escapeHtml(subj.shortName)}</span>` : ""}
                        <span class="badge badge-neutral">${window.StudyMD.escapeHtml(b.type || "Mục đã lưu")}</span>
                      </div>
                      <strong>${window.StudyMD.escapeHtml(b.title)}</strong>
                    </div>
                    <div style="display:flex;gap:6px;">
                      <button class="btn btn-sm btn-primary" data-jump-bm="${window.StudyMD.escapeHtml(JSON.stringify(b))}">Mở ngay →</button>
                      <button class="btn btn-sm" data-del-bm="${window.StudyMD.escapeHtml(b.key)}">Xóa</button>
                    </div>
                  </div>
                `;
              })
              .join("")
      }

      <div class="section-heading"><h2>Ghi chú cá nhân (${notes.length})</h2></div>
      ${
        !notes.length
          ? `<div class="exam-profile-card"><p style="margin:0;color:var(--text-muted);">Chưa có ghi chú nào. Nhấn <strong>✎ Ghi chú</strong> trong từng chương hoặc dạng bài tập để lưu lại điểm thầy cô nhấn mạnh.</p></div>`
          : notes
              .map((n) => {
                const parts = n.key.split(":");
                const subj = subjectsMap[parts[0]];
                return `
                  <div class="mcq-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <span class="badge badge-accent">${subj ? window.StudyMD.escapeHtml(subj.shortName) : parts[0]} · ${window.StudyMD.escapeHtml(parts.slice(1).join(" / "))}</span>
                    </div>
                    <div style="white-space:pre-wrap;font-size:0.9rem;">${window.StudyMD.escapeHtml(n.text)}</div>
                  </div>
                `;
              })
              .join("")
      }
    `;

    mainEl.querySelectorAll("[data-jump-bm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = JSON.parse(btn.getAttribute("data-jump-bm"));
        navigate({ page: "subject", subjectId: b.subjectId, tab: b.tab || "theory" }, b.anchorId);
      });
    });
    mainEl.querySelectorAll("[data-del-bm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.StudyStorage.toggleBookmark(btn.getAttribute("data-del-bm"), {});
        renderSidebarSubjects();
        renderBookmarksPage(mainEl);
      });
    });
    mainEl.querySelector("#exportDataBtn")?.addEventListener("click", () => {
      const blob = new Blob([window.StudyStorage.exportJSON()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ptit-ki2-study-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã xuất tệp sao lưu JSON");
    });
    mainEl.querySelector("#importDataInput")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.StudyStorage.importJSON(String(reader.result));
          applyTheme(window.StudyStorage.getTheme());
          renderSidebarSubjects();
          renderBookmarksPage(mainEl);
          showToast("Đã khôi phục dữ liệu thành công!");
        } catch (err) {
          showToast("Tệp JSON không hợp lệ!");
        }
      };
      reader.readAsText(file);
    });
  }

  /* ---------- Source Files Drawer ---------- */
  function openFilesDrawer(subject) {
    const drawer = document.getElementById("filesDrawer");
    const backdrop = document.getElementById("backdrop");
    const remote = isRemoteHosted();
    document.getElementById("filesDrawerTitle").textContent = `Tài liệu gốc · ${subject.shortName}`;
    document.getElementById("filesDrawerSub").textContent = remote
      ? "Bản web trực tuyến — slide PDF gốc (~225 MB) lưu ở máy cục bộ"
      : `Thư mục: ${subject.folderPath}`;
    const body = document.getElementById("filesDrawerBody");
    const pdf = getSubjectPdf(subject.id);
    const bookCard = pdf
      ? `
      <a class="file-row" href="${pdf.href}" download="${pdf.file}" target="_blank" rel="noopener" style="border-color:var(--accent);background:var(--accent-soft);margin-bottom:10px;">
        <span class="file-ext" style="background:var(--accent);color:#fff;">PDF</span>
        <span style="flex:1;"><strong>Sách PDF LaTeX · ${window.StudyMD.escapeHtml(subject.name)}</strong><br/><span style="font-size:0.78rem;color:var(--text-muted);">Tải trọn bộ lý thuyết, bài tập, cheat sheet & đề thi riêng môn này</span></span>
        <span style="color:var(--accent);">↓</span>
      </a>
    `
      : "";
    const notice = remote
      ? `<div class="block-callout callout-note" style="margin:0 0 10px;">Slide bài giảng gốc (~225 MB) không đẩy lên GitHub/Vercel để giữ web tải nhanh. Mở <code>study-web/index.html</code> offline trên máy để nhấn mở trực tiếp từng tệp PDF bên dưới.</div>`
      : "";
    const rows = (subject.sourceFiles || [])
      .map((f) =>
        remote
          ? `<div class="file-row" style="cursor:default;opacity:0.86;">
              <span class="file-ext">${window.StudyMD.escapeHtml(f.type || "file")}</span>
              <span style="flex:1;">${window.StudyMD.escapeHtml(f.label)}</span>
              <span style="font-size:0.75rem;color:var(--text-subtle);">Local</span>
            </div>`
          : `<a class="file-row" href="${encodeURI(f.path)}" target="_blank" rel="noopener">
              <span class="file-ext">${window.StudyMD.escapeHtml(f.type || "file")}</span>
              <span style="flex:1;">${window.StudyMD.escapeHtml(f.label)}</span>
              <span style="color:var(--text-subtle);">↗</span>
            </a>`
      )
      .join("");
    body.innerHTML = bookCard + notice + rows;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.classList.add("show");
  }

  function closeMobilePanels() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("filesDrawer")?.classList.remove("open");
    document.getElementById("filesDrawer")?.setAttribute("aria-hidden", "true");
    document.getElementById("backdrop")?.classList.remove("show");
  }

  /* ---------- Navigation ---------- */
  function navigate(route, anchorId) {
    currentRoute = Object.assign({ page: "home", subjectId: null, tab: "theory" }, route);
    const mainEl = document.getElementById("mainContent");
    if (!mainEl) return;

    if (currentRoute.page === "home") {
      renderHome(mainEl);
      history.replaceState(null, "", "#home");
    } else if (currentRoute.page === "lab") {
      setAccent("#2563eb", "rgba(37, 99, 235, 0.10)");
      setTOC([]);
      window.StudyLab.renderLabPage(mainEl);
      history.replaceState(null, "", "#lab");
    } else if (currentRoute.page === "bookmarks") {
      renderBookmarksPage(mainEl);
      history.replaceState(null, "", "#bookmarks");
    } else if (currentRoute.page === "subject") {
      const subj = (window.STUDY_SUBJECTS || {})[currentRoute.subjectId];
      if (!subj) {
        renderHome(mainEl);
      } else {
        renderSubjectView(mainEl, subj, currentRoute.tab || "theory", currentRoute.examSub);
        history.replaceState(null, "", `#subject/${subj.id}/${currentRoute.tab || "theory"}`);
      }
    }

    renderSidebarSubjects();

    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          if (el.classList.contains("qa-card")) el.classList.add("open");
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function parseInitialHash() {
    const h = (location.hash || "#home").replace(/^#/, "");
    if (h === "lab") return { page: "lab" };
    if (h === "bookmarks") return { page: "bookmarks" };
    const m = h.match(/^subject\/([^/]+)(?:\/([^/]+))?$/);
    if (m && window.STUDY_SUBJECTS && window.STUDY_SUBJECTS[m[1]]) {
      return { page: "subject", subjectId: m[1], tab: m[2] || "theory" };
    }
    return { page: "home" };
  }

  function boot() {
    applyTheme(window.StudyStorage.getTheme());

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      applyTheme(window.StudyStorage.getTheme() === "dark" ? "light" : "dark");
    });
    document.getElementById("mobileThemeBtn")?.addEventListener("click", () => {
      applyTheme(window.StudyStorage.getTheme() === "dark" ? "light" : "dark");
    });

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.add("open");
      document.getElementById("backdrop")?.classList.add("show");
    });
    document.getElementById("closeSidebarBtn")?.addEventListener("click", closeMobilePanels);
    document.getElementById("closeFilesDrawerBtn")?.addEventListener("click", closeMobilePanels);
    document.getElementById("backdrop")?.addEventListener("click", closeMobilePanels);

    document.getElementById("brandHomeLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobilePanels();
      navigate({ page: "home" });
    });

    document.querySelectorAll(".sidebar-nav [data-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobilePanels();
        navigate({ page: btn.getAttribute("data-route") });
      });
    });

    window.StudySearch.initSearch((item) => {
      navigate({ page: "subject", subjectId: item.subjectId, tab: item.tab, examSub: item.examSub }, item.anchorId);
    });

    navigate(parseInitialHash());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
