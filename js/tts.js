/* ==========================================================================
   Per-Chapter Text-to-Speech (TTS) Engine with Realtime Word Highlighting
   Uses Web Speech API (offline-compatible, zero external deps).
   Features:
   - Play/Pause button on every theory chapter card
   - Click any word (or inline math) to start reading from that exact point
   - Hybrid word highlight: native onboundary + calibrated fallback timer
   - Floating mini-player dock with prev/next sentence, speed, voice & auto-scroll
   ========================================================================== */
(function () {
  const RATE_KEY = "ptit_k2_tts_rate";
  const VOICE_KEY = "ptit_k2_tts_voice";
  const SCROLL_KEY = "ptit_k2_tts_autoscroll";
  const MAX_CHUNK_CHARS = 220;
  const RATES = [0.75, 0.9, 1.0, 1.15, 1.3, 1.5, 1.75, 2.0];

  const MATH_SYMBOL_MAP = [
    ["≤", " nhỏ hơn hoặc bằng "],
    ["≥", " lớn hơn hoặc bằng "],
    ["≠", " khác "],
    ["≈", " xấp xỉ "],
    ["≡", " đồng nhất "],
    ["→", " suy ra "],
    ["⇒", " suy ra "],
    ["∈", " thuộc "],
    ["∉", " không thuộc "],
    ["∀", " với mọi "],
    ["∃", " tồn tại "],
    ["×", " nhân "],
    ["·", " nhân "],
    ["±", " cộng trừ "],
    ["∞", " vô cùng "],
    ["∑", " tổng "],
    ["Σ", " tổng "],
    ["∏", " tích "],
    ["√", " căn bậc hai của "],
    ["α", "alpha"],
    ["β", "beta"],
    ["γ", "gamma"],
    ["δ", "delta"],
    ["Δ", "delta"],
    ["ε", "epsilon"],
    ["θ", "theta"],
    ["λ", "lambda"],
    ["μ", "mu"],
    ["π", "pi"],
    ["σ", "sigma"],
    ["τ", "tau"],
    ["φ", "phi"],
    ["ω", "omega"],
    ["Ω", "omega"]
  ];

  const SKIP_TAGS = new Set(["BUTTON", "SVG", "PRE", "SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "NOSCRIPT"]);
  const SKIP_SELECTOR = ".block-code, .block-diagram, .formula-math, .katex-display, .item-controls, button, svg, pre, script, style, a.badge";
  const READABLE_SELECTOR = [
    ".chapter-head .chapter-num",
    ".chapter-head .chapter-title",
    ".chapter-head .chapter-overview",
    ".chapter-body .keypoint-title",
    ".chapter-body .block-def-term",
    ".chapter-body .block-def p",
    ".chapter-body .block-def li",
    ".chapter-body .block-text p",
    ".chapter-body .block-text li",
    ".chapter-body .block-bullets-title",
    ".chapter-body .block-bullets li",
    ".chapter-body .block-formula-title",
    ".chapter-body .formula-legend li",
    ".chapter-body .block-table-caption",
    ".chapter-body table.data-table tr",
    ".chapter-body .block-callout-title",
    ".chapter-body .block-callout p",
    ".chapter-body .block-callout li"
  ].join(", ");

  const hasSpeech = () =>
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";

  let chaptersMap = new Map();
  let wiredPanels = new WeakSet();
  let voices = [];
  let savedVoiceURI = "";
  let rate = 1.0;
  let autoScroll = true;

  try {
    const r = Number(localStorage.getItem(RATE_KEY));
    if (RATES.includes(r)) rate = r;
    savedVoiceURI = localStorage.getItem(VOICE_KEY) || "";
    const sc = localStorage.getItem(SCROLL_KEY);
    if (sc === "0") autoScroll = false;
  } catch (_) {}

  // Playback state
  let state = "idle"; // "idle" | "playing" | "paused"
  let activeChId = null;
  let activeSegIdx = 0;
  let activeTokIdx = 0;
  let playSessionId = 0;
  let activeEl = null;
  let spokenEls = [];
  let fallbackTimer = null;
  let gotNativeBoundary = false;

  // Dock DOM refs
  let dockEl = null;

  function loadVoices() {
    if (!hasSpeech()) return [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch (_) {
      voices = [];
    }
    if (dockEl) populateVoiceSelect();
    return voices;
  }

  function pickVoice() {
    if (!voices.length) loadVoices();
    if (!voices.length) return null;
    if (savedVoiceURI) {
      const saved = voices.find((v) => v.voiceURI === savedVoiceURI);
      if (saved) return saved;
    }
    const viVoices = voices.filter((v) => /^vi([-_]|$)/i.test(v.lang || ""));
    if (viVoices.length) {
      const natural = viVoices.find((v) => /HoaiMy|NamMinh|Natural|Neural|Google/i.test(v.name || ""));
      return natural || viVoices[0];
    }
    return voices[0];
  }

  function hasVietnameseVoice() {
    if (!voices.length) loadVoices();
    return voices.some((v) => /^vi([-_]|$)/i.test(v.lang || ""));
  }

  function mathToSpoken(katexEl) {
    const htmlEl = katexEl.querySelector(".katex-html");
    let raw = htmlEl ? htmlEl.textContent : "";
    if (!raw) {
      const ann = katexEl.querySelector("annotation");
      raw = ann ? ann.textContent : katexEl.textContent || "";
    }
    raw = raw.replace(/\s+/g, " ").trim();
    if (!raw) return "";
    let out = raw;
    for (let i = 0; i < MATH_SYMBOL_MAP.length; i++) {
      const [sym, word] = MATH_SYMBOL_MAP[i];
      if (out.includes(sym)) out = out.split(sym).join(word);
    }
    out = out.replace(/\s+/g, " ").trim();
    if (raw.length > 24 || out.length > 48) return "công thức";
    return out;
  }

  function cleanSpokenWord(tok) {
    let s = String(tok || "").replace(/^[•·▪▸►→←–—]+|[•·▪▸►→←–—]+$/g, "").trim();
    if (!s || /^[\p{P}\p{S}]+$/u.test(s)) return "";
    return s;
  }

  function shouldSkipNode(node) {
    if (!node || node.nodeType !== 1) return false;
    if (SKIP_TAGS.has(node.tagName)) return true;
    if (node.matches && node.matches(SKIP_SELECTOR)) return true;
    return false;
  }

  function wrapBlockTokens(blockEl, chId, tokenSink) {
    const walk = (node) => {
      if (!node) return;
      if (node.nodeType === 1) {
        if (shouldSkipNode(node)) return;
        // Inline KaTeX: do NOT mutate children inside .katex
        if (node.classList.contains("katex") && !node.closest(".katex-display")) {
          const spoken = mathToSpoken(node);
          if (!spoken) return;
          const gIdx = tokenSink.length;
          node.classList.add("tts-math-w");
          node.setAttribute("data-tts-ch", chId);
          node.setAttribute("data-tts-g", String(gIdx));
          tokenSink.push({ el: node, spoken, display: spoken, isMath: true, globalIdx: gIdx });
          return;
        }
        if (node.classList.contains("tts-w") || node.classList.contains("tts-math-w")) return;
        const children = Array.from(node.childNodes);
        for (let i = 0; i < children.length; i++) walk(children[i]);
        return;
      }
      if (node.nodeType === 3) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return;
        const parts = text.match(/\S+|\s+/g);
        if (!parts || !parts.length) return;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const gIdx = tokenSink.length;
            const span = document.createElement("span");
            span.className = "tts-w";
            span.setAttribute("data-tts-ch", chId);
            span.setAttribute("data-tts-g", String(gIdx));
            span.textContent = part;
            frag.appendChild(span);
            tokenSink.push({
              el: span,
              spoken: cleanSpokenWord(part),
              display: part,
              isMath: false,
              globalIdx: gIdx
            });
          }
        }
        if (node.parentNode) node.parentNode.replaceChild(frag, node);
      }
    };
    walk(blockEl);
  }

  function buildSegments(blocksTokens) {
    const segments = [];
    let curTokens = [];
    let curText = "";

    const flush = () => {
      if (!curTokens.length) return;
      const trimmedText = curText.trim();
      if (trimmedText) {
        segments.push({ text: trimmedText, tokens: curTokens });
      }
      curTokens = [];
      curText = "";
    };

    for (let b = 0; b < blocksTokens.length; b++) {
      const bToks = blocksTokens[b];
      if (!bToks.length) continue;

      for (let i = 0; i < bToks.length; i++) {
        const t = bToks[i];
        if (!t.spoken) continue;
        const sep = curText.length ? " " : "";
        const nextLen = curText.length + sep.length + t.spoken.length;
        if (curTokens.length > 0 && nextLen > MAX_CHUNK_CHARS) {
          flush();
        }
        const start = curText.length ? curText.length + 1 : 0;
        if (curText.length) curText += " ";
        curText += t.spoken;
        const end = start + t.spoken.length;
        const segIdx = segments.length;
        const tokIdx = curTokens.length;
        curTokens.push({ el: t.el, start, end, globalIdx: t.globalIdx, spoken: t.spoken });
        t.segIdx = segIdx;
        t.tokIdx = tokIdx;

        // Break at natural sentence boundary once chunk is reasonably long
        if (/[.!?;:]$/.test(t.display) && curText.length >= 60) {
          flush();
        }
      }
      // Flush at block boundary so headings, list items, and table rows pause naturally
      flush();
    }
    flush();
    return segments;
  }

  function collectReadableBlocks(card) {
    const nodes = Array.from(card.querySelectorAll(READABLE_SELECTOR));
    const filtered = [];
    const seen = new Set();
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.closest(".block-code, .block-diagram, .formula-math, .katex-display, .item-controls")) continue;
      // Skip if an ancestor is already collected
      let nested = false;
      let p = el.parentElement;
      while (p && p !== card) {
        if (seen.has(p)) {
          nested = true;
          break;
        }
        p = p.parentElement;
      }
      if (nested) continue;
      seen.add(el);
      filtered.push(el);
    }
    return filtered;
  }

  function prepareChapters(panel) {
    if (!panel) return;
    stop();
    chaptersMap = new Map();
    const cards = Array.from(panel.querySelectorAll("article.chapter-card[id]"));
    cards.forEach((card) => {
      const chId = card.id;
      const numEl = card.querySelector(".chapter-num");
      const titleEl = card.querySelector(".chapter-title");
      const num = numEl ? numEl.textContent.trim() : "";
      const title = titleEl ? titleEl.textContent.trim() : chId;

      const blocks = collectReadableBlocks(card);
      const allTokens = [];
      const blocksTokens = [];

      blocks.forEach((blk) => {
        const before = allTokens.length;
        wrapBlockTokens(blk, chId, allTokens);
        if (allTokens.length > before) {
          blocksTokens.push(allTokens.slice(before));
        }
      });

      const segments = buildSegments(blocksTokens);
      if (segments.length) {
        // Build quick lookup from globalIdx -> { segIdx, tokIdx }
        const lookup = Object.create(null);
        segments.forEach((seg, sIdx) => {
          seg.tokens.forEach((tok, tIdx) => {
            lookup[tok.globalIdx] = { segIdx: sIdx, tokIdx: tIdx };
          });
        });
        const totalSpeakable = segments.reduce((sum, s) => sum + s.tokens.length, 0);
        // Assign ordinal index per speakable token for accurate progress display
        let ord = 0;
        segments.forEach((seg) => {
          seg.tokens.forEach((tok) => {
            tok.ord = ++ord;
          });
        });
        chaptersMap.set(chId, { chId, card, num, title, segments, lookup, totalSpeakable });
        card.classList.add("tts-ready");
      }
    });

    if (!wiredPanels.has(panel)) {
      wiredPanels.add(panel);
      panel.addEventListener("click", (e) => {
        const playBtn = e.target.closest("[data-tts-play-ch]");
        if (playBtn) {
          e.preventDefault();
          const chId = playBtn.getAttribute("data-tts-play-ch");
          if (!hasSpeech()) {
            window.StudyToast && window.StudyToast("Trình duyệt không hỗ trợ Text-to-Speech (Web Speech API).");
            return;
          }
          if (activeChId === chId && state === "playing") {
            pause();
          } else if (activeChId === chId && state === "paused") {
            resume();
          } else {
            playChapter(chId, 0, 0);
          }
          return;
        }

        const wordEl = e.target.closest(".tts-w, .tts-math-w");
        if (wordEl) {
          // Allow normal text selection or clicking links/buttons
          if (e.target.closest("a, button")) return;
          const sel = window.getSelection ? window.getSelection().toString().trim() : "";
          if (sel.length > 0) return;
          if (!hasSpeech()) {
            window.StudyToast && window.StudyToast("Trình duyệt không hỗ trợ Text-to-Speech.");
            return;
          }
          const chId = wordEl.getAttribute("data-tts-ch");
          const gIdx = Number(wordEl.getAttribute("data-tts-g"));
          const ch = chaptersMap.get(chId);
          if (!ch) return;
          const pos = ch.lookup[gIdx];
          if (pos) {
            playChapter(chId, pos.segIdx, pos.tokIdx);
          } else {
            // Clicked a punctuation-only token; jump to the nearest next speakable token
            for (let g = gIdx + 1; g < gIdx + 6; g++) {
              if (ch.lookup[g]) {
                playChapter(chId, ch.lookup[g].segIdx, ch.lookup[g].tokIdx);
                return;
              }
            }
          }
        }
      });
    }
  }

  /* ---------- Highlighting & Chapter Buttons ---------- */
  function clearHighlights() {
    if (activeEl) {
      activeEl.classList.remove("tts-active");
      activeEl = null;
    }
    for (let i = 0; i < spokenEls.length; i++) {
      spokenEls[i].classList.remove("tts-spoken");
    }
    spokenEls = [];
  }

  function highlightWord(chId, segIdx, tokIdx) {
    const ch = chaptersMap.get(chId);
    if (!ch) return;
    const seg = ch.segments[segIdx];
    if (!seg) return;
    const tok = seg.tokens[tokIdx];
    if (!tok || !tok.el) return;

    if (activeEl && activeEl !== tok.el) {
      activeEl.classList.remove("tts-active");
    }
    // Reset spoken highlights cleanly
    for (let i = 0; i < spokenEls.length; i++) {
      spokenEls[i].classList.remove("tts-spoken");
    }
    spokenEls = [];
    for (let i = 0; i < tokIdx; i++) {
      const el = seg.tokens[i].el;
      if (el) {
        el.classList.add("tts-spoken");
        spokenEls.push(el);
      }
    }

    tok.el.classList.add("tts-active");
    activeEl = tok.el;

    if (autoScroll && tok.el.getBoundingClientRect) {
      const rect = tok.el.getBoundingClientRect();
      if (rect.top < 80 || rect.bottom > window.innerHeight - 150) {
        tok.el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    updateDockUI();
  }

  function updateChapterButtons() {
    document.querySelectorAll("[data-tts-play-ch]").forEach((btn) => {
      const chId = btn.getAttribute("data-tts-play-ch");
      const iconEl = btn.querySelector(".tts-chip-icon");
      const labelEl = btn.querySelector(".tts-chip-label");
      const card = document.getElementById(chId);
      const isPlaying = activeChId === chId && state === "playing";
      const isPaused = activeChId === chId && state === "paused";
      btn.classList.toggle("is-playing", isPlaying);
      btn.classList.toggle("is-paused", isPaused);
      if (card) card.classList.toggle("tts-playing", isPlaying || isPaused);
      if (iconEl) iconEl.textContent = isPlaying ? "⏸" : "▶";
      if (labelEl) {
        labelEl.textContent = isPlaying ? "Tạm dừng" : isPaused ? "Tiếp tục" : "Nghe chương";
      }
    });
  }

  /* ---------- Calibrated Fallback Timer ---------- */
  function clearFallback() {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function estimateWordMs(word) {
    const base = 115 + Math.min(word.length, 14) * 32;
    let pause = 0;
    if (/[.!?]$/.test(word)) pause = 210;
    else if (/[,;:]$/.test(word)) pause = 120;
    return Math.max(85, (base + pause) / Math.max(rate, 0.5));
  }

  function startFallbackTimer(sessionId, chId, segIdx, startTokIdx) {
    clearFallback();
    const ch = chaptersMap.get(chId);
    if (!ch || !ch.segments[segIdx]) return;
    const tokens = ch.segments[segIdx].tokens;
    let idx = startTokIdx;

    const tick = () => {
      if (sessionId !== playSessionId || state !== "playing" || gotNativeBoundary) return;
      idx++;
      if (idx >= tokens.length) return;
      activeTokIdx = idx;
      highlightWord(chId, segIdx, idx);
      fallbackTimer = setTimeout(tick, estimateWordMs(tokens[idx].spoken));
    };

    fallbackTimer = setTimeout(tick, Math.max(260, estimateWordMs(tokens[startTokIdx].spoken) + 120));
  }

  /* ---------- Speech Playback Core ---------- */
  function speakFrom(chId, segIdx, tokIdxInSeg) {
    if (!hasSpeech()) return;
    const ch = chaptersMap.get(chId);
    if (!ch || !ch.segments.length) return;
    if (segIdx < 0) segIdx = 0;
    if (segIdx >= ch.segments.length) {
      stop();
      window.StudyToast && window.StudyToast("Đã đọc xong chương này.");
      return;
    }
    const seg = ch.segments[segIdx];
    const tokIdx = Math.max(0, Math.min(seg.tokens.length - 1, tokIdxInSeg || 0));

    clearFallback();
    const sessionId = ++playSessionId;
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}

    activeChId = chId;
    activeSegIdx = segIdx;
    activeTokIdx = tokIdx;
    state = "playing";
    gotNativeBoundary = false;

    ensureDock();
    showDock();
    highlightWord(chId, segIdx, tokIdx);
    updateChapterButtons();

    const sliceOffset = seg.tokens[tokIdx].start;
    const spokenSlice = seg.text.slice(sliceOffset);
    const utt = new window.SpeechSynthesisUtterance(spokenSlice);
    utt.lang = "vi-VN";
    const voice = pickVoice();
    if (voice) {
      utt.voice = voice;
      if (voice.lang) utt.lang = voice.lang;
    }
    utt.rate = rate;

    utt.onstart = () => {
      if (sessionId !== playSessionId || state !== "playing") return;
      // Start fallback highlighter; cancelled immediately if native onboundary arrives
      startFallbackTimer(sessionId, chId, segIdx, tokIdx);
    };

    utt.onboundary = (e) => {
      if (sessionId !== playSessionId || state !== "playing") return;
      if (e.name && e.name !== "word") return;
      if (typeof e.charIndex !== "number") return;
      gotNativeBoundary = true;
      clearFallback();
      const absChar = sliceOffset + e.charIndex;
      let matched = tokIdx;
      for (let i = tokIdx; i < seg.tokens.length; i++) {
        if (seg.tokens[i].start <= absChar) matched = i;
        else break;
      }
      if (matched !== activeTokIdx) {
        activeTokIdx = matched;
        highlightWord(chId, segIdx, matched);
      }
    };

    utt.onend = () => {
      if (sessionId !== playSessionId || state !== "playing") return;
      clearFallback();
      if (segIdx + 1 < ch.segments.length) {
        speakFrom(chId, segIdx + 1, 0);
      } else {
        stop();
        window.StudyToast && window.StudyToast("Đã đọc xong chương.");
      }
    };

    utt.onerror = (e) => {
      if (sessionId !== playSessionId) return;
      clearFallback();
      const err = e && e.error;
      if (err === "canceled" || err === "interrupted") return;
      stop();
      window.StudyToast && window.StudyToast("Không thể phát giọng đọc lúc này (" + (err || "lỗi trình duyệt") + ").");
    };

    try {
      window.speechSynthesis.speak(utt);
    } catch (_) {
      stop();
      window.StudyToast && window.StudyToast("Không thể khởi chạy bộ đọc giọng nói.");
    }
  }

  function playChapter(chId, segIdx = 0, tokIdx = 0) {
    if (!chaptersMap.has(chId)) return;
    loadVoices();
    speakFrom(chId, segIdx, tokIdx);
  }

  function pause() {
    if (state !== "playing") return;
    playSessionId++;
    clearFallback();
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    state = "paused";
    updateChapterButtons();
    updateDockUI();
  }

  function resume() {
    if (!activeChId || !chaptersMap.has(activeChId)) return;
    speakFrom(activeChId, activeSegIdx, activeTokIdx);
  }

  function prevSegment() {
    if (!activeChId) return;
    const targetSeg = Math.max(0, activeSegIdx - 1);
    speakFrom(activeChId, targetSeg, 0);
  }

  function nextSegment() {
    const ch = chaptersMap.get(activeChId);
    if (!ch) return;
    const targetSeg = Math.min(ch.segments.length - 1, activeSegIdx + 1);
    speakFrom(activeChId, targetSeg, 0);
  }

  function stop() {
    playSessionId++;
    clearFallback();
    if (hasSpeech()) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    state = "idle";
    activeChId = null;
    activeSegIdx = 0;
    activeTokIdx = 0;
    clearHighlights();
    updateChapterButtons();
    hideDock();
  }

  /* ---------- Floating Mini-Player Dock ---------- */
  function populateVoiceSelect() {
    if (!dockEl) return;
    const sel = dockEl.querySelector("#ttsVoiceSelect");
    if (!sel) return;
    const current = pickVoice();
    if (!voices.length) {
      sel.innerHTML = `<option value="">Mặc định trình duyệt</option>`;
      return;
    }
    // Show Vietnamese voices first, then others
    const sorted = voices.slice().sort((a, b) => {
      const avi = /^vi([-_]|$)/i.test(a.lang || "") ? 0 : 1;
      const bvi = /^vi([-_]|$)/i.test(b.lang || "") ? 0 : 1;
      if (avi !== bvi) return avi - bvi;
      return (a.name || "").localeCompare(b.name || "");
    });
    sel.innerHTML = sorted
      .map(
        (v) =>
          `<option value="${window.StudyMD.escapeHtml(v.voiceURI)}"${current && v.voiceURI === current.voiceURI ? " selected" : ""}>${window.StudyMD.escapeHtml(v.name)} (${window.StudyMD.escapeHtml(v.lang)})</option>`
      )
      .join("");
  }

  function ensureDock() {
    if (dockEl) return dockEl;
    dockEl = document.createElement("div");
    dockEl.className = "tts-dock no-print";
    dockEl.id = "ttsDock";
    dockEl.setAttribute("aria-live", "polite");
    dockEl.innerHTML = `
      <div class="tts-dock-progress"><div class="tts-dock-progress-fill" id="ttsProgressFill"></div></div>
      <div class="tts-dock-top">
        <div class="tts-dock-meta">
          <div class="tts-dock-title" id="ttsDockTitle">Đang phát bài giảng</div>
          <div class="tts-dock-sub" id="ttsDockSub">Bấm vào bất kỳ từ nào trong bài để đọc từ đó</div>
        </div>
        <div class="tts-dock-count" id="ttsDockCount">0 / 0 từ</div>
      </div>
      <div class="tts-dock-controls">
        <div class="tts-dock-btns">
          <button type="button" class="tts-btn" id="ttsPrevBtn" title="Câu trước">⏮</button>
          <button type="button" class="tts-btn tts-btn-main" id="ttsPlayPauseBtn" title="Tạm dừng / Tiếp tục">⏸ Tạm dừng</button>
          <button type="button" class="tts-btn" id="ttsNextBtn" title="Câu sau">⏭</button>
        </div>
        <div class="tts-dock-options">
          <select class="tts-select" id="ttsRateSelect" title="Tốc độ đọc">
            ${RATES.map((r) => `<option value="${r}"${r === rate ? " selected" : ""}>${r}×</option>`).join("")}
          </select>
          <select class="tts-select tts-voice-select" id="ttsVoiceSelect" title="Chọn giọng đọc"></select>
          <button type="button" class="tts-btn${autoScroll ? " active" : ""}" id="ttsScrollBtn" title="Tự cuộn theo từ đang đọc">Cuộn theo</button>
          <button type="button" class="tts-btn tts-btn-close" id="ttsCloseBtn" title="Dừng và đóng">✕</button>
        </div>
      </div>
    `;
    document.body.appendChild(dockEl);

    dockEl.querySelector("#ttsPrevBtn").addEventListener("click", prevSegment);
    dockEl.querySelector("#ttsNextBtn").addEventListener("click", nextSegment);
    dockEl.querySelector("#ttsPlayPauseBtn").addEventListener("click", () => {
      if (state === "playing") pause();
      else resume();
    });
    dockEl.querySelector("#ttsCloseBtn").addEventListener("click", stop);

    dockEl.querySelector("#ttsRateSelect").addEventListener("change", (e) => {
      rate = Number(e.target.value) || 1.0;
      try {
        localStorage.setItem(RATE_KEY, String(rate));
      } catch (_) {}
      if (state === "playing" && activeChId) {
        speakFrom(activeChId, activeSegIdx, activeTokIdx);
      }
    });

    dockEl.querySelector("#ttsVoiceSelect").addEventListener("change", (e) => {
      savedVoiceURI = e.target.value || "";
      try {
        localStorage.setItem(VOICE_KEY, savedVoiceURI);
      } catch (_) {}
      if (state === "playing" && activeChId) {
        speakFrom(activeChId, activeSegIdx, activeTokIdx);
      }
    });

    dockEl.querySelector("#ttsScrollBtn").addEventListener("click", (e) => {
      autoScroll = !autoScroll;
      e.currentTarget.classList.toggle("active", autoScroll);
      try {
        localStorage.setItem(SCROLL_KEY, autoScroll ? "1" : "0");
      } catch (_) {}
    });

    populateVoiceSelect();
    return dockEl;
  }

  function updateDockUI() {
    if (!dockEl) return;
    const ch = chaptersMap.get(activeChId);
    const titleEl = dockEl.querySelector("#ttsDockTitle");
    const subEl = dockEl.querySelector("#ttsDockSub");
    const countEl = dockEl.querySelector("#ttsDockCount");
    const fillEl = dockEl.querySelector("#ttsProgressFill");
    const ppBtn = dockEl.querySelector("#ttsPlayPauseBtn");

    if (ch && titleEl) {
      titleEl.textContent = `${ch.num ? ch.num + ": " : ""}${ch.title}`;
    }
    if (subEl) {
      if (voices.length && !hasVietnameseVoice()) {
        subEl.textContent = "Chưa thấy giọng tiếng Việt trên thiết bị — đang dùng giọng mặc định (bấm vào từ bất kỳ để nhảy).";
      } else {
        subEl.textContent = "Bấm vào bất kỳ từ nào trong bài để đọc từ đó";
      }
    }
    if (ch && countEl && fillEl) {
      const seg = ch.segments[activeSegIdx];
      const tok = seg && seg.tokens[activeTokIdx];
      const ord = tok ? tok.ord : 0;
      const tot = ch.totalSpeakable || 1;
      const pct = Math.min(100, Math.round((ord / tot) * 100));
      countEl.textContent = `${ord} / ${tot} từ`;
      fillEl.style.width = `${pct}%`;
    }
    if (ppBtn) {
      ppBtn.textContent = state === "playing" ? "⏸ Tạm dừng" : "▶ Tiếp tục";
    }
  }

  function showDock() {
    ensureDock();
    dockEl.classList.add("open");
    updateDockUI();
  }

  function hideDock() {
    if (dockEl) dockEl.classList.remove("open");
  }

  if (hasSpeech()) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    window.addEventListener("beforeunload", () => {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    });
  }

  window.StudyTTS = {
    prepareChapters,
    playChapter,
    pause,
    resume,
    stop
  };
})();
