/* Bổ sung ngân hàng đề: Hệ Khuyến Nghị, NLP, Chuỗi thời gian, Truy xuất thông tin
   (Học sâu đã tích hợp đầy đủ trực tiếp trong dl.js) */
(function () {
  var all = window.STUDY_SUBJECTS || {};
  function adder(id, prefix) {
    var S = all[id];
    if (!S) return null;
    var b = S.examBank;
    b.mcqs = b.mcqs || [];
    b.essayQuestions = b.essayQuestions || [];
    b.vivaQuestions = b.vivaQuestions || [];
    b.codingProblems = b.codingProblems || [];
    S.flashcards = S.flashcards || [];
    return {
      m: function (n, topic, d, q, o, c, e) { b.mcqs.push({ id: prefix + "m-" + n, topic: topic, difficulty: d, question: q, options: o, correctIndex: c, explanation: e }); },
      e: function (n, cat, d, q, pts, a) { b.essayQuestions.push({ id: prefix + "e-" + n, category: cat, difficulty: d, question: q, keyPointsSummary: pts, answer: a }); },
      v: function (n, lv, q, a, f) { b.vivaQuestions.push({ id: prefix + "v-" + n, level: lv, question: q, answer: a, followUpTip: f }); },
      c: function (obj) { obj.id = prefix + "c-" + obj.id; b.codingProblems.push(obj); },
      f: function (list) { list.forEach(function (c, i) { S.flashcards.push({ id: prefix + "f-" + (i + 1), category: c[0], front: c[1], back: c[2] }); }); }
    };
  }

  /* ---------- HỆ KHUYẾN NGHỊ ---------- */
  var rs = adder("recsys", "x");
  if (rs) {
    rs.e(1, "Lý thuyết trọng tâm", "Trung bình", "Trình bày Hệ khuyến nghị dựa trên tri thức (Knowledge-based RS — Lecture 5): phân biệt Constraint-based và Critiquing-based kèm ưu/nhược điểm.", ["Khi nào dùng KB-RS", "Constraint-based (luật cứng/mềm)", "Critiquing-based (phản hồi tương tác)"], "**Khi nào dùng**: sản phẩm mua ít lần, giá trị cao (nhà, ô tô, tài chính, máy tính) — không có đủ lịch sử rating để dùng CF (khởi đầu lạnh cực nặng).\n\n- **Constraint-based**: người dùng khai báo yêu cầu cụ thể (`ram >= 16GB`, `price <= 20tr`); hệ thống giải tập ràng buộc (hard constraints) và xếp hạng theo tiện ích (utility/soft constraints) — nếu rỗng thì gợi ý nới lỏng ràng buộc (relaxation).\n- **Critiquing-based (Case-based)**: hiển thị 1 sản phẩm mẫu rồi cho người dùng \"phê bình\" tương đối (*\"rẻ hơn\"*, *\"màn hình lớn hơn\"*) lặp qua nhiều vòng đến khi hài lòng (tweak/critique).\n\n**Ưu điểm**: giải quyết triệt để cold-start, tính diễn giải rất cao. **Nhược điểm**: tốn công thiết kế tri thức miền (knowledge engineering bottleneck).");
    rs.e(2, "Lý thuyết trọng tâm", "Trung bình", "So sánh các mô hình Khuyến nghị theo phiên (Session-based RS — Lecture 6): Markov Chain, GRU4Rec và SASRec / Self-Attention.", ["Đặc thù phiên ẩn danh", "Markov (bậc thấp)", "GRU4Rec (RNN)", "SASRec (Self-Attention)"], "Trong phiên ẩn danh (chưa đăng nhập, không có lịch sử dài hạn), đầu vào chỉ là chuỗi click gần đây $(i_1, \\dots, i_t)$.\n\n- **Markov Chain**: dự đoán $P(i_{t+1} \\mid i_t)$ — đơn giản, nhanh nhưng chỉ nắm phụ thuộc cực ngắn.\n- **GRU4Rec**: dùng mạng hồi quy GRU nén toàn bộ phiên thành vector trạng thái ẩn, tối ưu bằng **session-parallel mini-batches** và hàm mất mát **BPR / TOP1**.\n- **SASRec (Self-Attentive Sequential Recommendation)**: dùng **Causal Self-Attention** để gán trọng số thích ứng giữa mọi bước trong phiên, song song hóa tốt hơn RNN và bắt cả sở thích dài hạn lẫn ngắn hạn.");
    rs.e(3, "Lý thuyết trọng tâm", "Trung bình", "Phân tích 7 chiến lược lai ghép (Hybrid Recommender Systems) theo phân loại của Robin Burke (Lecture 7).", ["Weighted, Switching, Mixed", "Feature Combination, Cascade", "Feature Augmentation, Meta-level"], "1. **Weighted**: cộng tuyến tính điểm từ nhiều bộ gợi ý ($w_1 s_1 + w_2 s_2$).\n2. **Switching**: chọn bộ gợi ý tùy trạng thái (VD: ít rating dùng Content-based, đủ rating chuyển CF).\n3. **Mixed**: hiển thị đồng thời kết quả từ nhiều bộ gợi ý trên cùng giao diện.\n4. **Feature Combination**: gộp đặc trưng từ CF làm đầu vào chung cho mô hình CBF/ML.\n5. **Cascade**: bộ gợi ý trước lọc/xếp hạng thô, bộ sau tinh chỉnh thứ tự.\n6. **Feature Augmentation**: đầu ra (xếp hạng/dự đoán) của bộ này làm đặc trưng bổ sung cho bộ kia.\n7. **Meta-level**: cả mô hình đã học của bộ này trở thành đầu vào cho bộ tiếp theo.");
    rs.e(4, "Lý thuyết trọng tâm", "Khó", "Phân tích các thách thức thực tế của Hệ khuyến nghị ngoài Accuracy/RMSE: Cold-Start, Diversity, Novelty, Serendipity và Popularity Bias.", ["Chỉ tiêu ngoài độ chính xác", "Filter bubble", "Cách đánh giá & khắc phục"], "Tối ưu thuần RMSE/NDCG dễ tạo **bong bóng lọc (filter bubble)** và thiên lệch phổ biến (**popularity bias** — chỉ gợi ý phim/sản phẩm bán chạy).\n\n- **Diversity (Đa dạng)**: mức độ khác nhau giữa các mục trong cùng danh sách Top-K (đo bằng $1 - \\overline{\\text{sim}}(i, j)$).\n- **Novelty (Mới lạ)**: khả năng gợi ý mục ít phổ biến mà người dùng chưa biết (dựa trên $-\\log p(i)$).\n- **Serendipity (Bất ngờ hữu ích)**: vừa bất ngờ (khác lịch sử thông thường) vừa được người dùng thích.\n- **Xử lý Cold-Start**: dùng Content-based/Knowledge-based, hỏi sở thích ban đầu (onboarding), hoặc dữ liệu nhân khẩu học / phiên đầu.");
    rs.c({
      id: 1, level: "Trung bình", title: "Item-based CF với Adjusted Cosine Similarity",
      problemStatement: "Viết hàm tính ma trận tương đồng **Adjusted Cosine** giữa các item từ ma trận rating $R$ (trừ trung bình theo từng **user** $\\bar{r}_u$, dùng `np.nan` cho ô trống).",
      sampleInput: "R shape (4 users, 3 items) có np.nan", sampleOutput: "Độ tương đồng Adjusted Cosine ∈ [-1, 1] giữa từng cặp item.",
      approach: "Trừ trung bình hàng (user mean), rồi tính Cosine trên tập user cùng đánh giá cả 2 item.",
      solutionCode: "import numpy as np\n\ndef adjusted_cosine_sim(R, i, j):\n    user_means = np.nanmean(R, axis=1)\n    mask = ~np.isnan(R[:, i]) & ~np.isnan(R[:, j])\n    if mask.sum() == 0: return 0.0\n    a = R[mask, i] - user_means[mask]\n    b = R[mask, j] - user_means[mask]\n    denom = np.linalg.norm(a) * np.linalg.norm(b)\n    return float(np.dot(a, b) / denom) if denom > 0 else 0.0\n\nR = np.array([[5,3,np.nan],[4,np.nan,2],[1,1,5],[np.nan,4,4]], dtype=float)\nprint('sim(0,1)=', round(adjusted_cosine_sim(R, 0, 1), 4))",
      edgeCases: ["Tránh chia cho 0 khi mọi hiệu bằng 0 hoặc không có user đồng đánh giá."]
    });
    rs.c({
      id: 2, level: "Khó", title: "Hàm mất mát BPR (Bayesian Personalized Ranking) với NumPy",
      problemStatement: "Cài đặt tính toán **BPR Loss** (kèm phạt L2) cho bộ ba $(u, i, j)$ với $i$ là item tương tác (positive) và $j$ là item lấy mẫu âm (negative).",
      sampleInput: "scores_u_i = 1.8, scores_u_j = 0.5", sampleOutput: "loss = -ln(sigmoid(1.8 - 0.5)) ≈ 0.239.",
      approach: "$\\mathcal{L}_{\\text{BPR}} = -\\ln \\sigma(\\hat{x}_{ui} - \\hat{x}_{uj}) + \\lambda\\|\\Theta\\|^2$ — sử dụng `logaddexp(0, -diff)` để ổn định số.",
      solutionCode: "import numpy as np\n\ndef bpr_loss(u_emb, i_emb, j_emb, reg=1e-4):\n    diff = np.sum(u_emb * (i_emb - j_emb), axis=-1)\n    rank_loss = np.mean(np.logaddexp(0.0, -diff))\n    reg_loss = reg * np.mean(np.sum(u_emb**2 + i_emb**2 + j_emb**2, axis=-1))\n    return float(rank_loss + reg_loss)\n\nu = np.array([[1.0, 0.5]])\ni = np.array([[1.2, 1.2]])\nj = np.array([[0.3, 0.4]])\nprint('BPR loss:', round(bpr_loss(u, i, j), 4))",
      edgeCases: ["Dùng `np.logaddexp(0, -diff)` thay vì `-np.log(sigmoid(diff))` để tránh tràn số khi `diff` âm rất lớn."]
    });
  }

  /* ---------- NLP ---------- */
  var n = adder("nlp", "x");
  if (n) {
    n.m(1, "N-gram", "Dễ", "Ước lượng bigram MLE $P(w_i\\mid w_{i-1})$ bằng?", ["$C(w_{i-1}w_i)/C(w_{i-1})$", "$C(w_i)/N$", "$C(w_{i-1})/C(w_i)$", "$1/|V|$"], 0, "Số lần cặp xuất hiện chia số lần từ đứng trước xuất hiện.");
    n.m(2, "N-gram", "Trung bình", "Làm trơn Laplace cho bigram?", ["$(C+1)/(C(w_{i-1})+|V|)$", "$(C+1)/(C(w_{i-1})+1)$", "$C/(C(w_{i-1})+|V|)$", "$(C+|V|)/C(w_{i-1})$"], 0, "Cộng 1 vào tử và $|V|$ vào mẫu để tổng xác suất vẫn bằng 1.");
    n.m(3, "N-gram", "Dễ", "Perplexity thấp hơn nghĩa là?", ["Mô hình ngôn ngữ tốt hơn", "Mô hình tệ hơn", "Không liên quan", "Corpus ngắn hơn"], 0, "Perplexity là nghịch đảo xác suất chuẩn hóa theo độ dài; thấp = dự đoán tốt.");
    n.m(4, "HMM", "Trung bình", "Độ phức tạp Viterbi với $N$ từ và $T$ nhãn?", ["$O(NT)$", "$O(NT^2)$", "$O(N^2T)$", "$O(T^N)$"], 1, "Mỗi ô $(t,i)$ xét $T$ nhãn trước đó.");
    n.m(5, "Cú pháp", "Trung bình", "CKY yêu cầu văn phạm ở dạng?", ["CFG tùy ý", "Chuẩn Chomsky (CNF)", "Chính quy", "Phụ thuộc"], 1, "Mỗi luật là $A\\to BC$ hoặc $A\\to a$.");
    n.m(6, "Cú pháp", "Trung bình", "Độ phức tạp CKY theo độ dài câu $n$?", ["$O(n)$", "$O(n^2)$", "$O(n^3)$", "$O(2^n)$"], 2, "Ba vòng lặp: độ dài span, vị trí đầu, điểm tách.");
    n.m(7, "NER", "Dễ", "Trong lược đồ BIO, 'Hà' 'Nội' (địa danh) gán nhãn?", ["B-LOC I-LOC", "I-LOC B-LOC", "B-LOC B-LOC", "O O"], 0, "Từ đầu thực thể là B, từ tiếp theo là I.");
    n.m(8, "Đánh giá", "Trung bình", "F1 là?", ["Trung bình cộng P và R", "Trung bình điều hòa của P và R", "Tích của P và R", "Max(P,R)"], 1, "$F_1=2PR/(P+R)$.");
    n.m(9, "Embedding", "Trung bình", "Skip-gram dự đoán?", ["Từ trung tâm từ ngữ cảnh", "Ngữ cảnh từ từ trung tâm", "Từ tiếp theo duy nhất", "Nhãn từ loại"], 1, "Skip-gram: từ trung tâm → các từ ngữ cảnh; CBOW ngược lại.");
    n.m(10, "QA", "Dễ", "Exact Match (EM) bằng 1 khi?", ["Câu trả lời trùng một đáp án mẫu sau chuẩn hóa", "Có từ chung", "F1>0.5", "Dài hơn đáp án"], 0, "EM yêu cầu khớp hoàn toàn với ít nhất một đáp án tham chiếu.");
    n.v(1, "Dễ", "Nhập nhằng trong ngôn ngữ tự nhiên là gì? Cho ví dụ.", "Một câu/từ có nhiều cách hiểu: từ vựng (đa nghĩa), cú pháp (gắn PP: 'bắt chuột trong bẫy').", "Hỏi: cách xử lý bằng ngữ cảnh?");
    n.v(2, "Khó", "Vì sao Viterbi tối ưu hơn duyệt mọi chuỗi nhãn?", "Quy hoạch động tận dụng tính Markov: lưu xác suất tốt nhất kết thúc ở mỗi nhãn tại mỗi bước, giảm $O(T^N)$ xuống $O(NT^2)$.", "Hỏi: backpointer dùng để làm gì?");
    n.v(3, "Trung bình", "So sánh Skip-gram và CBOW trong Word2Vec?", "CBOW lấy trung bình ngữ cảnh dự đoán từ giữa (nhanh hơn, tốt cho từ phổ biến). Skip-gram lấy từ giữa dự đoán từng từ ngữ cảnh (tốt hơn cho từ hiếm và tập dữ liệu nhỏ).", "Hỏi: Negative Sampling giải quyết bài toán gì?");
    n.v(4, "Trung bình", "Tại sao NER dùng lược đồ BIO / BIOES thay vì chỉ IO?", "Lược đồ IO không tách được hai thực thể cùng loại đứng sát nhau (VD: `[PER An] [PER Bình]`); nhãn `B-` đánh dấu ranh giới bắt đầu thực thể mới.", "Hỏi: Đánh giá NER theo token hay theo span thực thể?");
    n.v(5, "Trung bình", "So sánh đánh giá Extractive QA bằng Exact Match (EM) và Token-level F1?", "EM nghiêm ngặt (1 nếu khớp hoàn toàn sau bỏ dấu câu/mạo từ/viết hoa, ngược lại 0). F1 linh hoạt hơn vì tính độ chồng lấp token giữa dự đoán và đáp án chuẩn.", "Hỏi: Mô hình BERT tìm đáp án extractive bằng cách nào? (Dự đoán logit start & end!).");
    n.v(6, "Khó", "Vì sao cần làm trơn (Smoothing) trong N-gram LM và làm sao tránh underflow khi tính xác suất câu?", "Chỉ cần 1 bigram chưa thấy trong tập train ($C=0$) là xác suất cả câu bằng 0 và Perplexity thành $\\infty$. Khắc phục bằng Laplace/Add-k/Kneser-Ney/Backoff. Để tránh underflow khi nhân nhiều số nhỏ, cộng trong không gian **log-probability**.", "Hỏi: Nhược điểm chính của Laplace smoothing là gì?");
    n.c({
      id: 1, level: "Trung bình", title: "Bigram Language Model (Laplace) & Perplexity",
      problemStatement: "Xây dựng mô hình Bigram có làm trơn Laplace từ corpus nhỏ (đã chèn `<s>`, `</s>`) và tính **Perplexity** của câu kiểm thử.",
      sampleInput: "train=['<s> tôi học nlp </s>', '<s> tôi thích học </s>'], test='<s> tôi học </s>'", sampleOutput: "Perplexity hữu hạn > 1.",
      approach: "Đếm unigram/bigram, áp dụng $P(w_i\\mid w_{i-1}) = \\frac{C(w_{i-1},w_i)+1}{C(w_{i-1})+|V|}$, lấy `exp(-mean(log P))`.",
      solutionCode: "import math\nfrom collections import Counter\n\ndef bigram_ppl(train_sents, test_sent):\n    uni, bi = Counter(), Counter()\n    vocab = set()\n    for s in train_sents:\n        toks = s.split()\n        vocab.update(toks)\n        for i, w in enumerate(toks):\n            uni[w] += 1\n            if i > 0: bi[(toks[i-1], w)] += 1\n    V = len(vocab)\n    toks = test_sent.split()\n    logp = 0.0\n    for i in range(1, len(toks)):\n        p = (bi[(toks[i-1], toks[i])] + 1) / (uni[toks[i-1]] + V)\n        logp += math.log(p)\n    return math.exp(-logp / (len(toks) - 1))\n\nprint('PPL:', round(bigram_ppl(['<s> tôi học nlp </s>', '<s> tôi thích học </s>'], '<s> tôi học </s>'), 4))",
      edgeCases: ["Cần cộng `|V|` ở mẫu số, không phải `|V|+1` nếu `<s>` đã có trong `vocab` (trừ `<s>` nếu không dự đoán `<s>`)."]
    });
    n.c({
      id: 2, level: "Khó", title: "Thuật toán Viterbi (Log-space) cho gán nhãn từ loại HMM",
      problemStatement: "Cài đặt thuật toán Viterbi trong không gian log tìm chuỗi nhãn tối ưu cho câu đầu vào khi biết ma trận xác suất chuyển `A`, phát xạ `B` và khởi tạo `pi`.",
      sampleInput: "words = ['tôi', 'đọc', 'sách'], tags = ['N', 'V']", sampleOutput: "Chuỗi nhãn tối ưu ['N', 'V', 'N'].",
      approach: "Quy hoạch động $V_t(j) = \\max_i [V_{t-1}(i) + \\log A_{ij}] + \\log B_j(w_t)$ và lưu `backpointer`.",
      solutionCode: "import math\n\ndef viterbi(words, tags, pi, A, B):\n    NEG = -1e18\n    lg = lambda p: math.log(p) if p > 0 else NEG\n    V = [{t: lg(pi[t]) + lg(B[t].get(words[0], 0)) for t in tags}]\n    bp = []\n    for w in words[1:]:\n        cur, ptr = {}, {}\n        for t in tags:\n            best_p, best_s = max((V[-1][p] + lg(A[p][t]), p) for p in tags)\n            cur[t] = best_p + lg(B[t].get(w, 0))\n            ptr[t] = best_s\n        V.append(cur); bp.append(ptr)\n    best = max(tags, key=lambda t: V[-1][t])\n    path = [best]\n    for ptr in reversed(bp):\n        path.append(ptr[path[-1]])\n    return list(reversed(path))\n\ntags = ['N', 'V']\npi = {'N': 0.8, 'V': 0.2}\nA = {'N': {'N': 0.2, 'V': 0.8}, 'V': {'N': 0.9, 'V': 0.1}}\nB = {'N': {'tôi': 0.5, 'sách': 0.5}, 'V': {'đọc': 1.0}}\nprint(viterbi(['tôi', 'đọc', 'sách'], tags, pi, A, B))",
      edgeCases: ["Từ OOV (không có trong từ điển) cần làm trơn xác suất phát xạ nhỏ thay vì 0 tuyệt đối."]
    });
  }

  /* ---------- CHUỖI THỜI GIAN ---------- */
  var t = adder("timeseries", "x");
  if (t) {
    t.m(1, "Mô hình", "Dễ", "AR(1) $Y_t=1.2Y_{t-1}+\\varepsilon_t$ có dừng không?", ["Có", "Không, vì $|\\phi|>1$", "Chỉ khi $\\varepsilon=0$", "Không xác định"], 1, "Điều kiện dừng AR(1): $|\\phi_1|<1$.");
    t.m(2, "ACF/PACF", "Trung bình", "ACF cắt sau độ trễ 2, PACF giảm dần gợi ý?", ["AR(2)", "MA(2)", "ARMA(2,2)", "Nhiễu trắng"], 1, "ACF cắt sau $q$ → MA(q).");
    t.m(3, "Sai phân", "Dễ", "Sai phân bậc 1 loại bỏ?", ["Xu hướng tuyến tính", "Mùa vụ 12 tháng", "Nhiễu", "Ngoại lai"], 0, "$Y_t-Y_{t-1}$ khử xu hướng tuyến tính; mùa vụ cần sai phân mùa.");
    t.m(4, "Đánh giá", "Trung bình", "MAPE không dùng được khi?", ["Có giá trị thực bằng 0", "Chuỗi dài", "Có xu hướng", "Có mùa vụ"], 0, "Chia cho giá trị thực $y_t$ nên lỗi khi $y_t=0$ và bất đối xứng với giá trị nhỏ.");
    t.m(5, "Làm mịn", "Trung bình", "EMA chu kỳ $n=9$ có $\\alpha=?$", ["0.1", "0.2", "0.25", "0.5"], 1, "$\\alpha=2/(n+1)=2/10=0.2$.");
    t.m(6, "Làm mịn", "Dễ", "SMA(3) của 3, 6, 9 tại điểm cuối?", ["5", "6", "7", "9"], 1, "$(3+6+9)/3=6$.");
    t.m(7, "Kiểm định", "Trung bình", "ADF cho p-value = 0.01. Kết luận?", ["Bác bỏ $H_0$: chuỗi dừng", "Không bác bỏ: không dừng", "Chuỗi có mùa vụ", "Cần lấy log"], 0, "$H_0$: có nghiệm đơn vị. p nhỏ → bác bỏ → dừng.");
    t.m(8, "Đánh giá", "Trung bình", "Cách chia dữ liệu đúng khi kiểm chứng mô hình dự báo?", ["K-fold xáo trộn", "Walk-forward giữ thứ tự thời gian", "Chọn ngẫu nhiên 20%", "Dùng toàn bộ để train"], 1, "Xáo trộn gây rò rỉ dữ liệu tương lai.");
    t.v(1, "Dễ", "Chuỗi thời gian khác dữ liệu cắt ngang ở điểm nào?", "Các quan sát có thứ tự và phụ thuộc theo thời gian nên không độc lập; phải giữ thứ tự khi chia và đánh giá.", "Hỏi: hệ quả với cross-validation?");
    t.v(2, "Khó", "Vì sao chuẩn hóa EWMA chỉ dùng quá khứ $\\mu_{t-1},v_{t-1}$?", "Tránh rò rỉ thông tin tương lai: tại thời điểm dự báo chưa biết $x_t$ nên thống kê chỉ được tính từ quá khứ.", "Hỏi: chọn $\\lambda$ thế nào?");
    t.v(3, "Trung bình", "Phân rã STL ưu việt hơn phân rã cổ điển (Classical Decomposition) ở những điểm nào?", "STL dùng hồi quy cục bộ LOESS nên: xử lý được mọi chu kỳ mùa vụ, cho phép mùa vụ **thay đổi dần theo thời gian**, bền hơn với ngoại lai (robust weights), và không bị mất giá trị ở hai đầu chuỗi.", "Hỏi: Khi nào nên chọn mô hình nhân (multiplicative) thay vì cộng?");
    t.v(4, "Trung bình", "Giải thích ý nghĩa 7 tham số của $\\text{SARIMA}(p,d,q)(P,D,Q)_s$ và cách chọn $d, D$?", "$(p,d,q)$ cho thành phần không mùa vụ (AR, sai phân thường, MA); $(P,D,Q)_s$ cho thành phần mùa vụ chu kỳ $s$. Chọn $d$ và $D$ sao cho chuỗi dừng theo ADF/KPSS và tránh quá sai phân (over-differencing làm tăng phương sai).", "Hỏi: Hiện tượng lag 1 âm gần -0.5 trên ACF cảnh báo điều gì?");
    t.c({
      id: 1, level: "Trung bình", title: "Chuẩn hóa trực tuyến EWMA không nhìn trước (Leak-free)",
      problemStatement: "Cho chuỗi số `x` và hệ số làm mịn `lam`, tính $z_t = (x_t - \\mu_{t-1}) / \\sqrt{v_{t-1}}$ chỉ sử dụng thông tin quá khứ rồi mới cập nhật $\\mu_t, v_t$.",
      sampleInput: "x = [10, 11, 10.5, 13, 12], lam = 0.2", sampleOutput: "Dãy z_t chuẩn hóa nhân quả (bỏ phần tử đầu).",
      approach: "Khởi tạo $\\mu_0 = x_0, v_0 = 10^{-4}$; ở mỗi bước $t \\ge 1$, tính $z_t$ từ $\\mu_{t-1}, v_{t-1}$ **trước**, sau đó mới cập nhật $\\mu_t, v_t$.",
      solutionCode: "import math\n\ndef ewma_zscore_causal(x, lam=0.2, eps=1e-8):\n    mu, var = x[0], 1.0\n    z = [0.0]\n    for t in range(1, len(x)):\n        z.append((x[t] - mu) / math.sqrt(var + eps))\n        mu = lam * x[t] + (1 - lam) * mu\n        var = lam * (x[t] - mu) ** 2 + (1 - lam) * var\n    return z\n\nprint([round(v, 3) for v in ewma_zscore_causal([10, 11, 10.5, 13, 12], 0.2)])",
      edgeCases: ["Đảm bảo `eps` > 0 tránh chia 0 khi chuỗi hằng số."]
    });
    t.c({
      id: 2, level: "Trung bình", title: "Walk-Forward Validation với MAE, RMSE và sMAPE",
      problemStatement: "Đánh giá dự báo Naive ($\\hat{y}_t = y_{t-1}$) bằng chiến lược Walk-forward mở rộng cửa sổ và tính MAE, RMSE, sMAPE.",
      sampleInput: "y = [100, 102, 105, 103, 108, 110]", sampleOutput: "Các chỉ số MAE, RMSE, sMAPE (%).",
      approach: "Lặp qua tập kiểm tra theo thứ tự thời gian, không xáo trộn.",
      solutionCode: "import math\n\ndef eval_metrics(y_true, y_pred):\n    n = len(y_true)\n    mae = sum(abs(a - b) for a, b in zip(y_true, y_pred)) / n\n    rmse = math.sqrt(sum((a - b) ** 2 for a, b in zip(y_true, y_pred)) / n)\n    smape = 100 * sum(2 * abs(a - b) / (abs(a) + abs(b) + 1e-9) for a, b in zip(y_true, y_pred)) / n\n    return mae, rmse, smape\n\ny = [100, 102, 105, 103, 108, 110]\ntrue_vals, preds = y[3:], [y[i-1] for i in range(3, len(y))]\nmae, rmse, smape = eval_metrics(true_vals, preds)\nprint(f'MAE={mae:.3f}, RMSE={rmse:.3f}, sMAPE={smape:.2f}%')",
      edgeCases: ["sMAPE xử lý an toàn hơn MAPE khi `y_true == 0` nhờ cộng `1e-9`."]
    });
    t.f([
      ["Khái niệm", "Chuỗi dừng yếu (Weakly Stationary) cần 3 điều kiện?", "Kỳ vọng hằng $E[Y_t]=\\mu$, phương sai hằng $\\text{Var}(Y_t)=\\sigma^2$, hiệp phương sai $\\text{Cov}(Y_t, Y_{t-k})$ chỉ phụ thuộc độ trễ $k$."],
      ["So sánh", "ACF vs PACF nhận diện AR(p) và MA(q)?", "AR(p): PACF cắt sau $p$, ACF tắt dần. MA(q): ACF cắt sau $q$, PACF tắt dần."],
      ["Công thức", "Sai phân mùa vụ chu kỳ $s$?", "$\\nabla_s Y_t = Y_t - Y_{t-s}$."],
      ["Khái niệm", "Kiểm định KPSS ngược gì với ADF?", "ADF: $H_0$ là **không dừng** (có unit root). KPSS: $H_0$ là **dừng**. p nhỏ ở ADF $\\to$ dừng; p lớn ở KPSS $\\to$ dừng."],
      ["Công thức", "Đọc tiêu chí chọn mô hình AIC / BIC?", "$\\text{AIC}=2k-2\\ln L$; $\\text{BIC}=k\\ln n - 2\\ln L$. Càng nhỏ càng tốt (BIC phạt độ phức tạp nặng hơn)."],
      ["Khái niệm", "Holt vs Holt-Winters?", "Holt xử lý Level + Trend. Holt-Winters thêm thành phần Seasonal (cộng hoặc nhân)."],
      ["Khái niệm", "Rò rỉ dữ liệu (Data Leakage) hay gặp trong TS?", "Fit scaler trên toàn bộ chuỗi trước khi chia train/test, hoặc dùng K-Fold xáo trộn ngẫu nhiên."],
      ["Công thức", "sMAPE khắc phục nhược điểm gì của MAPE?", "Đối xứng hơn giữa dự báo thừa/thiếu và tránh chia trực tiếp cho 0 (mẫu là $|y|+\\hat{y}$)."],
      ["Khái niệm", "Kiểm tra phần dư (Residual diagnostics)?", "Phần dư tốt phải là **nhiễu trắng**: trung bình 0, không tự tương quan (Ljung-Box p > 0.05)."],
      ["Công thức", "Điều kiện dừng AR(1) & khả nghịch MA(1)?", "AR(1): $|\\phi_1|<1$. MA(1): $|\\theta_1|<1$."],
      ["Khái niệm", "Biến đổi Box-Cox dùng khi nào?", "Khi phương sai tăng dần theo mức độ chuỗi (heteroscedasticity); $\\lambda=0$ tương ứng lấy $\\ln$."],
      ["Khái niệm", "EWMA gán trọng số thế nào?", "Giảm theo hàm mũ: quan sát mới nhất có trọng số $\\lambda$, quan sát cách $k$ bước có $\\lambda(1-\\lambda)^k$."]
    ]);
  }

  /* ---------- TRUY XUẤT THÔNG TIN ---------- */
  var r = adder("ir", "x");
  if (r) {
    r.m(1, "Chỉ mục", "Dễ", "Hợp hai danh sách posting đã sắp xếp (AND) có độ phức tạp?", ["$O(x+y)$", "$O(xy)$", "$O(x\\log y)$", "$O(1)$"], 0, "Duyệt đồng thời hai con trỏ.");
    r.m(2, "TF-IDF", "Dễ", "$N=1000$, $df=10$. $\\text{idf}=\\log_{10}(N/df)$?", ["1", "2", "3", "100"], 1, "$\\log_{10}100=2$.");
    r.m(3, "Đánh giá", "Dễ", "Top-5 có 3 tài liệu liên quan. Precision@5?", ["0.3", "0.5", "0.6", "0.75"], 2, "$3/5=0.6$.");
    r.m(4, "Đánh giá", "Dễ", "Có 10 tài liệu liên quan, lấy được 3. Recall?", ["0.3", "0.6", "0.7", "1"], 0, "$3/10=0.3$.");
    r.m(5, "Đánh giá", "Trung bình", "Xếp hạng: liên quan, không, liên quan (tổng 2 liên quan). AP?", ["0.667", "0.833", "1", "0.5"], 1, "$(1/1+2/3)/2=0.833$.");
    r.m(6, "Đánh giá", "Dễ", "Tài liệu liên quan đầu tiên ở hạng 4. Reciprocal rank?", ["0.25", "0.5", "4", "0.4"], 0, "$1/4$.");
    r.m(7, "Nén", "Trung bình", "Mã gamma của 5?", ["11001", "1101", "110101", "10101"], 0, "$5=101_2$, offset 01, độ dài 2 → unary(3)=110; ghép: 11001.");
    r.m(8, "Xếp hạng", "Trung bình", "Tham số $k_1$ trong BM25 điều khiển?", ["Độ bão hòa của tần suất từ", "Chuẩn hóa độ dài", "IDF", "Số tài liệu"], 0, "$k_1$ lớn thì TF tăng gần tuyến tính, nhỏ thì bão hòa nhanh.");
    r.e(1, "Lý thuyết trọng tâm", "Trung bình", "So sánh Chỉ mục Permuterm và Chỉ mục k-gram trong truy vấn đại diện (Wildcard Queries).", ["Xoay vòng kèm `$`", "Biến đổi truy vấn", "Bắt buộc bước lọc hậu kiểm (post-filtering) với k-gram"], "**Permuterm Index**: gắn ký tự kết thúc `$` vào mỗi từ rồi xoay vòng mọi hoán vị trỏ về từ gốc (VD: `hello$` sinh `$hello`, `o$hell`...). Truy vấn `X*Y` xoay thành `Y$X*` để tra tiền tố trên B-tree cực nhanh — **nhược điểm**: từ điển phình ~5–10×.\n\n**k-gram Index**: lưu từ khóa gồm $k$ ký tự liên tiếp (kèm `$` biên). Truy vấn `mon*` tra `$mo AND mon`. Tiết kiệm bộ nhớ hơn nhưng có thể sinh **dương tính giả** nên bắt buộc lọc hậu kiểm (post-filtering) đối chiếu lại regex gốc.");
    r.e(2, "Lý thuyết trọng tâm", "Trung bình", "Trình bày nguyên lý nén danh sách posting bằng Gap Encoding, Variable Byte (VB) và Elias Gamma.", ["Lưu hiệu d-gap", "Bit tiếp nối VB", "Unary length + offset"], "Do `docID` tăng dần, trước hết lưu **khoảng cách (gap)** $d_i - d_{i-1}$ để thu được toàn số nguyên nhỏ.\n\n- **Variable Byte (VB)**: dùng số nguyên byte; 7 bit thấp chứa dữ liệu, **bit cao nhất (MSB)** = `1` đánh dấu byte kết thúc số, `0` là còn byte tiếp theo.\n- **Elias Gamma**: tách số $x \\ge 1$ thành `length` (mã unary của $\\lfloor \\log_2 x \\rfloor$ số `1` + một số `0`) nối với `offset` (phần nhị phân bỏ bit `1` đầu). Nén rất gọn cho gap nhỏ nhưng giải mã chậm hơn VB ở mức CPU.");
    r.e(3, "Lý thuyết trọng tâm", "Trung bình", "Phân tích thuật toán Rocchio Relevance Feedback và mở rộng truy vấn (Query Expansion).", ["Công thức Rocchio", "Explicit vs Pseudo-RF", "Query drift"], "$$\\vec{q}_m = \\alpha \\vec{q}_0 + \\frac{\\beta}{|D_r|}\\sum_{\\vec{d}_j\\in D_r}\\vec{d}_j - \\frac{\\gamma}{|D_{nr}|}\\sum_{\\vec{d}_j\\in D_{nr}}\\vec{d}_j$$\nKéo vector truy vấn **về gần trọng tâm tài liệu liên quan** và **ra xa tài liệu không liên quan** (thường $\\alpha=1, \\beta=0.75, \\gamma=0.15\\text{--}0.25$).\n\n- **Explicit RF**: người dùng tự gắn nhãn. **Pseudo-RF**: giả định top-$k$ kết quả đầu tiên là liên quan (cải thiện recall nhưng có nguy cơ **query drift** nếu top-$k$ nhiễu).");
    r.e(4, "Lý thuyết trọng tâm", "Trung bình", "So sánh 3 thước đo xếp hạng chuẩn của IR: MAP, MRR và nDCG@K.", ["Nhị phân vs Đa mức", "Nhạy vị trí đầu", "Công thức"], "- **MRR** $= \\frac{1}{|Q|}\\sum \\frac{1}{\\text{rank}_i}$: chỉ quan tâm **tài liệu liên quan ĐẦU TIÊN** (hợp câu hỏi QA/tìm trang chủ).\n- **MAP** $= \\frac{1}{|Q|}\\sum \\text{AP}(q)$: xét mọi tài liệu liên quan (nhãn nhị phân 0/1), thưởng cao khi các tài liệu đúng dồn lên đầu.\n- **nDCG@K** $= \\text{DCG@K}/\\text{IDCG@K}$: hỗ trợ **nhiều mức độ liên quan** (0, 1, 2, 3...) và chiết khấu theo $\\log_2(i+1)$ — chuẩn vàng của Web Search và RecSys.");
    r.v(1, "Dễ", "Chỉ mục ngược (inverted index) là gì?", "Ánh xạ từ mỗi term đến danh sách posting các tài liệu chứa term đó, giúp tìm kiếm nhanh.", "Hỏi: lưu thêm vị trí để làm gì?");
    r.v(2, "Khó", "Vì sao đánh giá hệ truy xuất cần tập đánh giá có nhãn?", "Cần tập tài liệu, truy vấn và nhận định liên quan để tính P, R, MAP, nDCG một cách khách quan.", "Hỏi: pooling hoạt động thế nào?");
    r.v(3, "Trung bình", "Skip pointers trong danh sách posting giúp tăng tốc giao AND thế nào và đặt khoảng cách bao nhiêu?", "Cho phép nhảy qua nhiều `docID` không khớp khi giao hai list chênh lệch độ dài. Quy tắc kinh điển đặt khoảng cách bước nhảy là **$L = \\lfloor\\sqrt{P}\\rfloor$** (căn bậc hai độ dài danh sách posting).", "Hỏi: Chỉ mục tĩnh vs động ảnh hưởng ra sao tới skip list?");
    r.v(4, "Trung bình", "Trong kỳ thi Code trên `aichallenge.ptit.edu.vn`, tại sao BM25 thường vượt trội TF-IDF thuần?", "BM25 có **độ bão hòa tần suất từ** (nhờ tham số $k_1$: từ xuất hiện 50 lần không mạnh gấp 50 lần xuất hiện 1 lần) và **chuẩn hóa độ dài tài liệu** tinh vi hơn (nhờ tham số $b$).", "Hỏi: Cách tinh chỉnh $(k_1, b)$ nhanh trong bài thi code?");
  }
})();
