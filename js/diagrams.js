/* ==========================================================================
   Theme-Aware Vector SVG Architecture & Pipeline Diagrams
   Replaces ASCII box-drawing diagrams with crisp responsive SVGs that adapt
   automatically to Light/Dark mode and each subject's accent color.
   ========================================================================== */
(function () {
  function svgWrap(id, w, h, body) {
    const m = `dgArr_${id}`;
    const ma = `dgArrA_${id}`;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${m}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="${ma}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)"/>
        </marker>
      </defs>
      ${body}
    </svg>`;
  }

  function pill(x, y, w, text, accent) {
    const cls = accent ? "dg-tag-accent" : "dg-tag-bg";
    const tcls = accent ? "dg-title-accent" : "dg-sub";
    return `<g>
      <rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="var(--surface)"/>
      <rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" class="${cls}"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" class="${tcls}" style="font-size:10.5px;">${text}</text>
    </g>`;
  }

  const DIAGRAMS = [
    /* 1. Big Data — MapReduce */
    {
      match: "Luồng xử lý MapReduce",
      build: () => svgWrap("mr", 760, 422, `
        <rect x="130" y="14" width="500" height="54" rx="10" class="dg-box-soft"/>
        <text x="380" y="37" text-anchor="middle" class="dg-title">Input File trên DFS</text>
        <text x="380" y="55" text-anchor="middle" class="dg-sub">Chia thành các Chunk 64 MB · Nhân bản 3× khác Rack</text>

        <path d="M 270 68 L 270 84 L 135 84 L 135 104" class="dg-edge" marker-end="url(#dgArr_mr)"/>
        <path d="M 380 68 L 380 104" class="dg-edge" marker-end="url(#dgArr_mr)"/>
        <path d="M 490 68 L 490 84 L 625 84 L 625 104" class="dg-edge" marker-end="url(#dgArr_mr)"/>

        <rect x="55" y="108" width="160" height="56" rx="10" class="dg-box-accent"/>
        <text x="135" y="132" text-anchor="middle" class="dg-title-accent">Map Task 1</text>
        <text x="135" y="150" text-anchor="middle" class="dg-sub">Chạy gần dữ liệu</text>

        <rect x="300" y="108" width="160" height="56" rx="10" class="dg-box-accent"/>
        <text x="380" y="132" text-anchor="middle" class="dg-title-accent">Map Task 2</text>
        <text x="380" y="150" text-anchor="middle" class="dg-sub">Chạy gần dữ liệu</text>

        <rect x="545" y="108" width="160" height="56" rx="10" class="dg-box-accent"/>
        <text x="625" y="132" text-anchor="middle" class="dg-title-accent">Map Task m</text>
        <text x="625" y="150" text-anchor="middle" class="dg-sub">Chạy gần dữ liệu</text>

        <text x="257" y="140" text-anchor="middle" class="dg-sub" style="font-size:15px;font-weight:700;">…</text>
        <text x="502" y="140" text-anchor="middle" class="dg-sub" style="font-size:15px;font-weight:700;">…</text>

        <path d="M 135 164 L 135 190 L 380 190 L 380 210" class="dg-edge" marker-end="url(#dgArr_mr)"/>
        <path d="M 380 164 L 380 210" class="dg-edge"/>
        <path d="M 625 164 L 625 190 L 380 190" class="dg-edge"/>
        ${pill(380, 190, 290, "Combiner tùy chọn (kết hợp &amp; giao hoán)", false)}

        <rect x="70" y="214" width="620" height="44" rx="10" class="dg-box-solid"/>
        <text x="380" y="234" text-anchor="middle" class="dg-title-inv">Shuffle &amp; Group by Key</text>
        <text x="380" y="250" text-anchor="middle" class="dg-sub-inv">Phân phối khóa sang Reducer theo hash(k) mod r</text>

        <path d="M 220 258 L 220 296" class="dg-edge-accent" marker-end="url(#dgArrA_mr)"/>
        <path d="M 540 258 L 540 296" class="dg-edge-accent" marker-end="url(#dgArrA_mr)"/>
        ${pill(380, 278, 160, "(k, [v₁, v₂, …])", true)}

        <rect x="130" y="300" width="180" height="52" rx="10" class="dg-box-accent"/>
        <text x="220" y="323" text-anchor="middle" class="dg-title-accent">Reduce Task 1</text>
        <text x="220" y="341" text-anchor="middle" class="dg-sub">Gộp giá trị cùng khóa</text>

        <text x="380" y="330" text-anchor="middle" class="dg-sub" style="font-size:16px;font-weight:700;">… … …</text>

        <rect x="450" y="300" width="180" height="52" rx="10" class="dg-box-accent"/>
        <text x="540" y="323" text-anchor="middle" class="dg-title-accent">Reduce Task r</text>
        <text x="540" y="341" text-anchor="middle" class="dg-sub">Gộp giá trị cùng khóa</text>

        <path d="M 220 352 L 220 368 L 380 368 L 380 374" class="dg-edge"/>
        <path d="M 540 352 L 540 368 L 380 368 L 380 376" class="dg-edge" marker-end="url(#dgArr_mr)"/>

        <rect x="200" y="378" width="360" height="36" rx="9" class="dg-box-soft"/>
        <text x="380" y="401" text-anchor="middle" class="dg-title">Output File ghi lên DFS</text>
      `)
    },

    /* 2. Big Data — LSH MinHash Pipeline */
    {
      match: "LSH cho MinHash",
      build: () => svgWrap("lsh", 760, 236, `
        <rect x="24" y="28" width="175" height="62" rx="10" class="dg-box-soft"/>
        <text x="111.5" y="54" text-anchor="middle" class="dg-title">Văn bản gốc</text>
        <text x="111.5" y="72" text-anchor="middle" class="dg-sub">Tập tài liệu cần so sánh</text>

        <path d="M 199 59 L 278 59" class="dg-edge-accent" marker-end="url(#dgArrA_lsh)"/>
        ${pill(238, 38, 92, "k-Shingling", true)}

        <rect x="282" y="28" width="175" height="62" rx="10" class="dg-box"/>
        <text x="369.5" y="54" text-anchor="middle" class="dg-title">Tập Shingles</text>
        <text x="369.5" y="72" text-anchor="middle" class="dg-sub">Biểu diễn tập con độ dài k</text>

        <path d="M 457 59 L 540 59" class="dg-edge-accent" marker-end="url(#dgArrA_lsh)"/>
        ${pill(498, 38, 102, "MinHash (n hàm)", true)}

        <rect x="544" y="28" width="192" height="62" rx="10" class="dg-box-accent"/>
        <text x="640" y="54" text-anchor="middle" class="dg-title-accent">Ma trận chữ ký</text>
        <text x="640" y="72" text-anchor="middle" class="dg-mono">kích thước n × D</text>

        <path d="M 640 90 L 640 144" class="dg-edge-accent" marker-end="url(#dgArrA_lsh)"/>
        ${pill(520, 118, 224, "Chia b bands × r hàng (b·r = n)", false)}

        <rect x="404" y="148" width="332" height="62" rx="10" class="dg-box"/>
        <text x="570" y="174" text-anchor="middle" class="dg-title">Cặp ứng viên (Candidate Pairs)</text>
        <text x="570" y="192" text-anchor="middle" class="dg-sub">Băm trùng khớp ít nhất 1 band</text>

        <path d="M 404 179 L 290 179" class="dg-edge-accent" marker-end="url(#dgArrA_lsh)"/>
        ${pill(347, 158, 128, "Kiểm tra thực tế", false)}

        <rect x="24" y="148" width="262" height="62" rx="10" class="dg-box-solid"/>
        <text x="155" y="174" text-anchor="middle" class="dg-title-inv">Cặp thực sự tương tự</text>
        <text x="155" y="192" text-anchor="middle" class="dg-sub-inv">Đạt ngưỡng Jaccard yêu cầu</text>
      `)
    },

    /* 3. RecSys — Collaborative Filtering Taxonomy */
    {
      match: "Phân nhánh các kỹ thuật Lọc cộng tác",
      build: () => svgWrap("cf", 760, 290, `
        <rect x="16" y="110" width="178" height="68" rx="10" class="dg-box-solid"/>
        <text x="105" y="139" text-anchor="middle" class="dg-title-inv">Collaborative Filtering</text>
        <text x="105" y="159" text-anchor="middle" class="dg-sub-inv">User–Item Matrix</text>

        <path d="M 194 144 L 222 144 L 222 72 L 244 72" class="dg-edge-accent" marker-end="url(#dgArrA_cf)"/>
        <path d="M 194 144 L 222 144 L 222 204 L 244 204" class="dg-edge-accent" marker-end="url(#dgArrA_cf)"/>

        <rect x="248" y="42" width="172" height="60" rx="10" class="dg-box-accent"/>
        <text x="334" y="68" text-anchor="middle" class="dg-title-accent">Memory-based</text>
        <text x="334" y="86" text-anchor="middle" class="dg-sub">k-NN / Neighborhood</text>

        <path d="M 420 72 L 444 72 L 444 42 L 464 42" class="dg-edge" marker-end="url(#dgArr_cf)"/>
        <path d="M 420 72 L 444 72 L 444 100 L 464 100" class="dg-edge" marker-end="url(#dgArr_cf)"/>

        <rect x="468" y="18" width="276" height="46" rx="8" class="dg-box"/>
        <text x="484" y="38" class="dg-title-sm">User-based CF</text>
        <text x="484" y="54" class="dg-sub">sim(u, v) theo hàng (Pearson / Cosine)</text>

        <rect x="468" y="76" width="276" height="46" rx="8" class="dg-box"/>
        <text x="484" y="96" class="dg-title-sm">Item-based CF</text>
        <text x="484" y="112" class="dg-sub">sim(i, j) theo cột (Cosine / Adj. Cosine)</text>

        <rect x="248" y="174" width="172" height="60" rx="10" class="dg-box-accent"/>
        <text x="334" y="200" text-anchor="middle" class="dg-title-accent">Model-based</text>
        <text x="334" y="218" text-anchor="middle" class="dg-sub">Học từ toàn bộ ma trận</text>

        <path d="M 420 204 L 444 204 L 444 156 L 464 156" class="dg-edge" marker-end="url(#dgArr_cf)"/>
        <path d="M 420 204 L 464 204" class="dg-edge" marker-end="url(#dgArr_cf)"/>
        <path d="M 420 204 L 444 204 L 444 252 L 464 252" class="dg-edge" marker-end="url(#dgArr_cf)"/>

        <rect x="468" y="134" width="276" height="42" rx="8" class="dg-box"/>
        <text x="484" y="153" class="dg-title-sm">Matrix Factorization</text>
        <text x="484" y="168" class="dg-sub">SVD, SGD, ALS, WMF, BPR</text>

        <rect x="468" y="183" width="276" height="42" rx="8" class="dg-box"/>
        <text x="484" y="202" class="dg-title-sm">Feature-as-Label ML</text>
        <text x="484" y="217" class="dg-sub">Naïve Bayes, Decision Tree, ANN</text>

        <rect x="468" y="232" width="276" height="42" rx="8" class="dg-box"/>
        <text x="484" y="251" class="dg-title-sm">Deep &amp; Graph Learning</text>
        <text x="484" y="266" class="dg-sub">DeepMF, NeuMF, LightGCN</text>
      `)
    },

    /* 4. RecSys — NeuMF Architecture */
    {
      match: "Neural Matrix Factorization",
      build: () => svgWrap("neumf", 760, 268, `
        <rect x="150" y="18" width="380" height="96" rx="10" class="dg-lane"/>
        <text x="164" y="34" class="dg-title-accent" style="font-size:10.5px;">NHÁNH GMF (TUYẾN TÍNH)</text>
        <rect x="150" y="130" width="380" height="120" rx="10" class="dg-lane"/>
        <text x="164" y="146" class="dg-title-accent" style="font-size:10.5px;">NHÁNH MLP (PHI TUYẾN)</text>

        <rect x="18" y="64" width="102" height="48" rx="8" class="dg-box-soft"/>
        <text x="69" y="86" text-anchor="middle" class="dg-title-sm">User ID</text>
        <text x="69" y="102" text-anchor="middle" class="dg-sub">one-hot</text>

        <rect x="18" y="156" width="102" height="48" rx="8" class="dg-box-soft"/>
        <text x="69" y="178" text-anchor="middle" class="dg-title-sm">Item ID</text>
        <text x="69" y="194" text-anchor="middle" class="dg-sub">one-hot</text>

        <rect x="168" y="42" width="142" height="30" rx="6" class="dg-box"/>
        <text x="239" y="61" text-anchor="middle" class="dg-mono">GMF User (p_u^G)</text>
        <rect x="168" y="78" width="142" height="30" rx="6" class="dg-box"/>
        <text x="239" y="97" text-anchor="middle" class="dg-mono">GMF Item (q_i^G)</text>

        <rect x="168" y="160" width="142" height="30" rx="6" class="dg-box"/>
        <text x="239" y="179" text-anchor="middle" class="dg-mono">MLP User (p_u^M)</text>
        <rect x="168" y="200" width="142" height="30" rx="6" class="dg-box"/>
        <text x="239" y="219" text-anchor="middle" class="dg-mono">MLP Item (q_i^M)</text>

        <path d="M 120 82 L 140 82 L 140 57 L 164 57" class="dg-edge" marker-end="url(#dgArr_neumf)"/>
        <path d="M 120 96 L 136 96 L 136 175 L 164 175" class="dg-edge" marker-end="url(#dgArr_neumf)"/>
        <path d="M 120 170 L 144 170 L 144 93 L 164 93" class="dg-edge" marker-end="url(#dgArr_neumf)"/>
        <path d="M 120 186 L 140 186 L 140 215 L 164 215" class="dg-edge" marker-end="url(#dgArr_neumf)"/>

        <path d="M 310 57 L 336 57 L 336 74 L 352 74" class="dg-edge-accent" marker-end="url(#dgArrA_neumf)"/>
        <path d="M 310 93 L 336 93 L 336 74" class="dg-edge-accent"/>

        <rect x="356" y="48" width="152" height="52" rx="8" class="dg-box-accent"/>
        <text x="432" y="71" text-anchor="middle" class="dg-title-accent">⊙ Element-wise</text>
        <text x="432" y="88" text-anchor="middle" class="dg-sub">p_u^G ⊙ q_i^G</text>

        <path d="M 310 175 L 334 175 L 334 195 L 352 195" class="dg-edge-accent" marker-end="url(#dgArrA_neumf)"/>
        <path d="M 310 215 L 334 215 L 334 195" class="dg-edge-accent"/>

        <rect x="356" y="160" width="152" height="70" rx="8" class="dg-box-accent"/>
        <text x="432" y="185" text-anchor="middle" class="dg-title-accent">Concat → MLP</text>
        <text x="432" y="203" text-anchor="middle" class="dg-sub">Các tầng ẩn phi tuyến</text>
        <text x="432" y="219" text-anchor="middle" class="dg-mono">a_L(... ReLU ...)</text>

        <path d="M 508 74 L 542 74 L 542 126 L 560 126" class="dg-edge-accent" marker-end="url(#dgArrA_neumf)"/>
        <path d="M 508 195 L 542 195 L 542 140 L 560 140" class="dg-edge-accent" marker-end="url(#dgArrA_neumf)"/>

        <rect x="564" y="102" width="102" height="60" rx="9" class="dg-box"/>
        <text x="615" y="128" text-anchor="middle" class="dg-title-sm">Concat</text>
        <text x="615" y="146" text-anchor="middle" class="dg-mono">σ(hᵀ · )</text>

        <path d="M 666 132 L 690 132" class="dg-edge-accent" marker-end="url(#dgArrA_neumf)"/>
        <circle cx="718" cy="132" r="24" class="dg-box-solid"/>
        <text x="718" y="137" text-anchor="middle" class="dg-title-inv">ŷ u,i</text>
      `)
    },

    /* 5. RecSys — 3 Hybrid Architectures */
    {
      match: "Ba mô hình kiến trúc Hybrid",
      build: () => svgWrap("hyb", 760, 316, `
        <!-- Monolithic -->
        <rect x="16" y="14" width="728" height="84" rx="10" class="dg-lane"/>
        <text x="32" y="34" class="dg-title-accent">1. MONOLITHIC (Lai khối — 1 thành phần duy nhất)</text>
        <rect x="36" y="46" width="218" height="38" rx="7" class="dg-box"/>
        <text x="145" y="69" text-anchor="middle" class="dg-sub">Ratings + Nội dung + Tri thức</text>
        <path d="M 254 65 L 298 65" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <rect x="302" y="46" width="206" height="38" rx="7" class="dg-box-accent"/>
        <text x="405" y="69" text-anchor="middle" class="dg-title-accent">1 Bộ gợi ý hợp nhất</text>
        <path d="M 508 65 L 548 65" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <rect x="552" y="46" width="74" height="38" rx="7" class="dg-box-solid"/>
        <text x="589" y="69" text-anchor="middle" class="dg-title-inv">Top-N</text>
        <text x="640" y="60" class="dg-sub">Feature Comb.,</text>
        <text x="640" y="75" class="dg-sub">Feature Aug.</text>

        <!-- Parallelized -->
        <rect x="16" y="114" width="728" height="92" rx="10" class="dg-lane"/>
        <text x="32" y="134" class="dg-title-accent">2. PARALLELIZED (Lai song song — kết hợp đầu ra)</text>
        <rect x="36" y="142" width="90" height="22" rx="5" class="dg-box"/>
        <text x="81" y="157" text-anchor="middle" class="dg-sub">Rec 1</text>
        <rect x="36" y="168" width="90" height="22" rx="5" class="dg-box"/>
        <text x="81" y="183" text-anchor="middle" class="dg-sub">Rec 2 … Rec n</text>
        <path d="M 126 153 L 166 153 L 166 168 L 218 168" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <path d="M 126 179 L 166 179 L 166 168" class="dg-edge-accent"/>
        <rect x="222" y="146" width="286" height="44" rx="7" class="dg-box-accent"/>
        <text x="365" y="165" text-anchor="middle" class="dg-title-accent">Bộ kết hợp</text>
        <text x="365" y="182" text-anchor="middle" class="dg-sub">Weighted · Switching · Mixed</text>
        <path d="M 508 168 L 548 168" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <rect x="552" y="149" width="74" height="38" rx="7" class="dg-box-solid"/>
        <text x="589" y="172" text-anchor="middle" class="dg-title-inv">Top-N</text>

        <!-- Pipelined -->
        <rect x="16" y="222" width="728" height="82" rx="10" class="dg-lane"/>
        <text x="32" y="242" class="dg-title-accent">3. PIPELINED (Lai đường ống — nối tiếp nhau)</text>
        <rect x="36" y="253" width="84" height="36" rx="7" class="dg-box"/>
        <text x="78" y="275" text-anchor="middle" class="dg-sub">Input</text>
        <path d="M 120 271 L 154 271" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <rect x="158" y="253" width="96" height="36" rx="7" class="dg-box-accent"/>
        <text x="206" y="275" text-anchor="middle" class="dg-title-accent">Rec 1</text>
        <path d="M 254 271 L 402 271" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        ${pill(328, 271, 126, "Lọc / mô hình Δ", false)}
        <rect x="406" y="253" width="102" height="36" rx="7" class="dg-box-accent"/>
        <text x="457" y="275" text-anchor="middle" class="dg-title-accent">Rec 2</text>
        <path d="M 508 271 L 548 271" class="dg-edge-accent" marker-end="url(#dgArrA_hyb)"/>
        <rect x="552" y="252" width="74" height="38" rx="7" class="dg-box-solid"/>
        <text x="589" y="275" text-anchor="middle" class="dg-title-inv">Top-N</text>
        <text x="640" y="266" class="dg-sub">Cascade,</text>
        <text x="640" y="281" class="dg-sub">Meta-level</text>
      `)
    },

    /* 6. NLP — Seq2Seq + Attention */
    {
      match: "Seq2Seq + Attention",
      build: () => svgWrap("seq", 760, 270, `
        <rect x="28" y="26" width="170" height="58" rx="10" class="dg-box-soft"/>
        <text x="113" y="51" text-anchor="middle" class="dg-title">Câu nguồn</text>
        <text x="113" y="69" text-anchor="middle" class="dg-mono">x₁, x₂, …, x_T</text>

        <path d="M 198 55 L 274 55" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>

        <rect x="278" y="26" width="204" height="58" rx="10" class="dg-box-accent"/>
        <text x="380" y="51" text-anchor="middle" class="dg-title-accent">Encoder (Bi-LSTM)</text>
        <text x="380" y="69" text-anchor="middle" class="dg-sub">Mã hóa ngữ cảnh hai chiều</text>

        <path d="M 482 55 L 552 55" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>

        <rect x="556" y="26" width="176" height="58" rx="10" class="dg-box"/>
        <text x="644" y="51" text-anchor="middle" class="dg-title">Trạng thái ẩn</text>
        <text x="644" y="69" text-anchor="middle" class="dg-mono">h₁, h₂, …, h_T</text>

        <path d="M 644 84 L 644 126 L 526 126" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>

        <rect x="234" y="106" width="288" height="60" rx="10" class="dg-box-solid"/>
        <text x="378" y="131" text-anchor="middle" class="dg-title-inv">Cơ chế Attention</text>
        <text x="378" y="150" text-anchor="middle" class="dg-sub-inv">α_tj = softmax(e_tj) · c_t = Σ α_tj h_j</text>

        <path d="M 522 148 L 644 148 L 644 182" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>
        <rect x="556" y="186" width="176" height="58" rx="10" class="dg-box"/>
        <text x="644" y="211" text-anchor="middle" class="dg-title">Ghép ngữ cảnh</text>
        <text x="644" y="229" text-anchor="middle" class="dg-mono">[s_t ; c_t]</text>

        <path d="M 556 215 L 486 215" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>

        <rect x="278" y="186" width="204" height="58" rx="10" class="dg-box-accent"/>
        <text x="380" y="211" text-anchor="middle" class="dg-title-accent">Decoder (LSTM)</text>
        <text x="380" y="229" text-anchor="middle" class="dg-sub">Giải mã từng bước y_t</text>

        <path d="M 278 215 L 202 215" class="dg-edge-accent" marker-end="url(#dgArrA_seq)"/>

        <rect x="28" y="186" width="170" height="58" rx="10" class="dg-box-soft"/>
        <text x="113" y="211" text-anchor="middle" class="dg-title">Câu đích</text>
        <text x="113" y="229" text-anchor="middle" class="dg-mono">y₁, y₂, …, y_M</text>
      `)
    },

    /* 7. NLP — Retriever-Reader QA */
    {
      match: "Retriever-Reader",
      build: () => svgWrap("rr", 680, 374, `
        <rect x="130" y="14" width="420" height="48" rx="10" class="dg-box-soft"/>
        <text x="340" y="36" text-anchor="middle" class="dg-title">Câu hỏi Q + Kho tài liệu D = {D₁, …, D_N}</text>
        <text x="340" y="52" text-anchor="middle" class="dg-sub">Open-Domain Question Answering</text>

        <path d="M 340 62 L 340 84" class="dg-edge-accent" marker-end="url(#dgArrA_rr)"/>

        <rect x="100" y="88" width="480" height="62" rx="10" class="dg-box-accent"/>
        <circle cx="132" cy="119" r="14" class="dg-step-dot"/>
        <text x="132" y="123" text-anchor="middle" class="dg-step-num">1</text>
        <text x="355" y="114" text-anchor="middle" class="dg-title-accent">RETRIEVER (Truy xuất đoạn văn)</text>
        <text x="355" y="134" text-anchor="middle" class="dg-sub">Thưa: TF-IDF / BM25 (DrQA) · Dày: DPR dùng BERT</text>

        <path d="M 340 150 L 340 172" class="dg-edge-accent" marker-end="url(#dgArrA_rr)"/>

        <rect x="160" y="176" width="360" height="42" rx="9" class="dg-box"/>
        <text x="340" y="201" text-anchor="middle" class="dg-title-sm">Top-K đoạn văn liên quan {P₁, P₂, …, P_K}</text>

        <path d="M 340 218 L 340 240" class="dg-edge-accent" marker-end="url(#dgArrA_rr)"/>

        <rect x="100" y="244" width="480" height="58" rx="10" class="dg-box-accent"/>
        <circle cx="132" cy="273" r="14" class="dg-step-dot"/>
        <text x="132" y="277" text-anchor="middle" class="dg-step-num">2</text>
        <text x="355" y="268" text-anchor="middle" class="dg-title-accent">READER (Đọc hiểu &amp; trích xuất)</text>
        <text x="355" y="287" text-anchor="middle" class="dg-sub">MRC: BiDAF / BERT / Reader LLM</text>

        <path d="M 340 302 L 340 326" class="dg-edge-accent" marker-end="url(#dgArrA_rr)"/>
        <rect x="210" y="330" width="260" height="32" rx="16" class="dg-box-solid"/>
        <text x="340" y="351" text-anchor="middle" class="dg-title-inv">Câu trả lời cuối A</text>
      `)
    },

    /* 8. Time Series — Box-Jenkins */
    {
      match: "Box–Jenkins",
      build: () => svgWrap("bj", 740, 322, `
        <rect x="30" y="18" width="510" height="54" rx="10" class="dg-box-accent"/>
        <circle cx="58" cy="45" r="13" class="dg-step-dot"/>
        <text x="58" y="49" text-anchor="middle" class="dg-step-num">1</text>
        <text x="84" y="40" class="dg-title-accent">Nhận dạng mô hình (Identification)</text>
        <text x="84" y="58" class="dg-sub">Vẽ chuỗi → Kiểm định dừng (ADF/ACF) → Sai phân d → Chọn (p, q)</text>

        <path d="M 285 72 L 285 92" class="dg-edge-accent" marker-end="url(#dgArrA_bj)"/>

        <rect x="30" y="96" width="510" height="54" rx="10" class="dg-box"/>
        <circle cx="58" cy="123" r="13" class="dg-step-dot"/>
        <text x="58" y="127" text-anchor="middle" class="dg-step-num">2</text>
        <text x="84" y="118" class="dg-title">Ước lượng tham số (Estimation)</text>
        <text x="84" y="136" class="dg-sub">Yule–Walker / OLS / MLE ước lượng φ, θ và phương sai σ²</text>

        <path d="M 285 150 L 285 170" class="dg-edge-accent" marker-end="url(#dgArrA_bj)"/>

        <rect x="30" y="174" width="510" height="54" rx="10" class="dg-box"/>
        <circle cx="58" cy="201" r="13" class="dg-step-dot"/>
        <text x="58" y="205" text-anchor="middle" class="dg-step-num">3</text>
        <text x="84" y="196" class="dg-title">Kiểm định chẩn đoán (Diagnostics)</text>
        <text x="84" y="214" class="dg-sub">Kiểm tra phần dư là nhiễu trắng (ACF, Ljung–Box) &amp; so sánh AIC/BIC</text>

        <path d="M 285 228 L 285 248" class="dg-edge-accent" marker-end="url(#dgArrA_bj)"/>

        <rect x="30" y="252" width="510" height="54" rx="10" class="dg-box-solid"/>
        <circle cx="58" cy="279" r="13" fill="rgba(255,255,255,0.25)"/>
        <text x="58" y="283" text-anchor="middle" class="dg-step-num">4</text>
        <text x="84" y="274" class="dg-title-inv">Dự báo (Forecasting)</text>
        <text x="84" y="292" class="dg-sub-inv">Dự báo điểm &amp; khoảng tin cậy → Biến đổi ngược sai phân / log</text>

        <path d="M 540 201 L 605 201 Q 625 201 625 181 L 625 65 Q 625 45 605 45 L 544 45" class="dg-edge-dash" marker-end="url(#dgArr_bj)"/>
        <rect x="556" y="101" width="166" height="44" rx="8" class="dg-tag-bg"/>
        <text x="639" y="119" text-anchor="middle" class="dg-sub" style="font-weight:700;">Chưa đạt (phần dư</text>
        <text x="639" y="135" text-anchor="middle" class="dg-sub">còn tự tương quan)</text>
      `)
    },

    /* 9. IR — Classic Search Model */
    {
      match: "Classic Search Model",
      build: () => svgWrap("csm", 760, 260, `
        <rect x="20" y="24" width="176" height="58" rx="10" class="dg-box-soft"/>
        <text x="108" y="49" text-anchor="middle" class="dg-title-sm">User Task</text>
        <text x="108" y="67" text-anchor="middle" class="dg-sub">Đuổi chuột nhân đạo</text>

        <path d="M 196 53 L 238 53" class="dg-edge" marker-end="url(#dgArr_csm)"/>

        <rect x="242" y="24" width="210" height="58" rx="10" class="dg-box"/>
        <text x="347" y="49" text-anchor="middle" class="dg-title-sm">Info Need</text>
        <text x="347" y="67" text-anchor="middle" class="dg-sub">Bẫy chuột không giết</text>

        <path d="M 347 82 L 347 108 L 124 108 L 124 132" class="dg-edge" marker-end="url(#dgArr_csm)"/>
        <path d="M 347 108 L 377 108" class="dg-edge-dash"/>
        ${pill(502, 108, 250, "Dễ sai: Misconception / Misformulation", false)}

        <rect x="20" y="136" width="208" height="58" rx="10" class="dg-box-accent"/>
        <text x="124" y="161" text-anchor="middle" class="dg-title-accent">Query</text>
        <text x="124" y="179" text-anchor="middle" class="dg-mono">'how trap mice alive'</text>

        <path d="M 228 165 L 278 165" class="dg-edge-accent" marker-end="url(#dgArrA_csm)"/>

        <rect x="282" y="136" width="166" height="58" rx="10" class="dg-box-solid"/>
        <text x="365" y="170" text-anchor="middle" class="dg-title-inv">Search Engine</text>

        <rect x="526" y="136" width="194" height="58" rx="10" class="dg-box-soft"/>
        <text x="623" y="161" text-anchor="middle" class="dg-title-sm">Collection (tĩnh)</text>
        <text x="623" y="179" text-anchor="middle" class="dg-sub">Kho tài liệu gốc</text>
        <path d="M 526 165 L 452 165" class="dg-edge" marker-end="url(#dgArr_csm)"/>

        <path d="M 365 194 L 365 218 L 124 218 L 124 198" class="dg-edge-dash" marker-end="url(#dgArr_csm)"/>
        ${pill(245, 218, 224, "Results → Query Refinement", true)}
      `)
    },

    /* 10. IR — 4-Step Inverted Index Construction */
    {
      match: "4 bước xây dựng Chỉ mục ngược",
      build: () => svgWrap("inv", 760, 178, `
        <rect x="14" y="54" width="102" height="62" rx="9" class="dg-box-soft"/>
        <text x="65" y="82" text-anchor="middle" class="dg-title-sm">Documents</text>
        <text x="65" y="99" text-anchor="middle" class="dg-sub">Văn bản thô</text>

        <path d="M 116 85 L 144 85" class="dg-edge-accent" marker-end="url(#dgArrA_inv)"/>

        <rect x="148" y="42" width="126" height="86" rx="10" class="dg-box"/>
        <circle cx="211" cy="42" r="11" class="dg-step-dot"/>
        <text x="211" y="46" text-anchor="middle" class="dg-step-num">1</text>
        <text x="211" y="79" text-anchor="middle" class="dg-title-sm">Tokenizer</text>
        <text x="211" y="98" text-anchor="middle" class="dg-sub">Tạo Token</text>
        <text x="211" y="113" text-anchor="middle" class="dg-sub">stream</text>

        <path d="M 274 85 L 298 85" class="dg-edge-accent" marker-end="url(#dgArrA_inv)"/>

        <rect x="302" y="42" width="142" height="86" rx="10" class="dg-box"/>
        <circle cx="373" cy="42" r="11" class="dg-step-dot"/>
        <text x="373" y="46" text-anchor="middle" class="dg-step-num">2</text>
        <text x="373" y="73" text-anchor="middle" class="dg-title-sm">Linguistic</text>
        <text x="373" y="90" text-anchor="middle" class="dg-sub">Normalize,</text>
        <text x="373" y="105" text-anchor="middle" class="dg-sub">Stemming,</text>
        <text x="373" y="120" text-anchor="middle" class="dg-sub">Stop words</text>

        <path d="M 444 85 L 468 85" class="dg-edge-accent" marker-end="url(#dgArrA_inv)"/>

        <rect x="472" y="42" width="134" height="86" rx="10" class="dg-box"/>
        <circle cx="539" cy="42" r="11" class="dg-step-dot"/>
        <text x="539" y="46" text-anchor="middle" class="dg-step-num">3</text>
        <text x="539" y="75" text-anchor="middle" class="dg-title-sm">Tạo cặp &amp; Sort</text>
        <text x="539" y="95" text-anchor="middle" class="dg-mono">(term, docID)</text>
        <text x="539" y="112" text-anchor="middle" class="dg-sub">Sắp xếp tăng dần</text>

        <path d="M 606 85 L 628 85" class="dg-edge-accent" marker-end="url(#dgArrA_inv)"/>

        <rect x="632" y="42" width="116" height="86" rx="10" class="dg-box-accent"/>
        <circle cx="690" cy="42" r="11" class="dg-step-dot"/>
        <text x="690" y="46" text-anchor="middle" class="dg-step-num">4</text>
        <text x="690" y="73" text-anchor="middle" class="dg-title-accent">Gộp trùng</text>
        <text x="690" y="92" text-anchor="middle" class="dg-sub">Dictionary</text>
        <text x="690" y="106" text-anchor="middle" class="dg-sub">+ docFreq</text>
        <text x="690" y="120" text-anchor="middle" class="dg-sub">&amp; Postings</text>
      `)
    },

    /* 11. IR — MapReduce Inverted Index */
    {
      match: "MapReduce xây dựng chỉ mục đảo",
      build: () => svgWrap("mri", 760, 224, `
        <rect x="260" y="14" width="240" height="44" rx="10" class="dg-box-solid"/>
        <text x="380" y="34" text-anchor="middle" class="dg-title-inv">Master</text>
        <text x="380" y="49" text-anchor="middle" class="dg-sub-inv">Phân công công việc &amp; chịu lỗi</text>

        <path d="M 320 58 L 210 108" class="dg-edge-dash" marker-end="url(#dgArr_mri)"/>
        <path d="M 440 58 L 535 108" class="dg-edge-dash" marker-end="url(#dgArr_mri)"/>

        <rect x="16" y="114" width="106" height="62" rx="9" class="dg-box-soft"/>
        <text x="69" y="142" text-anchor="middle" class="dg-title-sm">Input</text>
        <text x="69" y="159" text-anchor="middle" class="dg-sub">Splits</text>

        <path d="M 122 145 L 148 145" class="dg-edge-accent" marker-end="url(#dgArrA_mri)"/>

        <rect x="152" y="114" width="128" height="62" rx="10" class="dg-box-accent"/>
        <text x="216" y="140" text-anchor="middle" class="dg-title-accent">Map</text>
        <text x="216" y="158" text-anchor="middle" class="dg-sub">Parsers</text>

        <path d="M 280 145 L 306 145" class="dg-edge-accent" marker-end="url(#dgArrA_mri)"/>

        <rect x="310" y="114" width="144" height="62" rx="10" class="dg-box"/>
        <text x="382" y="139" text-anchor="middle" class="dg-title-sm">Segment files</text>
        <text x="382" y="157" text-anchor="middle" class="dg-mono">a-f | g-p | q-z</text>

        <path d="M 454 145 L 480 145" class="dg-edge-accent" marker-end="url(#dgArrA_mri)"/>

        <rect x="484" y="114" width="128" height="62" rx="10" class="dg-box-accent"/>
        <text x="548" y="140" text-anchor="middle" class="dg-title-accent">Reduce</text>
        <text x="548" y="158" text-anchor="middle" class="dg-sub">Inverters</text>

        <path d="M 612 145 L 636 145" class="dg-edge-accent" marker-end="url(#dgArrA_mri)"/>

        <rect x="640" y="114" width="106" height="62" rx="9" class="dg-box-soft"/>
        <text x="693" y="140" text-anchor="middle" class="dg-title-sm">Postings</text>
        <text x="693" y="157" text-anchor="middle" class="dg-mono">a-f, g-p, q-z</text>
      `)
    }
  ];

  function render(title) {
    const t = String(title || "");
    const hit = DIAGRAMS.find((d) => t.includes(d.match));
    return hit ? hit.build() : null;
  }

  window.StudyDiagrams = { render, count: DIAGRAMS.length };
})();
