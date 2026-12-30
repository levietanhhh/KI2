/* ==========================================================================
   Exam-Format-Aware Exam Bank Renderer (Tab 4: Chiến lược & Luyện thi)
   Renders:
   - Exact Exam Profile extracted from slides/syllabi
   - Interactive MCQ Quiz (Practice & Timed Mock Exam modes)
   - Essay / Syllabus Theory & Worked Exercise Q&A
   - Oral / Viva Defense Q&A sorted Easy -> Medium -> Hard
   - Coding Exam Practice Problems (Easy -> Medium -> Hard) with Python code
   ========================================================================== */
(function () {
  function levelBadge(lv) {
    const t = String(lv || "Trung bình");
    if (/dễ|cơ bản/i.test(t)) return `<span class="badge badge-easy">${window.StudyMD.escapeHtml(t)}</span>`;
    if (/khó|nâng cao/i.test(t)) return `<span class="badge badge-hard">${window.StudyMD.escapeHtml(t)}</span>`;
    return `<span class="badge badge-medium">${window.StudyMD.escapeHtml(t)}</span>`;
  }

  function renderExamProfile(subject) {
    const ep = subject.examProfile || {};
    const breakdown = ep.assessmentBreakdown || [];
    return `
      <section class="exam-profile-card" id="exam-profile">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <div class="chapter-num">Hồ sơ kiểm tra & đánh giá trích từ tài liệu môn học</div>
            <h2 style="margin:2px 0 4px;font-size:1.25rem;">Hình thức thi: ${window.StudyMD.escapeHtml(ep.finalExamFormat || "Đa dạng")}</h2>
            ${ep.structure ? `<div style="font-size:0.9rem;color:var(--text-secondary);"><strong>Cấu trúc:</strong> ${window.StudyMD.renderInline(ep.structure)}</div>` : ""}
            ${ep.duration ? `<div style="font-size:0.86rem;color:var(--text-muted);margin-top:2px;"><strong>Thời lượng:</strong> ${window.StudyMD.escapeHtml(ep.duration)}</div>` : ""}
          </div>
          ${
            ep.examPlatform
              ? `<a class="btn btn-primary btn-sm" href="${window.StudyMD.escapeHtml(ep.examPlatform)}" target="_blank" rel="noopener">Mở cổng thi ↗</a>`
              : ""
          }
        </div>

        ${
          breakdown.length
            ? `<div class="block-table-wrap" style="margin:12px 0;">
                <table class="data-table">
                  <thead><tr><th>Đầu điểm thành phần</th><th>Tỷ trọng</th><th>Quy định / Đặc điểm từ slide</th></tr></thead>
                  <tbody>
                    ${breakdown
                      .map(
                        (r) =>
                          `<tr><td><strong>${window.StudyMD.escapeHtml(r.component)}</strong></td><td><span class="badge badge-accent">${window.StudyMD.escapeHtml(r.weight)}</span></td><td>${window.StudyMD.renderInline(r.note || "")}</td></tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>`
            : ""
        }

        <div class="two-col-tips" style="margin-top:14px;">
          ${
            (ep.keyRules || []).length
              ? `<div class="block-callout callout-warning" style="margin:0;">
                  <div class="block-callout-title">Quy định quan trọng cần nhớ</div>
                  <ul style="margin:6px 0 0;padding-left:18px;">
                    ${ep.keyRules.map((x) => `<li>${window.StudyMD.renderInline(x)}</li>`).join("")}
                  </ul>
                </div>`
              : ""
          }
          ${
            (ep.studyStrategy || []).length
              ? `<div class="block-callout callout-tip" style="margin:0;">
                  <div class="block-callout-title">Chiến lược ôn thi đạt điểm A/A+</div>
                  <ul style="margin:6px 0 0;padding-left:18px;">
                    ${ep.studyStrategy.map((x) => `<li>${window.StudyMD.renderInline(x)}</li>`).join("")}
                  </ul>
                </div>`
              : ""
          }
        </div>
      </section>
    `;
  }

  function renderMcqPanel(panelEl, subject) {
    const allMcqs = (subject.examBank && subject.examBank.mcqs) || [];
    if (!allMcqs.length) {
      panelEl.innerHTML = `<div class="exam-profile-card"><p>Không có câu hỏi trắc nghiệm cho môn này.</p></div>`;
      return;
    }

    const topics = Array.from(new Set(allMcqs.map((q) => q.topic || "Tổng hợp")));
    let selectedTopic = "ALL";
    let mode = "practice"; // "practice" | "mock"
    let mockSet = [];
    let mockAnswers = {};
    let mockSubmitted = false;

    function startMock() {
      const shuffled = allMcqs.slice().sort(() => Math.random() - 0.5);
      mockSet = shuffled.slice(0, Math.min(20, shuffled.length));
      mockAnswers = {};
      mockSubmitted = false;
      mode = "mock";
      draw();
    }

    function draw() {
      if (mode === "mock") {
        const answeredCount = Object.keys(mockAnswers).length;
        let correctCount = 0;
        if (mockSubmitted) {
          mockSet.forEach((q) => {
            if (mockAnswers[q.id] === q.correctIndex) correctCount++;
          });
        }

        panelEl.innerHTML = `
          <div class="quiz-controls">
            <div>
              <strong>Chế độ Thi thử ngẫu nhiên (${mockSet.length} câu)</strong>
              <span style="margin-left:10px;font-size:0.83rem;color:var(--text-muted);">Đã chọn: ${answeredCount}/${mockSet.length}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${
                !mockSubmitted
                  ? `<button class="btn btn-primary btn-sm" id="submitMockBtn">Nộp bài & Chấm điểm</button>`
                  : `<button class="btn btn-primary btn-sm" id="retryMockBtn">Tạo đề mới</button>`
              }
              <button class="btn btn-sm" id="backPracticeBtn">Về chế độ Ôn luyện</button>
            </div>
          </div>

          ${
            mockSubmitted
              ? `<div class="block-callout ${correctCount / mockSet.length >= 0.8 ? "callout-tip" : "callout-exam"}">
                  <div class="block-callout-title">Kết quả thi thử: ${correctCount} / ${mockSet.length} câu đúng (${((correctCount / mockSet.length) * 10).toFixed(2)} / 10 điểm)</div>
                  <div>Xem lại giải thích chi tiết từng câu bên dưới để lấp lỗ hổng kiến thức!</div>
                </div>`
              : ""
          }

          ${mockSet
            .map((q, idx) => {
              const chosen = mockAnswers[q.id];
              return `
                <div class="mcq-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="badge badge-accent">Câu ${idx + 1} · ${window.StudyMD.escapeHtml(q.topic || "Tổng hợp")}</span>
                    ${levelBadge(q.difficulty || "Trung bình")}
                  </div>
                  <div class="mcq-question">${window.StudyMD.renderInline(q.question)}</div>
                  <div class="mcq-options">
                    ${(q.options || [])
                      .map((opt, oi) => {
                        const letter = String.fromCharCode(65 + oi);
                        let cls = "mcq-opt";
                        if (mockSubmitted) {
                          if (oi === q.correctIndex) cls += " correct";
                          else if (chosen === oi) cls += " wrong";
                        } else if (chosen === oi) {
                          cls += " selected";
                        }
                        return `<button class="${cls}" data-mock-q="${q.id}" data-opt="${oi}" ${mockSubmitted ? "disabled" : ""}>
                          <span class="mcq-letter">${letter}</span>
                          <span>${window.StudyMD.renderInline(opt)}</span>
                        </button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    mockSubmitted
                      ? `<div class="mcq-explain"><strong>Giải thích:</strong> ${window.StudyMD.renderInline(q.explanation || "")}</div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        `;

        window.StudyMD.renderMath(panelEl);
        panelEl.querySelectorAll("[data-mock-q]").forEach((btn) => {
          btn.addEventListener("click", () => {
            mockAnswers[btn.getAttribute("data-mock-q")] = Number(btn.getAttribute("data-opt"));
            draw();
          });
        });
        panelEl.querySelector("#submitMockBtn")?.addEventListener("click", () => {
          mockSubmitted = true;
          draw();
          panelEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        panelEl.querySelector("#retryMockBtn")?.addEventListener("click", startMock);
        panelEl.querySelector("#backPracticeBtn")?.addEventListener("click", () => {
          mode = "practice";
          draw();
        });
        return;
      }

      // Practice Mode
      const filtered =
        selectedTopic === "ALL" ? allMcqs : allMcqs.filter((q) => (q.topic || "Tổng hợp") === selectedTopic);
      let doneCnt = 0;
      let rightCnt = 0;
      allMcqs.forEach((q) => {
        const ans = window.StudyStorage.getMcqAnswer(`${subject.id}:${q.id}`);
        if (ans !== null) {
          doneCnt++;
          if (ans === q.correctIndex) rightCnt++;
        }
      });

      panelEl.innerHTML = `
        <div class="quiz-controls">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <select class="quiz-select" id="mcqTopicSelect">
              <option value="ALL">Tất cả chủ đề (${allMcqs.length} câu)</option>
              ${topics
                .map(
                  (t) =>
                    `<option value="${window.StudyMD.escapeHtml(t)}" ${selectedTopic === t ? "selected" : ""}>${window.StudyMD.escapeHtml(t)}</option>`
                )
                .join("")}
            </select>
            <span style="font-size:0.83rem;color:var(--text-muted);">
              Đã làm: <strong>${doneCnt}/${allMcqs.length}</strong> · Đúng: <strong style="color:var(--success);">${rightCnt}</strong>
            </span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="startMockBtn">Thi thử ngẫu nhiên (20 câu)</button>
            <button class="btn btn-sm" id="resetMcqBtn">Làm lại từ đầu</button>
          </div>
        </div>

        ${filtered
          .map((q, idx) => {
            const key = `${subject.id}:${q.id}`;
            const chosen = window.StudyStorage.getMcqAnswer(key);
            const answered = chosen !== null;
            return `
              <div class="mcq-card" id="item-${q.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                    <span class="badge badge-accent">Câu ${idx + 1}</span>
                    <span class="badge badge-neutral">${window.StudyMD.escapeHtml(q.topic || "Tổng hợp")}</span>
                    ${levelBadge(q.difficulty || "Trung bình")}
                  </div>
                </div>
                <div class="mcq-question">${window.StudyMD.renderInline(q.question)}</div>
                <div class="mcq-options">
                  ${(q.options || [])
                    .map((opt, oi) => {
                      const letter = String.fromCharCode(65 + oi);
                      let cls = "mcq-opt";
                      if (answered) {
                        if (oi === q.correctIndex) cls += " correct";
                        else if (chosen === oi) cls += " wrong";
                      }
                      return `<button class="${cls}" data-prac-q="${q.id}" data-opt="${oi}">
                        <span class="mcq-letter">${letter}</span>
                        <span>${window.StudyMD.renderInline(opt)}</span>
                      </button>`;
                    })
                    .join("")}
                </div>
                ${
                  answered
                    ? `<div class="mcq-explain">
                        <strong>${chosen === q.correctIndex ? "✓ Chính xác!" : "✕ Chưa đúng."}</strong>
                        ${window.StudyMD.renderInline(q.explanation || "")}
                      </div>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      `;

      window.StudyMD.renderMath(panelEl);

      panelEl.querySelector("#mcqTopicSelect")?.addEventListener("change", (e) => {
        selectedTopic = e.target.value;
        draw();
      });
      panelEl.querySelector("#startMockBtn")?.addEventListener("click", startMock);
      panelEl.querySelector("#resetMcqBtn")?.addEventListener("click", () => {
        window.StudyStorage.clearSubjectMcq(subject.id);
        draw();
        window.StudyToast && window.StudyToast("Đã xóa lịch sử làm trắc nghiệm môn này");
      });
      panelEl.querySelectorAll("[data-prac-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-prac-q");
          const oi = Number(btn.getAttribute("data-opt"));
          window.StudyStorage.setMcqAnswer(`${subject.id}:${qid}`, oi);
          draw();
        });
      });
    }

    draw();
  }

  function renderEssayPanel(panelEl, subject) {
    const items = (subject.examBank && subject.examBank.essayQuestions) || [];
    if (!items.length) {
      panelEl.innerHTML = `<div class="exam-profile-card"><p>Không có câu hỏi tự luận cho môn này.</p></div>`;
      return;
    }

    const cats = Array.from(new Set(items.map((x) => x.category || "Đề cương")));
    let activeCat = "ALL";
    let expandAll = false;

    function draw() {
      const list = activeCat === "ALL" ? items : items.filter((x) => (x.category || "Đề cương") === activeCat);
      panelEl.innerHTML = `
        <div class="quiz-controls">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="pill-btn ${activeCat === "ALL" ? "active" : ""}" data-eq-cat="ALL">Tất cả (${items.length})</button>
            ${cats
              .map(
                (c) =>
                  `<button class="pill-btn ${activeCat === c ? "active" : ""}" data-eq-cat="${window.StudyMD.escapeHtml(c)}">${window.StudyMD.escapeHtml(c)} (${items.filter((x) => (x.category || "Đề cương") === c).length})</button>`
              )
              .join("")}
          </div>
          <button class="btn btn-sm" id="toggleAllEssayBtn">${expandAll ? "Thu gọn tất cả" : "Mở tất cả đáp án"}</button>
        </div>

        ${list
          .map((q, idx) => {
            const storeKey = `${subject.id}:eq:${q.id}`;
            const isBm = window.StudyStorage.isBookmarked(storeKey);
            return `
              <div class="qa-card ${expandAll ? "open" : ""}" id="item-${q.id}">
                <div class="qa-head">
                  <div style="flex:1;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                      <span class="badge badge-accent">Câu ${idx + 1}</span>
                      <span class="badge badge-neutral">${window.StudyMD.escapeHtml(q.category || "Đề cương")}</span>
                      ${levelBadge(q.difficulty || "Trung bình")}
                    </div>
                    <div class="qa-q-text">${window.StudyMD.renderMarkdown(q.question)}</div>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;flex-shrink:0;">
                    <button class="ctrl-chip ${isBm ? "is-bookmarked" : ""}" data-eq-bm="${q.id}" title="Lưu câu hỏi khó">★</button>
                    <span class="btn btn-sm btn-ghost">Đáp án ▾</span>
                  </div>
                </div>
                <div class="qa-body">
                  ${
                    (q.keyPointsSummary || []).length
                      ? `<div class="block-callout callout-exam" style="margin-top:0;">
                          <div class="block-callout-title">Ý ăn điểm bắt buộc phải có</div>
                          <ul style="margin:4px 0 0;padding-left:18px;">
                            ${q.keyPointsSummary.map((k) => `<li>${window.StudyMD.renderInline(k)}</li>`).join("")}
                          </ul>
                        </div>`
                      : ""
                  }
                  <div style="margin-top:10px;">
                    ${window.StudyMD.renderMarkdown(q.answer)}
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      `;

      window.StudyMD.renderMath(panelEl);
      window.StudyMD.wireCopyButtons(panelEl);

      panelEl.querySelectorAll("[data-eq-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-eq-cat");
          draw();
        });
      });
      panelEl.querySelector("#toggleAllEssayBtn")?.addEventListener("click", () => {
        expandAll = !expandAll;
        draw();
      });
      panelEl.querySelectorAll(".qa-head").forEach((head) => {
        head.addEventListener("click", (e) => {
          if (e.target.closest("[data-eq-bm]")) return;
          head.closest(".qa-card").classList.toggle("open");
        });
      });
      panelEl.querySelectorAll("[data-eq-bm]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const qid = btn.getAttribute("data-eq-bm");
          const item = items.find((x) => x.id === qid);
          const key = `${subject.id}:eq:${qid}`;
          const saved = window.StudyStorage.toggleBookmark(key, {
            subjectId: subject.id,
            tab: "exam",
            anchorId: `item-${qid}`,
            title: (item ? item.question : qid).slice(0, 90),
            type: "Câu hỏi ôn thi"
          });
          btn.classList.toggle("is-bookmarked", saved);
          window.StudyRefreshBadges && window.StudyRefreshBadges();
        });
      });
    }

    draw();
  }

  function renderVivaPanel(panelEl, subject) {
    const items = (subject.examBank && subject.examBank.vivaQuestions) || [];
    if (!items.length) {
      panelEl.innerHTML = `<div class="exam-profile-card"><p>Chưa có danh sách câu hỏi vấn đáp.</p></div>`;
      return;
    }

    let lvFilter = "ALL";
    let expandAll = false;

    function draw() {
      const list = lvFilter === "ALL" ? items : items.filter((v) => v.level === lvFilter);
      panelEl.innerHTML = `
        <div class="quiz-controls">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${["ALL", "Dễ", "Trung bình", "Khó"]
              .map((lv) => {
                const cnt = lv === "ALL" ? items.length : items.filter((x) => x.level === lv).length;
                return `<button class="pill-btn ${lvFilter === lv ? "active" : ""}" data-viva-lv="${lv}">${lv === "ALL" ? "Tất cả mức độ" : lv} (${cnt})</button>`;
              })
              .join("")}
          </div>
          <button class="btn btn-sm" id="toggleAllVivaBtn">${expandAll ? "Ẩn hết gợi ý" : "Hiện tất cả câu trả lời"}</button>
        </div>

        ${list
          .map(
            (v, idx) => `
            <div class="qa-card ${expandAll ? "open" : ""}" id="item-${v.id}">
              <div class="qa-head">
                <div style="flex:1;">
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge badge-neutral">Vấn đáp #${idx + 1}</span>
                    ${levelBadge(v.level)}
                  </div>
                  <div class="qa-q-text">${window.StudyMD.renderInline(v.question)}</div>
                </div>
                <span class="btn btn-sm btn-ghost">Trả lời chuẩn ▾</span>
              </div>
              <div class="qa-body">
                <div style="margin-bottom:10px;">
                  <strong>Cách trả lời ngắn gọn & sắc bén:</strong>
                  ${window.StudyMD.renderMarkdown(v.answer)}
                </div>
                ${
                  v.followUpTip
                    ? `<div class="block-callout callout-note" style="margin:0;">
                        <div class="block-callout-title">Câu hỏi vặn thêm giảng viên hay hỏi</div>
                        <div>${window.StudyMD.renderInline(v.followUpTip)}</div>
                      </div>`
                    : ""
                }
              </div>
            </div>
          `
          )
          .join("")}
      `;

      window.StudyMD.renderMath(panelEl);
      panelEl.querySelectorAll("[data-viva-lv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lvFilter = btn.getAttribute("data-viva-lv");
          draw();
        });
      });
      panelEl.querySelector("#toggleAllVivaBtn")?.addEventListener("click", () => {
        expandAll = !expandAll;
        draw();
      });
      panelEl.querySelectorAll(".qa-head").forEach((h) => {
        h.addEventListener("click", () => h.closest(".qa-card").classList.toggle("open"));
      });
    }

    draw();
  }

  function renderCodingPanel(panelEl, subject) {
    const items = (subject.examBank && subject.examBank.codingProblems) || [];
    if (!items.length) {
      panelEl.innerHTML = `<div class="exam-profile-card"><p>Chưa có bài tập lập trình cho môn này.</p></div>`;
      return;
    }

    let lvFilter = "ALL";

    function draw() {
      const list = lvFilter === "ALL" ? items : items.filter((c) => c.level === lvFilter);
      panelEl.innerHTML = `
        <div class="quiz-controls">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${["ALL", "Dễ", "Trung bình", "Khó"]
              .map((lv) => {
                const cnt = lv === "ALL" ? items.length : items.filter((x) => x.level === lv).length;
                return `<button class="pill-btn ${lvFilter === lv ? "active" : ""}" data-code-lv="${lv}">${lv === "ALL" ? "Tất cả bài Code" : lv} (${cnt})</button>`;
              })
              .join("")}
          </div>
          <span style="font-size:0.82rem;color:var(--text-muted);">Python 3 chuẩn, tự chạy không cần thư viện ngoài nặng</span>
        </div>

        ${list
          .map(
            (p, idx) => `
            <div class="exercise-card" id="item-${p.id}">
              <div class="chapter-head">
                <div>
                  <div style="display:flex;gap:7px;align-items:center;margin-bottom:4px;">
                    <span class="badge badge-accent">Bài Code #${idx + 1}</span>
                    ${levelBadge(p.level)}
                  </div>
                  <h3 class="chapter-title" style="font-size:1.1rem;">${window.StudyMD.escapeHtml(p.title)}</h3>
                </div>
                <button class="btn btn-sm btn-primary" data-toggle-sol="${p.id}">Hiện / Ẩn Code mẫu</button>
              </div>

              <div class="exercise-section">
                <div class="ex-label">Đề bài & Định dạng Input / Output</div>
                ${window.StudyMD.renderMarkdown(p.problemStatement)}
                <div class="two-col-tips" style="margin-top:12px;">
                  <div class="block-diagram" style="margin:0;">
                    <div class="block-diagram-title">Sample Input</div>
                    <pre>${window.StudyMD.escapeHtml(p.sampleInput || "")}</pre>
                  </div>
                  <div class="block-diagram" style="margin:0;">
                    <div class="block-diagram-title">Sample Output</div>
                    <pre>${window.StudyMD.escapeHtml(p.sampleOutput || "")}</pre>
                  </div>
                </div>
              </div>

              <div class="exercise-section" id="sol-${p.id}" style="display:none;">
                <div class="ex-label">Ý tưởng thuật toán & Độ phức tạp</div>
                ${window.StudyMD.renderMarkdown(p.approach || "")}
                <div class="block-code" style="margin-top:12px;">
                  <div class="block-code-head">
                    <span>python3 · solution_${idx + 1}.py</span>
                    <button class="copy-code-btn">Sao chép code</button>
                  </div>
                  <pre><code>${window.StudyMD.escapeHtml(p.solutionCode || "")}</code></pre>
                </div>
                ${
                  (p.edgeCases || []).length
                    ? `<div class="block-callout callout-warning" style="margin-bottom:0;">
                        <div class="block-callout-title">Edge Cases hay bị WA / TLE khi chấm máy</div>
                        <ul style="margin:4px 0 0;padding-left:18px;">
                          ${p.edgeCases.map((e) => `<li>${window.StudyMD.renderInline(e)}</li>`).join("")}
                        </ul>
                      </div>`
                    : ""
                }
              </div>
            </div>
          `
          )
          .join("")}
      `;

      window.StudyMD.renderMath(panelEl);
      window.StudyMD.wireCopyButtons(panelEl);

      panelEl.querySelectorAll("[data-code-lv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lvFilter = btn.getAttribute("data-code-lv");
          draw();
        });
      });
      panelEl.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = panelEl.querySelector(`#sol-${btn.getAttribute("data-toggle-sol")}`);
          if (box) box.style.display = box.style.display === "none" ? "block" : "none";
        });
      });
    }

    draw();
  }

  function renderExamTab(container, subject, initialSub) {
    const bank = subject.examBank || {};
    const fmt = (subject.examProfile && subject.examProfile.finalExamFormat) || "";

    // Order subtabs dynamically to match the subject's primary exam format!
    const allTabs = [];
    if ((bank.codingProblems || []).length) {
      allTabs.push({ id: "code", label: `Bài tập Thi Code (${bank.codingProblems.length})`, priority: /code/i.test(fmt) ? 1 : 4 });
    }
    if ((bank.mcqs || []).length) {
      allTabs.push({ id: "mcq", label: `Trắc nghiệm (${bank.mcqs.length} câu)`, priority: bank.mcqs.length >= 40 || /trắc nghiệm/i.test(fmt) ? 1 : 3 });
    }
    if ((bank.essayQuestions || []).length) {
      allTabs.push({ id: "essay", label: `Đề cương & Tự luận (${bank.essayQuestions.length})`, priority: /tự luận/i.test(fmt) ? 1 : 2 });
    }
    if ((bank.vivaQuestions || []).length) {
      allTabs.push({ id: "viva", label: `Vấn đáp / Bảo vệ BTL (${bank.vivaQuestions.length})`, priority: 3.5 });
    }
    allTabs.sort((a, b) => a.priority - b.priority);

    let activeSub =
      initialSub && allTabs.some((t) => t.id === initialSub)
        ? initialSub
        : allTabs[0]
        ? allTabs[0].id
        : "essay";

    container.innerHTML = `
      ${renderExamProfile(subject)}
      <div class="exam-subtabs" id="examSubtabs">
        ${allTabs
          .map(
            (t) =>
              `<button class="pill-btn ${t.id === activeSub ? "active" : ""}" data-exam-sub="${t.id}">${window.StudyMD.escapeHtml(t.label)}</button>`
          )
          .join("")}
      </div>
      <div id="examSubPanel"></div>
    `;

    const subPanel = container.querySelector("#examSubPanel");
    function mountSub() {
      container.querySelectorAll("[data-exam-sub]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-exam-sub") === activeSub);
      });
      if (activeSub === "mcq") renderMcqPanel(subPanel, subject);
      else if (activeSub === "essay") renderEssayPanel(subPanel, subject);
      else if (activeSub === "viva") renderVivaPanel(subPanel, subject);
      else if (activeSub === "code") renderCodingPanel(subPanel, subject);
    }

    container.querySelectorAll("[data-exam-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSub = btn.getAttribute("data-exam-sub");
        mountSub();
      });
    });

    window.StudyMD.renderMath(container);
    mountSub();
  }

  window.StudyQuiz = { renderExamTab };
})();
