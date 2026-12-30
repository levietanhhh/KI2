/* ==========================================================================
   Safe Markdown-Lite + Table + KaTeX Offline Math Renderer
   Protects LaTeX ($...$, $$...$$) and inline code before HTML escaping,
   renders Markdown tables, lists, bold/italic/code, and invokes KaTeX.
   ========================================================================== */
(function () {
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInline(text) {
    if (!text) return "";
    const placeholders = [];
    const hold = (html) => {
      const idx = placeholders.length;
      placeholders.push(html);
      return `@@PH_${idx}@@`;
    };

    let s = String(text);

    // 1. Protect inline code `...`
    s = s.replace(/`([^`\n]+)`/g, (_, code) => {
      return hold(`<code class="inline-code">${escapeHtml(code)}</code>`);
    });

    // 2. Protect display math $$...$$
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m) => {
      return hold(escapeHtml(m));
    });

    // 3. Protect inline math $...$ (avoid matching escaped \$)
    s = s.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (m) => {
      return hold(escapeHtml(m));
    });

    // 4. Escape remaining HTML
    s = escapeHtml(s);

    // 5. Unescape escaped literal dollar \$
    s = s.replace(/\\\$/g, "$");

    // 6. Markdown bold **...** and italic *...*
    s = s.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, "<em>$1</em>");

    // 7. Restore protected placeholders
    s = s.replace(/@@PH_(\d+)@@/g, (_, i) => placeholders[Number(i)]);
    return s;
  }

  function parseMarkdownTable(lines) {
    if (lines.length < 2) return null;
    const splitRow = (line) =>
      line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
    const headers = splitRow(lines[0]);
    if (!/^[\s|:-]+$/.test(lines[1])) return null;
    const rows = lines.slice(2).map(splitRow);
    let html = `<div class="block-table-wrap"><table class="data-table"><thead><tr>`;
    headers.forEach((h) => (html += `<th>${renderInline(h)}</th>`));
    html += `</tr></thead><tbody>`;
    rows.forEach((r) => {
      html += `<tr>`;
      headers.forEach((_, idx) => {
        html += `<td>${renderInline(r[idx] || "")}</td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table></div>`;
    return html;
  }

  function renderMarkdown(text) {
    if (!text) return "";
    const raw = String(text).replace(/\r\n/g, "\n");

    // Protect fenced code blocks ```...```
    const codeBlocks = [];
    const withoutFences = raw.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push(
        `<div class="block-code"><div class="block-code-head"><span>${escapeHtml(lang || "code")}</span><button class="copy-code-btn" data-copy-code="${idx}">Sao chép</button></div><pre><code>${escapeHtml(code.trimEnd())}</code></pre></div>`
      );
      return `\n@@CODEBLOCK_${idx}@@\n`;
    });

    const lines = withoutFences.split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      if (/^@@CODEBLOCK_(\d+)@@$/.test(trimmed)) {
        const idx = Number(trimmed.match(/^@@CODEBLOCK_(\d+)@@$/)[1]);
        out.push(codeBlocks[idx]);
        i++;
        continue;
      }

      // Markdown table
      if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
        const tblLines = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tblLines.push(lines[i]);
          i++;
        }
        const tblHtml = parseMarkdownTable(tblLines);
        if (tblHtml) {
          out.push(tblHtml);
          continue;
        }
      }

      // Bullet list
      if (/^[-•*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-•*]\s+/, ""));
          i++;
        }
        out.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
          i++;
        }
        out.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`);
        continue;
      }

      // Display math block starting on its own line
      if (trimmed.startsWith("$$")) {
        let mathBuf = trimmed;
        if (!(trimmed.length > 2 && trimmed.endsWith("$$"))) {
          i++;
          while (i < lines.length) {
            mathBuf += "\n" + lines[i];
            if (lines[i].trim().endsWith("$$")) break;
            i++;
          }
        }
        out.push(`<div class="formula-math">${escapeHtml(mathBuf)}</div>`);
        i++;
        continue;
      }

      // Regular paragraph (group contiguous plain lines)
      const para = [trimmed];
      i++;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^[-•*]\s+/.test(lines[i].trim()) &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith("|") &&
        !lines[i].trim().startsWith("$$") &&
        !/^@@CODEBLOCK_/.test(lines[i].trim())
      ) {
        para.push(lines[i].trim());
        i++;
      }
      out.push(`<p>${para.map(renderInline).join("<br/>")}</p>`);
    }

    return out.join("");
  }

  function renderMath(container) {
    if (!container || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: "ignore",
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch (err) {
      console.warn("KaTeX render warning:", err);
    }
  }

  function renderLatexDisplay(latex) {
    const clean = String(latex || "").trim();
    if (!clean) return "";
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(clean, {
          displayMode: true,
          throwOnError: false,
          strict: "ignore"
        });
      } catch (e) {
        return `<code>${escapeHtml(clean)}</code>`;
      }
    }
    return `$$${escapeHtml(clean)}$$`;
  }

  function wireCopyButtons(root) {
    if (!root) return;
    root.querySelectorAll(".copy-code-btn, [data-copy-text]").forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        let text = btn.getAttribute("data-copy-text");
        if (text === null) {
          const codeEl = btn.closest(".block-code")?.querySelector("pre code");
          text = codeEl ? codeEl.textContent : "";
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            const old = btn.textContent;
            btn.textContent = "Đã chép ✓";
            setTimeout(() => (btn.textContent = old), 1500);
          });
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          const old = btn.textContent;
          btn.textContent = "Đã chép ✓";
          setTimeout(() => (btn.textContent = old), 1500);
        }
      });
    });
  }

  window.StudyMD = {
    escapeHtml,
    renderInline,
    renderMarkdown,
    renderMath,
    renderLatexDisplay,
    wireCopyButtons
  };
})();
