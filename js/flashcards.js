/* ==========================================================================
   Interactive 3D Flashcards Module
   Supports subject decks, filtering (All / New / Review / Known), shuffle,
   keyboard shortcuts (Space, Left, Right, 1, 2), and localStorage persistence.
   ========================================================================== */
(function () {
  let activeKeyHandler = null;

  function renderFlashcardsTab(container, subject) {
    const cards = subject.flashcards || [];
    if (!cards.length) {
      container.innerHTML = `<div class="exam-profile-card"><p>Chưa có bộ Flashcards cho môn học này.</p></div>`;
      return;
    }

    let filter = "all";
    let deck = cards.slice();
    let idx = 0;
    let flipped = false;

    function getFilteredDeck() {
      return deck.filter((c) => {
        const st = window.StudyStorage.getFlashcardStatus(`${subject.id}:${c.id}`);
        if (filter === "all") return true;
        return st === filter;
      });
    }

    function draw() {
      const list = getFilteredDeck();
      const total = cards.length;
      const knownCount = cards.filter(
        (c) => window.StudyStorage.getFlashcardStatus(`${subject.id}:${c.id}`) === "known"
      ).length;
      const reviewCount = cards.filter(
        (c) => window.StudyStorage.getFlashcardStatus(`${subject.id}:${c.id}`) === "review"
      ).length;

      if (idx >= list.length) idx = Math.max(0, list.length - 1);
      const current = list[idx];
      const pct = total ? Math.round((knownCount / total) * 100) : 0;

      container.innerHTML = `
        <div class="flashcard-stage">
          <div class="exam-profile-card" style="padding:18px 20px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
              <div>
                <strong>Tiến độ thuộc Flashcards (${subject.shortName})</strong>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">
                  Đã thuộc: <strong>${knownCount}/${total}</strong> (${pct}%) · Cần ôn lại: <strong>${reviewCount}</strong>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-sm" id="fcShuffleBtn">Xáo trộn</button>
              </div>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill" style="width:${pct}%;background:var(--accent);"></div>
            </div>
            <div class="exam-subtabs" style="margin:12px 0 0;">
              <button class="pill-btn ${filter === "all" ? "active" : ""}" data-fc-filter="all">Tất cả (${total})</button>
              <button class="pill-btn ${filter === "new" ? "active" : ""}" data-fc-filter="new">Chưa học</button>
              <button class="pill-btn ${filter === "review" ? "active" : ""}" data-fc-filter="review">Cần ôn lại (${reviewCount})</button>
              <button class="pill-btn ${filter === "known" ? "active" : ""}" data-fc-filter="known">Đã thuộc (${knownCount})</button>
            </div>
          </div>

          ${
            !current
              ? `<div class="exam-profile-card" style="text-align:center;padding:36px;">
                  <p style="margin:0 0 12px;color:var(--text-muted);">Không có thẻ nào trong bộ lọc này.</p>
                  <button class="btn btn-primary btn-sm" id="fcResetFilterBtn">Xem tất cả thẻ</button>
                </div>`
              : (() => {
                  const status = window.StudyStorage.getFlashcardStatus(`${subject.id}:${current.id}`);
                  const statusBadge =
                    status === "known"
                      ? `<span class="badge badge-easy">Đã thuộc</span>`
                      : status === "review"
                      ? `<span class="badge badge-hard">Cần ôn lại</span>`
                      : `<span class="badge badge-neutral">Chưa học</span>`;
                  return `
                    <div class="flashcard-scene">
                      <div class="flashcard-box ${flipped ? "flipped" : ""}" id="fcCardBox" title="Nhấn thẻ hoặc phím Space để lật">
                        <div class="flashcard-face flashcard-front">
                          <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="badge badge-accent">${window.StudyMD.escapeHtml(current.category || "Khái niệm")}</span>
                            <div style="display:flex;gap:8px;align-items:center;">
                              ${statusBadge}
                              <span style="font-size:0.78rem;color:var(--text-subtle);">Thẻ ${idx + 1} / ${list.length}</span>
                            </div>
                          </div>
                          <div class="flashcard-content">
                            ${window.StudyMD.renderMarkdown(current.front)}
                          </div>
                          <div style="text-align:center;font-size:0.78rem;color:var(--text-subtle);">
                            Nhấn vào thẻ hoặc bấm <kbd>Space</kbd> để xem đáp án
                          </div>
                        </div>

                        <div class="flashcard-face flashcard-back">
                          <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="badge badge-accent">Đáp án · ${window.StudyMD.escapeHtml(current.category || "")}</span>
                            <span style="font-size:0.78rem;color:var(--text-subtle);">Thẻ ${idx + 1} / ${list.length}</span>
                          </div>
                          <div class="flashcard-content" style="text-align:left;font-size:0.97rem;">
                            ${window.StudyMD.renderMarkdown(current.back)}
                          </div>
                          <div style="text-align:center;font-size:0.76rem;color:var(--text-subtle);">
                            Bấm <strong>1</strong> (Cần ôn lại) · <strong>2</strong> (Đã thuộc) · <strong>← / →</strong> (Chuyển thẻ)
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="flashcard-controls">
                      <button class="btn" id="fcPrevBtn" ${idx === 0 ? "disabled" : ""}>← Thẻ trước</button>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button class="btn" id="fcFlipBtn">Lật thẻ (Space)</button>
                        <button class="btn" id="fcMarkReviewBtn" style="border-color:var(--danger);color:var(--danger);">✕ Cần ôn lại (1)</button>
                        <button class="btn btn-primary" id="fcMarkKnownBtn">✓ Đã thuộc (2)</button>
                      </div>
                      <button class="btn" id="fcNextBtn" ${idx >= list.length - 1 ? "disabled" : ""}>Thẻ sau →</button>
                    </div>
                  `;
                })()
          }
        </div>
      `;

      window.StudyMD.renderMath(container);

      container.querySelectorAll("[data-fc-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          filter = btn.getAttribute("data-fc-filter");
          idx = 0;
          flipped = false;
          draw();
        });
      });

      const resetBtn = container.querySelector("#fcResetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          filter = "all";
          idx = 0;
          flipped = false;
          draw();
        });
      }

      const shuffleBtn = container.querySelector("#fcShuffleBtn");
      if (shuffleBtn) {
        shuffleBtn.addEventListener("click", () => {
          for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
          }
          idx = 0;
          flipped = false;
          draw();
          window.StudyToast && window.StudyToast("Đã xáo trộn bộ Flashcards");
        });
      }

      const flipAction = () => {
        flipped = !flipped;
        const box = container.querySelector("#fcCardBox");
        if (box) box.classList.toggle("flipped", flipped);
      };

      const cardBox = container.querySelector("#fcCardBox");
      if (cardBox) cardBox.addEventListener("click", flipAction);
      const flipBtn = container.querySelector("#fcFlipBtn");
      if (flipBtn) flipBtn.addEventListener("click", flipAction);

      const prevBtn = container.querySelector("#fcPrevBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (idx > 0) { idx--; flipped = false; draw(); }
        });
      }
      const nextBtn = container.querySelector("#fcNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (idx < list.length - 1) { idx++; flipped = false; draw(); }
        });
      }

      const markReview = container.querySelector("#fcMarkReviewBtn");
      if (markReview && current) {
        markReview.addEventListener("click", () => {
          window.StudyStorage.setFlashcardStatus(`${subject.id}:${current.id}`, "review");
          flipped = false;
          if (idx < list.length - 1) idx++;
          draw();
        });
      }
      const markKnown = container.querySelector("#fcMarkKnownBtn");
      if (markKnown && current) {
        markKnown.addEventListener("click", () => {
          window.StudyStorage.setFlashcardStatus(`${subject.id}:${current.id}`, "known");
          flipped = false;
          if (idx < list.length - 1) idx++;
          draw();
        });
      }
    }

    // Bind clean keyboard handler
    if (activeKeyHandler) {
      window.removeEventListener("keydown", activeKeyHandler);
    }
    activeKeyHandler = (e) => {
      if (!document.body.contains(container)) {
        window.removeEventListener("keydown", activeKeyHandler);
        return;
      }
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (document.getElementById("searchModal")?.classList.contains("open")) return;

      if (e.code === "Space") {
        e.preventDefault();
        container.querySelector("#fcFlipBtn")?.click();
      } else if (e.key === "ArrowRight") {
        container.querySelector("#fcNextBtn")?.click();
      } else if (e.key === "ArrowLeft") {
        container.querySelector("#fcPrevBtn")?.click();
      } else if (e.key === "1") {
        container.querySelector("#fcMarkReviewBtn")?.click();
      } else if (e.key === "2") {
        container.querySelector("#fcMarkKnownBtn")?.click();
      }
    };
    window.addEventListener("keydown", activeKeyHandler);

    draw();
  }

  window.StudyFlashcards = { renderFlashcardsTab };
})();
