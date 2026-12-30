/* ==========================================================================
   Phòng Lab Tính toán (Interactive Step-by-Step Exam Calculators)
   9 live calculators spanning all 6 subjects with full worked intermediate steps
   and KaTeX-rendered formulas so students can verify hand calculations!
   ========================================================================== */
(function () {
  const LAB_SUBJECTS = [
    {
      id: "recsys",
      name: "Hệ Khuyến Nghị",
      accent: "#2563eb",
      accentSoft: "rgba(37, 99, 235, 0.10)",
      tools: [
        { id: "cf", title: "Pearson / Cosine & Dự đoán User-CF" },
        { id: "metrics", title: "Precision@K, Recall@K, AP, DCG & nDCG" }
      ]
    },
    {
      id: "bigdata",
      name: "Dữ liệu lớn (MMDS)",
      accent: "#d97706",
      accentSoft: "rgba(217, 119, 6, 0.10)",
      tools: [
        { id: "mmds", title: "LSH S-Curve, Bloom Filter & Luật kết hợp" },
        { id: "pagerank", title: "PageRank Power Iteration (Taxation β)" }
      ]
    },
    {
      id: "nlp",
      name: "NLP",
      accent: "#059669",
      accentSoft: "rgba(5, 150, 105, 0.10)",
      tools: [
        { id: "ngram", title: "Bigram Language Model (Laplace) & Perplexity" },
        { id: "nb", title: "Naive Bayes Sentiment (Laplace)" },
        { id: "tfidf", title: "TF-IDF & Xếp hạng Cosine" }
      ]
    },
    {
      id: "timeseries",
      name: "Chuỗi thời gian",
      accent: "#7c3aed",
      accentSoft: "rgba(124, 58, 237, 0.10)",
      tools: [
        { id: "ts", title: "Nội suy, SMA, EMA, Sai phân & Sai số" }
      ]
    },
    {
      id: "ir",
      name: "Truy xuất thông tin",
      accent: "#e11d48",
      accentSoft: "rgba(225, 29, 72, 0.10)",
      tools: [
        { id: "tfidf", title: "TF-IDF & Xếp hạng Cosine" },
        { id: "metrics", title: "Precision@K, Recall@K, AP, DCG & nDCG" },
        { id: "pagerank", title: "PageRank Power Iteration (Taxation β)" }
      ]
    },
    {
      id: "dl",
      name: "Học sâu",
      accent: "#0891b2",
      accentSoft: "rgba(8, 145, 178, 0.10)",
      tools: [
        { id: "dl", title: "CNN Output/Tham số (1×1) & Softmax Temperature / CE" }
      ]
    }
  ];

  const fmt = (n, d = 4) => (Number.isFinite(n) ? Number(n.toFixed(d)).toString() : "N/A");

  function parseNums(str) {
    return str
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (s === "?" || s === "-" ? null : Number(s)));
  }

  /* ---- Tool 1: Pearson / Cosine & User-based CF ---- */
  function renderCF(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Hệ Khuyến Nghị · Lọc cộng tác</div>
        <h3 style="margin:4px 0 6px;">Tính Pearson, Cosine & Dự đoán Rating (User-based CF)</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">
          Nhập vector đánh giá cách nhau bởi dấu phẩy (dùng <code>?</code> cho ô chưa đánh giá). Mặc định là ví dụ Alice & User 1 kinh điển trong bài giảng.
        </p>
        <div class="lab-form-grid">
          <div class="field-group">
            <label>Active User u (VD: Alice)</label>
            <input id="cfU" value="5, 3, 4, 4, ?" />
          </div>
          <div class="field-group">
            <label>Neighbor v (VD: User 1)</label>
            <input id="cfV" value="3, 1, 2, 3, 3" />
          </div>
          <div class="field-group">
            <label>Chỉ số item cần dự đoán (bắt đầu từ 1)</label>
            <input id="cfIdx" type="number" min="1" value="5" />
          </div>
        </div>
        <button class="btn btn-primary" id="cfRunBtn">Tính từng bước</button>
        <div class="lab-output" id="cfOut"></div>
      </div>
    `;

    function run() {
      const u = parseNums(el.querySelector("#cfU").value);
      const v = parseNums(el.querySelector("#cfV").value);
      const targetIdx = Math.max(0, Number(el.querySelector("#cfIdx").value) - 1);
      const n = Math.max(u.length, v.length);

      const uRated = u.filter((x) => x !== null && !isNaN(x));
      const vRated = v.filter((x) => x !== null && !isNaN(x));
      const meanUAll = uRated.reduce((a, b) => a + b, 0) / (uRated.length || 1);
      const meanVAll = vRated.reduce((a, b) => a + b, 0) / (vRated.length || 1);

      const co = [];
      for (let i = 0; i < n; i++) {
        if (u[i] !== null && u[i] !== undefined && v[i] !== null && v[i] !== undefined) {
          co.push({ item: i + 1, ru: u[i], rv: v[i] });
        }
      }
      const meanUCo = co.reduce((a, c) => a + c.ru, 0) / (co.length || 1);
      const meanVCo = co.reduce((a, c) => a + c.rv, 0) / (co.length || 1);

      let numP = 0, denU = 0, denV = 0, dot = 0, nU = 0, nV = 0;
      co.forEach((c) => {
        const du = c.ru - meanUCo;
        const dv = c.rv - meanVCo;
        numP += du * dv;
        denU += du * du;
        denV += dv * dv;
        dot += c.ru * c.rv;
        nU += c.ru * c.ru;
        nV += c.rv * c.rv;
      });
      const pearson = denU && denV ? numP / (Math.sqrt(denU) * Math.sqrt(denV)) : 0;
      const cosine = nU && nV ? dot / (Math.sqrt(nU) * Math.sqrt(nV)) : 0;

      const rvi = v[targetIdx];
      let predHtml = `<p>Neighbor $v$ chưa đánh giá Item ${targetIdx + 1}, không thể dự đoán từ neighbor này.</p>`;
      if (rvi !== null && rvi !== undefined && !isNaN(rvi)) {
        const pred = meanUAll + (pearson * (rvi - meanVAll)) / (Math.abs(pearson) || 1);
        predHtml = `
          <p><strong>Bước 3 — Dự đoán $\\hat{r}_{u,${targetIdx + 1}}$ (dùng 1 neighbor $v$):</strong></p>
          $$\\hat{r}_{u,${targetIdx + 1}} = \\bar{r}_u + \\frac{\\text{sim}(u,v)(r_{v,${targetIdx + 1}} - \\bar{r}_v)}{|\\text{sim}(u,v)|} = ${fmt(meanUAll)} + \\frac{${fmt(pearson)}(${rvi} - ${fmt(meanVAll)})}{${fmt(Math.abs(pearson))}} = \\mathbf{${fmt(pred)}}$$
        `;
      }

      const out = el.querySelector("#cfOut");
      out.innerHTML = `
        <p><strong>Bước 1 — Tập đồng đánh giá $I_{uv}$ (${co.length} item):</strong> ${co.map((c) => `Item ${c.item}: (${c.ru}, ${c.rv})`).join(" · ")}</p>
        <ul>
          <li>Trung bình trên tập đồng đánh giá: $\\bar{r}_{u,co} = ${fmt(meanUCo)}$, $\\bar{r}_{v,co} = ${fmt(meanVCo)}$</li>
          <li>Trung bình trên toàn bộ item đã đánh giá: $\\bar{r}_u = ${fmt(meanUAll)}$, $\\bar{r}_v = ${fmt(meanVAll)}$</li>
        </ul>
        <p><strong>Bước 2 — Độ tương đồng Pearson & Cosine:</strong></p>
        $$\\text{Pearson}(u, v) = \\frac{${fmt(numP)}}{\\sqrt{${fmt(denU)}} \\cdot \\sqrt{${fmt(denV)}}} = \\mathbf{${fmt(pearson)}}$$
        $$\\text{Cosine}(u, v) = \\frac{${fmt(dot)}}{\\sqrt{${fmt(nU)}} \\cdot \\sqrt{${fmt(nV)}}} = \\mathbf{${fmt(cosine)}}$$
        ${predHtml}
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#cfRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 2: Precision@K, Recall@K, F1, AP, DCG & nDCG ---- */
  function renderMetrics(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Hệ Khuyến Nghị & Truy xuất thông tin</div>
        <h3 style="margin:4px 0 6px;">Tính Precision@K, Recall@K, F1, AP, DCG@K & nDCG@K</h3>
        <div class="lab-form-grid">
          <div class="field-group">
            <label>Mức liên quan theo thứ hạng Top-K (VD nhị phân: 1,0,1,1,0 hoặc đa cấp: 3,2,1,0)</label>
            <input id="metRel" value="1, 0, 1, 1, 0" />
          </div>
          <div class="field-group">
            <label>Tổng số item đúng thực tế (Total Relevant)</label>
            <input id="metTot" type="number" min="1" value="5" />
          </div>
        </div>
        <button class="btn btn-primary" id="metRunBtn">Tính các chỉ số</button>
        <div class="lab-output" id="metOut"></div>
      </div>
    `;

    function run() {
      const rel = parseNums(el.querySelector("#metRel").value).filter((x) => x !== null && !isNaN(x));
      const totalRel = Math.max(1, Number(el.querySelector("#metTot").value) || 1);
      const K = rel.length || 1;
      const hits = rel.filter((r) => r > 0).length;
      const P = hits / K;
      const R = hits / totalRel;
      const F1 = P + R ? (2 * P * R) / (P + R) : 0;

      let apSum = 0, runningHits = 0;
      let dcgLin = 0, dcgExp = 0;
      const linTerms = [], expTerms = [];
      rel.forEach((r, idx) => {
        const rank = idx + 1;
        const disc = Math.log2(rank + 1);
        dcgLin += r / disc;
        dcgExp += (Math.pow(2, r) - 1) / disc;
        linTerms.push(`\\frac{${r}}{\\log_2(${rank + 1})}`);
        expTerms.push(`\\frac{2^{${r}}-1}{\\log_2(${rank + 1})}`);
        if (r > 0) {
          runningHits++;
          apSum += runningHits / rank;
        }
      });
      const AP = apSum / totalRel;

      const ideal = rel.slice().sort((a, b) => b - a);
      let idcgLin = 0, idcgExp = 0;
      ideal.forEach((r, idx) => {
        const disc = Math.log2(idx + 2);
        idcgLin += r / disc;
        idcgExp += (Math.pow(2, r) - 1) / disc;
      });
      const ndcgLin = idcgLin ? dcgLin / idcgLin : 0;
      const ndcgExp = idcgExp ? dcgExp / idcgExp : 0;

      const out = el.querySelector("#metOut");
      out.innerHTML = `
        <div class="block-table-wrap" style="margin-top:0;">
          <table class="data-table">
            <thead><tr><th>Chỉ số</th><th>Công thức thay số</th><th>Kết quả</th></tr></thead>
            <tbody>
              <tr><td><strong>Precision@${K}</strong></td><td>$\\frac{${hits}}{${K}}$</td><td><strong>${fmt(P)}</strong></td></tr>
              <tr><td><strong>Recall@${K}</strong></td><td>$\\frac{${hits}}{${totalRel}}$</td><td><strong>${fmt(R)}</strong></td></tr>
              <tr><td><strong>F1-score</strong></td><td>$\\frac{2 \\cdot ${fmt(P)} \\cdot ${fmt(R)}}{${fmt(P)} + ${fmt(R)}}$</td><td><strong>${fmt(F1)}</strong></td></tr>
              <tr><td><strong>AP (Average Precision)</strong></td><td>Trung bình $P@k$ tại các vị trí liên quan chia ${totalRel}</td><td><strong>${fmt(AP)}</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>DCG@${K} & nDCG@${K} (dạng tuyến tính $rel_i / \\log_2(i+1)$):</strong></p>
        $$DCG@${K} = ${linTerms.join(" + ")} = \\mathbf{${fmt(dcgLin)}}, \\quad IDCG = ${fmt(idcgLin)} \\Rightarrow nDCG = \\mathbf{${fmt(ndcgLin)}}$$
        <p><strong>DCG@${K} & nDCG@${K} (dạng mũ $(2^{rel_i}-1) / \\log_2(i+1)$):</strong></p>
        $$DCG_{exp}@${K} = ${expTerms.join(" + ")} = \\mathbf{${fmt(dcgExp)}}, \\quad IDCG_{exp} = ${fmt(idcgExp)} \\Rightarrow nDCG_{exp} = \\mathbf{${fmt(ndcgExp)}}$$
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#metRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 3: TF-IDF & Cosine Ranking ---- */
  function renderTfIdf(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Truy xuất thông tin & NLP</div>
        <h3 style="margin:4px 0 6px;">Tính TF-IDF & Xếp hạng Cosine Similarity</h3>
        <div class="lab-form-grid">
          <div class="field-group" style="grid-column:1 / -1;">
            <label>Danh sách tài liệu (mỗi dòng 1 document)</label>
            <textarea id="tfDocs" rows="4">good quality product
great value and quality
bad product poor value
very poor quality</textarea>
          </div>
          <div class="field-group">
            <label>Truy vấn (Query)</label>
            <input id="tfQuery" value="great quality product" />
          </div>
          <div class="field-group">
            <label>Quy ước TF & IDF</label>
            <select id="tfMode">
              <option value="raw_log10">TF thô (count) · IDF = log10(N / df)</option>
              <option value="norm_log2">TF chuẩn hóa (count/len) · IDF = log2(N / df)</option>
              <option value="log_log10">Log-TF (1 + log10(tf)) · IDF = log10(N / df)</option>
            </select>
          </div>
        </div>
        <button class="btn btn-primary" id="tfRunBtn">Tính TF-IDF & Xếp hạng</button>
        <div class="lab-output" id="tfOut"></div>
      </div>
    `;

    function tok(s) {
      return s.toLowerCase().trim().split(/\s+/).filter(Boolean);
    }

    function run() {
      const docs = el.querySelector("#tfDocs").value.split("\n").map((s) => s.trim()).filter(Boolean);
      const qTokens = tok(el.querySelector("#tfQuery").value);
      const mode = el.querySelector("#tfMode").value;
      const N = docs.length || 1;
      const docToks = docs.map(tok);
      const vocab = Array.from(new Set([...docToks.flat(), ...qTokens])).sort();

      const df = {};
      vocab.forEach((w) => {
        df[w] = docToks.filter((dt) => dt.includes(w)).length;
      });

      const idf = {};
      vocab.forEach((w) => {
        if (!df[w]) idf[w] = 0;
        else if (mode === "norm_log2") idf[w] = Math.log2(N / df[w]);
        else idf[w] = Math.log10(N / df[w]);
      });

      function tfVal(tokens, w) {
        const c = tokens.filter((t) => t === w).length;
        if (!c) return 0;
        if (mode === "norm_log2") return c / tokens.length;
        if (mode === "log_log10") return 1 + Math.log10(c);
        return c;
      }

      const vecs = docToks.map((dt) => vocab.map((w) => tfVal(dt, w) * idf[w]));
      const qVec = vocab.map((w) => tfVal(qTokens, w) * idf[w]);

      function norm(v) { return Math.sqrt(v.reduce((s, x) => s + x * x, 0)); }
      const qNorm = norm(qVec);
      const results = docs.map((d, i) => {
        const dot = vecs[i].reduce((s, x, j) => s + x * qVec[j], 0);
        const dn = norm(vecs[i]);
        const cos = dn && qNorm ? dot / (dn * qNorm) : 0;
        return { idx: i + 1, text: d, dot, dn, cos };
      }).sort((a, b) => b.cos - a.cos);

      const out = el.querySelector("#tfOut");
      out.innerHTML = `
        <p><strong>Số tài liệu $N = ${N}$, Kích thước từ vựng $|V| = ${vocab.length}$</strong></p>
        <div class="block-table-wrap">
          <table class="data-table">
            <thead><tr><th>Từ (Term)</th><th>df</th><th>IDF</th>${docs.map((_, i) => `<th>D${i + 1}</th>`).join("")}<th>Query</th></tr></thead>
            <tbody>
              ${vocab
                .map(
                  (w, wi) =>
                    `<tr><td><code>${window.StudyMD.escapeHtml(w)}</code></td><td>${df[w]}</td><td>${fmt(idf[w], 3)}</td>${vecs
                      .map((v) => `<td>${fmt(v[wi], 3)}</td>`)
                      .join("")}<td><strong>${fmt(qVec[wi], 3)}</strong></td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <p><strong>Kết quả xếp hạng Cosine Similarity (cao → thấp):</strong></p>
        <ol>
          ${results
            .map(
              (r) =>
                `<li><strong>D${r.idx}</strong> (<em>"${window.StudyMD.escapeHtml(r.text)}"</em>): $\\text{dot} = ${fmt(r.dot, 4)}$, $\\|D_${r.idx}\\| = ${fmt(r.dn, 4)}$, $\\|Q\\| = ${fmt(qNorm, 4)}$ $\\Rightarrow$ <strong>Cosine = ${fmt(r.cos, 4)}</strong></li>`
            )
            .join("")}
        </ol>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#tfRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 4: NLP Bigram Language Model + Laplace + Perplexity ---- */
  function renderNgram(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">NLP · Mô hình ngôn ngữ N-gram</div>
        <h3 style="margin:4px 0 6px;">Bigram (Thô & Làm trơn Laplace) + Perplexity</h3>
        <div class="lab-form-grid">
          <div class="field-group" style="grid-column:1 / -1;">
            <label>Corpus huấn luyện (mỗi dòng 1 câu, tự thêm &lt;s&gt; và &lt;/s&gt;)</label>
            <textarea id="ngCorpus" rows="4">em yêu học NLP
anh học NLP rất vui
em học rất chăm
anh yêu NLP</textarea>
          </div>
          <div class="field-group">
            <label>Câu kiểm tra (Test sentence)</label>
            <input id="ngTest" value="anh chăm học" />
          </div>
          <div class="field-group">
            <label>Tùy chọn |V| (mặc định: từ vựng gồm &lt;/s&gt;, không gồm &lt;s&gt;)</label>
            <select id="ngVMode">
              <option value="no_s">Chuẩn đề cương: V gồm &lt;/s&gt; (bỏ &lt;s&gt;)</option>
              <option value="with_s">V gồm cả &lt;s&gt; và &lt;/s&gt;</option>
            </select>
          </div>
        </div>
        <button class="btn btn-primary" id="ngRunBtn">Tính xác suất & Perplexity</button>
        <div class="lab-output" id="ngOut"></div>
      </div>
    `;

    function run() {
      const sents = el.querySelector("#ngCorpus").value.split("\n").map((s) => s.trim()).filter(Boolean);
      const testWords = el.querySelector("#ngTest").value.trim().split(/\s+/).filter(Boolean);
      const vMode = el.querySelector("#ngVMode").value;

      const uni = {};
      const bi = {};
      const vocabSet = new Set();

      sents.forEach((s) => {
        const toks = ["<s>", ...s.split(/\s+/).filter(Boolean), "</s>"];
        toks.forEach((t, i) => {
          uni[t] = (uni[t] || 0) + 1;
          if (vMode === "with_s" || t !== "<s>") vocabSet.add(t);
          if (i > 0) {
            const key = `${toks[i - 1]}|${t}`;
            bi[key] = (bi[key] || 0) + 1;
          }
        });
      });

      const V = vocabSet.size;
      const testSeq = ["<s>", ...testWords, "</s>"];
      let pRaw = 1, pLap = 1;
      const rows = [];

      for (let i = 1; i < testSeq.length; i++) {
        const prev = testSeq[i - 1];
        const curr = testSeq[i];
        const cBi = bi[`${prev}|${curr}`] || 0;
        const cPrev = uni[prev] || 0;
        const pr = cPrev ? cBi / cPrev : 0;
        const pl = (cBi + 1) / (cPrev + V);
        pRaw *= pr;
        pLap *= pl;
        rows.push({ prev, curr, cBi, cPrev, pr, pl });
      }

      const N_with_eos = testSeq.length - 1; // includes </s>
      const ppWithEos = pLap > 0 ? Math.pow(pLap, -1 / N_with_eos) : Infinity;

      const out = el.querySelector("#ngOut");
      out.innerHTML = `
        <p><strong>Kích thước từ vựng $|V| = ${V}$</strong> (${Array.from(vocabSet).map((w) => `<code>${window.StudyMD.escapeHtml(w)}</code>`).join(", ")})</p>
        <div class="block-table-wrap">
          <table class="data-table">
            <thead><tr><th>Bigram $(w_{i-1}, w_i)$</th><th>$C(w_{i-1}, w_i)$</th><th>$C(w_{i-1})$</th><th>$P_{thô}$</th><th>$P_{Laplace} = \\frac{C+1}{C(w_{i-1})+|V|}$</th></tr></thead>
            <tbody>
              ${rows
                .map(
                  (r) =>
                    `<tr><td><code>${window.StudyMD.escapeHtml(r.prev)}</code> → <code>${window.StudyMD.escapeHtml(r.curr)}</code></td><td>${r.cBi}</td><td>${r.cPrev}</td><td>${r.cBi}/${r.cPrev} = ${fmt(r.pr, 4)}</td><td>${r.cBi + 1}/${r.cPrev + V} = <strong>${fmt(r.pl, 4)}</strong></td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>Xác suất câu (Bigram thô):</strong> $P_{thô} = ${pRaw === 0 ? "0" : pRaw.toExponential(4)}$ ${pRaw === 0 ? "(gặp vấn đề xác suất bằng 0 — Zero Probability!)" : ""}</li>
          <li><strong>Xác suất câu (Laplace):</strong> $P_{Laplace} = ${pLap.toExponential(4)}$</li>
          <li><strong>Perplexity ($N = ${N_with_eos}$ tính cả <code>&lt;/s&gt;</code>):</strong> $PP = P^{-1/${N_with_eos}} = \\mathbf{${fmt(ppWithEos, 4)}}$</li>
        </ul>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#ngRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 5: Naive Bayes Sentiment (Laplace) ---- */
  function renderNB(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">NLP · Phân tích quan điểm</div>
        <h3 style="margin:4px 0 6px;">Phân loại văn bản Multinomial Naive Bayes (Laplace)</h3>
        <div class="lab-form-grid">
          <div class="field-group">
            <label>Tài liệu lớp Positive (mỗi dòng 1 câu)</label>
            <textarea id="nbPos" rows="3">good quality product
great value and quality</textarea>
          </div>
          <div class="field-group">
            <label>Tài liệu lớp Negative (mỗi dòng 1 câu)</label>
            <textarea id="nbNeg" rows="3">bad product poor value
very poor quality</textarea>
          </div>
          <div class="field-group" style="grid-column:1 / -1;">
            <label>Câu kiểm tra (Test sentence)</label>
            <input id="nbTest" value="great quality product" />
          </div>
        </div>
        <button class="btn btn-primary" id="nbRunBtn">Phân loại từng bước</button>
        <div class="lab-output" id="nbOut"></div>
      </div>
    `;

    function run() {
      const posDocs = el.querySelector("#nbPos").value.split("\n").map((s) => s.trim()).filter(Boolean);
      const negDocs = el.querySelector("#nbNeg").value.split("\n").map((s) => s.trim()).filter(Boolean);
      const testToks = el.querySelector("#nbTest").value.toLowerCase().trim().split(/\s+/).filter(Boolean);

      const tok = (s) => s.toLowerCase().split(/\s+/).filter(Boolean);
      const posWords = posDocs.flatMap(tok);
      const negWords = negDocs.flatMap(tok);
      const vocab = Array.from(new Set([...posWords, ...negWords]));
      const V = vocab.length;
      const totalDocs = posDocs.length + negDocs.length || 1;
      const pPosPrior = posDocs.length / totalDocs;
      const pNegPrior = negDocs.length / totalDocs;

      const countIn = (arr, w) => arr.filter((x) => x === w).length;
      let scorePos = pPosPrior;
      let scoreNeg = pNegPrior;
      const detailRows = testToks.map((w) => {
        const cp = countIn(posWords, w);
        const cn = countIn(negWords, w);
        const lp = (cp + 1) / (posWords.length + V);
        const ln = (cn + 1) / (negWords.length + V);
        scorePos *= lp;
        scoreNeg *= ln;
        return { w, cp, cn, lp, ln };
      });

      const pred = scorePos >= scoreNeg ? "Positive" : "Negative";
      const out = el.querySelector("#nbOut");
      out.innerHTML = `
        <p><strong>Thống kê tập huấn luyện:</strong> $|V| = ${V}$, tổng từ Positive $= ${posWords.length}$, tổng từ Negative $= ${negWords.length}$, $P(Pos) = ${posDocs.length}/${totalDocs} = ${fmt(pPosPrior, 3)}$, $P(Neg) = ${negDocs.length}/${totalDocs} = ${fmt(pNegPrior, 3)}$.</p>
        <div class="block-table-wrap">
          <table class="data-table">
            <thead><tr><th>Từ $w$</th><th>$P(w \\mid Pos) = \\frac{C(w,Pos)+1}{${posWords.length}+${V}}$</th><th>$P(w \\mid Neg) = \\frac{C(w,Neg)+1}{${negWords.length}+${V}}$</th></tr></thead>
            <tbody>
              ${detailRows
                .map(
                  (r) =>
                    `<tr><td><code>${window.StudyMD.escapeHtml(r.w)}</code></td><td>${r.cp + 1}/${posWords.length + V} = ${fmt(r.lp, 4)}</td><td>${r.cn + 1}/${negWords.length + V} = ${fmt(r.ln, 4)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <ul>
          <li>$P(Pos \\mid d) \\propto ${scorePos.toExponential(4)}$ (log10: ${fmt(Math.log10(scorePos), 4)})</li>
          <li>$P(Neg \\mid d) \\propto ${scoreNeg.toExponential(4)}$ (log10: ${fmt(Math.log10(scoreNeg), 4)})</li>
          <li><strong>Kết luận dự đoán: <span style="color:var(--accent);">${pred}</span></strong></li>
        </ul>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#nbRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 6: Time Series (Interpolation, SMA, EMA, Differencing, Error Metrics) ---- */
  function renderTS(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Phân tích dữ liệu chuỗi thời gian</div>
        <h3 style="margin:4px 0 6px;">Nội suy tuyến tính, Làm mịn SMA / EMA, Sai phân & Đánh giá dự báo</h3>
        <div class="lab-form-grid">
          <div class="field-group" style="grid-column:1 / -1;">
            <label>Chuỗi thời gian $Y_t$ (dùng ? cho điểm bị thiếu)</label>
            <input id="tsSeries" value="10, 12, ?, 18, 20, 22, 25" />
          </div>
          <div class="field-group">
            <label>Cửa sổ SMA ($k$)</label>
            <input id="tsK" type="number" min="2" max="10" value="3" />
          </div>
          <div class="field-group">
            <label>Hệ số làm mịn EMA ($\\alpha \\in (0,1)$)</label>
            <input id="tsAlpha" type="number" step="0.05" min="0.05" max="0.95" value="0.5" />
          </div>
        </div>
        <button class="btn btn-primary" id="tsRunBtn">Xử lý chuỗi từng bước</button>
        <div class="lab-output" id="tsOut"></div>
      </div>
    `;

    function run() {
      const raw = parseNums(el.querySelector("#tsSeries").value);
      const k = Math.max(2, Number(el.querySelector("#tsK").value) || 3);
      const alpha = Math.min(0.99, Math.max(0.01, Number(el.querySelector("#tsAlpha").value) || 0.5));

      // Linear interpolation for missing points
      const filled = raw.slice();
      for (let i = 0; i < filled.length; i++) {
        if (filled[i] === null) {
          let a = i - 1;
          while (a >= 0 && filled[a] === null) a--;
          let b = i + 1;
          while (b < filled.length && filled[b] === null) b++;
          if (a >= 0 && b < filled.length) {
            filled[i] = filled[a] + ((i - a) / (b - a)) * (filled[b] - filled[a]);
          } else if (a >= 0) filled[i] = filled[a];
          else if (b < filled.length) filled[i] = filled[b];
          else filled[i] = 0;
        }
      }

      const sma = filled.map((_, i) => {
        if (i < k - 1) return null;
        let s = 0;
        for (let j = i - k + 1; j <= i; j++) s += filled[j];
        return s / k;
      });

      const ema = [];
      filled.forEach((v, i) => {
        if (i === 0) ema.push(v);
        else ema.push(alpha * v + (1 - alpha) * ema[i - 1]);
      });

      const diff1 = filled.map((v, i) => (i === 0 ? null : v - filled[i - 1]));

      // Evaluate EMA(t-1) as 1-step-ahead forecast on t>=1
      let ae = 0, se = 0, ape = 0, cnt = 0;
      for (let i = 1; i < filled.length; i++) {
        const err = filled[i] - ema[i - 1];
        ae += Math.abs(err);
        se += err * err;
        if (filled[i] !== 0) ape += Math.abs(err / filled[i]);
        cnt++;
      }

      const out = el.querySelector("#tsOut");
      out.innerHTML = `
        <div class="block-table-wrap" style="margin-top:0;">
          <table class="data-table">
            <thead><tr><th>$t$</th><th>$Y_t$ gốc</th><th>Sau nội suy</th><th>$\\text{SMA}(${k})$</th><th>$\\text{EMA}(\\alpha=${alpha})$</th><th>Sai phân $\\Delta Y_t$</th></tr></thead>
            <tbody>
              ${filled
                .map(
                  (v, i) =>
                    `<tr><td>${i + 1}</td><td>${raw[i] === null ? "<em>thiếu (?)</em>" : raw[i]}</td><td><strong>${fmt(v, 2)}</strong></td><td>${sma[i] === null ? "—" : fmt(sma[i], 3)}</td><td>${fmt(ema[i], 3)}</td><td>${diff1[i] === null ? "—" : fmt(diff1[i], 2)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <p><strong>Đánh giá nếu dùng $\\text{EMA}_{t-1}$ dự báo 1 bước ($\\hat{Y}_t = \\text{EMA}_{t-1}$):</strong>
        $\\text{MAE} = ${fmt(ae / (cnt || 1), 3)}$, $\\text{MSE} = ${fmt(se / (cnt || 1), 3)}$, $\\text{RMSE} = ${fmt(Math.sqrt(se / (cnt || 1)), 3)}$, $\\text{MAPE} = ${fmt((ape / (cnt || 1)) * 100, 2)}\\%$</p>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#tsRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 7: MMDS (LSH S-Curve, Bloom Filter, Association Rules) ---- */
  function renderMMDS(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Khai phá dữ liệu lớn · MMDS</div>
        <h3 style="margin:4px 0 6px;">LSH S-Curve, Bloom Filter & Luật kết hợp (Support / Confidence / Lift)</h3>
        <div class="two-col-tips">
          <div>
            <strong>A. LSH Banding ($p = 1 - (1 - s^r)^b$)</strong>
            <div class="lab-form-grid" style="grid-template-columns:1fr 1fr 1fr;">
              <div class="field-group"><label>Bands $b$</label><input id="lshB" type="number" value="20" min="1"/></div>
              <div class="field-group"><label>Rows $r$</label><input id="lshR" type="number" value="5" min="1"/></div>
              <div class="field-group"><label>Jaccard $s$</label><input id="lshS" type="number" step="0.05" value="0.6" min="0" max="1"/></div>
            </div>
            <strong>B. Bloom Filter ($n$ bits, $m$ phần tử, $k$ hàm băm)</strong>
            <div class="lab-form-grid" style="grid-template-columns:1fr 1fr 1fr;">
              <div class="field-group"><label>Bits $n$</label><input id="bfN" type="number" value="8000" min="1"/></div>
              <div class="field-group"><label>Items $m$</label><input id="bfM" type="number" value="1000" min="1"/></div>
              <div class="field-group"><label>Hashes $k$</label><input id="bfK" type="number" value="5" min="1"/></div>
            </div>
          </div>
          <div>
            <strong>C. Luật kết hợp $A \\to B$</strong>
            <div class="lab-form-grid" style="grid-template-columns:1fr 1fr;">
              <div class="field-group"><label>Tổng giao dịch $N$</label><input id="arN" type="number" value="100" min="1"/></div>
              <div class="field-group"><label>Số giỏ chứa $A$</label><input id="arA" type="number" value="40" min="0"/></div>
              <div class="field-group"><label>Số giỏ chứa $B$</label><input id="arB" type="number" value="50" min="0"/></div>
              <div class="field-group"><label>Số giỏ chứa $A \\cup B$</label><input id="arAB" type="number" value="30" min="0"/></div>
            </div>
          </div>
        </div>
        <button class="btn btn-primary" id="mmdsRunBtn">Tính đồng thời cả 3 bộ công thức</button>
        <div class="lab-output" id="mmdsOut"></div>
      </div>
    `;

    function run() {
      const b = Math.max(1, Number(el.querySelector("#lshB").value));
      const r = Math.max(1, Number(el.querySelector("#lshR").value));
      const s = Math.min(1, Math.max(0, Number(el.querySelector("#lshS").value)));
      const prob = 1 - Math.pow(1 - Math.pow(s, r), b);
      const thresh = Math.pow(1 / b, 1 / r);

      const n = Math.max(1, Number(el.querySelector("#bfN").value));
      const m = Math.max(1, Number(el.querySelector("#bfM").value));
      const k = Math.max(1, Number(el.querySelector("#bfK").value));
      const fp = Math.pow(1 - Math.exp((-k * m) / n), k);
      const kOpt = (n / m) * Math.LN2;

      const N = Math.max(1, Number(el.querySelector("#arN").value));
      const cA = Number(el.querySelector("#arA").value);
      const cB = Number(el.querySelector("#arB").value);
      const cAB = Number(el.querySelector("#arAB").value);
      const sup = cAB / N;
      const conf = cA ? cAB / cA : 0;
      const supB = cB / N;
      const lift = supB ? conf / supB : 0;
      const interest = conf - supB;

      const out = el.querySelector("#mmdsOut");
      out.innerHTML = `
        <ul>
          <li><strong>LSH S-Curve ($n_{sig} = b \\cdot r = ${b * r}$):</strong> Xác suất trở thành cặp ứng viên tại $s = ${s}$ là $p = 1 - (1 - ${s}^{${r}})^{${b}} = \\mathbf{${fmt(prob, 4)}}$. Ngưỡng chuyển tiếp $t \\approx (1/${b})^{1/${r}} = \\mathbf{${fmt(thresh, 4)}}$.</li>
          <li><strong>Bloom Filter:</strong> Tỉ lệ dương tính giả $P_{FP} \\approx (1 - e^{-${k}\\cdot${m}/${n}})^{${k}} = \\mathbf{${fmt(fp, 5)}}$ (${fmt(fp * 100, 3)}%). Số hàm băm tối ưu $k^* = \\frac{n}{m}\\ln 2 \\approx \\mathbf{${fmt(kOpt, 2)}}$.</li>
          <li><strong>Luật kết hợp $A \\to B$:</strong> $\\text{Support} = ${fmt(sup, 4)}$, $\\text{Confidence} = ${fmt(conf, 4)}$, $\\text{Lift} = \\mathbf{${fmt(lift, 4)}}$ (${lift > 1 ? "tương quan dương" : lift < 1 ? "tương quan âm" : "độc lập"}), $\\text{Interest} = \\text{Conf} - P(B) = ${fmt(interest, 4)}$.</li>
        </ul>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#mmdsRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 8: PageRank Power Iteration ---- */
  function renderPageRank(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="chapter-num">Khai phá dữ liệu lớn & Truy xuất thông tin</div>
        <h3 style="margin:4px 0 6px;">Mô phỏng PageRank từng bước (có Taxation / Teleportation $\\beta$)</h3>
        <div class="lab-form-grid">
          <div class="field-group" style="grid-column:1 / -1;">
            <label>Danh sách cạnh có hướng (cách nhau dấu phẩy, VD ví dụ Yahoo/Amazon/M'soft trong MMDS)</label>
            <input id="prEdges" value="y->y, y->a, a->y, a->m, m->a" />
          </div>
          <div class="field-group">
            <label>Hệ số Taxation $\\beta$ (mặc định 0.85; nhập 1 để tắt Taxation)</label>
            <input id="prBeta" type="number" step="0.05" min="0.1" max="1" value="0.85" />
          </div>
          <div class="field-group">
            <label>Số vòng lặp</label>
            <input id="prIter" type="number" min="1" max="12" value="5" />
          </div>
        </div>
        <button class="btn btn-primary" id="prRunBtn">Chạy Power Iteration</button>
        <div class="lab-output" id="prOut"></div>
      </div>
    `;

    function run() {
      const pairs = el.querySelector("#prEdges").value
        .split(/[,;\n]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((p) => p.split("->").map((x) => x.trim()))
        .filter((a) => a.length === 2 && a[0] && a[1]);
      const beta = Math.min(1, Math.max(0.05, Number(el.querySelector("#prBeta").value) || 0.85));
      const iters = Math.min(15, Math.max(1, Number(el.querySelector("#prIter").value) || 5));

      const nodes = Array.from(new Set(pairs.flat()));
      const n = nodes.length;
      if (!n) return;
      const outMap = {};
      nodes.forEach((u) => (outMap[u] = []));
      pairs.forEach(([u, v]) => outMap[u].push(v));

      const deadEnds = nodes.filter((u) => outMap[u].length === 0);
      let r = {};
      nodes.forEach((u) => (r[u] = 1 / n));
      const history = [{ step: 0, vec: Object.assign({}, r) }];

      for (let t = 1; t <= iters; t++) {
        const next = {};
        nodes.forEach((u) => (next[u] = (1 - beta) / n));
        // Distribute dead-end rank uniformly if beta < 1 (or standard taxation)
        let deadMass = 0;
        nodes.forEach((u) => {
          const deg = outMap[u].length;
          if (deg === 0) deadMass += r[u];
          else {
            outMap[u].forEach((v) => {
              next[v] += (beta * r[u]) / deg;
            });
          }
        });
        if (deadMass > 0) {
          nodes.forEach((u) => (next[u] += (beta * deadMass) / n));
        }
        r = next;
        history.push({ step: t, vec: Object.assign({}, r) });
      }

      const out = el.querySelector("#prOut");
      out.innerHTML = `
        <p><strong>Số đỉnh $n = ${n}$</strong> (${nodes.join(", ")}) · Công thức: $r^{(t)} = \\beta M r^{(t-1)} + \\frac{1-\\beta}{n}\\mathbf{1}$ với $\\beta = ${beta}$.</p>
        ${deadEnds.length ? `<p style="color:var(--warning);"><strong>Phát hiện Dead End:</strong> ${deadEnds.join(", ")} (đã tự động phân bổ đều điểm rò rỉ).</p>` : ""}
        <div class="block-table-wrap">
          <table class="data-table">
            <thead><tr><th>Vòng lặp</th>${nodes.map((u) => `<th>PR(${window.StudyMD.escapeHtml(u)})</th>`).join("")}<th>Tổng</th></tr></thead>
            <tbody>
              ${history
                .map((h) => {
                  const sum = nodes.reduce((s, u) => s + h.vec[u], 0);
                  return `<tr><td><strong>$r^{(${h.step})}$</strong></td>${nodes.map((u) => `<td>${fmt(h.vec[u], 4)}</td>`).join("")}<td>${fmt(sum, 3)}</td></tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#prRunBtn").addEventListener("click", run);
    run();
  }

  /* ---- Tool 9: Deep Learning (CNN Output/Params & Softmax Temperature/CE) ---- */
  function renderDL(el) {
    el.innerHTML = `
      <div class="lab-card" style="margin-bottom:18px;">
        <div class="chapter-num">Học sâu · CNN & Inception 1×1</div>
        <h3 style="margin:4px 0 6px;">A. Tính Output Shape, Số tham số Conv2D & Tiết kiệm bằng Bottleneck 1×1</h3>
        <div class="lab-form-grid">
          <div class="field-group"><label>H (chiều cao ảnh)</label><input id="dlH" type="number" min="1" value="28" /></div>
          <div class="field-group"><label>W (chiều rộng ảnh)</label><input id="dlW" type="number" min="1" value="28" /></div>
          <div class="field-group"><label>C_in (kênh vào)</label><input id="dlCin" type="number" min="1" value="192" /></div>
          <div class="field-group"><label>C_out (số filter)</label><input id="dlCout" type="number" min="1" value="32" /></div>
          <div class="field-group"><label>Kernel k (k×k)</label><input id="dlK" type="number" min="1" value="5" /></div>
          <div class="field-group"><label>Padding p (PyTorch mỗi bên)</label><input id="dlP" type="number" min="0" value="2" /></div>
          <div class="field-group"><label>Stride s</label><input id="dlS" type="number" min="1" value="1" /></div>
          <div class="field-group"><label>C_mid (1×1 bottleneck, 0=bỏ)</label><input id="dlCmid" type="number" min="0" value="16" /></div>
        </div>
        <button class="btn btn-primary" id="dlCnnRunBtn">Tính Conv2D</button>
        <div class="lab-output" id="dlCnnOut"></div>
      </div>

      <div class="lab-card">
        <div class="chapter-num">Học sâu · Phân loại đa lớp</div>
        <h3 style="margin:4px 0 6px;">B. Softmax (có Temperature τ), Cross-Entropy & Gradient theo Logit</h3>
        <div class="lab-form-grid">
          <div class="field-group"><label>Vector logits (cách bởi dấu phẩy)</label><input id="dlLogits" value="2, 1, 0" /></div>
          <div class="field-group"><label>Temperature τ (&gt; 0)</label><input id="dlTau" type="number" step="0.1" min="0.05" value="1" /></div>
          <div class="field-group"><label>Chỉ số lớp thật (bắt đầu từ 0)</label><input id="dlTarget" type="number" min="0" value="0" /></div>
        </div>
        <button class="btn btn-primary" id="dlSmRunBtn">Tính Softmax & CE</button>
        <div class="lab-output" id="dlSmOut"></div>
      </div>
    `;

    function runCnn() {
      const H = Math.max(1, Number(el.querySelector("#dlH").value) || 1);
      const W = Math.max(1, Number(el.querySelector("#dlW").value) || 1);
      const Cin = Math.max(1, Number(el.querySelector("#dlCin").value) || 1);
      const Cout = Math.max(1, Number(el.querySelector("#dlCout").value) || 1);
      const k = Math.max(1, Number(el.querySelector("#dlK").value) || 1);
      const p = Math.max(0, Number(el.querySelector("#dlP").value) || 0);
      const s = Math.max(1, Number(el.querySelector("#dlS").value) || 1);
      const Cmid = Math.max(0, Number(el.querySelector("#dlCmid").value) || 0);

      const Hout = Math.floor((H + 2 * p - k) / s) + 1;
      const Wout = Math.floor((W + 2 * p - k) / s) + 1;
      const directNoBias = Cin * Cout * k * k;
      const directBias = Cout * (Cin * k * k + 1);

      let bottleHtml = "";
      if (Cmid > 0) {
        const b1 = Cmid * (Cin + 1);
        const b2 = Cout * (Cmid * k * k + 1);
        const tot = b1 + b2;
        const ratio = directBias / (tot || 1);
        bottleHtml = `
          <p><strong>Nhánh có Bottleneck 1×1 ($${Cin} \\to ${Cmid} \\to ${Cout}$):</strong></p>
          <ul>
            <li>Conv 1×1: $${Cmid}(${Cin} + 1) = ${b1.toLocaleString("en-US")}$ tham số</li>
            <li>Conv ${k}×${k}: $${Cout}(${Cmid}\\cdot ${k}^2 + 1) = ${b2.toLocaleString("en-US")}$ tham số</li>
            <li>Tổng = <strong>${tot.toLocaleString("en-US")}</strong> tham số (tiết kiệm <strong>${fmt(ratio, 2)}×</strong> so với trực tiếp ${directBias.toLocaleString("en-US")}!)</li>
          </ul>
        `;
      }

      const out = el.querySelector("#dlCnnOut");
      out.innerHTML = `
        <p><strong>1. Kích thước đầu ra $(C_{\\text{out}}, H_{\\text{out}}, W_{\\text{out}})$:</strong></p>
        $$H_{\\text{out}} = \\left\\lfloor\\frac{${H} + 2\\cdot ${p} - ${k}}{${s}}\\right\\rfloor + 1 = \\mathbf{${Hout}}, \\qquad W_{\\text{out}} = \\mathbf{${Wout}} \\implies (${Cout},\\; ${Hout},\\; ${Wout})$$
        <p><strong>2. Số tham số Conv ${k}×${k} trực tiếp:</strong> Không bias: <strong>${directNoBias.toLocaleString("en-US")}</strong> · Có bias: $${Cout}(${Cin}\\cdot ${k}^2 + 1) = \\mathbf{${directBias.toLocaleString("en-US")}}$</p>
        ${bottleHtml}
      `;
      window.StudyMD.renderMath(out);
    }

    function runSm() {
      const logits = parseNums(el.querySelector("#dlLogits").value).filter((x) => x !== null && !isNaN(x));
      if (!logits.length) return;
      const tau = Math.max(0.05, Number(el.querySelector("#dlTau").value) || 1);
      const tgt = Math.min(logits.length - 1, Math.max(0, Math.floor(Number(el.querySelector("#dlTarget").value) || 0)));
      const maxL = Math.max(...logits);
      const shifted = logits.map((v) => (v - maxL) / tau);
      const exps = shifted.map((v) => Math.exp(v));
      const Z = exps.reduce((a, b) => a + b, 0);
      const probs = exps.map((e) => e / Z);
      const ce = -Math.log(Math.max(probs[tgt], 1e-12));
      const grads = probs.map((p, i) => (p - (i === tgt ? 1 : 0)) / tau);

      const out = el.querySelector("#dlSmOut");
      out.innerHTML = `
        <p><strong>Trừ $m = \\max o = ${fmt(maxL, 3)}$ và chia $\\tau = ${fmt(tau, 3)}$:</strong></p>
        <div class="block-table-wrap">
          <table class="data-table">
            <thead><tr><th>Lớp</th><th>Logit $o_i$</th><th>$(o_i - m)/\\tau$</th><th>$e^{(o_i-m)/\\tau}$</th><th>Softmax $\\hat{y}_i$</th><th>Grad $\\frac{\\partial L}{\\partial o_i}$</th></tr></thead>
            <tbody>
              ${logits
                .map(
                  (v, i) =>
                    `<tr${i === tgt ? ' style="font-weight:700;"' : ""}><td>${i}${i === tgt ? " ★" : ""}</td><td>${fmt(v, 3)}</td><td>${fmt(shifted[i], 4)}</td><td>${fmt(exps[i], 4)}</td><td>${fmt(probs[i], 4)}</td><td>${fmt(grads[i], 4)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        $$L = -\\ln(${fmt(probs[tgt], 4)}) = \\mathbf{${fmt(ce, 4)}}, \\qquad \\sum \\hat{y}_i = ${fmt(probs.reduce((a, b) => a + b, 0), 4)}, \\qquad \\sum \\frac{\\partial L}{\\partial o_i} = ${fmt(grads.reduce((a, b) => a + b, 0), 4)}$$
      `;
      window.StudyMD.renderMath(out);
    }

    el.querySelector("#dlCnnRunBtn").addEventListener("click", runCnn);
    el.querySelector("#dlSmRunBtn").addEventListener("click", runSm);
    runCnn();
    runSm();
  }

  const TOOL_FORMULAS = {
    cf: {
      title: "Công thức Pearson, Cosine & Dự đoán User-based CF",
      items: [
        {
          name: "Độ tương đồng Pearson",
          latex: "\\text{sim}_P(u,v) = \\frac{\\sum_{i \\in I_{uv}} (r_{ui} - \\bar{r}_{u,co})(r_{vi} - \\bar{r}_{v,co})}{\\sqrt{\\sum_{i \\in I_{uv}} (r_{ui} - \\bar{r}_{u,co})^2}\\sqrt{\\sum_{i \\in I_{uv}} (r_{vi} - \\bar{r}_{v,co})^2}}",
          note: "Khử thiên lệch thang chấm khắt khe/dễ dãi của từng người dùng."
        },
        {
          name: "Độ tương đồng Cosine (trên tập đồng đánh giá)",
          latex: "\\text{sim}_C(u,v) = \\frac{\\sum_{i \\in I_{uv}} r_{ui}\\, r_{vi}}{\\sqrt{\\sum_{i \\in I_{uv}} r_{ui}^2}\\sqrt{\\sum_{i \\in I_{uv}} r_{vi}^2}}",
          note: "Đo góc giữa hai vector rating trên các item cả hai cùng đánh giá."
        },
        {
          name: "Dự đoán Rating (Mean-centered User-CF)",
          latex: "\\hat{r}_{ui} = \\bar{r}_u + \\frac{\\sum_{v \\in N(u)} \\text{sim}(u,v)(r_{vi} - \\bar{r}_v)}{\\sum_{v \\in N(u)} |\\text{sim}(u,v)|}",
          note: "Phòng lab minh họa với 1 neighbor $v$ nên $N(u) = \\{v\\}$.",
          span: true
        }
      ],
      legend: [
        "$I_{uv}$: tập các item cả user $u$ và $v$ đều đã đánh giá",
        "$\\bar{r}_{u,co},\\,\\bar{r}_{v,co}$: trung bình rating trên tập đồng đánh giá $I_{uv}$",
        "$\\bar{r}_u,\\,\\bar{r}_v$: trung bình trên toàn bộ item đã đánh giá của mỗi user",
        "$r_{vi}$: điểm thực tế neighbor $v$ chấm cho item $i$"
      ]
    },
    metrics: {
      title: "Công thức Đánh giá Xếp hạng Top-K (Precision, Recall, F1, AP, nDCG)",
      items: [
        {
          name: "Precision@K, Recall@K & F1-score",
          latex: "P@K = \\frac{|\\text{Rel} \\cap \\text{Top}_K|}{K}, \\quad R@K = \\frac{|\\text{Rel} \\cap \\text{Top}_K|}{|\\text{Rel}|}, \\quad F_1 = \\frac{2\\,P\\,R}{P + R}",
          note: "Đếm mọi vị trí có mức liên quan $rel_i > 0$ là 1 hit."
        },
        {
          name: "Average Precision (AP)",
          latex: "\\text{AP} = \\frac{1}{|\\text{Rel}|} \\sum_{k=1}^{K} P@k \\cdot \\mathbb{1}[rel_k > 0]",
          note: "Chỉ cộng $P@k$ tại các hạng liên quan, rồi chia tổng số item đúng thực tế."
        },
        {
          name: "DCG@K (dạng tuyến tính & dạng mũ)",
          latex: "\\text{DCG}@K = \\sum_{i=1}^{K} \\frac{rel_i}{\\log_2(i+1)}, \\qquad \\text{DCG}_{\\text{exp}}@K = \\sum_{i=1}^{K} \\frac{2^{rel_i}-1}{\\log_2(i+1)}",
          note: "Dạng mũ nhấn mạnh sự khác biệt giữa item rất liên quan và ít liên quan."
        },
        {
          name: "nDCG@K (chuẩn hóa theo xếp hạng lý tưởng)",
          latex: "\\text{nDCG}@K = \\frac{\\text{DCG}@K}{\\text{IDCG}@K}",
          note: "$\\text{IDCG}@K$ là DCG tính sau khi sắp xếp lại vector $rel$ giảm dần."
        }
      ],
      legend: [
        "$K$: số lượng kết quả đầu danh sách Top-K",
        "$|\\text{Rel}|$: tổng số item đúng thực tế (Total Relevant)",
        "$rel_i$: điểm liên quan tại vị trí thứ $i$ ($i$ bắt đầu từ 1)",
        "$\\log_2(i+1)$: hệ số chiết khấu vị trí (hạng càng thấp chiết khấu càng lớn)"
      ]
    },
    tfidf: {
      title: "Công thức Trọng số TF-IDF & Xếp hạng Cosine",
      items: [
        {
          name: "Term Frequency (TF) theo 3 quy ước",
          latex: "\\text{tf}_{t,d} = \\begin{cases} c_{t,d} & (\\text{TF thô}) \\\\ c_{t,d} / |d| & (\\text{TF chuẩn hóa}) \\\\ 1 + \\log_{10}(c_{t,d}) & (\\text{Log-TF, } c_{t,d}>0) \\end{cases}",
          note: "Với $c_{t,d} = 0$ thì luôn gán $\\text{tf}_{t,d} = 0$."
        },
        {
          name: "Inverse Document Frequency (IDF) & Trọng số",
          latex: "\\text{idf}_t = \\log_b\\!\\left(\\frac{N}{\\text{df}_t}\\right), \\qquad w_{t,d} = \\text{tf}_{t,d} \\cdot \\text{idf}_t",
          note: "Dùng cơ số $b=10$ (hoặc $b=2$ ở chế độ TF chuẩn hóa)."
        },
        {
          name: "Cosine Similarity giữa Query $Q$ và Document $D$",
          latex: "\\cos(Q, D) = \\frac{Q \\cdot D}{\\|Q\\|\\,\\|D\\|} = \\frac{\\sum_{t \\in V} w_{t,Q}\\,w_{t,D}}{\\sqrt{\\sum_{t \\in V} w_{t,Q}^2}\\sqrt{\\sum_{t \\in V} w_{t,D}^2}}",
          note: "Xếp hạng tài liệu theo giá trị $\\cos(Q, D)$ từ cao xuống thấp.",
          span: true
        }
      ],
      legend: [
        "$N$: tổng số tài liệu trong tập dữ liệu",
        "$\\text{df}_t$: số tài liệu có chứa từ $t$",
        "$c_{t,d}$: số lần từ $t$ xuất hiện trong tài liệu $d$",
        "$|d|$: tổng số từ (token) của tài liệu $d$"
      ]
    },
    ngram: {
      title: "Công thức Mô hình Ngôn ngữ Bigram, Laplace & Perplexity",
      items: [
        {
          name: "Bigram thô (MLE)",
          latex: "P_{\\text{thô}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}",
          note: "Bị bằng $0$ ngay khi gặp cặp từ chưa từng xuất hiện trong corpus."
        },
        {
          name: "Làm trơn Laplace (Add-1 Smoothing)",
          latex: "P_{\\text{Laplace}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}",
          note: "Cộng $1$ vào tử và $|V|$ vào mẫu để loại bỏ xác suất $0$."
        },
        {
          name: "Xác suất câu & Perplexity",
          latex: "P(W) = \\prod_{i=1}^{N} P(w_i \\mid w_{i-1}), \\qquad \\text{PP}(W) = P(W)^{-1/N}",
          note: "Perplexity càng nhỏ thì mô hình ngôn ngữ dự đoán câu càng tốt.",
          span: true
        }
      ],
      legend: [
        "$C(w_{i-1}, w_i)$: số lần cặp từ liên tiếp xuất hiện trong corpus",
        "$C(w_{i-1})$: số lần từ đứng trước $w_{i-1}$ xuất hiện",
        "$|V|$: kích thước từ vựng (chuẩn đề cương gồm `</s>`, bỏ `<s>`)",
        "$N$: số bước chuyển bigram của câu kiểm tra (tính cả token kết thúc `</s>`)"
      ]
    },
    nb: {
      title: "Công thức Phân loại Văn bản Multinomial Naive Bayes (Laplace)",
      items: [
        {
          name: "Xác suất tiền nghiệm (Prior)",
          latex: "P(c) = \\frac{N_c}{N}",
          note: "Tỉ lệ số tài liệu thuộc lớp $c$ trên tổng số tài liệu huấn luyện."
        },
        {
          name: "Xác suất có điều kiện (Likelihood + Laplace)",
          latex: "P(w \\mid c) = \\frac{C(w, c) + 1}{L_c + |V|}",
          note: "Trong đó $L_c = \\sum_{w' \\in V} C(w', c)$ là tổng số từ trong lớp $c$."
        },
        {
          name: "Quy tắc quyết định MAP",
          latex: "\\hat{c} = \\arg\\max_{c \\in \\{\\text{Pos},\\text{Neg}\\}} \\left[ P(c) \\prod_{w \\in d} P(w \\mid c) \\right]",
          note: "Có thể lấy $\\log$ để biến tích thành tổng, tránh tràn số dưới (underflow).",
          span: true
        }
      ],
      legend: [
        "$N_c, N$: số tài liệu lớp $c$ và tổng số tài liệu huấn luyện",
        "$C(w, c)$: số lần từ $w$ xuất hiện trong toàn bộ tài liệu lớp $c$",
        "$L_c$: tổng số lượt từ (tokens) của lớp $c$",
        "$|V|$: số từ phân biệt trong từ vựng hợp của cả hai lớp"
      ]
    },
    ts: {
      title: "Công thức Nội suy, Làm mịn SMA / EMA, Sai phân & Sai số dự báo",
      items: [
        {
          name: "Nội suy tuyến tính (Linear Interpolation)",
          latex: "Y_t = Y_a + \\frac{t - a}{b - a}(Y_b - Y_a)",
          note: "Điền giá trị thiếu tại $t$ giữa hai điểm quan sát gần nhất $a < t < b$."
        },
        {
          name: "Trung bình trượt đơn giản (SMA) & Sai phân bậc 1",
          latex: "\\text{SMA}_t(k) = \\frac{1}{k}\\sum_{j=t-k+1}^{t} Y_j, \\qquad \\Delta Y_t = Y_t - Y_{t-1}",
          note: "Sai phân giúp khử xu thế tuyến tính để chuỗi tiến gần tính dừng."
        },
        {
          name: "Làm mịn mũ (EMA)",
          latex: "\\text{EMA}_1 = Y_1, \\qquad \\text{EMA}_t = \\alpha Y_t + (1 - \\alpha)\\text{EMA}_{t-1}",
          note: "Mẹo quy đổi từ cửa sổ $k$: $\\alpha = \\frac{2}{k+1}$. $\\alpha$ càng lớn càng bám sát $Y_t$."
        },
        {
          name: "Đánh giá dự báo 1 bước ($\\hat{Y}_t = \\text{EMA}_{t-1}$)",
          latex: "\\text{MAE} = \\frac{1}{n}\\sum |e_t|, \\; \\text{MSE} = \\frac{1}{n}\\sum e_t^2, \\; \\text{RMSE} = \\sqrt{\\text{MSE}}, \\; \\text{MAPE} = \\frac{100\\%}{n}\\sum \\left|\\frac{e_t}{Y_t}\\right|",
          note: "Với $e_t = Y_t - \\hat{Y}_t$, tính trên $n = T - 1$ điểm từ $t=2$ đến $T$."
        }
      ],
      legend: [
        "$k$: độ rộng cửa sổ trượt của SMA",
        "$\\alpha \\in (0, 1)$: hệ số làm mịn mũ EMA",
        "$Y_t,\\,\\hat{Y}_t$: giá trị thực tế và giá trị dự báo tại thời điểm $t$",
        "$e_t$: sai số dự báo $Y_t - \\hat{Y}_t$"
      ]
    },
    mmds: {
      title: "Công thức LSH S-Curve, Bloom Filter & Luật kết hợp",
      items: [
        {
          name: "A. LSH Banding & Ngưỡng S-Curve",
          latex: "p(s) = 1 - (1 - s^r)^b, \\qquad t \\approx \\left(\\frac{1}{b}\\right)^{1/r}",
          note: "Số hàng chữ ký MinHash tổng cộng là $n_{\\text{sig}} = b \\cdot r$."
        },
        {
          name: "B. Bloom Filter (False Positive & $k$ tối ưu)",
          latex: "P_{\\text{FP}} \\approx \\left(1 - e^{-km/n}\\right)^k, \\qquad k^* = \\frac{n}{m}\\ln 2",
          note: "Không bao giờ có âm tính giả (False Negative = 0)."
        },
        {
          name: "C. Luật kết hợp $A \\to B$",
          latex: "\\text{Sup} = \\frac{|A \\cup B|}{N}, \\quad \\text{Conf} = \\frac{|A \\cup B|}{|A|}, \\quad \\text{Lift} = \\frac{\\text{Conf}}{P(B)}, \\quad \\text{Int} = \\text{Conf} - P(B)",
          note: "$\\text{Lift} > 1$: tương quan dương · $\\text{Lift} = 1$: độc lập · $\\text{Lift} < 1$: tương quan âm.",
          span: true
        }
      ],
      legend: [
        "$b, r, s$: số band, số dòng/band và độ tương đồng Jaccard",
        "$n, m, k$: số bit mảng Bloom, số phần tử chèn và số hàm băm",
        "$N$: tổng số giao dịch (giỏ hàng)",
        "$P(B) = |B| / N$: xác suất (support) xuất hiện của vế phải $B$"
      ]
    },
    pagerank: {
      title: "Công thức PageRank Power Iteration (Taxation & Dead End)",
      items: [
        {
          name: "Vector khởi tạo đều & Ma trận chuyển xác suất $M$",
          latex: "r^{(0)} = \\begin{bmatrix} 1/n & \\cdots & 1/n \\end{bmatrix}^\\top, \\qquad M_{vu} = \\begin{cases} 1/\\deg^+(u) & (u \\to v) \\\\ 0 & (\\text{ngược lại}) \\end{cases}",
          note: "Mỗi đỉnh $u$ chia đều điểm của mình cho $\\deg^+(u)$ cạnh đi ra."
        },
        {
          name: "Cập nhật Power Iteration có Taxation $\\beta$ và Dead End",
          latex: "r^{(t)} = \\beta M r^{(t-1)} + \\frac{\\beta\\,d^{(t-1)}}{n}\\mathbf{1} + \\frac{1 - \\beta}{n}\\mathbf{1}",
          note: "Với $d^{(t-1)} = \\sum_{u \\in \\text{DeadEnd}} r_u^{(t-1)}$ tự động phân bổ đều điểm rò rỉ tại các đỉnh cụt."
        }
      ],
      legend: [
        "$n$: tổng số đỉnh trong đồ thị có hướng",
        "$\\beta \\in (0, 1]$: hệ số bám liên kết (thường $0.85$; nhập $1$ để tắt Taxation)",
        "$\\deg^+(u)$: bậc ra (số cạnh đi ra) của đỉnh $u$",
        "$\\mathbf{1}$: vector cột gồm toàn số $1$ kích thước $n$"
      ]
    },
    dl: {
      title: "Công thức Conv2D, Bottleneck 1×1 & Softmax Temperature / Cross-Entropy",
      items: [
        {
          name: "Kích thước đầu ra Conv2D",
          latex: "H_{\\text{out}} = \\left\\lfloor \\frac{H + 2p - k}{s} \\right\\rfloor + 1, \\qquad W_{\\text{out}} = \\left\\lfloor \\frac{W + 2p - k}{s} \\right\\rfloor + 1",
          note: "Tensor đầu ra có kích thước $(C_{\\text{out}},\\, H_{\\text{out}},\\, W_{\\text{out}})$."
        },
        {
          name: "Số tham số: Trực tiếp vs Bottleneck 1×1",
          latex: "P_{\\text{direct}} = C_{\\text{out}}(C_{\\text{in}}k^2 + 1), \\qquad P_{1\\times 1} = C_{\\text{mid}}(C_{\\text{in}} + 1) + C_{\\text{out}}(C_{\\text{mid}}k^2 + 1)",
          note: "Không tính bias thì bỏ các số $+1$ (chỉ còn $C_{\\text{in}} C_{\\text{out}} k^2$)."
        },
        {
          name: "Stable Softmax (có Temperature $\\tau$)",
          latex: "\\hat{y}_i = \\frac{e^{(o_i - m)/\\tau}}{\\sum_j e^{(o_j - m)/\\tau}}, \\qquad m = \\max_j o_j",
          note: "Trừ $m = \\max o_j$ trước khi lấy mũ giúp tránh tràn số (overflow)."
        },
        {
          name: "Cross-Entropy Loss & Gradient theo Logit",
          latex: "L = -\\ln(\\hat{y}_y), \\qquad \\frac{\\partial L}{\\partial o_i} = \\frac{\\hat{y}_i - \\mathbb{1}[i = y]}{\\tau}",
          note: "Tổng mọi gradient $\\sum_i \\frac{\\partial L}{\\partial o_i}$ luôn bằng $0$."
        }
      ],
      legend: [
        "$H, W, C_{\\text{in}}, C_{\\text{out}}$: chiều cao, chiều rộng, số kênh vào và số filter ra",
        "$k, p, s$: kích thước kernel $k\\times k$, padding mỗi bên và stride",
        "$C_{\\text{mid}}$: số kênh trung gian sau lớp nén $1\\times 1$",
        "$o_i, \\tau, y$: logit lớp $i$, nhiệt độ $\\tau > 0$ và chỉ số lớp đúng"
      ]
    }
  };

  function renderFormulaCard(toolId) {
    const spec = TOOL_FORMULAS[toolId];
    if (!spec) return "";
    const itemsHtml = spec.items
      .map(
        (it) => `
        <div class="lab-formula-item${it.span ? " span-all" : ""}">
          <div class="lab-formula-name">${window.StudyMD.renderInline(it.name)}</div>
          <div class="lab-formula-math">${window.StudyMD.renderLatexDisplay(it.latex)}</div>
          ${it.note ? `<div class="lab-formula-note">${window.StudyMD.renderInline(it.note)}</div>` : ""}
        </div>`
      )
      .join("");
    const legendHtml = spec.legend && spec.legend.length
      ? `<ul class="lab-formula-legend">${spec.legend.map((l) => `<li>${window.StudyMD.renderInline(l)}</li>`).join("")}</ul>`
      : "";
    return `
      <div class="lab-formula-card" id="labFormulaCard">
        <div class="lab-formula-head" data-formula-toggle="1" role="button" tabindex="0" aria-expanded="true">
          <div class="lab-formula-title-wrap">
            <span class="lab-formula-eyebrow">Công thức tổng quát &amp; Ký hiệu</span>
            <span class="lab-formula-title">${window.StudyMD.renderInline(spec.title)}</span>
          </div>
          <button type="button" class="lab-formula-toggle" id="labFormulaToggleBtn">Ẩn công thức</button>
        </div>
        <div class="lab-formula-body">
          <div class="lab-formula-grid">${itemsHtml}</div>
          ${legendHtml}
        </div>
      </div>
    `;
  }

  function renderLabPage(container) {
    let activeSubjectId = LAB_SUBJECTS[0].id;
    let activeTool = LAB_SUBJECTS[0].tools[0].id;

    container.innerHTML = `
      <div class="subject-header">
        <div class="subject-breadcrumb">KÌ 2 · Study Hub / Phòng Lab Tính toán</div>
        <h1 class="subject-title">Phòng Lab Tính toán Theo Môn</h1>
        <p class="subject-subtitle">
          Chọn môn học bên dưới để mở đúng bộ công cụ tính toán từng bước (chạy 100% offline với công thức KaTeX).
        </p>
      </div>

      <div class="lab-subject-grid" id="labSubjectGrid">
        ${LAB_SUBJECTS.map(
          (s) =>
            `<button class="lab-subject-btn" data-lab-subject="${s.id}" style="--lab-accent:${s.accent};--lab-accent-soft:${s.accentSoft};">
              <span class="subject-dot" style="background:${s.accent};width:10px;height:10px;flex-shrink:0;"></span>
              <span class="lab-subject-info">
                <span class="lab-subject-name">${window.StudyMD.escapeHtml(s.name)}</span>
                <span class="lab-subject-count">${s.tools.length} công cụ</span>
              </span>
            </button>`
        ).join("")}
      </div>

      <div class="lab-tabs" id="labTabs"></div>
      <div id="labFormulaWrap"></div>
      <div id="labStage"></div>
    `;

    const tabsEl = container.querySelector("#labTabs");
    const formulaWrap = container.querySelector("#labFormulaWrap");
    const stage = container.querySelector("#labStage");

    function renderTool() {
      tabsEl.querySelectorAll("[data-lab-tool]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lab-tool") === activeTool);
      });

      formulaWrap.innerHTML = renderFormulaCard(activeTool);
      const card = formulaWrap.querySelector("#labFormulaCard");
      const head = formulaWrap.querySelector("[data-formula-toggle]");
      const btn = formulaWrap.querySelector("#labFormulaToggleBtn");
      if (card && head && btn) {
        const toggle = () => {
          const collapsed = card.classList.toggle("collapsed");
          head.setAttribute("aria-expanded", String(!collapsed));
          btn.textContent = collapsed ? "Hiện công thức" : "Ẩn công thức";
        };
        head.addEventListener("click", (e) => {
          if (e.target.closest(".lab-formula-toggle")) {
            e.preventDefault();
          }
          toggle();
        });
        head.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        });
      }
      window.StudyMD.renderMath(formulaWrap);

      if (activeTool === "cf") renderCF(stage);
      else if (activeTool === "metrics") renderMetrics(stage);
      else if (activeTool === "tfidf") renderTfIdf(stage);
      else if (activeTool === "ngram") renderNgram(stage);
      else if (activeTool === "nb") renderNB(stage);
      else if (activeTool === "ts") renderTS(stage);
      else if (activeTool === "mmds") renderMMDS(stage);
      else if (activeTool === "pagerank") renderPageRank(stage);
      else if (activeTool === "dl") renderDL(stage);

      window.StudyMD.renderMath(stage);
    }

    function mountSubject() {
      const subj = LAB_SUBJECTS.find((s) => s.id === activeSubjectId) || LAB_SUBJECTS[0];
      document.documentElement.style.setProperty("--accent", subj.accent);
      document.documentElement.style.setProperty("--accent-soft", subj.accentSoft);
      container.querySelectorAll("[data-lab-subject]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lab-subject") === subj.id);
      });
      if (subj.tools.length > 1) {
        tabsEl.style.display = "flex";
        tabsEl.innerHTML = subj.tools
          .map(
            (t) =>
              `<button class="pill-btn ${t.id === activeTool ? "active" : ""}" data-lab-tool="${t.id}">${window.StudyMD.escapeHtml(t.title)}</button>`
          )
          .join("");
        tabsEl.querySelectorAll("[data-lab-tool]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeTool = btn.getAttribute("data-lab-tool");
            renderTool();
          });
        });
      } else {
        tabsEl.style.display = "none";
        tabsEl.innerHTML = "";
      }
      renderTool();
    }

    container.querySelectorAll("[data-lab-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubjectId = btn.getAttribute("data-lab-subject");
        const subj = LAB_SUBJECTS.find((s) => s.id === activeSubjectId) || LAB_SUBJECTS[0];
        activeTool = subj.tools[0].id;
        mountSubject();
      });
    });

    mountSubject();
  }

  window.StudyLab = { renderLabPage };
})();
