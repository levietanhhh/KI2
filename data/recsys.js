window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["recsys"] = {
  id: "recsys",
  code: "",
  name: "Hệ Khuyến Nghị",
  shortName: "Hệ Khuyến Nghị",
  englishName: "Recommender Systems",
  instructor: "TS. Đào Thị Thúy Quỳnh — Bộ môn KHMT, Khoa CNTT1 (PTIT) · Giáo trình: Jannach et al. (2010), Ricci et al. (2015), Aggarwal (2016)",
  accent: "#2563eb",
  accentSoft: "rgba(37, 99, 235, 0.10)",
  icon: "sparkles",
  folderPath: "../Hệ Khuyến Nghị",
  description: "Môn học nền tảng và nâng cao về hệ thống khuyến nghị: Lọc cộng tác (Memory-based, Matrix Factorization, DeepMF, NeuMF, LightGCN, WMF, BPR), Gợi ý nội dung (TF-IDF, Rocchio), Gợi ý tri thức (CSP, MAUT, Case-based, Critiquing), Gợi ý phiên (Apriori, RNN/LSTM, SASRec/BERT4Rec), Hệ lai ghép (7 chiến lược Burke) và Đánh giá hiệu quả.",
  sourceFiles: [
    { label: "L0 — Giới thiệu môn học", path: "../Hệ Khuyến Nghị/L0_Gioi_thieu_mon_hoc.pdf", type: "pdf" },
    { label: "L1 — Giới thiệu Hệ Khuyến Nghị", path: "../Hệ Khuyến Nghị/L1_Gioi_thieu_RecSys.pdf", type: "pdf" },
    { label: "L2 — Lọc cộng tác cơ bản", path: "../Hệ Khuyến Nghị/L2_Gợi ý dựa trên lọc cộng tác_Cơ bản.pdf", type: "pdf" },
    { label: "L3.1 — Lọc cộng tác nâng cao (ML & NCF)", path: "../Hệ Khuyến Nghị/L3.1_Gợi ý dựa trên lọc cộng tác_Nâng cao.pdf", type: "pdf" },
    { label: "L3.2 — Lọc cộng tác nâng cao (LightGCN, WMF, BPR, ITE)", path: "../Hệ Khuyến Nghị/L3.2_Gợi ý dựa trên lọc cộng tác_Nâng cao.pdf", type: "pdf" },
    { label: "L4 — Gợi ý dựa trên nội dung", path: "../Hệ Khuyến Nghị/L4-Gợi ý dựa trên nội dung.pdf", type: "pdf" },
    { label: "L5 — Gợi ý dựa trên tri thức", path: "../Hệ Khuyến Nghị/L5-Gợi ý dựa trên tri thức.pdf", type: "pdf" },
    { label: "L6.1 — Gợi ý dựa trên phiên (Similarity & Apriori)", path: "../Hệ Khuyến Nghị/L6.1-Gợi ý dựa trên phiên.pdf", type: "pdf" },
    { label: "L6.2 — Gợi ý dựa trên phiên (RNN, LSTM, SASRec/BERT4Rec)", path: "../Hệ Khuyến Nghị/L6.2-Gợi ý dựa trên phiên.pdf", type: "pdf" },
    { label: "L7 — Kết hợp các kỹ thuật gợi ý (Hybrid)", path: "../Hệ Khuyến Nghị/L7_Gợi ý dựa trên lai ghép.pdf", type: "pdf" },
    { label: "Ngân hàng 80 câu trắc nghiệm có đáp án", path: "../Hệ Khuyến Nghị/dap_an_trac_nghiem_he_khuyen_nghi.pdf", type: "pdf" }
  ],
  examProfile: {
    assessmentBreakdown: [
      { component: "Chuyên cần", weight: "10%", note: "Tham gia đầy đủ 15 tuần học (10–12 tuần lý thuyết + 03 tuần trình bày BTL)." },
      { component: "Bài tập / BTL nhóm", weight: "10%", note: "Bài tập lớn nhóm: chọn bài toán thực tế, cài đặt mô hình, viết báo cáo và thuyết trình trong 3 tuần." },
      { component: "Kiểm tra giữa kỳ", weight: "10%", note: "Đánh giá kiến thức nửa đầu học phần (Tổng quan RecSys, Lọc cộng tác cơ bản & nâng cao)." },
      { component: "Thi cuối kỳ", weight: "70%", note: "Trọng số quyết định, bao quát toàn bộ 7 mô-đun lý thuyết, tính toán và đánh giá hệ gợi ý." }
    ],
    finalExamFormat: "Trắc nghiệm lý thuyết & bài tập tính toán nhanh (kèm bộ ngân hàng 80 câu ôn tập trọng tâm)",
    duration: "Theo lịch thi hết môn PTIT (slide L0 không ấn định cố định số phút)",
    examPlatform: "",
    structure: "Đề tập trung 2 trục chính: (1) Lý thuyết bản chất & phân biệt 6 họ thuật toán (CF cơ bản, CF nâng cao/MF/NCF/LightGCN/BPR, Content-based, Knowledge-based, Session-based, Hybrid) cùng đánh giá hệ gợi ý; (2) Tính toán tay chuẩn xác: Pearson, Cosine/Adjusted Cosine, User/Item-based Prediction, MF dot product & SGD, Naïve Bayes Prior, Support/Confidence/Lift, TF-IDF, Weighted Hybrid, Precision/Recall/DCG/nDCG.",
    keyRules: [
      "Thiếu bất kỳ điểm thành phần nào hoặc nghỉ quá 20% số buổi học thì KHÔNG ĐƯỢC THI HẾT MÔN (cấm thi).",
      "Tổng thời lượng 15 tuần: 10–12 tuần học lý thuyết + 03 tuần sinh viên báo cáo Bài tập lớn theo nhóm.",
      "Giáo trình tham khảo chính (L0): Jannach et al. (2010), Ricci et al. (2015), Aggarwal (2016).",
      "Đề cương mở rộng còn đề cập ứng dụng Học sâu cho Gợi ý tin tức (News RecSys) và Học tương phản (Contrastive Learning)."
    ],
    studyStrategy: [
      "Làm nhuần nhuyễn 100% bộ 80 câu trắc nghiệm chuẩn kèm theo — bao phủ toàn bộ khái niệm hay ra thi và các dạng bấm máy nhanh (Pearson, Cosine, TF-IDF, Confidence/Lift, DCG@K, Weighted Hybrid, MF).",
      "Phân biệt rạch ròi 3 trục dễ nhầm: Explicit vs Implicit feedback (WMF, BPR), Feature-as-Label (Naïve Bayes/Decision Tree) vs Representation Learning (MF, DeepMF, NeuMF, LightGCN), và 3 kiến trúc Hybrid (Monolithic, Parallelized, Pipelined).",
      "Không bỏ sót 2 chương ít xuất hiện trong 80 câu trắc nghiệm nhưng rất quan trọng ở câu tự luận & bảo vệ BTL: L5 Tri thức (CSP, MAUT Utility, Case-based MIB/LIB, Dynamic Critiquing) và L6 Phiên (Apriori, RNN/LSTM, SASRec/BERT4Rec).",
      "Khi bảo vệ BTL, chuẩn bị kỹ cách chia train/test theo thời gian (tránh rò rỉ dữ liệu), cách khắc phục Cold-start/Sparsity, và lý do chọn chỉ số xếp hạng (nDCG@K, Hit Rate@K) thay vì chỉ dùng RMSE."
    ]
  },
  theoryChapters: [
    {
      id: "ch1",
      number: "Chương 1",
      title: "Giới thiệu về Hệ Khuyến Nghị & Đánh giá hiệu quả",
      sourceFile: "../Hệ Khuyến Nghị/L1_Gioi_thieu_RecSys.pdf",
      sourceLabel: "L1_Gioi_thieu_RecSys.pdf",
      overview: "Nắm vững định nghĩa, vai trò kinh doanh, hai dạng bài toán đầu ra, sự khác biệt giữa Explicit và Implicit feedback, các thách thức kinh điển và hệ thống chỉ số đánh giá (MAE, RMSE, Precision, Recall, DCG, nDCG).",
      keyPoints: [
        {
          id: "ch1-1",
          title: "1.1 Bản chất Hệ Khuyến Nghị & Hai dạng đầu ra",
          blocks: [
            {
              type: "definition",
              term: "Hệ Khuyến Nghị (Recommender System — RecSys)",
              content: "Là hệ thống phần mềm và kỹ thuật cung cấp các đề xuất về những mục tin (**items** — phim, nhạc, sản phẩm, tin tức, khóa học...) có khả năng hữu ích và phù hợp nhất với một người dùng (**user**) cụ thể nhằm khắc phục tình trạng quá tải thông tin (information overload)."
            },
            {
              type: "bullets",
              title: "Hai dạng bài toán đầu ra cốt lõi",
              items: [
                "**Dự đoán giá trị (Numerical Prediction)**: Ước lượng một giá trị số thực $\\hat{r}_{u,i}$ phản ánh mức độ yêu thích dự kiến của user $u$ đối với một item $i$ cụ thể (thường nằm cùng thang điểm sao 1–5).",
                "**Xếp hạng / Gợi ý Top-N (Top-N Recommendation / Ranking)**: Trả về danh sách có thứ tự gồm $N$ items mà user $u$ có khả năng tương tác hoặc yêu thích cao nhất (không nhất thiết phải tái tạo chính xác điểm rating tuyệt đối)."
              ]
            },
            {
              type: "table",
              caption: "So sánh Phản hồi rõ ràng (Explicit) và Phản hồi tiềm ẩn (Implicit)",
              headers: ["Tiêu chí", "Explicit Feedback (Tường minh)", "Implicit Feedback (Tiềm ẩn)"],
              rows: [
                ["Hình thức thu thập", "Đánh giá sao (1–5), Like/Dislike, bình luận trực tiếp từ user", "Suy luận gián tiếp từ hành vi: click, xem, thời lượng xem, mua hàng, lịch sử tìm kiếm"],
                ["Biểu diễn dữ liệu", "Thang số liên tục hoặc rời rạc nhiều mức (ví dụ 1..5)", "Thường mã hóa nhị phân $0/1$ (có tương tác / chưa quan sát) hoặc tần suất kèm trọng số tin cậy"],
                ["Mật độ & Chi phí", "Rất thưa, ít dữ liệu, tốn công sức người dùng nhập", "Rất dồi dào, tự động thu thập miễn phí ở quy mô lớn"],
                ["Đặc trưng nhiễu", "Phản ánh trung thực ý thích (có cả tín hiệu thích và ghét)", "Chứa nhiều nhiễu (click nhầm, mua hộ), chỉ có phản hồi tích cực (không quan sát $\\neq$ ghét)"]
              ]
            }
          ]
        },
        {
          id: "ch1-2",
          title: "1.2 Phân loại tổng quan 6 hướng tiếp cận & Thách thức kinh điển",
          blocks: [
            {
              type: "table",
              caption: "Bản đồ 6 họ thuật toán Hệ Khuyến Nghị trong chương trình",
              headers: ["Hướng tiếp cận", "Nguồn dữ liệu chính", "Ý tưởng cốt lõi", "Hạn chế điển hình"],
              rows: [
                ["Lọc cộng tác (Collaborative Filtering)", "Ma trận tương tác/đánh giá User-Item", "Người có gu giống nhau sẽ thích item giống nhau (không cần metadata)", "Cold-start (user/item mới), dữ liệu thưa (sparsity)"],
                ["Gợi ý nội dung (Content-based)", "Thuộc tính/văn bản mô tả item + hồ sơ user", "Gợi ý các item tương đồng nội dung với những gì user từng thích", "Chuyên môn hóa quá mức (overspecialization), khó trích xuất đa phương tiện"],
                ["Gợi ý tri thức (Knowledge-based)", "Yêu cầu tường minh của user + cơ sở tri thức miền", "Suy diễn theo ràng buộc (CSP) hoặc độ tương đồng trường hợp (Case-based)", "Chi phí xây dựng và bảo trì tri thức chuyên gia cao"],
                ["Gợi ý theo phiên (Session-based)", "Chuỗi hành vi ẩn danh trong một phiên làm việc", "Dự đoán item kế tiếp theo thứ tự hành động ngắn hạn (Apriori, RNN, Transformer)", "Không nắm bắt được sở thích dài hạn nếu thiếu định danh user"],
                ["Nhân khẩu học / Ngữ cảnh", "Tuổi, giới tính, vị trí, thời điểm, thiết bị", "Phân nhóm hoặc điều chỉnh gợi ý theo bối cảnh thời gian thực", "Dễ thô (thiếu cá nhân hóa sâu), nhạy cảm quyền riêng tư"],
                ["Hệ lai ghép (Hybrid)", "Kết hợp nhiều nguồn dữ liệu / mô hình", "Phối hợp song song, lai khối hoặc đường ống để bù trừ khuyết điểm", "Kiến trúc phức tạp, khó hiệu chỉnh trọng số và đánh giá"]
              ]
            },
            {
              type: "bullets",
              title: "Các thách thức cốt lõi của Hệ Khuyến Nghị",
              items: [
                "**Khởi động lạnh (Cold-start problem)**: Xảy ra khi có *user mới* (chưa có lịch sử rating), *item mới* (chưa ai đánh giá), hoặc *hệ thống mới* (chưa có dữ liệu cộng đồng).",
                "**Độ thưa dữ liệu (Data Sparsity)**: Ma trận User-Item thường khuyết $> 99\\%$ ô, khiến khó tìm tập item chung giữa các cặp user.",
                "**Khả năng mở rộng (Scalability)**: Hàng triệu user và item đòi hỏi tính toán nhanh ở thời gian thực (offline pre-computation, ANN index, phân rã ma trận).",
                "**Hiệu ứng đuôi dài (Long-tail) & Thiên lệch phổ biến (Popularity bias)**: Số ít item nổi tiếng chiếm đa số tương tác, làm lu mờ các item ngách phù hợp hơn.",
                "**Đa dạng (Diversity), Mới lạ (Novelty), Bất ngờ thú vị (Serendipity)** và **Phòng chống tấn công bơm rating (Shilling attacks)**."
              ]
            }
          ]
        },
        {
          id: "ch1-3",
          title: "1.3 Các chỉ số đánh giá Hệ Khuyến Nghị (Evaluation Metrics)",
          blocks: [
            {
              type: "formula",
              title: "Nhóm 1 — Sai số dự đoán điểm số (Rating Prediction Accuracy)",
              latex: "\\text{MAE} = \\frac{1}{|T|} \\sum_{(u,i) \\in T} |r_{u,i} - \\hat{r}_{u,i}|, \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{|T|} \\sum_{(u,i) \\in T} (r_{u,i} - \\hat{r}_{u,i})^2}",
              legend: [
                "$T$: tập kiểm thử gồm các cặp $(u, i)$ đã biết rating thực $r_{u,i}$",
                "$\\hat{r}_{u,i}$: điểm số mô hình dự đoán",
                "RMSE phạt nặng hơn các sai số lớn (outliers) do bình phương hiệu; MAE phản ánh sai lệch tuyệt đối trung bình"
              ]
            },
            {
              type: "formula",
              title: "Nhóm 2 — Chất lượng tập gợi ý Top-K (Classification Metrics)",
              latex: "\\text{Precision}@K = \\frac{|\\text{Rec}@K \\cap \\text{Rel}|}{K}, \\qquad \\text{Recall}@K = \\frac{|\\text{Rec}@K \\cap \\text{Rel}|}{|\\text{Rel}|}, \\qquad F_1@K = \\frac{2 \\cdot P@K \\cdot R@K}{P@K + R@K}",
              legend: [
                "$\\text{Rec}@K$: danh sách $K$ item được hệ thống gợi ý",
                "$\\text{Rel}$: toàn bộ tập item thực sự liên quan (ground-truth) của người dùng",
                "Precision@K đo độ tinh khiết trong Top-K; Recall@K đo độ bao phủ trên tổng số item đúng thực tế"
              ]
            },
            {
              type: "formula",
              title: "Nhóm 3 — Đánh giá xếp hạng nhạy vị trí (DCG@K, nDCG@K & MRR)",
              latex: "\\text{DCG}@K = \\sum_{i=1}^{K} \\frac{\\text{rel}_i}{\\log_2(i+1)} \\quad \\text{hoặc} \\quad \\text{DCG}@K = \\sum_{i=1}^{K} \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i+1)}, \\qquad \\text{nDCG}@K = \\frac{\\text{DCG}@K}{\\text{IDCG}@K}",
              legend: [
                "$\\text{rel}_i$: mức độ liên quan thực tế của item đứng ở vị trí thứ $i$ ($i = 1, 2, \\dots, K$)",
                "$\\frac{1}{\\log_2(i+1)}$: hệ số chiết khấu theo vị trí (vị trí càng cao điểm càng lớn; tại $i=1$, $\\log_2(2) = 1$)",
                "$\\text{IDCG}@K$: DCG lý tưởng thu được khi sắp xếp các item theo thứ tự $\\text{rel}$ giảm dần",
                "$\\text{nDCG}@K \\in [0, 1]$ chuẩn hóa để so sánh công bằng giữa các user khác nhau",
                "$\\text{MRR} = \\frac{1}{|U|} \\sum_{u \\in U} \\frac{1}{\\text{rank}_u}$ (nghịch đảo thứ hạng của item đúng đầu tiên); $\\text{Hit Rate}@K$ đo tỉ lệ user có ít nhất 1 item đúng lọt vào Top-K"
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Bẫy kinh điển khi tính DCG@K trong đề thi trắc nghiệm",
              content: "1) Khi nhãn là **nhị phân** ($\\text{rel}_i \\in \\{0, 1\\}$), hai công thức $\\text{rel}_i$ và $2^{\\text{rel}_i}-1$ cho kết quả **giống hệt nhau** vì $2^1-1=1, 2^0-1=0$. 2) Khi nhãn **đa bậc** (ví dụ $\\{3, 2, 1\\}$ như câu 78), công thức chuẩn trong IR/RecSys thường dùng hàm gain mũ $2^{\\text{rel}_i}-1$ để nhấn mạnh item rất liên quan ($2^3-1=7$, $2^2-1=3$, $2^1-1=1$). Luôn kiểm tra kỹ mẫu số bắt đầu từ $\\log_2(1+1) = \\log_2(2) = 1$!"
            }
          ]
        }
      ]
    },
    {
      id: "ch2",
      number: "Chương 2",
      title: "Lọc cộng tác cơ bản (Memory-based CF & MF nền tảng)",
      sourceFile: "../Hệ Khuyến Nghị/L2_Gợi ý dựa trên lọc cộng tác_Cơ bản.pdf",
      sourceLabel: "L2_Gợi ý dựa trên lọc cộng tác_Cơ bản.pdf",
      overview: "Nắm trọn hai trụ cột của lọc cộng tác dựa trên bộ nhớ (User-based với Pearson và Item-based với Adjusted Cosine) cùng nền tảng lọc cộng tác dựa trên mô hình Matrix Factorization tối ưu bằng SGD.",
      keyPoints: [
        {
          id: "ch2-1",
          title: "2.1 Nguyên lý Lọc cộng tác thuần túy & Phân loại",
          blocks: [
            {
              type: "definition",
              term: "Lọc cộng tác thuần túy (Pure Collaborative Filtering)",
              content: "Chỉ sử dụng duy nhất **ma trận đánh giá / tương tác User-Item** làm dữ liệu đầu vào (không cần thông tin nội dung item hay nhân khẩu học user), khai thác trí tuệ đám đông để suy luận các ô đánh giá bị khuyết."
            },
            {
              type: "diagram",
              title: "Phân nhánh các kỹ thuật Lọc cộng tác",
              content: "Collaborative Filtering (User-Item Matrix)\n  ├── Memory-based (k-NN / Neighborhood-based)\n  │     ├── User-based CF  -> Tính sim(u, v) theo hàng (Pearson / Cosine)\n  │     └── Item-based CF  -> Tính sim(i, j) theo cột (Cosine / Adjusted Cosine)\n  └── Model-based (Học mô hình từ toàn bộ ma trận)\n        ├── Matrix Factorization (SVD, SGD, ALS, WMF, BPR)\n        ├── Feature-as-Label ML (Naïve Bayes, Decision Tree, ANN)\n        └── Deep & Graph Learning (DeepMF, NeuMF, LightGCN)"
            }
          ]
        },
        {
          id: "ch2-2",
          title: "2.2 User-based CF: Tương quan Pearson & Công thức dự đoán",
          blocks: [
            {
              type: "formula",
              title: "Hệ số tương quan Pearson giữa 2 người dùng a và b (Slide L2)",
              latex: "\\text{sim}(a, b) = \\frac{\\sum_{p \\in P} (r_{a,p} - \\bar{r}_a)(r_{b,p} - \\bar{r}_b)}{\\sqrt{\\sum_{p \\in P} (r_{a,p} - \\bar{r}_a)^2} \\cdot \\sqrt{\\sum_{p \\in P} (r_{b,p} - \\bar{r}_b)^2}} \\in [-1, +1]",
              legend: [
                "$P = I_a \\cap I_b$: tập các item **chung** mà cả user $a$ và user $b$ đều đã đánh giá",
                "$\\bar{r}_a, \\bar{r}_b$: giá trị đánh giá trung bình của user $a$ và user $b$",
                "Trừ đi $\\bar{r}_a, \\bar{r}_b$ giúp loại bỏ thiên lệch chấm điểm (người dễ tính vs người khó tính)"
              ]
            },
            {
              type: "formula",
              title: "Công thức dự đoán rating User-based CF (Weighted Sum Deviation)",
              latex: "\\text{pred}(a, p) = \\bar{r}_a + \\frac{\\sum_{b \\in N} \\text{sim}(a, b) \\cdot (r_{b,p} - \\bar{r}_b)}{\\sum_{b \\in N} |\\text{sim}(a, b)|}",
              legend: [
                "$N$: tập $k$ láng giềng gần nhất của $a$ đã từng đánh giá item $p$ (thường chọn $\\text{sim}(a,b) > 0$)",
                "$r_{b,p} - \\bar{r}_b$: độ lệch đánh giá của láng giềng $b$ trên item $p$ so với mức trung bình của chính $b$",
                "Lưu ý: Nếu đề bài chỉ cho điểm thô $r_{b,p}$ và $\\text{sim}(a,b)$ mà không cho $\\bar{r}_b$, dùng trung bình có trọng số giản lược $\\hat{r}_{a,p} = \\frac{\\sum \\text{sim}(a,b) \\cdot r_{b,p}}{\\sum |\\text{sim}(a,b)|}$"
              ]
            },
            {
              type: "bullets",
              title: "Cải tiến chọn láng giềng trong thực tế (Slide L2)",
              items: [
                "**Giới hạn tập láng giềng**: Chỉ chọn Top-$k$ user tương đồng nhất hoặc lọc theo ngưỡng $\\text{sim}(a,b) > \\theta$ để giảm nhiễu từ các user không liên quan.",
                "**Trọng số ý nghĩa (Significance Weighting)**: Phạt các cặp user có quá ít item đánh giá chung ($|P|$ nhỏ) bằng hệ số $\\frac{\\min(|P|, \\gamma)}{\\gamma}$ để tránh tương đồng ảo."
              ]
            }
          ]
        },
        {
          id: "ch2-3",
          title: "2.3 Item-based CF: Cosine, Adjusted Cosine & So sánh với User-based",
          blocks: [
            {
              type: "formula",
              title: "Độ tương đồng Cosine & Adjusted Cosine giữa 2 item a và b (Slide L2)",
              latex: "\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\cdot \\|\\vec{b}\\|}, \\qquad \\text{sim}_{\\text{adj}}(a, b) = \\frac{\\sum_{u \\in U} (r_{u,a} - \\bar{r}_u)(r_{u,b} - \\bar{r}_u)}{\\sqrt{\\sum_{u \\in U} (r_{u,a} - \\bar{r}_u)^2} \\cdot \\sqrt{\\sum_{u \\in U} (r_{u,b} - \\bar{r}_u)^2}}",
              legend: [
                "$U = U_a \\cap U_b$: tập các **người dùng** đã cùng đánh giá cả item $a$ và item $b$",
                "$\\bar{r}_u$: điểm đánh giá trung bình của **user $u$** (KHÔNG phải trung bình của item!)",
                "Adjusted Cosine khắc phục nhược điểm của Cosine thuần (không xử lý chênh lệch thang chấm giữa các user)"
              ]
            },
            {
              type: "formula",
              title: "Công thức dự đoán rating Item-based CF (Slide L2)",
              latex: "\\text{pred}(u, p) = \\frac{\\sum_{i \\in \\text{ratedItems}(u)} \\text{sim}(i, p) \\cdot r_{u,i}}{\\sum_{i \\in \\text{ratedItems}(u)} |\\text{sim}(i, p)|}",
              legend: [
                "$\\text{ratedItems}(u)$: tập các item láng giềng của $p$ mà user $u$ đã chấm điểm",
                "Tổng có trọng số theo độ tương đồng item-item $\\text{sim}(i, p)$"
              ]
            },
            {
              type: "table",
              caption: "So sánh User-based CF vs Item-based CF",
              headers: ["Tiêu chí", "User-based CF", "Item-based CF"],
              rows: [
                ["Đối tượng tính tương đồng", "User với User (theo hàng)", "Item với Item (theo cột)"],
                ["Độ đo tiêu chuẩn", "Hệ số tương quan Pearson", "Adjusted Cosine (hoặc Cosine)"],
                ["Độ ổn định & Mở rộng", "Kém ổn định khi lượng user lớn, sở thích đổi nhanh; khó tính trước", "Rất ổn định khi $|\\text{User}| \\gg |\\text{Item}|$; tiền tính toán offline nhanh (Amazon)"],
                ["Khả năng giải thích", "\"Những người có gu giống bạn đã thích mục này\"", "\"Vì bạn đã thích Item X, Y nên bạn sẽ thích Item Z\""],
                ["Điểm yếu chung", "Đều gặp Cold-start (user/item mới) và Sparsity", "Đều gặp Cold-start (item mới chưa có ai chấm) và Sparsity"]
              ]
            }
          ]
        },
        {
          id: "ch2-4",
          title: "2.4 Matrix Factorization (MF) cơ bản & Tối ưu bằng SGD",
          blocks: [
            {
              type: "definition",
              term: "Phân rã ma trận (Matrix Factorization — MF)",
              content: "Xấp xỉ ma trận tương tác $R \\in \\mathbb{R}^{M \\times N}$ thành tích hai ma trận hạng thấp $P \\in \\mathbb{R}^{M \\times K}$ (hay $W$) và $Q \\in \\mathbb{R}^{N \\times K}$ (hay $H^T$), ánh xạ cả user và item vào chung một **không gian nhân tố ẩn (latent factor space)** $K$ chiều ($K \\ll \\min(M, N)$)."
            },
            {
              type: "formula",
              title: "Dự đoán rating & Hàm mục tiêu có Regularization (Slide L2)",
              latex: "\\hat{r}_{u,i} = \\mathbf{p}_u^T \\mathbf{q}_i = \\sum_{k=1}^{K} p_{u,k} q_{i,k}, \\qquad \\min_{P, Q} \\sum_{(u,i) \\in \\mathcal{K}} \\left(r_{u,i} - \\mathbf{p}_u^T \\mathbf{q}_i\\right)^2 + \\lambda \\left(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2\\right)",
              legend: [
                "$\\mathbf{p}_u \\in \\mathbb{R}^K$ (slide L2 còn ký hiệu $\\mathbf{w}_u$): vector ẩn của user $u$",
                "$\\mathbf{q}_i \\in \\mathbb{R}^K$ (slide L2 còn ký hiệu $\\mathbf{h}_i$): vector ẩn của item $i$",
                "$\\mathcal{K}$: tập các cặp $(u, i)$ đã quan sát được rating (không cộng trên ô khuyết!)",
                "$\\lambda > 0$: tham số điều chuẩn (regularization) giúp ngăn **overfitting** và kiểm soát độ lớn vector ẩn"
              ]
            },
            {
              type: "formula",
              title: "Quy tắc cập nhật Stochastic Gradient Descent (SGD — Slide L2)",
              latex: "e_{u,i} = r_{u,i} - \\mathbf{p}_u^T \\mathbf{q}_i, \\qquad \\mathbf{p}_u \\leftarrow \\mathbf{p}_u + \\gamma\\left(e_{u,i}\\mathbf{q}_i - \\lambda \\mathbf{p}_u\\right), \\qquad \\mathbf{q}_i \\leftarrow \\mathbf{q}_i + \\gamma\\left(e_{u,i}\\mathbf{p}_u - \\lambda \\mathbf{q}_i\\right)",
              legend: [
                "$\\gamma$: tốc độ học (learning rate)",
                "Có thể bổ sung hệ số thiên lệch (Bias MF): $\\hat{r}_{u,i} = \\mu + b_u + b_i + \\mathbf{p}_u^T \\mathbf{q}_i$",
                "Ngoài SGD, còn có **ALS (Alternating Least Squares)**: cố định $Q$ giải lồi cho $P$, rồi cố định $P$ giải lồi cho $Q$ — rất dễ song song hóa và chuẩn cho WMF"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch3",
      number: "Chương 3",
      title: "Lọc cộng tác nâng cao (ML, Deep Learning, Đồ thị & Implicit Feedback)",
      sourceFile: "../Hệ Khuyến Nghị/L3.2_Gợi ý dựa trên lọc cộng tác_Nâng cao.pdf",
      sourceLabel: "L3.1 & L3.2 — Lọc cộng tác nâng cao",
      overview: "Tiến hóa của lọc cộng tác hiện đại: từ học máy cổ điển Feature-as-Label (Naïve Bayes, Decision Tree, ANN) sang Học biểu diễn sâu (DeepMF, NeuMF), Đồ thị hai phía (LightGCN), Học từ Implicit Feedback (WMF, BPR) và kết hợp Implicit–Explicit (Co-rating, NMTR, ITE).",
      keyPoints: [
        {
          id: "ch3-1",
          title: "3.1 Lọc cộng tác theo hướng Học máy 'Feature-as-Label' (Slide L3.1)",
          blocks: [
            {
              type: "definition",
              term: "Cơ chế Feature-as-Label",
              content: "Coi mỗi **user là một mẫu dữ liệu (data instance)** và các **item là các đặc trưng (features)**. Điểm khác biệt cốt lõi so với bài toán phân lớp thông thường: **không có cột nhãn cố định** — bất kỳ item $j$ nào đang bị thiếu rating của user $u$ đều đóng vai trò là nhãn (label) cần dự đoán."
            },
            {
              type: "bullets",
              title: "Ba kỹ thuật học máy cơ bản trong L3.1",
              items: [
                "**Naïve Bayes**: Giả thiết các item độc lập có điều kiện theo giá trị nhãn $r_{uj} = v_s$, ước lượng trực tiếp xác suất tiên nghiệm $P(r_{uj}=v_s)$ và likelihood $\\prod_{k \\in I_u} P(r_{uk} \\mid r_{uj}=v_s)$ từ dữ liệu huấn luyện.",
                "**Cây quyết định (Decision Tree)** và **Mạng nơ-ron nhân tạo (ANN)**: Vì bất kỳ item nào trong $M$ items cũng có thể trở thành nhãn cần dự đoán, hệ thống phải huấn luyện **tổng cộng $M$ bộ phân loại riêng biệt** (bằng số lượng items!).",
                "**Hạn chế dẫn tới chuyển dịch sang Representation Learning**: Số lượng bộ phân loại quá lớn khi kho item lên tới hàng triệu, khó khai thác mối tương quan toàn cục giữa các item khi ma trận quá thưa."
              ]
            },
            {
              type: "formula",
              title: "Công thức dự đoán kỳ vọng trong Naïve Bayes CF (Slide L3.1)",
              latex: "\\bar{r}_{u,j} = \\frac{\\sum_{s=1}^{l} v_s \\cdot P(r_{u,j}=v_s) \\prod_{k \\in I_u} P(r_{u,k} \\mid r_{u,j}=v_s)}{\\sum_{s=1}^{l} P(r_{u,j}=v_s) \\prod_{k \\in I_u} P(r_{u,k} \\mid r_{u,j}=v_s)}",
              legend: [
                "$\\{v_1, \\dots, v_l\\}$: tập $l$ giá trị rating rời rạc có thể có (ví dụ $\\{1, 2, 3, 4, 5\\}$ hoặc $\\{0, 1\\}$)",
                "$I_u$: tập các item mà user $u$ đã chấm điểm (observed ratings)",
                "Mẫu số đóng vai trò chuẩn hóa xác suất hậu nghiệm về tổng bằng $1$"
              ]
            }
          ]
        },
        {
          id: "ch3-2",
          title: "3.2 Học biểu diễn sâu: Deep MF & Neural CF (NeuMF)",
          blocks: [
            {
              type: "bullets",
              title: "Từ MF tuyến tính sang Mạng nơ-ron sâu (Slide L3.1 & L3.2)",
              items: [
                "**Deep Matrix Factorization (Deep MF)**: Biểu diễn user bằng vector dòng tương tác (tất cả item), biểu diễn item bằng vector cột tương tác (tất cả user); đưa qua hai nhánh MLP riêng để ánh xạ vào không gian ẩn rồi tính độ phù hợp (Cosine/Dot product).",
                "**Neural Collaborative Filtering (NCF / NeuMF — He et al., 2017)**: Khắc phục hạn chế tuyến tính của tích vô hướng trong MF bằng cách hợp nhất song song hai nhánh **GMF** và **MLP**."
              ]
            },
            {
              type: "diagram",
              title: "Kiến trúc Neural Matrix Factorization (NeuMF)",
              content: "User ID (one-hot) ──┬──> [GMF User Emb p_u^G] ──┐\n                    │                           ├── (⊙ Element-wise Product) ──┐\nItem ID (one-hot) ─┐├──> [MLP User Emb p_u^M] ──┼── [Concatenate] ──> MLP Layers ──┼── [Concat] ──> σ(h^T ·) ──> ŷ_{u,i}\n                   └┴──> [GMF Item Emb q_i^G] ──┘                              │\n                    └──> [MLP Item Emb q_i^M] ─────────────────────────────────┘"
            },
            {
              type: "formula",
              title: "Ba phương trình cốt lõi của GMF, MLP và NeuMF (Slide L3.1)",
              latex: "\\phi^{\\text{GMF}} = \\mathbf{p}_u^G \\odot \\mathbf{q}_i^G, \\qquad \\phi^{\\text{MLP}} = a_L\\left(W_L^T(\\dots a_1(W_1^T[\\mathbf{p}_u^M; \\mathbf{q}_i^M] + b_1) \\dots) + b_L\\right), \\qquad \\hat{y}_{u,i} = \\sigma\\left(\\mathbf{h}^T [\\phi^{\\text{GMF}}; \\phi^{\\text{MLP}}]\\right)",
              legend: [
                "$\\odot$: phép nhân từng phần tử (element-wise / Hadamard product) — khái quát hóa MF truyền thống",
                "Nhánh MLP học tương tác **phi tuyến** bậc cao giữa embedding user và item",
                "NeuMF kết hợp ưu điểm tuyến tính của GMF và phi tuyến của MLP; thường dùng hàm lỗi Binary Cross-Entropy (BCE) cho implicit feedback"
              ]
            }
          ]
        },
        {
          id: "ch3-3",
          title: "3.3 Lọc cộng tác trên Đồ thị hai phía: GCN & LightGCN (He et al., 2020)",
          blocks: [
            {
              type: "definition",
              term: "Đồ thị hai phía User-Item & Kết nối bậc cao (High-order Connectivity)",
              content: "Tương tác User-Item được biểu diễn bằng đồ thị hai phía $G = (\\mathcal{U} \\cup \\mathcal{I}, \\mathcal{E})$. Lan truyền thông điệp qua $L$ tầng giúp mỗi đỉnh thu nhận tín hiệu từ các đường đi độ dài $l > 1$ (multi-hop, ví dụ $u_1 - i_1 - u_2 - i_2$), bắt trọn **kết nối cộng tác bậc cao**."
            },
            {
              type: "callout",
              variant: "exam",
              title: "3 lược giản quan trọng nhất tạo nên LightGCN (Slide L3.2)",
              content: "Qua thực nghiệm trên dữ liệu CF (chỉ có ID embedding, không có đặc trưng văn bản/ảnh giàu như đồ thị trích dẫn), LightGCN chứng minh các thành phần nặng của GCN gốc làm **giảm** hiệu quả và khó huấn luyện, nên loại bỏ cả 3 thành phần: (1) **Loại bỏ ma trận biến đổi tuyến tính $W$** (feature transformation); (2) **Loại bỏ hàm kích hoạt phi tuyến** (ReLU/tanh); (3) **Loại bỏ tự kết nối (self-connection)** của đỉnh tới chính nó."
            },
            {
              type: "formula",
              title: "Lan truyền lân cận tuyến tính & Tổ hợp đa tầng trong LightGCN (Slide L3.2)",
              latex: "\\mathbf{e}_u^{(k+1)} = \\sum_{i \\in \\mathcal{N}_u} \\frac{1}{\\sqrt{|\\mathcal{N}_u|}\\sqrt{|\\mathcal{N}_i|}} \\mathbf{e}_i^{(k)}, \\qquad \\mathbf{e}_u = \\sum_{k=0}^{K} \\alpha_k \\mathbf{e}_u^{(k)}, \\qquad \\mathbf{E}^{(k+1)} = \\left(\\mathbf{D}^{-1/2}\\mathbf{A}\\mathbf{D}^{-1/2}\\right)\\mathbf{E}^{(k)}",
              legend: [
                "$\\mathcal{N}_u, \\mathcal{N}_i$: tập láng giềng trực tiếp của user $u$ và item $i$ trên đồ thị hai phía",
                "$\\mathbf{A} = \\begin{pmatrix} \\mathbf{0} & \\mathbf{R} \\\\ \\mathbf{R}^T & \\mathbf{0} \\end{pmatrix}$: ma trận kề không có self-loop; $\\mathbf{D}$ là ma trận đường chéo bậc đỉnh",
                "$\\alpha_k$ (thường chọn đều $\\frac{1}{K+1}$): trọng số tổ hợp embedding từ tầng $0$ đến tầng $K$ (bắt đồng thời thông tin tự thân ở tầng 0 và tín hiệu multi-hop, tránh over-smoothing)",
                "Dự đoán cuối cùng bằng tích vô hướng: $\\hat{y}_{u,i} = \\mathbf{e}_u^T \\mathbf{e}_i$ — toàn bộ tham số cần học chỉ duy nhất bảng embedding tầng 0 $\\mathbf{E}^{(0)}$!"
              ]
            }
          ]
        },
        {
          id: "ch3-4",
          title: "3.4 Học từ Implicit Feedback: WMF & Bayesian Personalized Ranking (BPR)",
          blocks: [
            {
              type: "formula",
              title: "Weighted Matrix Factorization — WMF (Hu et al., 2008 — Slide L3.2)",
              latex: "p_{ui} = \\begin{cases} 1 & r_{ui} > 0 \\\\ 0 & r_{ui} = 0 \\end{cases}, \\quad c_{ui} = 1 + \\alpha r_{ui}, \\quad \\min_{X,Y} \\sum_{u,i} c_{ui}\\left(p_{ui} - \\mathbf{x}_u^T \\mathbf{y}_i\\right)^2 + \\lambda\\left(\\sum_u \\|\\mathbf{x}_u\\|^2 + \\sum_i \\|\\mathbf{y}_i\\|^2\\right)",
              legend: [
                "$p_{ui}$: biến sở thích nhị phân ($1$ nếu có tương tác, $0$ nếu chưa quan sát)",
                "$c_{ui} = 1 + \\alpha r_{ui}$: độ tin cậy tăng theo cường độ hành vi $r_{ui}$ (ví dụ số lần xem, % thời lượng xem video)",
                "Giải tối ưu bằng ALS có công thức nghiệm đóng hồi quy tuyến tính: $\\mathbf{x}_u = (Y^T C^u Y + \\lambda I)^{-1} Y^T C^u \\mathbf{p}(u)$ và $\\mathbf{y}_i = (X^T C^i X + \\lambda I)^{-1} X^T C^i \\mathbf{p}(i)$"
              ]
            },
            {
              type: "formula",
              title: "Bayesian Personalized Ranking — BPR (Rendle et al., 2009 — Slide L3.2)",
              latex: "\\mathcal{L}_{\\text{BPR}} = \\sum_{(u, i, j) \\in D_S} -\\ln \\sigma\\left(\\hat{r}_{ui} - \\hat{r}_{uj}\\right) + \\frac{\\lambda_\\Theta}{2}\\left(\\|\\mathbf{x}_u\\|^2 + \\|\\mathbf{y}_i\\|^2 + \\|\\mathbf{y}_j\\|^2\\right)",
              legend: [
                "Tiếp cận xếp hạng **theo cặp (pairwise)** thay vì pointwise: giả định user $u$ thích item đã quan sát $i$ hơn item chưa quan sát $j$ ($i >_u j$)",
                "$\\hat{r}_{uij} = \\hat{r}_{ui} - \\hat{r}_{uj} = \\mathbf{x}_u \\mathbf{y}_i^T - \\mathbf{x}_u \\mathbf{y}_j^T$, và xác suất $p(i >_u j \\mid \\Theta) = \\sigma(\\hat{r}_{uij}) = \\frac{1}{1 + e^{-\\hat{r}_{uij}}}$",
                "Tối ưu trực tiếp thứ hạng Top-N (AUC) rất hiệu quả cho cả MF lẫn LightGCN"
              ]
            }
          ]
        },
        {
          id: "ch3-5",
          title: "3.5 Kết hợp đồng thời Implicit & Explicit Feedback (Slide L3.2)",
          blocks: [
            {
              type: "bullets",
              title: "3 kiến trúc khai thác đa hành vi (Multi-behavior)",
              items: [
                "**Co-rating (Nathan et al., 2010)**: Tối ưu chung ma trận Explicit $X$ và Implicit $Y$ thông qua một trọng số cân bằng $\\eta$ giữa hai hàm mất mát.",
                "**Neural Multi-Task Recommendation (NMTR)**: Mô hình hóa $R$ loại hành vi có **thứ tự tăng dần** (ví dụ: xem $\\to$ thêm giỏ hàng $\\to$ mua hàng), hành vi sau phụ thuộc đầu ra hành vi trước; hàm mất mát tổng hợp có trọng số $\\lambda_r$ cho từng loại hành vi.",
                "**Implicit-to-Explicit (ITE)**: Tầng biểu diễn cuối $\\phi_I$ của nhánh dự đoán tương tác tiềm ẩn được đẩy tiếp vào mạng dự đoán tương tác rõ ràng ($\\phi_{\\text{ITE}}$), huấn luyện đồng thời trên tổng lỗi của cả hai loại phản hồi."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch4",
      number: "Chương 4",
      title: "Gợi ý dựa trên nội dung (Content-based Filtering)",
      sourceFile: "../Hệ Khuyến Nghị/L4-Gợi ý dựa trên nội dung.pdf",
      sourceLabel: "L4-Gợi ý dựa trên nội dung.pdf",
      overview: "Khai thác thuộc tính có cấu trúc và mô tả văn bản phi cấu trúc của item bằng TF-IDF, không gian vector Cosine, các thuật toán học User Profile (k-NN, Rocchio, Naïve Bayes, Linear Classifier, Decision Tree/RIPPER) và nhận diện vấn đề chuyên môn hóa quá mức.",
      keyPoints: [
        {
          id: "ch4-1",
          title: "4.1 Biểu diễn nội dung, TF-IDF & Không gian vector",
          blocks: [
            {
              type: "bullets",
              title: "Hai dạng nội dung mô tả Item (Slide L4)",
              items: [
                "**Nội dung có cấu trúc (Structured)**: Mỗi item được mô tả bởi tập thuộc tính cố định (ví dụ sách gồm `Title, Genre, Author, Type, Price, Keywords`). Có thể đo độ tương đồng trùng lặp từ khóa bằng hệ số **Dice**.",
                "**Nội dung phi cấu trúc (Unstructured / Free-text)**: Tóm tắt nội dung, review phim, mô tả sản phẩm tự do — cần kỹ thuật NLP (tiền xử lý + TF-IDF hoặc Embedding) chuyển sang vector số học rồi tính **Cosine Similarity**."
              ]
            },
            {
              type: "formula",
              title: "Trọng số TF-IDF & Độ tương đồng Cosine (Slide L4)",
              latex: "\\text{IDF}(i) = \\log \\frac{N}{n(i)}, \\qquad \\text{TF-IDF}(i, j) = \\text{TF}(i, j) \\times \\text{IDF}(i), \\qquad \\cos(\\vec{u}, \\vec{d}) = \\frac{\\vec{u} \\cdot \\vec{d}}{\\|\\vec{u}\\| \\cdot \\|\\vec{d}\\|}",
              legend: [
                "$\\text{TF}(i, j)$: tần suất xuất hiện (có thể chuẩn hóa theo độ dài văn bản $j$) của từ khóa $i$ trong tài liệu $j$",
                "$N$: tổng số văn bản trong toàn kho (corpus); $n(i)$: số văn bản có chứa từ khóa $i$",
                "Từ xuất hiện **càng hiếm** trong kho ($n(i)$ nhỏ) $\\Rightarrow$ **IDF càng cao** $\\Rightarrow$ khả năng phân biệt nội dung càng mạnh"
              ]
            },
            {
              type: "bullets",
              title: "Các kỹ thuật cải thiện không gian vector (Slide L4)",
              items: [
                "**Loại bỏ Stop words**: Xóa các từ dừng quá phổ biến (`a, the, on, và, là...`).",
                "**Stemming**: Quy đổi biến thể từ về gốc chung (`went` $\\to$ `go`, `stemming` $\\to$ `stem`).",
                "**Giảm chiều & Trích chọn đặc trưng (Feature Selection)**: Giữ Top-$n$ từ tiêu biểu, dùng WordNet, thống kê $\\chi^2$, Mutual Information hoặc chỉ số Fisher.",
                "**Phát hiện cụm từ (Phrases/n-grams)**: Xử lý cụm có nghĩa như `United Nations`, `New York` thay vì tách từ rời rạc (tuy vẫn hạn chế về ngữ nghĩa sâu nếu chỉ dùng túi từ BoW)."
              ]
            }
          ]
        },
        {
          id: "ch4-2",
          title: "4.2 Các kỹ thuật học hồ sơ người dùng (User Profile Learning)",
          blocks: [
            {
              type: "bullets",
              title: "5 nhóm phương pháp học sở thích người dùng từ nội dung",
              items: [
                "**k-NN trên nội dung**: Tìm $k$ văn bản gần nhất (theo Cosine) với item mới $i$ trong tập $D$ mà user đã đánh giá (ví dụ 4/5 láng giềng được user thích $\\Rightarrow$ dự đoán thích $i$). Có thể đặt ngưỡng trên tương đồng để tránh gợi ý mục quá giống hệt mục đã xem.",
                "**Phương pháp Rocchio (SMART System)**: Cập nhật vector truy vấn/hồ sơ dựa trên tâm cụm (centroid) của tập tài liệu thích $D^+$ và không thích $D^-$. Khi thiếu phản hồi rõ ràng có thể dùng **Pseudo Relevance Feedback** (giả định $n$ tài liệu đầu là phù hợp).",
                "**Phân loại xác suất (Naïve Bayes)**: Biểu diễn văn bản nhị phân 0/1 hoặc tần suất từ, dự đoán 2 lớp Thích (1) / Không thích (0) dựa trên định lý Bayes (giả thiết các từ độc lập có điều kiện).",
                "**Bộ phân loại tuyến tính**: Tìm siêu phẳng phân tách $\\mathbf{w}^T \\mathbf{x} > b$ (Rocchio, Widrow-Hoff, SVM — Support Vector Machines).",
                "**Mô hình quyết định rõ ràng**: Cây quyết định (nút trong là từ khóa/thuộc tính meta như tác giả, thể loại; nút lá là Thích/Không thích) và Quy nạp luật **RIPPER** (hậu cắt tỉa, ưu điểm lớn là **dễ sinh lời giải thích** cho gợi ý)."
              ]
            },
            {
              type: "formula",
              title: "Công thức cập nhật truy vấn / hồ sơ Rocchio (Slide L4)",
              latex: "Q_{i+1} = \\alpha Q_i + \\beta \\left(\\frac{1}{|D^+|} \\sum_{d^+ \\in D^+} d^+\\right) - \\gamma \\left(\\frac{1}{|D^-|} \\sum_{d^- \\in D^-} d^-\\right)",
              legend: [
                "$Q_i$: vector hồ sơ / truy vấn hiện tại; $D^+$: tập văn bản thích; $D^-$: tập văn bản không thích",
                "$\\alpha, \\beta, \\gamma$: trọng số điều chỉnh mức đóng góp của hồ sơ gốc, phản hồi tích cực và phản hồi tiêu cực",
                "Thực tế thường ưu tiên trọng số phản hồi tích cực lớn hơn ($\\beta > \\gamma$) vì tín hiệu thích đáng tin cậy hơn"
              ]
            }
          ]
        },
        {
          id: "ch4-3",
          title: "4.3 Ưu điểm & Hạn chế của Gợi ý dựa trên nội dung",
          blocks: [
            {
              type: "table",
              caption: "Đánh giá ưu – nhược điểm Content-based Filtering (Slide L4)",
              headers: ["Ưu điểm nổi bật", "Hạn chế cốt lõi"],
              rows: [
                ["Không cần cộng đồng user (độc lập giữa các người dùng)", "**Chuyên môn hóa quá mức (Overspecialization)**: chỉ gợi ý các thứ giống hệt nhau, thiếu mới lạ/serendipity"],
                ["Giải quyết tốt **Item Cold-start**: item mới vừa ra mắt có mô tả là gợi ý được ngay", "Khó trích xuất nội dung tự động với dữ liệu **đa phương tiện** (âm nhạc, video, hình ảnh) hoặc mô tả quá ngắn"],
                ["Dễ giải thích minh bạch theo đặc trưng (thể loại, tác giả, từ khóa)", "Từ khóa không đo được chất lượng, tính cập nhật, thẩm mỹ hay phong cách viết"],
                ["Phản ánh nhanh sở thích ngắn hạn (tin tức, bài báo liên quan)", "Vẫn cần giai đoạn tăng tốc (user mới cần đánh giá vài item để học profile) và dễ overfit"]
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Nhận xét thực tiễn từ Slide L4",
              content: "Hệ thống dựa trên nội dung thuần túy rất hiếm khi đứng độc lập trong môi trường thương mại; thực tế thường được kết hợp với Lọc cộng tác trong kiến trúc **Hybrid** để vừa giải quyết Item Cold-start vừa phá vỡ thế bế tắc chuyên môn hóa quá mức."
            }
          ]
        }
      ]
    },
    {
      id: "ch5",
      number: "Chương 5",
      title: "Gợi ý dựa trên tri thức (Knowledge-based Recommendation)",
      sourceFile: "../Hệ Khuyến Nghị/L5-Gợi ý dựa trên tri thức.pdf",
      sourceLabel: "L5-Gợi ý dựa trên tri thức.pdf",
      overview: "Hệ gợi ý hội thoại dành cho sản phẩm giá trị cao, ít giao dịch (máy ảnh, ô tô, bất động sản, dịch vụ tài chính): Gợi ý dựa trên ràng buộc (CSP, chẩn đoán xung đột, xếp hạng MAUT) và Gợi ý dựa trên trường hợp (Case-based Similarity MIB/LIB, Dynamic Critiquing).",
      keyPoints: [
        {
          id: "ch5-1",
          title: "5.1 Khi nào cần Knowledge-based RecSys & Hai phân nhánh chính",
          blocks: [
            {
              type: "bullets",
              title: "Ba lý do CF & CB thất bại ở miền sản phẩm phức tạp (Slide L5)",
              items: [
                "**Sản phẩm mua rất thưa / ít đánh giá**: Người dùng chỉ mua nhà, ô tô, máy ảnh chuyên nghiệp hoặc gói tài chính vài năm một lần $\\Rightarrow$ không có đủ lịch sử rating cho CF.",
                "**Yếu tố thời gian làm cũ đánh giá**: Rating từ 5 năm trước cho thiết bị công nghệ đã lỗi thời, hoàn cảnh của khách hàng cũng thay đổi.",
                "**Khách hàng muốn nêu rõ ràng buộc tường minh**: Ví dụ *\"Màu xe phải là màu đen\"*, *\"Giá máy ảnh $< 200\\text{€}$ và LCD $> 2.0\\text{ inch}$\"*."
              ]
            },
            {
              type: "table",
              caption: "So sánh Constraint-based vs Case-based Recommendation (Slide L5)",
              headers: ["Tiêu chí", "Constraint-based (Dựa trên ràng buộc)", "Case-based (Dựa trên trường hợp)"],
              rows: [
                ["Cơ chế cốt lõi", "Tập luật kéo theo (`IF req A THEN feature B`) & bài toán thỏa mãn ràng buộc CSP", "Độ đo khoảng cách tương đồng có trọng số giữa item và yêu cầu (MIB / LIB)"],
                ["Cách lọc / truy xuất", "Truy vấn liên kết $\\sigma[\\text{criteria}](P)$ trên danh mục sản phẩm", "Tính điểm $\\text{similarity}(p, REQ)$ rồi xếp hạng các trường hợp gần nhất"],
                ["Xử lý bế tắc / tinh chỉnh", "Chẩn đoán tập xung đột (Conflict Sets $CS_i$) và gợi ý nới lỏng ràng buộc (Repair)", "Tương tác phê bình **Critiquing** (Unit, Compound, Dynamic Critiquing)"]
              ]
            }
          ]
        },
        {
          id: "ch5-2",
          title: "5.2 Gợi ý dựa trên ràng buộc (CSP), Phục hồi xung đột & Xếp hạng MAUT",
          blocks: [
            {
              type: "formula",
              title: "Định nghĩa bài toán Thỏa mãn ràng buộc — CSP (Slide L5)",
              latex: "\\text{CSP}\\left(X_I \\cup X_U,\\; D,\\; SRS \\cup KB \\cup I\\right)",
              legend: [
                "$V_C$ ($X_U$): thuộc tính khách hàng; $V_{PROD}$ ($X_I$): thuộc tính sản phẩm trên miền giá trị $D$",
                "$KB$ gồm: Ràng buộc tương thích $C_R$ (giữa các yêu cầu khách hàng), Điều kiện lọc $C_F$ (ánh xạ yêu cầu khách $\\to$ thuộc tính sản phẩm), và Ràng buộc sản phẩm $C_{PROD}$ (danh mục $I$)",
                "$SRS$ ($REQ$): tập yêu cầu cụ thể của user; truy vấn liên kết: $\\sigma[\\text{criteria}](P)$ (ví dụ $\\sigma[\\text{mpix} \\ge 10,\\; \\text{price} < 300](P) = \\{p_4, p_7\\}$)"
              ]
            },
            {
              type: "bullets",
              title: "Xử lý yêu cầu không hợp lệ ('No solution could be found' — Slide L5)",
              items: [
                "**Tìm tập xung đột tối tiểu (Conflict Sets — $CS_i$)**: Các nhóm nhỏ nhất những yêu cầu mâu thuẫn nhau khiến tập kết quả rỗng.",
                "**Tính chẩn đoán (Diagnoses — $d_i$)**: Tập tối tiểu các yêu cầu cần nới lỏng/bỏ đi sao cho phủ mọi tập xung đột (hitting sets — ví dụ từ $\\{CS_1, CS_2, CS_3\\}$ suy ra $d_1=\\{r_1,r_2\\}, d_2=\\{r_1,r_4\\}, d_3=\\{r_2,r_3\\}$).",
                "**Phục hồi (Repair)**: Đề xuất phương án thay thế bằng phép chiếu trên phần yêu cầu giữ lại: $\\pi[\\text{attributes}(d)]\\sigma[REQ - d](P)$."
              ]
            },
            {
              type: "formula",
              title: "Xếp hạng theo Nguyên lý Lợi ích Đa thuộc tính (MAUT — Slide L5)",
              latex: "\\text{Utility}(p, u) = \\sum_{j=1}^{m} w_{u, j} \\cdot \\text{score}_j(p)",
              legend: [
                "Mỗi item $p$ được quy đổi các thuộc tính cơ bản (price, mpix, zoom, LCD, movies, sound, waterproof...) sang các chiều lợi ích tổng quát (ví dụ **Quality** và **Economy**)",
                "$w_{u, j}$: trọng số ưu tiên của khách hàng $u$ (ví dụ Cu1 ưu tiên $80\\%$ Quality – $20\\%$ Economy; Cu2 ưu tiên $40\\%$ Quality – $60\\%$ Economy)"
              ]
            }
          ]
        },
        {
          id: "ch5-3",
          title: "5.3 Gợi ý dựa trên trường hợp (Case-based) & Critiquing",
          blocks: [
            {
              type: "formula",
              title: "Độ tương đồng tổng hợp có trọng số & 2 hàm chuẩn hóa MIB / LIB (Slide L5)",
              latex: "\\text{similarity}(p, REQ) = \\frac{\\sum_{r \\in REQ} w_r \\cdot \\text{sim}(p, r)}{\\sum_{r \\in REQ} w_r}, \\quad \\text{MIB}: \\frac{\\phi_r(p) - \\min(r)}{\\max(r) - \\min(r)}, \\quad \\text{LIB}: \\frac{\\max(r) - \\phi_r(p)}{\\max(r) - \\min(r)}",
              legend: [
                "$\\phi_r(p)$: giá trị thuộc tính tương ứng với yêu cầu $r$ của sản phẩm $p$; $w_r$: trọng số quan trọng của $r$",
                "**MIB (More-Is-Better)**: khách hàng muốn tối đa thuộc tính (độ phân giải mpix, dung lượng pin, chất lượng)",
                "**LIB (Less-Is-Better)**: khách hàng muốn tối thiểu thuộc tính (giá tiền, trọng lượng, mức tiêu thụ điện)"
              ]
            },
            {
              type: "bullets",
              title: "Điều hướng tương tác bằng Critiquing (Phê bình — Slide L5)",
              items: [
                "**Unit Critique**: Phê bình trên 1 thuộc tính đơn lẻ của item hiện tại (ví dụ *\"rẻ hơn nữa\"*).",
                "**Compound Critique**: Phê bình đồng thời nhiều thuộc tính (ví dụ *\"rẻ hơn nhưng màn hình lớn hơn\"*), giúp hội tụ nhanh hơn nhiều so với unit critique.",
                "**Dynamic Critiquing (Algorithm 4.4)**: Ở mỗi vòng tương tác, dùng khai phá luật kết hợp **Apriori** trên các mẫu phê bình của tập ứng viên còn lại (với ngưỡng $\\sigma_{\\min}$) để tự động sinh ra Top-$k$ compound critiques hữu ích nhất.",
                "**Incremental Critiquing**: Ghi nhớ lịch sử các lần phê bình trước để tránh vòng lặp quay lại sản phẩm cũ.",
                "**Hạn chế của Knowledge-based RecSys**: Chi phí tích lũy tri thức (knowledge acquisition bottleneck) cao, đòi hỏi nhiều chu kỳ hội thoại, và giả định độc lập giữa các thuộc tính sở thích đôi khi không đúng thực tế."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch6",
      number: "Chương 6",
      title: "Gợi ý dựa trên phiên (Session-based Recommendation)",
      sourceFile: "../Hệ Khuyến Nghị/L6.2-Gợi ý dựa trên phiên.pdf",
      sourceLabel: "L6.1 & L6.2 — Gợi ý dựa trên phiên",
      overview: "Giải quyết bài toán gợi ý khi không định danh được người dùng (anonymous) và tập trung sở thích ngắn hạn theo chuỗi hành động: Item-to-Item trong phiên, Khai phá Luật kết hợp & Apriori, Mạng hồi quy RNN/LSTM và mở rộng Transformer (SASRec, BERT4Rec).",
      keyPoints: [
        {
          id: "ch6-1",
          title: "6.1 Bài toán Session-based & Hướng 1: Độ tương đồng Item-to-Item",
          blocks: [
            {
              type: "definition",
              term: "Gợi ý dựa trên phiên (Session-based Recommendation)",
              content: "Sử dụng khi hệ thống **khó định danh user** (người dùng vãng lai không đăng nhập) hoặc muốn tập trung vào **sở thích ngắn hạn tức thời** thể hiện qua chuỗi các mục tin đã tương tác trong phiên làm việc hiện tại $s = [x_1, x_2, \\dots, x_t]$."
            },
            {
              type: "bullets",
              title: "Quy trình Item-to-Item trong phiên (Slide L6.1)",
              items: [
                "Bước 1: Với mỗi item đã tương tác trong phiên, truy xuất Top-$K$ item tương đồng nhất.",
                "Bước 2: Lấy hợp các tập con và loại trùng để tạo tập ứng viên.",
                "Bước 3: Xếp hạng mỗi ứng viên bằng **tổng độ tương đồng** với tất cả các item đã tương tác trong phiên, chọn Top-$N$."
              ]
            },
            {
              type: "formula",
              title: "Độ tương đồng dựa trên Xác suất có điều kiện & Phạt độ phổ biến (Slide L6.1)",
              latex: "P(u \\mid v) = \\frac{\\text{freq}(uv)}{\\text{freq}(v)}, \\qquad \\text{Sim}(u, v) = \\frac{\\text{freq}(uv)}{\\text{freq}(u)^{\\alpha} \\cdot \\text{freq}(v)}",
              legend: [
                "$\\text{freq}(uv)$: số người dùng tương tác $v$ rồi sau đó tương tác $u$",
                "$\\text{freq}(v)$: tổng số người dùng tương tác với $v$",
                "$\\alpha$: hệ số điều chỉnh dùng để **phạt mức độ phổ biến** của item đích $u$ (tránh lúc nào cũng chỉ gợi ý các item quá nổi tiếng)"
              ]
            }
          ]
        },
        {
          id: "ch6-2",
          title: "6.2 Hướng 2: Khai phá Luật kết hợp (Association Rules) & Giải thuật Apriori",
          blocks: [
            {
              type: "formula",
              title: "Ba độ đo chuẩn của Luật kết hợp X → Y (Slide L6.1 & Ngân hàng MCQ)",
              latex: "\\text{Support}(X \\to Y) = \\frac{\\sigma(X \\cup Y)}{|T|}, \\qquad \\text{Confidence}(X \\to Y) = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X)}, \\qquad \\text{Lift}(X \\to Y) = \\frac{\\text{Confidence}(X \\to Y)}{\\text{Support}(Y)}",
              legend: [
                "Luật mạnh/hợp lệ khi đồng thời thỏa $\\text{Support} \\ge \\text{minsup}$ và $\\text{Confidence} \\ge \\text{minconf}$",
                "$\\text{Lift} > 1$: tương quan dương (luật tốt, $X$ kéo xác suất xuất hiện $Y$ cao hơn ngẫu nhiên); $\\text{Lift} = 1$: độc lập; $\\text{Lift} < 1$: tương quan âm",
                "Các luật sinh từ cùng 1 tập mục $L$ có **cùng Support** nhưng có thể **khác Confidence**"
              ]
            },
            {
              type: "bullets",
              title: "Hai giai đoạn & Nguyên lý cắt tỉa của Apriori (Slide L6.1)",
              items: [
                "**Đặc tính phản đơn điệu (Anti-monotone) của Support**: $\\forall X, Y: (X \\subseteq Y) \\Rightarrow s(X) \\ge s(Y)$. Nếu một tập mục là *không thường xuyên*, mọi tập cha (superset) của nó chắc chắn *không thường xuyên* $\\Rightarrow$ cắt tỉa khỏi không gian $2^d$ tập mục!",
                "**Giai đoạn 1 (Sinh Frequent Itemsets)**: Bắt đầu từ $k=1$, lặp: sinh ứng viên mức $k+1$ từ tập thường xuyên mức $k$ $\\to$ cắt tỉa ứng viên có tập con không thường xuyên $\\to$ duyệt giao dịch tính Support $\\to$ loại bỏ $< \\text{minsup}$.",
                "**Giai đoạn 2 (Sinh luật từ tập thường xuyên $L$)**: Tập cỡ $k$ có $2^k - 2$ luật tiềm năng. Độ tin cậy **không** anti-monotone tổng quát, nhưng có tính **anti-monotone theo kích thước vế phải (RHS)** trên cùng tập $L$: $c(ABC \\to D) \\ge c(AB \\to CD) \\ge c(A \\to BCD)$ $\\Rightarrow$ ghép 2 luật có chung tiền tố ở vế phải và cắt tỉa."
              ]
            }
          ]
        },
        {
          id: "ch6-3",
          title: "6.3 Hướng 3: Mô hình chuỗi học sâu — RNN, LSTM & Transformer (Slide L6.2)",
          blocks: [
            {
              type: "formula",
              title: "Mạng hồi quy RNN & Hàm lỗi BPR cho gợi ý phiên (Slide L6.2)",
              latex: "h_t = F(W h_{t-1} + U x_t), \\quad o_t = G(V h_t), \\qquad L_t = -\\frac{1}{N_s} \\sum_{j=1}^{N_s} \\log\\left(\\sigma(o_{t,i} - o_{t,j})\\right)",
              legend: [
                "$x_t$: item ở bước thời gian $t$ trong phiên; $h_t$: trạng thái ẩn lưu ngữ cảnh chuỗi; $o_t$: vector điểm dự đoán item kế tiếp",
                "$i$: item dương thực sự được tương tác tiếp theo; $N_s$: số lượng mẫu âm (negative samples) $j$",
                "RNN chuẩn gặp hiện tượng **vanishing / exploding gradient** khi phiên dài $\\Rightarrow$ khắc phục bằng **LSTM** và **GRU** (ví dụ GRU4Rec)"
              ]
            },
            {
              type: "formula",
              title: "Cơ chế 3 cổng điều khiển của LSTM (Slide L6.2)",
              latex: "\\begin{aligned} f_t &= \\sigma(W_f [h_{t-1}, x_t] + b_f), & i_t &= \\sigma(W_i [h_{t-1}, x_t] + b_i), & \\tilde{C}_t &= \\tanh(W_C [h_{t-1}, x_t] + b_C) \\\\ C_t &= f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t, & o_t &= \\sigma(W_o [h_{t-1}, x_t] + b_o), & h_t &= o_t \\odot \\tanh(C_t) \\end{aligned}",
              legend: [
                "**Memory Cell ($C_t$)**: băng chuyền tích lũy trí nhớ dài hạn xuyên suốt các bước thời gian (cùng kích thước với $h_t$: `lstm size`)",
                "**Forget gate ($f_t$)**: quyết định quên bớt bao nhiêu thông tin từ $C_{t-1}$",
                "**Input gate ($i_t$)**: quyết định lưu bao nhiêu thông tin mới $\\tilde{C}_t$ vào $C_t$",
                "**Output gate ($o_t$)**: quyết định trích xuất phần nào từ $C_t$ ra trạng thái ẩn $h_t$"
              ]
            },
            {
              type: "table",
              caption: "Mở rộng Transformer cho gợi ý tuần tự: SASRec vs BERT4Rec (Slide L6.2 p.18)",
              headers: ["Đặc điểm", "SASRec (Self-Attentive Sequential Rec)", "BERT4Rec"],
              rows: [
                ["Kiến trúc chú ý", "Self-Attention **một chiều (unidirectional / causal)** từ trái sang phải", "Self-Attention **hai chiều (bidirectional)** kiểu Transformer Encoder"],
                ["Mục tiêu huấn luyện", "Next-item prediction (tự hồi quy: dự đoán $x_{t+1}$ từ $x_1 \\dots x_t$)", "Cloze task (che ngẫu nhiên `[MASK]` các item trong chuỗi rồi dự đoán lại)"],
                ["Ưu điểm nổi bật", "Giữ đúng tính nhân quả thời gian, dự đoán bước tiếp theo trực tiếp và nhanh", "Khai thác ngữ cảnh cả hai phía (trước và sau) giúp học biểu diễn item sâu hơn"]
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Hai chủ đề Học sâu mở rộng trong đề cương môn học (L0)",
              content: "1) **Gợi ý Tin tức (News RecSys)**: Giải quyết vòng đời bài báo cực ngắn (cold-start liên tục) bằng bộ mã hóa tin tức (CNN/Attention/PLM trên tiêu đề & nội dung) kết hợp bộ mã hóa lịch sử đọc của user. 2) **Học tương phản (Contrastive Learning trong RecSys)**: Tăng cường dữ liệu chuỗi/đồ thị (cắt tỉa cạnh, che item, đổi thứ tự) để kéo gần các biểu diễn cùng user và đẩy xa user khác, giúp kháng nhiễu và vượt qua độ thưa dữ liệu."
            }
          ]
        }
      ]
    },
    {
      id: "ch7",
      number: "Chương 7",
      title: "Hệ gợi ý lai ghép (Hybrid Recommender Systems)",
      sourceFile: "../Hệ Khuyến Nghị/L7_Gợi ý dựa trên lai ghép.pdf",
      sourceLabel: "L7_Gợi ý dựa trên lai ghép.pdf",
      overview: "Hệ thống hóa 3 thiết kế lai ghép (Lai khối, Lai song song, Lai kiểu đường ống) và toàn bộ 7 chiến lược kinh điển của Robin Burke (2002), cách tối ưu trọng số theo MAE và ứng dụng thực chiến.",
      keyPoints: [
        {
          id: "ch7-1",
          title: "7.1 Động lực kết hợp & Sơ đồ 3 kiến trúc Hybrid",
          blocks: [
            {
              type: "bullets",
              title: "Khẩu hiệu nhận diện 3 cơ chế nền tảng (Slide L7)",
              items: [
                "**Collaborative**: *\"Tell me what's popular among my peers\"* — Mạnh về khám phá chéo (serendipity), yếu ở Cold-start.",
                "**Content-based**: *\"Show me more of the same what I've liked\"* — Mạnh với item mới, yếu ở Overspecialization.",
                "**Knowledge-based**: *\"Tell me what fits based on my needs\"* — Không bị Cold-start, nhưng tốn công xây dựng tri thức miền.",
                "**Hybrid**: Phối hợp nhiều nguồn đầu vào hoặc nhiều thành phần gợi ý để bù đắp nhược điểm của từng phương pháp đơn lẻ."
              ]
            },
            {
              type: "diagram",
              title: "Ba mô hình kiến trúc Hybrid (Jannach 2010 / Slide L7)",
              content: "1. MONOLITHIC (Lai khối - 1 thành phần duy nhất):\n   [Ratings + Nội dung + Tri thức] ──> [1 Bộ gợi ý hợp nhất] ──> Top-N\n   (Gồm: Feature Combination, Feature Augmentation)\n\n2. PARALLELIZED (Lai song song - nhiều bộ độc lập kết hợp đầu ra):\n   [Rec 1] ──┐\n   [Rec 2] ──┼──> [Bộ kết hợp: Weighted / Switching / Mixed] ──> Top-N\n   [Rec n] ──┘\n\n3. PIPELINED (Lai kiểu đường ống - đầu ra bộ trước làm đầu vào bộ sau):\n   [Input] ──> [Rec 1] ──(lọc danh sách / tạo mô hình Δ)──> [Rec 2] ──> Top-N\n   (Gồm: Cascade, Meta-level)"
            }
          ]
        },
        {
          id: "ch7-2",
          title: "7.2 Bảy chiến lược lai ghép kinh điển (Burke 2002 / Slide L7)",
          blocks: [
            {
              type: "table",
              caption: "Tổng hợp chi tiết 7 chiến lược Hybrid theo 3 nhóm kiến trúc",
              headers: ["Nhóm thiết kế", "Chiến lược (Tiếng Anh / Việt)", "Cơ chế hoạt động & Công thức", "Ví dụ điển hình trong Slide L7"],
              rows: [
                ["Monolithic (Lai khối)", "**Feature Combination** (Kết hợp đặc trưng)", "Gom nhiều nguồn tri thức (rating xã hội + nội dung + nhân khẩu học) làm đặc trưng đầu vào cho **1 mô hình duy nhất**", "Tạo đặc trưng lai: *\"user thích nhiều phim thuộc thể loại hài\"* (Basu et al., 1998)"],
                ["Monolithic (Lai khối)", "**Feature Augmentation** (Làm giàu đặc trưng)", "Dùng bộ gợi ý 1 tạo thêm dữ liệu/rating bổ sung hoặc đặc trưng mới rồi nạp cho bộ chính", "**Content-Boosted CF** (Melville 2002): dùng CB điền thêm rating ảo ($0.75$) làm ma trận bớt thưa trước khi chạy CF"],
                ["Parallelized (Lai song song)", "**Weighted** (Dùng trọng số)", "Tính tổng có trọng số điểm số các bộ gợi ý: $\\text{rec}_{\\text{w}}(u,i) = \\sum_{k=1}^n \\beta_k \\cdot \\text{rec}_k(u,i)$", "Tối ưu $(\\beta_1, \\beta_2)$ theo kinh nghiệm hoặc điều chỉnh động để cực tiểu hóa **MAE**"],
                ["Parallelized (Lai song song)", "**Switching** (Chuyển dịch)", "Dùng điều kiện tiên nghiệm chọn **đúng 1** bộ gợi ý ($\\exists! k: \\text{rec}_{\\text{sw}} = \\text{rec}_k$); trường hợp cực đoan của Weighted (chỉ một $\\beta_k=1$)", "Ít rating (cold-start) thì chạy Knowledge-based; đủ rating thì chuyển sang Collaborative Filtering"],
                ["Parallelized (Lai song song)", "**Mixed** (Kết hợp hiển thị)", "Trình bày song song kết quả của nhiều bộ gợi ý cùng lúc ngay ở cấp **giao diện người dùng (UI)**", "Trang chủ hiển thị đồng thời cụm *\"Tương tự phim bạn xem\"* (CB) và *\"Người giống bạn cũng xem\"* (CF)"],
                ["Pipelined (Đường ống)", "**Cascade** (Thác nước)", "Bộ trước lọc loại bỏ item không đạt ($=0$); bộ sau **chỉ sắp xếp/tinh chỉnh** trên tập sống sót (không thêm item mới)", "Rec 1 (KB) xóa item bị cấm $\\to$ Rec 2 (CF) chấm điểm & xếp hạng lại các item còn lại"],
                ["Pipelined (Đường ống)", "**Meta-level** (Nhiều mức)", "Bộ trước học toàn bộ một **mô hình trung gian $\\Delta_{\\text{rec}_{n-1}}$** làm đầu vào cho bộ sau: $\\text{rec}_n(u, i, \\Delta_{\\text{rec}_{n-1}})$", "Hệ thống tin tức **Fab**: CB học hồ sơ vector trọng số user $\\to$ CF tìm bạn đồng sở thích dựa trên hồ sơ đó"]
              ]
            },
            {
              type: "formula",
              title: "Công thức toán học của Weighted, Switching, Cascade & Meta-level (Slide L7)",
              latex: "\\text{rec}_{\\text{weighted}}(u,i) = \\sum_{k=1}^{n} \\beta_k \\cdot \\text{rec}_k(u,i), \\qquad \\text{rec}_{\\text{cascade}, k}(u,i) = \\begin{cases} \\text{rec}_k(u,i) & \\text{nếu } \\text{rec}_{k-1}(u,i) \\neq 0 \\\\ 0 & \\text{ngược lại} \\end{cases}",
              legend: [
                "Trọng số $\\beta_k$ phản ánh độ tin cậy của từng bộ gợi ý; có thể ước lượng từ lịch sử để giảm thiểu MAE hoặc học động cho từng user",
                "Switching là trường hợp đặc biệt của trọng số động khi đúng một $\\beta_k = 1$ và các $\\beta_{j \\neq k} = 0$",
                "Trong Cascade, danh sách gợi ý chỉ ngày càng thu gọn (độ chính xác rất cao), bộ sau không được bổ sung item mà bộ trước đã gán $0$"
              ]
            },
            {
              type: "callout",
              variant: "tip",
              title: "Phân biệt nhanh Feature Augmentation vs Meta-level (Rất hay hỏi vấn đáp!)",
              content: "- **Feature Augmentation** (Lai khối): Bộ 1 chỉ bổ sung **dữ liệu/đặc trưng mới** (ví dụ điền thêm rating ảo, gắn nhãn phân loại) để làm giàu đầu vào cho bộ 2.\n- **Meta-level** (Đường ống): Toàn bộ **mô hình $\\Delta$ đã học** của bộ 1 (ví dụ toàn bộ vector hồ sơ nội dung của mọi user trong hệ Fab) trở thành đầu vào trực tiếp thay thế dữ liệu gốc cho bộ 2."
            }
          ]
        }
      ]
    }
  ],
  exerciseGuides: [
    {
      id: "ex1",
      tag: "Dạng 1",
      difficulty: "Trọng tâm thi",
      title: "User-based CF: Tính Pearson & Dự đoán Rating",
      relatedChapter: "Chương 2 — Lọc cộng tác cơ bản (L2)",
      recognition: "Đề cho ma trận rating giữa các user và các item (có một ô dấu `?` của active user như Alice), yêu cầu tính hệ số tương quan Pearson giữa 2 user hoặc dự đoán rating cho ô thiếu khi đã biết (hoặc phải tự tính) độ tương đồng `sim` của các láng giềng.",
      coreFormulas: [
        {
          name: "Hệ số tương quan Pearson (tính trên tập item chung P)",
          latex: "\\text{sim}(a, b) = \\frac{\\sum_{p \\in P} (r_{a,p} - \\bar{r}_a)(r_{b,p} - \\bar{r}_b)}{\\sqrt{\\sum_{p \\in P} (r_{a,p} - \\bar{r}_a)^2} \\cdot \\sqrt{\\sum_{p \\in P} (r_{b,p} - \\bar{r}_b)^2}}",
          note: "Chỉ lấy tổng trên tập $P = I_a \\cap I_b$ gồm các item CẢ HAI user cùng đã đánh giá."
        },
        {
          name: "Dự đoán User-based CF chuẩn (Weighted Sum Deviation)",
          latex: "\\text{pred}(a, p) = \\bar{r}_a + \\frac{\\sum_{b \\in N} \\text{sim}(a,b) \\cdot (r_{b,p} - \\bar{r}_b)}{\\sum_{b \\in N} |\\text{sim}(a,b)|}",
          note: "Dùng khi biết đủ trung bình rating $\\bar{r}_a$ và $\\bar{r}_b$ của các láng giềng $b \\in N$."
        },
        {
          name: "Dự đoán giản lược (Weighted Average không bù lệch)",
          latex: "\\hat{r}_{a,p} = \\frac{\\sum_{b \\in N} \\text{sim}(a,b) \\cdot r_{b,p}}{\\sum_{b \\in N} |\\text{sim}(a,b)|}",
          note: "Dùng khi đề trắc nghiệm chỉ cho $r_{b,p}$ và $\\text{sim}(a,b)$ mà KHÔNG cho $\\bar{r}_b$ (như Câu 54)."
        }
      ],
      steps: [
        { step: "Bước 1: Xác định tập item chung P", detail: "Liệt kê các item mà cả active user $a$ và user $b$ đều đã chấm điểm (bỏ qua ô trống / dấu `?`)." },
        { step: "Bước 2: Tính trung bình & vector độ lệch", detail: "Tính $\\bar{r}_a, \\bar{r}_b$ và lập hai dãy độ lệch $d_{a,p} = r_{a,p} - \\bar{r}_a$, $d_{b,p} = r_{b,p} - \\bar{r}_b$ trên tập $P$." },
        { step: "Bước 3: Tính tử số & mẫu số Pearson", detail: "Tử số $= \\sum d_{a,p} d_{b,p}$; mẫu số $= \\sqrt{\\sum d_{a,p}^2} \\cdot \\sqrt{\\sum d_{b,p}^2}$; chia ra $\\text{sim}(a,b) \\in [-1, 1]$." },
        { step: "Bước 4: Chọn k láng giềng dương lớn nhất & Dự đoán", detail: "Chọn các láng giềng $b$ đã đánh giá item mục tiêu $p$ (ưu tiên $\\text{sim} > 0$). Thay vào công thức có bù lệch trung bình (hoặc trung bình có trọng số nếu đề không cho $\\bar{r}_b$)." }
      ],
      presentationTemplate: "1. Tập item chung $P = \\{\\dots\\}$.\n2. Trung bình: $\\bar{r}_a = \\dots$, $\\bar{r}_b = \\dots$.\n3. Vector độ lệch: $d_a = [\\dots]$, $d_b = [\\dots]$.\n4. Hệ số Pearson: $\\text{sim}(a,b) = \\frac{\\dots}{\\sqrt{\\dots}\\cdot\\sqrt{\\dots}} = \\dots$.\n5. Chọn tập láng giềng $N = \\{\\dots\\}$ và thay vào công thức dự đoán $\\text{pred}(a, p) = \\dots$.",
      workedExamples: [
        {
          title: "Ví dụ 1 — Tính Pearson giữa Alice và User1 (Khớp Câu 52 ngân hàng MCQ)",
          problem: "Cho vector đánh giá trên 4 item chung: $\\text{Alice} = [5, 3, 4, 4]$ và $\\text{User1} = [4, 2, 5, 3]$. Tính hệ số tương quan Pearson $\\text{sim}(\\text{Alice}, \\text{User1})$.",
          solutionSteps: [
            "**Bước 1 (Trung bình)**: $\\bar{r}_A = \\frac{5+3+4+4}{4} = 4.0$; $\\bar{r}_{U1} = \\frac{4+2+5+3}{4} = 3.5$.",
            "**Bước 2 (Vector độ lệch)**: $d_A = [5-4, 3-4, 4-4, 4-4] = [1, -1, 0, 0]$; $d_{U1} = [4-3.5, 2-3.5, 5-3.5, 3-3.5] = [0.5, -1.5, 1.5, -0.5]$.",
            "**Bước 3 (Tử số)**: $\\sum d_A d_{U1} = 1(0.5) + (-1)(-1.5) + 0(1.5) + 0(-0.5) = 0.5 + 1.5 = 2.0$.",
            "**Bước 4 (Mẫu số)**: $\\|d_A\\| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$; $\\|d_{U1}\\| = \\sqrt{0.5^2 + (-1.5)^2 + 1.5^2 + (-0.5)^2} = \\sqrt{0.25 + 2.25 + 2.25 + 0.25} = \\sqrt{5}$.",
            "**Bước 5 (Kết quả)**: $\\text{sim}(A, U1) = \\frac{2.0}{\\sqrt{2} \\cdot \\sqrt{5}} = \\frac{2}{\\sqrt{10}} \\approx \\frac{2}{3.1623} \\approx 0.632$."
          ],
          finalAnswer: "$\\text{sim}(\\text{Alice}, \\text{User1}) \\approx 0.632$."
        },
        {
          title: "Ví dụ 2 — Dự đoán rating User-based CF (Có bù lệch vs Giản lược)",
          problem: "Active user Alice có $\\bar{r}_A = 4.0$. Hai láng giềng gần nhất đã đánh giá Item 5 là: User 1 ($\\text{sim}=0.85, r_{1,5}=3, \\bar{r}_1=2.4$) và User 2 ($\\text{sim}=0.70, r_{2,5}=5, \\bar{r}_2=3.8$). (a) Tính $\\text{pred}(\\text{Alice}, \\text{Item5})$ theo công thức bù lệch chuẩn. (b) Nếu gặp đề giản lược chỉ cho User 1 ($r=3, \\text{sim}=0.8$) và User 2 ($r=4, \\text{sim}=0.6$) không kèm $\\bar{r}_b$ (Câu 54), dự đoán bằng bao nhiêu?",
          solutionSteps: [
            "**(a) Có bù lệch độ lệch trung bình (Chuẩn L2 / Jannach)**: Độ lệch của User 1 là $3 - 2.4 = +0.6$; của User 2 là $5 - 3.8 = +1.2$.",
            "Thay số: $\\text{pred}(A, I_5) = 4.0 + \\frac{0.85(0.6) + 0.70(1.2)}{0.85 + 0.70} = 4.0 + \\frac{0.51 + 0.84}{1.55} = 4.0 + \\frac{1.35}{1.55} \\approx 4.0 + 0.871 = 4.87$.",
            "**(b) Dạng giản lược không cho $\\bar{r}_b$ (Câu 54)**: $\\hat{r} = \\frac{0.8 \\times 3 + 0.6 \\times 4}{0.8 + 0.6} = \\frac{2.4 + 2.4}{1.4} = \\frac{4.8}{1.4} \\approx 3.43$."
          ],
          finalAnswer: "(a) $4.87$ (chuẩn có bù lệch); (b) $3.43$ (dạng trung bình có trọng số trực tiếp)."
        }
      ],
      mnemonics: [
        "Pearson = Cosine của các vector ĐÃ TRỪ TRUNG BÌNH (tính trên tập item chung $P$).",
        "Đừng quên cộng lại $\\bar{r}_a$ ở đầu công thức dự đoán lệch!"
      ],
      commonTraps: [
        "Lấy tổng cả những item chỉ 1 trong 2 user đánh giá (sai — Pearson chỉ tính trên tập chung $P = I_a \\cap I_b$).",
        "Bỏ qua dấu trị tuyệt đối $|\\text{sim}(a,b)|$ ở mẫu số khi lỡ đưa láng giềng có tương quan âm vào tính.",
        "Nhầm giữa công thức bù lệch chuẩn với trung bình trọng số trực tiếp — kiểm tra xem đề có cho (hoặc tính được) $\\bar{r}_b$ của từng láng giềng hay không."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex2",
      tag: "Dạng 2",
      difficulty: "Trọng tâm thi",
      title: "Item-based CF: Cosine, Adjusted Cosine & Dự đoán Rating",
      relatedChapter: "Chương 2 — Lọc cộng tác cơ bản (L2)",
      recognition: "Đề cho ma trận rating và yêu cầu tính độ tương đồng giữa hai item (bằng Cosine hoặc Adjusted Cosine) rồi dự đoán điểm của user $u$ cho một item chưa chấm.",
      coreFormulas: [
        {
          name: "Độ tương đồng Cosine giữa 2 vector",
          latex: "\\cos(\\vec{a}, \\vec{b}) = \\frac{\\sum_k a_k b_k}{\\sqrt{\\sum_k a_k^2} \\cdot \\sqrt{\\sum_k b_k^2}}",
          note: "Áp dụng trực tiếp cho vector rating hoặc vector biểu diễn nội dung."
        },
        {
          name: "Adjusted Cosine giữa 2 item a và b (Slide L2)",
          latex: "\\text{sim}_{\\text{adj}}(a, b) = \\frac{\\sum_{u \\in U} (r_{u,a} - \\bar{r}_u)(r_{u,b} - \\bar{r}_u)}{\\sqrt{\\sum_{u \\in U} (r_{u,a} - \\bar{r}_u)^2} \\cdot \\sqrt{\\sum_{u \\in U} (r_{u,b} - \\bar{r}_u)^2}}",
          note: "Trừ đi trung bình theo **từng user** $\\bar{r}_u$ trên tập user $U$ đã đánh giá cả $a$ và $b$."
        },
        {
          name: "Dự đoán rating theo Item-based CF (Slide L2)",
          latex: "\\text{pred}(u, p) = \\frac{\\sum_{i \\in \\text{ratedItems}(u)} \\text{sim}(i, p) \\cdot r_{u,i}}{\\sum_{i \\in \\text{ratedItems}(u)} |\\text{sim}(i, p)|}",
          note: "Chỉ lấy các item $i$ mà chính user $u$ đã đánh giá."
        }
      ],
      steps: [
        { step: "Bước 1: Chọn đúng độ đo", detail: "Nếu đề yêu cầu Cosine thuần: nhân tích vô hướng trực tiếp và chia tích độ dài Euclid. Nếu yêu cầu Adjusted Cosine: trước hết phải tính trung bình từng **hàng** (từng user $\\bar{r}_u$)." },
        { step: "Bước 2: Xác định tập user đồng đánh giá U", detail: "Tìm các user $u$ có đánh giá ở cả cột item $a$ và cột item $b$." },
        { step: "Bước 3: Tính Adjusted Cosine", detail: "Với mỗi $u \\in U$, trừ $\\bar{r}_u$ cho cả $r_{u,a}$ và $r_{u,b}$, sau đó tính Cosine trên hai dãy hiệu này." },
        { step: "Bước 4: Tổng hợp dự đoán cho user mục tiêu", detail: "Lấy trung bình có trọng số các điểm $r_{u,i}$ mà user $u$ đã chấm, với trọng số là $\\text{sim}(i, p)$." }
      ],
      presentationTemplate: "1. Trung bình từng user (hàng): $\\bar{r}_{U1} = \\dots, \\bar{r}_{U2} = \\dots$.\n2. Tập user cùng đánh giá item $a, b$: $U = \\{\\dots\\}$.\n3. Bảng độ lệch $(r_{u,a} - \\bar{r}_u)$ và $(r_{u,b} - \\bar{r}_u)$.\n4. Tính $\\text{sim}_{\\text{adj}}(a, b) = \\dots$.\n5. Dự đoán $\\text{pred}(u, p) = \\frac{\\sum \\text{sim}(i,p) \\cdot r_{u,i}}{\\sum |\\text{sim}(i,p)|} = \\dots$.",
      workedExamples: [
        {
          title: "Ví dụ 1 — Tính Cosine nhanh (Khớp Câu 46 ngân hàng MCQ)",
          problem: "Tính độ tương đồng Cosine giữa hai vector $\\text{UserA} = [1, 0, 1]$ và $\\text{UserB} = [0, 1, 1]$.",
          solutionSteps: [
            "**Tử số (tích vô hướng)**: $1\\cdot 0 + 0\\cdot 1 + 1\\cdot 1 = 1$.",
            "**Mẫu số (tích chuẩn $L_2$)**: $\\|A\\| = \\sqrt{1^2+0^2+1^2} = \\sqrt{2}$; $\\|B\\| = \\sqrt{0^2+1^2+1^2} = \\sqrt{2}$.",
            "**Kết quả**: $\\cos(A, B) = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} = 0.5$."
          ],
          finalAnswer: "$\\cos(A, B) = 0.5$."
        },
        {
          title: "Ví dụ 2 — Adjusted Cosine & Dự đoán Item-based CF",
          problem: "Ba người dùng đánh giá 3 mục $(A, B, C)$: $U_1=[5, 5, 2]$, $U_2=[1, 1, 4]$, $U_3=[4, 2, 3]$. (a) Tính $\\text{sim}_{\\text{adj}}(A, B)$. (b) Giả sử biết thêm $\\text{sim}_{\\text{adj}}(C, B) = 2/3$, người dùng $U_4$ đã chấm $r_{4,A} = 5$ và $r_{4,C} = 3$. Dự đoán điểm của $U_4$ cho item $B$.",
          solutionSteps: [
            "**Bước 1 (Trung bình từng user)**: $\\bar{r}_{U1} = (5+5+2)/3 = 4$; $\\bar{r}_{U2} = (1+1+4)/3 = 2$; $\\bar{r}_{U3} = (4+2+3)/3 = 3$.",
            "**Bước 2 (Độ lệch của cột A và cột B theo từng user)**: $d_A = [5-4, 1-2, 4-3] = [+1, -1, +1]$; $d_B = [5-4, 1-2, 2-3] = [+1, -1, -1]$.",
            "**Bước 3 (Adjusted Cosine)**: $\\text{sim}_{\\text{adj}}(A, B) = \\frac{(1)(1) + (-1)(-1) + (1)(-1)}{\\sqrt{1+1+1}\\cdot\\sqrt{1+1+1}} = \\frac{1+1-1}{3} = \\frac{1}{3} \\approx 0.333$.",
            "**Bước 4 (Dự đoán Item-based cho $U_4$ trên $B$)**: $\\text{pred}(U_4, B) = \\frac{(1/3)\\cdot 5 + (2/3)\\cdot 3}{1/3 + 2/3} = \\frac{5/3 + 6/3}{1} = \\frac{11}{3} \\approx 3.67$."
          ],
          finalAnswer: "(a) $\\text{sim}_{\\text{adj}}(A, B) = 1/3 \\approx 0.333$; (b) $\\text{pred}(U_4, B) \\approx 3.67$."
        }
      ],
      mnemonics: [
        "Adjusted Cosine tính cho ITEM nhưng lại trừ trung bình của USER ($\\bar{r}_u$) — nhớ câu thần chú: 'Item trừ User'!"
      ],
      commonTraps: [
        "Trừ trung bình của cột item $\\bar{r}_a, \\bar{r}_b$ thay vì trừ trung bình hàng user $\\bar{r}_u$ (trừ trung bình cột sẽ ra Pearson theo cột, KHÔNG phải Adjusted Cosine!).",
        "Quên tính $\\bar{r}_u$ trên toàn bộ các item mà user $u$ đã đánh giá."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex3",
      tag: "Dạng 3",
      difficulty: "Trọng tâm thi",
      title: "Matrix Factorization: Dot Product, Regularized Loss & Cập nhật SGD",
      relatedChapter: "Chương 2 & 3 — Matrix Factorization (L2, L3.1)",
      recognition: "Đề cho vector ẩn user $\\mathbf{p}_u$ (hoặc $\\mathbf{w}_u$) và vector ẩn item $\\mathbf{q}_i$ (hoặc $\\mathbf{h}_i$), yêu cầu dự đoán rating $\\hat{r}_{ui}$, tính hàm mất mát kèm hệ số điều chuẩn $\\lambda$, hoặc thực hiện 1 bước cập nhật SGD với tốc độ học $\\gamma$.",
      coreFormulas: [
        {
          name: "Dự đoán rating trong MF",
          latex: "\\hat{r}_{u,i} = \\mathbf{p}_u^T \\mathbf{q}_i = \\sum_{k=1}^{K} p_{u,k} q_{i,k}",
          note: "Tích vô hướng hai vector ẩn $K$ chiều (có tính giao hoán: $\\mathbf{p}_u^T \\mathbf{q}_i = \\mathbf{q}_i^T \\mathbf{p}_u$)."
        },
        {
          name: "Sai số & Hàm mất mát tại cặp (u, i)",
          latex: "e_{u,i} = r_{u,i} - \\hat{r}_{u,i}, \\qquad L_{u,i} = e_{u,i}^2 + \\lambda\\left(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2\\right)",
          note: "$\\lambda > 0$ giúp kiểm soát độ lớn vector ẩn và chống overfitting."
        },
        {
          name: "Cập nhật 1 bước SGD (Slide L2)",
          latex: "\\mathbf{p}_u \\leftarrow \\mathbf{p}_u + \\gamma\\left(e_{u,i}\\mathbf{q}_i - \\lambda \\mathbf{p}_u\\right), \\qquad \\mathbf{q}_i \\leftarrow \\mathbf{q}_i + \\gamma\\left(e_{u,i}\\mathbf{p}_u - \\lambda \\mathbf{q}_i\\right)",
          note: "Cập nhật ĐỒNG THỜI dùng giá trị cũ $\\mathbf{p}_u, \\mathbf{q}_i$ trước bước lặp."
        }
      ],
      steps: [
        { step: "Bước 1: Tính tích vô hướng dự đoán", detail: "Nhân từng tọa độ tương ứng của $\\mathbf{p}_u$ và $\\mathbf{q}_i$ rồi cộng lại để ra $\\hat{r}_{ui}$." },
        { step: "Bước 2: Tính sai số e_{ui}", detail: "Lấy $e_{ui} = r_{ui} - \\hat{r}_{ui}$ (chú ý dấu: thực tế trừ dự đoán!)." },
        { step: "Bước 3: Tính Loss (nếu yêu cầu)", detail: "Tính bình phương chuẩn $L_2$: $\\|\\mathbf{p}_u\\|^2 = \\sum p_{u,k}^2$, $\\|\\mathbf{q}_i\\|^2 = \\sum q_{i,k}^2$, rồi cộng $e_{ui}^2 + \\lambda(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2)$." },
        { step: "Bước 4: Cập nhật đồng thời theo SGD", detail: "Áp dụng công thức cộng $+\\gamma(e_{ui}\\mathbf{q}_i - \\lambda \\mathbf{p}_u)$ cho $\\mathbf{p}_u$ và đối xứng cho $\\mathbf{q}_i$." }
      ],
      presentationTemplate: "1. Dự đoán: $\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i = \\dots$.\n2. Sai số: $e_{ui} = r_{ui} - \\hat{r}_{ui} = \\dots$.\n3. Loss có regularization: $L_{ui} = e_{ui}^2 + \\lambda(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2) = \\dots$.\n4. Cập nhật SGD:\n   - $\\mathbf{p}_u^{\\text{new}} = \\mathbf{p}_u + \\gamma(e_{ui}\\mathbf{q}_i - \\lambda \\mathbf{p}_u) = \\dots$.\n   - $\\mathbf{q}_i^{\\text{new}} = \\mathbf{q}_i + \\gamma(e_{ui}\\mathbf{p}_u - \\lambda \\mathbf{q}_i) = \\dots$.",
      workedExamples: [
        {
          title: "Ví dụ — Dự đoán MF (Khớp Câu 69 & 72) + 1 bước cập nhật SGD",
          problem: "Cho $\\mathbf{p}_u = [0.5, 1.0]$, $\\mathbf{q}_i = [1.0, 0.5]$, rating quan sát thực tế $r_{ui} = 4.0$, tốc độ học $\\gamma = 0.1$, hệ số điều chuẩn $\\lambda = 0.05$. Tính (a) $\\hat{r}_{ui}$; (b) $L_{ui}$; (c) vector $\\mathbf{p}_u^{\\text{new}}, \\mathbf{q}_i^{\\text{new}}$ sau 1 bước SGD.",
          solutionSteps: [
            "**(a) Dự đoán**: $\\hat{r}_{ui} = 0.5 \\times 1.0 + 1.0 \\times 0.5 = 0.5 + 0.5 = 1.0$.",
            "**(b) Sai số & Loss**: $e_{ui} = 4.0 - 1.0 = 3.0$. Chuẩn bình phương $\\|\\mathbf{p}_u\\|^2 = 0.25 + 1.0 = 1.25$; $\\|\\mathbf{q}_i\\|^2 = 1.0 + 0.25 = 1.25$. Suy ra $L_{ui} = 3.0^2 + 0.05(1.25 + 1.25) = 9.0 + 0.125 = 9.125$.",
            "**(c) Cập nhật $\\mathbf{p}_u$**: $\\mathbf{p}_u^{\\text{new}} = [0.5, 1.0] + 0.1\\left(3.0[1.0, 0.5] - 0.05[0.5, 1.0]\\right) = [0.5, 1.0] + 0.1[2.975, 1.45] = [0.7975, 1.145]$.",
            "**(c) Cập nhật $\\mathbf{q}_i$**: $\\mathbf{q}_i^{\\text{new}} = [1.0, 0.5] + 0.1\\left(3.0[0.5, 1.0] - 0.05[1.0, 0.5]\\right) = [1.0, 0.5] + 0.1[1.45, 2.975] = [1.145, 0.7975]$.",
            "**Kiểm chứng nhanh**: Dự đoán mới $\\hat{r}_{ui}^{\\text{new}} = 0.7975(1.145) + 1.145(0.7975) \\approx 1.826$, đã tiến gần hơn từ $1.0$ lên $4.0$."
          ],
          finalAnswer: "(a) $\\hat{r}_{ui} = 1.0$; (b) $L_{ui} = 9.125$; (c) $\\mathbf{p}_u^{\\text{new}} = [0.7975, 1.145]$, $\\mathbf{q}_i^{\\text{new}} = [1.145, 0.7975]$."
        }
      ],
      mnemonics: [
        "Trong công thức SGD: dấu cộng trước $\\gamma$, bên trong là `(sai số dương × vector đối diện) TRỪ (lambda × chính nó)`."
      ],
      commonTraps: [
        "Đảo dấu sai số $e_{ui} = \\hat{r}_{ui} - r_{ui}$ nhưng lại giữ dấu cộng trong công thức cập nhật (làm loss tăng ngược lên!).",
        "Dùng $\\mathbf{p}_u^{\\text{new}}$ để cập nhật luôn $\\mathbf{q}_i$ trong cùng 1 bước lặp (cần dùng giá trị cũ $\\mathbf{p}_u$ ở thời điểm đầu bước)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex4",
      tag: "Dạng 4",
      difficulty: "Trung bình",
      title: "Lọc cộng tác Naïve Bayes (Feature-as-Label: Prior, Likelihood & Kỳ vọng)",
      relatedChapter: "Chương 3 — Lọc cộng tác nâng cao (L3.1)",
      recognition: "Đề cho bảng đánh giá rời rạc (0/1 hoặc 1..5) của các user huấn luyện, coi cột item cần dự đoán $j$ là nhãn (label) và yêu cầu tính xác suất tiên nghiệm (Prior), xác suất điều kiện (Likelihood) hoặc dự đoán rating cho user mới.",
      coreFormulas: [
        {
          name: "Tử số hậu nghiệm theo giả thiết độc lập có điều kiện (Slide L3.1)",
          latex: "P(r_{u,j} = v_s \\mid I_u) \\propto P(r_{u,j} = v_s) \\prod_{k \\in I_u} P(r_{u,k} \\mid r_{u,j} = v_s)",
          note: "Trong đó $P(r_{u,j}=v_s)$ là xác suất tiên nghiệm (Prior) thống kê trực tiếp trên cột nhãn $j$."
        },
        {
          name: "Kỳ vọng rating dự đoán & Làm trơn Laplace (Slide L3.1)",
          latex: "\\bar{r}_{u,j} = \\frac{\\sum_{s=1}^{l} v_s \\cdot P(r_{u,j}=v_s) \\prod_{k \\in I_u} P(r_{u,k} \\mid r_{u,j}=v_s)}{\\sum_{s=1}^{l} P(r_{u,j}=v_s) \\prod_{k \\in I_u} P(r_{u,k} \\mid r_{u,j}=v_s)}, \\qquad P_{\\text{Laplace}}(x \\mid y) = \\frac{\\text{count}(x, y) + 1}{\\text{count}(y) + l}",
          note: "Làm trơn Laplace ($+1$ tử, $+l$ mẫu với $l$ số giá trị khả dĩ) tránh nhân phải xác suất bằng $0$."
        }
      ],
      steps: [
        { step: "Bước 1: Xác định cột nhãn j & các giá trị khả dĩ", detail: "Item nào đang bị khuyết ở user mục tiêu thì cột đó là nhãn $j$ với tập giá trị $\\{v_1, \\dots, v_l\\}$." },
        { step: "Bước 2: Tính xác suất tiên nghiệm (Prior)", detail: "Đếm số user huấn luyện có $r_{uj} = v_s$ chia cho tổng số user huấn luyện đã đánh giá item $j$." },
        { step: "Bước 3: Tính các Likelihood thành phần", detail: "Với từng item $k \\in I_u$ mà user mục tiêu đã đánh giá, tính $P(r_{uk} \\mid r_{uj} = v_s)$ (dùng Laplace $+1 / +l$ nếu có tần suất bằng 0)." },
        { step: "Bước 4: Nhân gộp, chuẩn hóa & kết luận", detail: "Tính tử số cho mỗi giá trị $v_s$, chia cho tổng các tử số để lấy xác suất hậu nghiệm, chọn nhãn MAP hoặc tính kỳ vọng $\\bar{r}_{uj}$." }
      ],
      presentationTemplate: "1. Nhãn cần dự đoán: Item $j \\in \\{v_1, \\dots, v_l\\}$.\n2. Prior: $P(I_j = v_s) = \\dots$.\n3. Likelihood theo từng lớp $v_s$: $P(I_k = \\dots \\mid I_j = v_s) = \\dots$.\n4. Tích tử số hậu nghiệm: $\\text{Score}(v_s) = P(v_s)\\prod P(\\cdot \\mid v_s)$.\n5. Chuẩn hóa xác suất hậu nghiệm và tính kỳ vọng $\\bar{r}_{uj}$.",
      workedExamples: [
        {
          title: "Ví dụ — Dự đoán Item 5 cho Alice bằng Naïve Bayes CF (Khớp Câu 55)",
          problem: "Tập huấn luyện gồm 4 user có rating nhị phân ($0/1$) cho 3 item $(I_1, I_2, I_5)$: $U_1=(1,1,1)$, $U_2=(1,0,1)$, $U_3=(0,1,0)$, $U_4=(0,0,0)$. User Alice có $I_1=1, I_2=0, I_5=?$. Tính Prior $P(I_5=1)$ và dự đoán kỳ vọng $\\bar{r}_{\\text{Alice}, I_5}$ (dùng làm trơn Laplace $\\alpha=1$).",
          solutionSteps: [
            "**Bước 1 (Prior)**: Trong 4 user, có 2 user có $I_5=1$ ($U_1, U_2$) và 2 user có $I_5=0$ ($U_3, U_4$) $\\Rightarrow P(I_5=1) = 2/4 = 0.5$, $P(I_5=0) = 2/4 = 0.5$.",
            "**Bước 2 (Likelihood với $I_5=1$, $l=2$)**: $P(I_1=1 \\mid I_5=1) = \\frac{2+1}{2+2} = 0.75$; $P(I_2=0 \\mid I_5=1) = \\frac{1+1}{2+2} = 0.50$.",
            "**Bước 3 (Likelihood với $I_5=0$, $l=2$)**: $P(I_1=1 \\mid I_5=0) = \\frac{0+1}{2+2} = 0.25$; $P(I_2=0 \\mid I_5=0) = \\frac{1+1}{2+2} = 0.50$.",
            "**Bước 4 (Tử số hậu nghiệm)**: $\\text{Score}(1) = 0.5 \\times 0.75 \\times 0.50 = 0.1875$; $\\text{Score}(0) = 0.5 \\times 0.25 \\times 0.50 = 0.0625$.",
            "**Bước 5 (Chuẩn hóa & Kỳ vọng)**: Tổng $= 0.1875 + 0.0625 = 0.25$. Do đó $P(I_5=1 \\mid I_u) = 0.1875/0.25 = 0.75$; $P(I_5=0 \\mid I_u) = 0.25$. Kỳ vọng $\\bar{r}_{\\text{Alice}, I_5} = 1(0.75) + 0(0.25) = 0.75$."
          ],
          finalAnswer: "Prior $P(I_5=1) = 0.5$; xác suất hậu nghiệm $P(I_5=1 \\mid I_u) = 0.75 \\Rightarrow$ Dự đoán Alice **Thích (1)** Item 5."
        }
      ],
      mnemonics: [
        "Feature-as-Label: thiếu cột nào thì cột đó làm nhãn Y; Decision Tree/ANN cần đúng M mô hình (M = số item)."
      ],
      commonTraps: [
        "Quên làm trơn Laplace khiến một xác suất bằng $0$ kéo toàn bộ tích hậu nghiệm về $0$.",
        "Nhầm số bộ phân loại trong Decision Tree/ANN là số user (SAI — phải là số **item**!)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex5",
      tag: "Dạng 5",
      difficulty: "Cơ bản",
      title: "Khai phá Luật kết hợp (Support, Confidence, Lift & Apriori)",
      relatedChapter: "Chương 6 — Gợi ý dựa trên phiên (L6.1)",
      recognition: "Đề cho bảng giao dịch (giỏ hàng / phiên mua sắm) hoặc cho sẵn giá trị Support của các tập mục, yêu cầu tính Support, Confidence, Lift của luật $X \\to Y$, nhận xét luật tốt hay không, hoặc chạy cắt tỉa Apriori với `minsup`.",
      coreFormulas: [
        {
          name: "Support, Confidence và Lift của luật X → Y",
          latex: "\\text{Support}(X \\to Y) = \\frac{\\sigma(X \\cup Y)}{|T|}, \\quad \\text{Confidence}(X \\to Y) = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X)}, \\quad \\text{Lift}(X \\to Y) = \\frac{\\text{Confidence}(X \\to Y)}{\\text{Support}(Y)}",
          note: "Luật hợp lệ khi $\\text{Support} \\ge \\text{minsup}$ và $\\text{Confidence} \\ge \\text{minconf}$; luật có tương quan dương tốt khi $\\text{Lift} > 1$."
        }
      ],
      steps: [
        { step: "Bước 1: Đếm Support count σ", detail: "Đếm số giao dịch chứa đồng thời cả vế trái lẫn vế phải $\\sigma(X \\cup Y)$, chứa vế trái $\\sigma(X)$ và chứa vế phải $\\sigma(Y)$." },
        { step: "Bước 2: Tính Support & Confidence", detail: "Chia cho tổng số giao dịch $|T|$ để ra Support; chia $\\text{Support}(X \\cup Y)$ cho $\\text{Support}(X)$ (hoặc $\\sigma(X \\cup Y)/\\sigma(X)$) để ra Confidence." },
        { step: "Bước 3: Tính Lift & kết luận", detail: "Lấy $\\text{Confidence}(X \\to Y) / \\text{Support}(Y)$. Nếu $> 1$: tương quan dương; $= 1$: độc lập; $< 1$: tương quan âm." },
        { step: "Bước 4: Nếu chạy Apriori", detail: "Lọc các 1-itemset có count $\\ge \\text{minsup}$ $\\to$ ghép thành 2-itemset, bỏ ngay tập nào chứa tập con không thường xuyên $\\to$ lặp tới mức $k$ cao nhất." }
      ],
      presentationTemplate: "1. Tổng số giao dịch $|T| = \\dots$.\n2. $\\text{Support}(X \\cup Y) = \\dots$, $\\text{Support}(X) = \\dots$, $\\text{Support}(Y) = \\dots$.\n3. $\\text{Confidence}(X \\to Y) = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X)} = \\dots$.\n4. $\\text{Lift}(X \\to Y) = \\frac{\\text{Confidence}(X \\to Y)}{\\text{Support}(Y)} = \\dots$ (Nhận xét tương quan).",
      workedExamples: [
        {
          title: "Ví dụ — Bảng 5 giao dịch kinh điển (Slide L6.1 p.7–11 & p.18)",
          problem: "Cho 5 giao dịch: T1={Bread, Milk}; T2={Bread, Diaper, Beer, Eggs}; T3={Milk, Diaper, Beer, Coke}; T4={Bread, Milk, Diaper, Beer}; T5={Bread, Milk, Diaper, Coke}. (a) Tính Support, Confidence và Lift của luật $\\{\\text{Milk}, \\text{Diaper}\\} \\to \\{\\text{Beer}\\}$. (b) Chạy Apriori với $\\text{minsup} = 3$ giao dịch.",
          solutionSteps: [
            "**(a) Đếm tần suất ($|T|=5$)**: $\\sigma(\\{\\text{Milk, Diaper, Beer}\\}) = 2$ (T3, T4); $\\sigma(\\{\\text{Milk, Diaper}\\}) = 3$ (T3, T4, T5); $\\sigma(\\{\\text{Beer}\\}) = 3$ (T2, T3, T4).",
            "**Support**: $s = 2/5 = 0.4$ ($40\\%$).",
            "**Confidence**: $c = \\frac{0.4}{3/5} = \\frac{2}{3} \\approx 0.667$ ($66.7\\%$).",
            "**Lift**: $\\text{Lift} = \\frac{2/3}{3/5} = \\frac{10}{9} \\approx 1.111 > 1 \\Rightarrow$ Luật có tương quan dương tốt.",
            "**(b) Apriori với $\\text{minsup}=3$**:\n- Mức 1 (6 ứng viên): Bread(4), Milk(4), Diaper(4), Beer(3) đạt; loại Coke(2), Eggs(1).\n- Mức 2 ($\\binom{4}{2}=6$ ứng viên từ 4 mục đạt): `{Bread,Milk}`(3), `{Bread,Diaper}`(3), `{Milk,Diaper}`(3), `{Beer,Diaper}`(3) đạt; loại `{Bread,Beer}`(2), `{Milk,Beer}`(2).\n- Mức 3 (chỉ còn 1 ứng viên hợp lệ sau cắt tỉa): `{Bread, Milk, Diaper}` có count = 2? (Kiểm tra T4, T5 có cả 3 $\\Rightarrow$ trên slide L6.1 p.18 chỉ cần kiểm tra đúng 1 ứng viên mức 3, tổng cộng xét $6+6+1=13$ thay vì $41$ tập vét cạn!)."
          ],
          finalAnswer: "(a) $\\text{Support} = 0.4$, $\\text{Confidence} \\approx 0.67$, $\\text{Lift} \\approx 1.11 > 1$; (b) Apriori giảm từ 41 tập ứng viên xuống còn 13 tập."
        }
      ],
      mnemonics: [
        "Confidence chia cho VẾ TRÁI (LHS): $s(X \\cup Y) / s(X)$; Lift lấy Confidence chia tiếp cho VẾ PHẢI (RHS): $c / s(Y)$."
      ],
      commonTraps: [
        "Chia nhầm Confidence cho Support vế phải (sai — Confidence phải chia cho Support vế trái!).",
        "Nhầm số luật sinh từ tập thường xuyên cỡ $k$ là $2^k$ (sai — phải là $2^k - 2$ vì loại bỏ $L \\to \\emptyset$ và $\\emptyset \\to L$)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex6",
      tag: "Dạng 6",
      difficulty: "Trọng tâm thi",
      title: "Gợi ý dựa trên nội dung: TF-IDF, Cosine & Cập nhật Rocchio",
      relatedChapter: "Chương 4 — Gợi ý dựa trên nội dung (L4)",
      recognition: "Đề cho số lần xuất hiện từ khóa trong văn bản, tổng số từ của văn bản, tổng số văn bản $N$ và số văn bản chứa từ $n_i$, yêu cầu tính TF, IDF, TF-IDF (chú ý cơ số $\\log_2$ hay $\\log_{10}$) hoặc cập nhật vector truy vấn theo Rocchio.",
      coreFormulas: [
        {
          name: "TF, IDF và TF-IDF (Slide L4 & Ngân hàng MCQ)",
          latex: "\\text{TF}(i, j) = \\frac{f_{i,j}}{\\text{tổng số từ trong } j}, \\qquad \\text{IDF}(i) = \\log_2\\left(\\frac{N}{n_i}\\right), \\qquad \\text{TF-IDF}(i, j) = \\text{TF}(i, j) \\times \\text{IDF}(i)",
          note: "Lưu ý trong bộ 80 câu trắc nghiệm PTIT (Câu 36, 38) dùng chuẩn $\\log_2$ và TF chuẩn hóa theo độ dài văn bản."
        },
        {
          name: "Cập nhật hồ sơ / truy vấn Rocchio (Slide L4)",
          latex: "Q_{i+1} = \\alpha Q_i + \\beta \\left(\\frac{1}{|D^+|} \\sum_{d^+ \\in D^+} d^+\\right) - \\gamma \\left(\\frac{1}{|D^-|} \\sum_{d^- \\in D^-} d^-\\right)",
          note: "Đưa vector $Q$ tiến gần tâm cụm văn bản thích $D^+$ và đẩy ra xa tâm cụm văn bản không thích $D^-$."
        }
      ],
      steps: [
        { step: "Bước 1: Tính TF chuẩn hóa", detail: "Lấy tần suất từ $f_{i,j}$ chia cho độ dài (tổng số từ) của văn bản $j$ (hoặc $\\max$ tần suất nếu đề yêu cầu chuẩn hóa max-TF)." },
        { step: "Bước 2: Tính IDF", detail: "Lấy $\\log_2(N / n_i)$ (bấm máy: $\\ln(N/n_i) / \\ln(2)$)." },
        { step: "Bước 3: Nhân TF × IDF", detail: "Nhân hai giá trị vừa tính và làm tròn theo số chữ số trong đáp án." },
        { step: "Bước 4: Tính Cosine hoặc Rocchio (nếu đề hỏi tiếp)", detail: "Với Rocchio, tính riêng tâm cụm trung bình $\\bar{d}^+$ của $D^+$ và $\\bar{d}^-$ của $D^-$, rồi tổ hợp tuyến tính theo $(\\alpha, \\beta, \\gamma)$." }
      ],
      presentationTemplate: "1. $\\text{TF} = \\frac{f_{i,j}}{\\text{len}(j)} = \\dots$.\n2. $\\text{IDF} = \\log_2\\left(\\frac{N}{n_i}\\right) = \\dots$.\n3. $\\text{TF-IDF} = \\text{TF} \\times \\text{IDF} = \\dots$.\n(Nếu Rocchio: $\\bar{d}^+ = \\dots, \\bar{d}^- = \\dots \\Rightarrow Q_{i+1} = \\alpha Q_i + \\beta \\bar{d}^+ - \\gamma \\bar{d}^- = \\dots$.)",
      workedExamples: [
        {
          title: "Ví dụ 1 — Tính TF-IDF (Khớp Câu 36 & 38 ngân hàng MCQ)",
          problem: "Từ khóa `'RecSys'` xuất hiện $3$ lần trong một văn bản dài $100$ từ. Tổng số văn bản trong kho là $N = 1000$, số văn bản có chứa từ khóa này là $n = 50$. Tính giá trị TF-IDF (theo $\\log_2$).",
          solutionSteps: [
            "**Bước 1 (Tính TF)**: $\\text{TF} = \\frac{3}{100} = 0.03$.",
            "**Bước 2 (Tính IDF)**: $\\text{IDF} = \\log_2\\left(\\frac{1000}{50}\\right) = \\log_2(20) = \\frac{\\ln(20)}{\\ln(2)} \\approx 4.3219$.",
            "**Bước 3 (Tính TF-IDF)**: $\\text{TF-IDF} = 0.03 \\times 4.3219 = 0.12966 \\approx 0.13$."
          ],
          finalAnswer: "$\\text{TF-IDF} \\approx 0.13$."
        },
        {
          title: "Ví dụ 2 — Cập nhật hồ sơ người dùng theo Rocchio",
          problem: "Vector hồ sơ hiện tại $Q_0 = [1.0, 0.5, 0.0]$. Tập văn bản thích $D^+ = \\{[2.0, 1.0, 0.0],\\; [0.0, 1.0, 2.0]\\}$; tập không thích $D^- = \\{[0.0, 0.0, 2.0]\\}$. Với $\\alpha = 1.0, \\beta = 0.8, \\gamma = 0.2$, tính vector hồ sơ mới $Q_1$.",
          solutionSteps: [
            "**Tâm cụm thích**: $\\bar{d}^+ = \\frac{1}{2}([2, 1, 0] + [0, 1, 2]) = [1.0, 1.0, 1.0]$.",
            "**Tâm cụm không thích**: $\\bar{d}^- = [0.0, 0.0, 2.0]$.",
            "**Cập nhật Rocchio**: $Q_1 = 1.0[1.0, 0.5, 0.0] + 0.8[1.0, 1.0, 1.0] - 0.2[0.0, 0.0, 2.0] = [1.8,\\; 1.3,\\; 0.4]$."
          ],
          finalAnswer: "$Q_1 = [1.8,\\; 1.3,\\; 0.4]$."
        }
      ],
      mnemonics: [
        "Từ xuất hiện nhiều trong 1 văn bản (TF cao) NHƯNG hiếm trên toàn kho (IDF cao) $\\Rightarrow$ từ khóa đặc trưng nhất!"
      ],
      commonTraps: [
        "Dùng nhầm $\\log_{10}(20) \\approx 1.301$ thay vì $\\log_2(20) \\approx 4.322$ (làm lệch đáp án câu 36 & 38 thành $0.039$ thay vì $0.13$!).",
        "Quên chia cho số lượng văn bản $|D^+|$ và $|D^-|$ khi tính tâm cụm trong công thức Rocchio."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex7",
      tag: "Dạng 7",
      difficulty: "Trung bình",
      title: "Gợi ý dựa trên tri thức: MAUT Utility & Case-based Similarity (MIB/LIB)",
      relatedChapter: "Chương 5 — Gợi ý dựa trên tri thức (L5)",
      recognition: "Đề cho bảng danh mục sản phẩm (ví dụ máy ảnh P1–P8 với price, mpix, zoom, LCD...) kèm bảng quy đổi lợi ích (Quality/Economy) và trọng số ưu tiên của khách hàng, hoặc yêu cầu tính độ tương đồng Case-based theo thuộc tính MIB/LIB.",
      coreFormulas: [
        {
          name: "Hàm Lợi ích Đa thuộc tính (MAUT — Slide L5)",
          latex: "\\text{Utility}(p, u) = \\sum_{j=1}^{m} w_{u,j} \\cdot \\text{score}_j(p)",
          note: "Tổng trọng số các chiều lợi ích (ví dụ Quality và Economy) của sản phẩm $p$ theo hồ sơ khách hàng $u$."
        },
        {
          name: "Độ tương đồng Case-based & Chuẩn hóa MIB / LIB (Slide L5)",
          latex: "\\text{similarity}(p, REQ) = \\frac{\\sum_{r \\in REQ} w_r \\cdot \\text{sim}(p, r)}{\\sum_{r \\in REQ} w_r}, \\quad \\text{sim}_{\\text{MIB}} = \\frac{\\phi_r(p) - \\min(r)}{\\max(r) - \\min(r)}, \\quad \\text{sim}_{\\text{LIB}} = \\frac{\\max(r) - \\phi_r(p)}{\\max(r) - \\min(r)}",
          note: "MIB (More-Is-Better: càng lớn càng tốt như mpix); LIB (Less-Is-Better: càng nhỏ càng tốt như price)."
        }
      ],
      steps: [
        { step: "Bước 1: Với bài toán MAUT", detail: "Tra bảng quy đổi điểm từng thuộc tính của sản phẩm $p$ sang từng chiều lợi ích (Quality, Economy) rồi cộng tổng điểm từng chiều." },
        { step: "Bước 2: Nhân trọng số khách hàng", detail: "Nhân điểm từng chiều với phần trăm quan tâm của khách hàng ($w_{\\text{quality}}, w_{\\text{economy}}$) rồi cộng lại và xếp hạng giảm dần." },
        { step: "Bước 3: Với bài toán Case-based", detail: "Phân loại rõ thuộc tính nào là MIB (tăng là tốt) hay LIB (giảm là tốt), tính $\\text{sim}(p, r) \\in [0, 1]$ cho từng thuộc tính rồi tính trung bình có trọng số $w_r$." }
      ],
      presentationTemplate: "1. Quy đổi/chuẩn hóa điểm từng thuộc tính (ghi rõ MIB hay LIB).\n2. Tính tổng điểm theo chiều (MAUT) hoặc $\\text{sim}(p, r)$ (Case-based).\n3. Tính điểm tổng hợp có trọng số cho từng sản phẩm.\n4. Sắp xếp giảm dần và kết luận sản phẩm gợi ý Top-1.",
      workedExamples: [
        {
          title: "Ví dụ 1 — Tính Item Utility theo đúng bảng máy ảnh P1–P8 (Slide L5 p.17–18)",
          problem: "Từ bảng quy đổi máy ảnh (Slide L5): P1 có `Quality = 41, Economy = 65`; P2 có `Quality = 49, Economy = 64`; P8 có `Quality = 69, Economy = 43`. Hai khách hàng có mức quan tâm: Cu1 (`80% Quality, 20% Economy`) và Cu2 (`40% Quality, 60% Economy`). Tính Utility và cho biết mỗi khách hàng chọn máy ảnh nào?",
          solutionSteps: [
            "**Với khách hàng Cu1 (0.8 Quality + 0.2 Economy)**:\n- $U(P1, Cu1) = 0.8(41) + 0.2(65) = 32.8 + 13.0 = 45.8$.\n- $U(P2, Cu1) = 0.8(49) + 0.2(64) = 39.2 + 12.8 = 52.0$.\n- $U(P8, Cu1) = 0.8(69) + 0.2(43) = 55.2 + 8.6 = 63.8$ (Cao nhất!).",
            "**Với khách hàng Cu2 (0.4 Quality + 0.6 Economy)**:\n- $U(P1, Cu2) = 0.4(41) + 0.6(65) = 16.4 + 39.0 = 55.4$.\n- $U(P2, Cu2) = 0.4(49) + 0.6(64) = 19.6 + 38.4 = 58.0$ (Cao nhất!).\n- $U(P8, Cu2) = 0.4(69) + 0.6(43) = 27.6 + 25.8 = 53.4$."
          ],
          finalAnswer: "Cu1 (ưu tiên chất lượng) chọn **P8** ($63.8$); Cu2 (ưu tiên kinh tế) chọn **P2** ($58.0$) — khớp hoàn toàn Slide L5 p.18."
        },
        {
          title: "Ví dụ 2 — Case-based Similarity với thuộc tính LIB (Price) và MIB (Mpix)",
          problem: "Miền dữ liệu máy ảnh: `price` $\\in [140, 280]$ (LIB), `mpix` $\\in [7, 10]$ (MIB). Trọng số khách hàng $w_{\\text{price}} = 0.6, w_{\\text{mpix}} = 0.4$. So sánh P4 (`price = 196, mpix = 10`) và P7 (`price = 259, mpix = 10`).",
          solutionSteps: [
            "**Với P4**: $\\text{sim}_{\\text{price}}(P4) = \\frac{280 - 196}{280 - 140} = \\frac{84}{140} = 0.60$; $\\text{sim}_{\\text{mpix}}(P4) = \\frac{10 - 7}{10 - 7} = 1.00 \\Rightarrow \\text{sim}(P4, REQ) = \\frac{0.6(0.60) + 0.4(1.00)}{1.0} = 0.76$.",
            "**Với P7**: $\\text{sim}_{\\text{price}}(P7) = \\frac{280 - 259}{140} = \\frac{21}{140} = 0.15$; $\\text{sim}_{\\text{mpix}}(P7) = 1.00 \\Rightarrow \\text{sim}(P7, REQ) = 0.6(0.15) + 0.4(1.00) = 0.49$."
          ],
          finalAnswer: "Gợi ý **P4** ($0.76 > 0.49$) vì cùng độ phân giải 10 mpix nhưng giá tốt hơn nhiều."
        }
      ],
      mnemonics: [
        "MIB = Giá trị trừ Min (càng lớn càng gần 1); LIB = Max trừ Giá trị (càng nhỏ càng gần 1)."
      ],
      commonTraps: [
        "Dùng nhầm công thức MIB cho giá tiền `price` (khiến sản phẩm càng đắt lại càng được điểm cao!)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex8",
      tag: "Dạng 8",
      difficulty: "Cơ bản",
      title: "Hệ Lai ghép (Hybrid): Weighted Hybrid, Tối ưu trọng số MAE & Cascade",
      relatedChapter: "Chương 7 — Hệ gợi ý lai ghép (L7)",
      recognition: "Đề cho bảng điểm dự đoán từ hai (hoặc nhiều) bộ gợi ý $R_1, R_2$ cùng các trọng số $\\beta_1, \\beta_2$, yêu cầu tính điểm Weighted Hybrid, chọn cặp $(\\beta_1, \\beta_2)$ tối ưu MAE hoặc thực hiện lọc theo chiến lược Cascade.",
      coreFormulas: [
        {
          name: "Weighted Hybrid & Cascade (Slide L7)",
          latex: "\\text{rec}_{\\text{weighted}}(u,i) = \\sum_{k=1}^{n} \\beta_k \\cdot \\text{rec}_k(u,i), \\qquad \\text{rec}_{\\text{cascade}, k}(u,i) = \\begin{cases} \\text{rec}_k(u,i) & \\text{rec}_{k-1}(u,i) \\neq 0 \\\\ 0 & \\text{ngược lại} \\end{cases}",
          note: "Thông thường $\\sum \\beta_k = 1$; chọn cặp trọng số làm cực tiểu hóa MAE trên lịch sử tương tác."
        }
      ],
      steps: [
        { step: "Bước 1: Với Weighted Hybrid", detail: "Nhân điểm của từng recommender với trọng số $\\beta_k$ tương ứng rồi cộng lại cho từng item, sau đó xếp hạng giảm dần." },
        { step: "Bước 2: Với tối ưu trọng số theo MAE", detail: "Với các item user thực sự đã mua/click (giá trị thật $y = 1$), tính sai số tuyệt đối $|1 - \\hat{y}_i|$ rồi lấy trung bình MAE cho từng cặp $(\\beta_1, \\beta_2)$ để chọn cặp có MAE nhỏ nhất." },
        { step: "Bước 3: Với Cascade", detail: "Kiểm tra đầu ra Rec 1: item nào có điểm $= 0$ thì lập tức bị loại ($= 0$ ở đầu ra cuối); item nào $\\neq 0$ thì lấy điểm của Rec 2 để xếp hạng lại." }
      ],
      presentationTemplate: "1. Áp dụng công thức $\\text{rec}_{\\text{w}} = \\beta_1 R_1 + \\beta_2 R_2$ cho từng item.\n2. Xếp hạng theo điểm tổng hợp (hoặc tính MAE $= \\frac{1}{n}\\sum |y_i - \\hat{y}_i|$).\n3. Nếu Cascade: lọc tập item có $R_1 > 0$, sau đó gán điểm theo $R_2$ và xếp hạng.",
      workedExamples: [
        {
          title: "Ví dụ — Weighted Hybrid, Tối ưu MAE & Cascade (Đúng số liệu Slide L7 p.8, 10, 16)",
          problem: "Hai bộ gợi ý cho điểm 5 item như sau: $R_1 = [0.5, 0, 0.3, 0.1, 0]$; $R_2 = [0.8, 0.9, 0.4, 0, 0]$. (a) Tính điểm & thứ hạng Weighted Hybrid với $\\beta_1 = 0.5, \\beta_2 = 0.5$. (b) Giả sử Alice thực sự đã click Item 1 và Item 4 ($y=1$), so sánh MAE giữa cặp $(\\beta_1, \\beta_2) = (0.1, 0.9)$ và $(0.5, 0.5)$. (c) Tính kết quả lai kiểu Cascade ($R_1 \\to R_2$).",
          solutionSteps: [
            "**(a) Weighted Hybrid (0.5 : 0.5)**:\n- Item1: $0.5(0.5) + 0.5(0.8) = 0.65$ (Hạng 1).\n- Item2: $0.5(0) + 0.5(0.9) = 0.45$ (Hạng 2).\n- Item3: $0.5(0.3) + 0.5(0.4) = 0.35$ (Hạng 3).\n- Item4: $0.5(0.1) + 0.5(0) = 0.05$ (Hạng 4); Item5: $0.00$.",
            "**(b) So sánh MAE trên {Item1, Item4}**:\n- Với $(0.1, 0.9)$: $\\hat{y}_1 = 0.1(0.5)+0.9(0.8) = 0.77 \\Rightarrow e_1 = |1-0.77|=0.23$; $\\hat{y}_4 = 0.1(0.1)+0.9(0)=0.01 \\Rightarrow e_4 = 0.99 \\Rightarrow \\text{MAE} = (0.23+0.99)/2 = 0.61$.\n- Với $(0.5, 0.5)$: $e_1 = |1-0.65|=0.35$; $e_4 = |1-0.05|=0.95 \\Rightarrow \\text{MAE} = (0.35+0.95)/2 = 0.65$. Chọn $(0.1, 0.9)$ vì MAE nhỏ hơn!",
            "**(c) Cascade ($R_1 \\to R_2$)**: $R_1$ loại bỏ Item2 và Item5 (bằng 0). Trên các item sống sót {Item1, Item3, Item4}, lấy điểm của $R_2$: Item1 $= 0.80$ (Hạng 1), Item3 $= 0.40$ (Hạng 2), Item4 $= 0.00$ (bị loại). Lưu ý: dù Item2 có điểm $R_2 = 0.9$ rất cao nhưng đã bị $R_1$ loại nên kết quả cuối vẫn là $0.00$!"
          ],
          finalAnswer: "(a) Top-4 Weighted: Item1 (0.65), Item2 (0.45), Item3 (0.35), Item4 (0.05); (b) $(0.1, 0.9)$ cho $\\text{MAE}=0.61$ tốt hơn $0.65$; (c) Cascade chỉ giữ Item1 (0.80) và Item3 (0.40)."
        }
      ],
      mnemonics: [
        "Cascade = Thác nước chỉ chảy xuống hẹp dần: Rec 1 đã gán 0 thì Rec 2 điểm có cao đến 0.99 vẫn bằng 0!"
      ],
      commonTraps: [
        "Trong Cascade, vẫn lấy Item2 = 0.9 từ Rec 2 dù Rec 1 đã loại Item2 (= 0)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex9",
      tag: "Dạng 9",
      difficulty: "Trọng tâm thi",
      title: "Đánh giá hệ gợi ý: MAE, RMSE, Precision@K, Recall@K, F1, DCG@K & nDCG@K",
      relatedChapter: "Chương 1 — Đánh giá hiệu quả hệ gợi ý",
      recognition: "Đề cho danh sách Top-K gợi ý cùng tập item liên quan thực tế (hoặc vector độ liên quan $\\text{rel} = \\{1, 0, 1, \\dots\\}$ hay $\\{3, 2, 1\\}$), hoặc bảng rating thực vs dự đoán, yêu cầu tính Precision@K, Recall@K, F1@K, MAE, RMSE, DCG@K và nDCG@K.",
      coreFormulas: [
        {
          name: "Precision@K, Recall@K và F1@K",
          latex: "\\text{Precision}@K = \\frac{|\\text{Rec}@K \\cap \\text{Rel}|}{K}, \\qquad \\text{Recall}@K = \\frac{|\\text{Rec}@K \\cap \\text{Rel}|}{|\\text{Rel}|}, \\qquad F_1@K = \\frac{2 \\cdot P@K \\cdot R@K}{P@K + R@K}",
          note: "Chú ý mẫu số: Precision chia cho $K$ (số item gợi ý); Recall chia cho $|\\text{Rel}|$ (tổng số item đúng thực tế)."
        },
        {
          name: "DCG@K và nDCG@K (cả gain tuyến tính và gain mũ)",
          latex: "\\text{DCG}_{\\text{lin}}@K = \\sum_{i=1}^{K} \\frac{\\text{rel}_i}{\\log_2(i+1)}, \\qquad \\text{DCG}_{\\text{exp}}@K = \\sum_{i=1}^{K} \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i+1)}, \\qquad \\text{nDCG}@K = \\frac{\\text{DCG}@K}{\\text{IDCG}@K}",
          note: "Giá trị mẫu số cần nhớ nhanh: $\\log_2(2)=1$, $\\log_2(3)\\approx 1.585$, $\\log_2(4)=2$, $\\log_2(5)\\approx 2.322$, $\\log_2(6)\\approx 2.585$."
        }
      ],
      steps: [
        { step: "Bước 1: Đếm số gợi ý đúng (TP) cho Precision/Recall", detail: "Xác định giao của danh sách Top-$K$ với tập ground-truth liên quan $\\text{Rel}$." },
        { step: "Bước 2: Chọn đúng hàm gain cho DCG@K", detail: "Nếu nhãn nhị phân $0/1$: hai công thức cho kết quả như nhau. Nếu nhãn nhiều bậc ($0, 1, 2, 3\\dots$): dùng $2^{\\text{rel}_i}-1$ (chuẩn Câu 78)." },
        { step: "Bước 3: Chiết khấu từng vị trí i = 1..K", detail: "Chia từng gain ở vị trí $i$ cho $\\log_2(i+1)$ rồi cộng dồn thành $\\text{DCG}@K$." },
        { step: "Bước 4: Tính IDCG@K và nDCG@K", detail: "Sắp xếp lại vector $\\text{rel}$ theo thứ tự **giảm dần**, tính lại DCG của danh sách lý tưởng này để được $\\text{IDCG}@K$, rồi chia $\\text{DCG}@K / \\text{IDCG}@K$." }
      ],
      presentationTemplate: "1. $TP = |\\text{Rec}@K \\cap \\text{Rel}| = \\dots \\Rightarrow P@K = \\frac{TP}{K},\\; R@K = \\frac{TP}{|\\text{Rel}|}$.\n2. Bảng chiết khấu từng vị trí $i=1..K$: gain, $\\log_2(i+1)$, tỉ số.\n3. $\\text{DCG}@K = \\sum = \\dots$.\n4. Thứ tự lý tưởng (giảm dần) $\\Rightarrow \\text{IDCG}@K = \\dots \\Rightarrow \\text{nDCG}@K = \\frac{\\text{DCG}@K}{\\text{IDCG}@K} = \\dots$.",
      workedExamples: [
        {
          title: "Ví dụ 1 — DCG@5 & nDCG@5 nhãn nhị phân (Khớp Câu 13 ngân hàng MCQ)",
          problem: "Cho vector độ liên quan nhị phân của danh sách Top-5 gợi ý là $\\text{rel} = \\{1, 0, 1, 1, 0\\}$. Tính $\\text{DCG}@5$ và $\\text{nDCG}@5$.",
          solutionSteps: [
            "**Tính DCG@5**: $\\text{DCG}@5 = \\frac{1}{\\log_2(2)} + \\frac{0}{\\log_2(3)} + \\frac{1}{\\log_2(4)} + \\frac{1}{\\log_2(5)} + \\frac{0}{\\log_2(6)} = \\frac{1}{1} + 0 + \\frac{1}{2} + \\frac{1}{2.3219} + 0 = 1 + 0.5 + 0.4307 = 1.9307 \\approx 1.93$.",
            "**Danh sách lý tưởng (Ideal)**: Sắp xếp giảm dần thành $\\{1, 1, 1, 0, 0\\}$.",
            "**Tính IDCG@5**: $\\text{IDCG}@5 = \\frac{1}{\\log_2(2)} + \\frac{1}{\\log_2(3)} + \\frac{1}{\\log_2(4)} = 1 + \\frac{1}{1.5850} + 0.5 = 1 + 0.6309 + 0.5 = 2.1309$.",
            "**Tính nDCG@5**: $\\text{nDCG}@5 = \\frac{1.9307}{2.1309} \\approx 0.906$."
          ],
          finalAnswer: "$\\text{DCG}@5 \\approx 1.93$; $\\text{nDCG}@5 \\approx 0.906$."
        },
        {
          title: "Ví dụ 2 — DCG@3 & nDCG@3 với gain mũ (Khớp Câu 78 ngân hàng MCQ)",
          problem: "(a) Tính $\\text{DCG}@3$ với $\\text{rel} = \\{3, 2, 1\\}$ theo công thức gain mũ $2^{\\text{rel}_i} - 1$. (b) Nếu hệ thống khác xếp sai thứ tự thành $\\{1, 3, 2\\}$, tính $\\text{DCG}@3$ và $\\text{nDCG}@3$ của hệ thống đó.",
          solutionSteps: [
            "**(a) Danh sách lý tưởng $\\{3, 2, 1\\}$**: $\\text{DCG}@3 = \\frac{2^3-1}{\\log_2(2)} + \\frac{2^2-1}{\\log_2(3)} + \\frac{2^1-1}{\\log_2(4)} = \\frac{7}{1} + \\frac{3}{1.5850} + \\frac{1}{2} = 7 + 1.8928 + 0.5 = 9.3928 \\approx 9.39$. Đây đồng thời là $\\text{IDCG}@3$.",
            "**(b) Danh sách hoán vị $\\{1, 3, 2\\}$**: $\\text{DCG}@3 = \\frac{2^1-1}{1} + \\frac{2^3-1}{1.5850} + \\frac{2^2-1}{2} = 1 + 4.4165 + 1.5 = 6.9165$.",
            "**nDCG@3**: $\\text{nDCG}@3 = \\frac{6.9165}{9.3928} \\approx 0.736$."
          ],
          finalAnswer: "(a) $\\text{DCG}@3 \\approx 9.39$; (b) $\\text{DCG}@3 \\approx 6.92$, $\\text{nDCG}@3 \\approx 0.736$."
        }
      ],
      mnemonics: [
        "Thuộc lòng 4 mẫu số vàng của DCG: vị trí 1 chia $1$; vị trí 2 chia $1.585$; vị trí 3 chia $2$; vị trí 4 chia $2.322$."
      ],
      commonTraps: [
        "Chia cho $\\log_2(i)$ thay vì $\\log_2(i+1)$ (tại $i=1$ sẽ bị chia cho $\\log_2(1) = 0$ gây lỗi!).",
        "Đảo ngược mẫu số giữa Precision@K (chia $K$) và Recall@K (chia tổng số item đúng $|\\text{Rel}|$)."
      ],
      pythonTemplate: ""
    }
  ],
  cheatSheet: {
    formulaGroups: [
      {
        groupTitle: "1. Lọc cộng tác cơ bản (Memory-based CF)",
        items: [
          {
            name: "Tương quan Pearson (User-based)",
            latex: "\\text{sim}(a,b) = \\frac{\\sum_{p \\in P}(r_{a,p}-\\bar{r}_a)(r_{b,p}-\\bar{r}_b)}{\\sqrt{\\sum_{p \\in P}(r_{a,p}-\\bar{r}_a)^2}\\sqrt{\\sum_{p \\in P}(r_{b,p}-\\bar{r}_b)^2}}",
            whenToUse: "Tính độ tương đồng giữa 2 user trên tập item chung $P$",
            quickTip: "Trừ trung bình từng user trước để khử thiên lệch chấm điểm."
          },
          {
            name: "Dự đoán User-based CF",
            latex: "\\text{pred}(a,p) = \\bar{r}_a + \\frac{\\sum_{b \\in N}\\text{sim}(a,b)(r_{b,p}-\\bar{r}_b)}{\\sum_{b \\in N}|\\text{sim}(a,b)|}",
            whenToUse: "Dự đoán điểm thiếu cho active user $a$ từ láng giềng $N$",
            quickTip: "Không có $\\bar{r}_b$ thì dùng trung bình trọng số $\\frac{\\sum \\text{sim}\\cdot r}{\\sum |\\text{sim}|}$."
          },
          {
            name: "Adjusted Cosine (Item-based)",
            latex: "\\text{sim}_{\\text{adj}}(a,b) = \\frac{\\sum_{u \\in U}(r_{u,a}-\\bar{r}_u)(r_{u,b}-\\bar{r}_u)}{\\sqrt{\\sum_{u \\in U}(r_{u,a}-\\bar{r}_u)^2}\\sqrt{\\sum_{u \\in U}(r_{u,b}-\\bar{r}_u)^2}}",
            whenToUse: "Tính độ tương đồng giữa 2 item trên tập user chung $U$",
            quickTip: "Item trừ trung bình USER ($\\bar{r}_u$), KHÔNG trừ trung bình item!"
          }
        ]
      },
      {
        groupTitle: "2. Lọc cộng tác nâng cao (MF, NeuMF, LightGCN, WMF, BPR)",
        items: [
          {
            name: "Matrix Factorization & Cập nhật SGD",
            latex: "\\hat{r}_{ui} = \\mathbf{p}_u^T\\mathbf{q}_i, \\quad \\mathbf{p}_u \\leftarrow \\mathbf{p}_u + \\gamma(e_{ui}\\mathbf{q}_i - \\lambda\\mathbf{p}_u)",
            whenToUse: "Phân rã ma trận có điều chuẩn $\\lambda$ chống overfitting",
            quickTip: "$e_{ui} = r_{ui} - \\hat{r}_{ui}$; cập nhật $\\mathbf{p}_u, \\mathbf{q}_i$ đồng thời."
          },
          {
            name: "LightGCN (Đồ thị hai phía)",
            latex: "\\mathbf{e}_u^{(k+1)} = \\sum_{i \\in \\mathcal{N}_u} \\frac{1}{\\sqrt{|\\mathcal{N}_u|}\\sqrt{|\\mathcal{N}_i|}}\\mathbf{e}_i^{(k)}, \\quad \\mathbf{e}_u = \\sum_{k=0}^K \\alpha_k \\mathbf{e}_u^{(k)}",
            whenToUse: "Bắt kết nối bậc cao (high-order connectivity) trên đồ thị user-item",
            quickTip: "Nhớ 3 BỎ: Bỏ ma trận $W$, bỏ hàm kích hoạt phi tuyến, bỏ self-loop."
          },
          {
            name: "WMF & BPR (Implicit Feedback)",
            latex: "c_{ui} = 1 + \\alpha r_{ui}; \\qquad \\mathcal{L}_{\\text{BPR}} = \\sum_{(u,i,j)} -\\ln\\sigma(\\hat{r}_{ui} - \\hat{r}_{uj}) + \\frac{\\lambda}{2}\\|\\Theta\\|^2",
            whenToUse: "Dữ liệu hành vi ngầm (click, xem, mua) không có đánh giá âm",
            quickTip: "WMF là pointwise có độ tin cậy; BPR là pairwise xếp hạng $i >_u j$."
          }
        ]
      },
      {
        groupTitle: "3. Nội dung, Tri thức, Phiên & Lai ghép",
        items: [
          {
            name: "TF-IDF & Rocchio (Content-based)",
            latex: "\\text{TF-IDF}(i,j) = \\text{TF}(i,j)\\cdot\\log_2\\frac{N}{n_i}, \\quad Q_{i+1} = \\alpha Q_i + \\beta\\bar{D}^+ - \\gamma\\bar{D}^-",
            whenToUse: "Biểu diễn văn bản phi cấu trúc & cập nhật hồ sơ user",
            quickTip: "Từ càng hiếm ($n_i$ nhỏ) $\\Rightarrow$ IDF càng lớn."
          },
          {
            name: "Luật kết hợp (Session-based / Apriori)",
            latex: "\\text{Conf}(X \\to Y) = \\frac{s(X \\cup Y)}{s(X)}, \\qquad \\text{Lift}(X \\to Y) = \\frac{\\text{Conf}(X \\to Y)}{s(Y)}",
            whenToUse: "Khai phá luật giỏ hàng / phiên làm việc",
            quickTip: "Lift $> 1$ là tương quan dương (luật tốt); Support có tính anti-monotone."
          },
          {
            name: "Case-based MIB/LIB & Weighted Hybrid",
            latex: "\\text{sim}_{\\text{MIB}} = \\frac{\\phi-\\min}{\\max-\\min}, \\quad \\text{sim}_{\\text{LIB}} = \\frac{\\max-\\phi}{\\max-\\min}, \\quad \\text{rec}_w = \\sum_k \\beta_k \\text{rec}_k",
            whenToUse: "Xếp hạng dựa trên tri thức & lai song song có trọng số",
            quickTip: "Giá tiền luôn dùng LIB; độ phân giải/chất lượng dùng MIB."
          }
        ]
      },
      {
        groupTitle: "4. Thước đo đánh giá (Evaluation Metrics)",
        items: [
          {
            name: "MAE & RMSE",
            latex: "\\text{MAE} = \\frac{1}{|T|}\\sum|r-\\hat{r}|, \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{|T|}\\sum(r-\\hat{r})^2}",
            whenToUse: "Đánh giá sai số dự đoán rating (Numerical Prediction)",
            quickTip: "RMSE phạt nặng sai số ngoại lai hơn MAE."
          },
          {
            name: "Precision@K, Recall@K & DCG/nDCG@K",
            latex: "P@K = \\frac{TP}{K}, \\quad R@K = \\frac{TP}{|\\text{Rel}|}, \\quad \\text{DCG}@K = \\sum_{i=1}^K \\frac{2^{\\text{rel}_i}-1}{\\log_2(i+1)}, \\quad \\text{nDCG} = \\frac{\\text{DCG}}{\\text{IDCG}}",
            whenToUse: "Đánh giá chất lượng danh sách xếp hạng Top-K",
            quickTip: "Mẫu số chiết khấu bắt đầu từ $\\log_2(2)=1$, không bao giờ là $\\log_2(1)$."
          }
        ]
      }
    ],
    decisionMatrix: {
      title: "Ma trận chọn nhanh mô hình Hệ Khuyến Nghị theo kịch bản thực tế",
      headers: ["Tình huống / Đặc điểm bài toán", "Phương pháp ưu tiên chọn", "Lý do cốt lõi"],
      rows: [
        ["Kho item lớn, người dùng cực lớn ($|U| \\gg |I|$), chỉ có ma trận rating", "Item-based CF (Adjusted Cosine) hoặc Matrix Factorization", "Ma trận item-item ổn định, tính offline được; MF mở rộng tốt và nén dữ liệu thưa"],
        ["Dữ liệu chỉ có click/xem/mua (Implicit feedback), mục tiêu Top-N", "WMF (Hu 2008) hoặc BPR / LightGCN", "Xử lý được tín hiệu 1 lớp dương; BPR tối ưu trực tiếp thứ hạng pairwise"],
        ["Item mới ra mắt liên tục (tin tức, bài báo, sản phẩm mới — Item Cold-start)", "Content-based (TF-IDF / Deep Text Encoder) hoặc Hybrid", "Chỉ cần văn bản/thuộc tính mô tả item, không cần chờ người dùng đánh giá"],
        ["Sản phẩm giá trị cao, ít mua lặp (nhà đất, ô tô, máy ảnh, tài chính)", "Knowledge-based (Constraint-based CSP hoặc Case-based Critiquing)", "Người dùng có yêu cầu tường minh; lịch sử rating cũ quá thưa và lỗi thời"],
        ["Người dùng ẩn danh không đăng nhập, cần gợi ý theo chuỗi click tức thời", "Session-based (Apriori, Item-to-Item, GRU4Rec/LSTM, SASRec/BERT4Rec)", "Nắm bắt trình tự thời gian và ý định ngắn hạn trong phiên hiện tại"],
        ["Cần vượt qua Cold-start của CF lẫn Overspecialization của CB", "Hybrid (Weighted, Switching, Feature Augmentation hoặc Cascade)", "Bù trừ khuyết điểm giữa các họ thuật toán, nâng cao đồng thời độ chính xác và độ bao phủ"]
      ]
    },
    memoryTricks: [
      {
        title: "Quy tắc 3-2-3 của 7 chiến lược Hybrid (Burke)",
        content: "**Lai khối (2)**: Feature Combination, Feature Augmentation. **Lai song song (3)**: Weighted, Switching, Mixed. **Lai đường ống (2)**: Cascade, Meta-level. Tổng $2 + 3 + 2 = 7$ chiến lược — không bao giờ quên!"
      },
      {
        title: "Phân biệt nhanh 3 bộ lược bỏ của LightGCN",
        content: "Nhớ cụm **'3 KHÔNG của LightGCN'**: (1) KHÔNG ma trận trọng số biến đổi $W$; (2) KHÔNG hàm kích hoạt phi tuyến; (3) KHÔNG tự kết nối (self-loop). Chỉ giữ lại đúng phép **tổng chuẩn hóa láng giềng** + **tổng trọng số các tầng**!"
      },
      {
        title: "Mẹo chống nhầm số bộ phân loại trong Feature-as-Label",
        content: "Cứ thấy câu hỏi *'Decision Tree / ANN trong lọc cộng tác cần bao nhiêu classifier?'* $\\Rightarrow$ chọn ngay **Bằng số lượng ITEM** (vì bất kỳ cột item nào bị thiếu cũng trở thành 1 nhãn cần học riêng)."
      },
      {
        title: "Mẹo bấm máy cực nhanh DCG@K trong phòng thi",
        content: "Nhớ 5 hằng số chia sẵn: $i=1 \\to /1$; $i=2 \\to /1.585$; $i=3 \\to /2$; $i=4 \\to /2.322$; $i=5 \\to /2.585$. Với nhãn $0/1$, chỉ cần cộng nghịch đảo tại những vị trí có $\\text{rel}_i = 1$: $1 + 0.631 + 0.5 + 0.431 + 0.387$."
      }
    ]
  },
  examBank: {
    mcqs: [
      {
        id: "mcq-1",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Collaborative Filtering dựa trên User-Item Matrix ưu tiên sử dụng loại dữ liệu nào?",
        options: [
          "Dữ liệu văn bản",
          "Dữ liệu hình ảnh",
          "Dữ liệu đánh giá của người dùng với item",
          "Dữ liệu sensor"
        ],
        correctIndex: 2,
        explanation: "Lọc cộng tác (CF) khai thác trực tiếp ma trận đánh giá/tương tác User-Item, không đòi hỏi dữ liệu mô tả văn bản, hình ảnh hay cảm biến."
      },
      {
        id: "mcq-2",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Trong Matrix Factorization, tham số điều chuẩn (regularization) $\\lambda$ giúp gì?",
        options: [
          "Tăng độ chính xác trên tập huấn luyện tuyệt đối",
          "Ngăn overfitting và kiểm soát độ lớn vector ẩn",
          "Giảm tốc độ học",
          "Không có tác dụng"
        ],
        correctIndex: 1,
        explanation: "Thành phần phạt $\\lambda(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2)$ kìm hãm độ lớn của các vector ẩn, giúp mô hình không học quá khớp (overfitting) dữ liệu thưa và giữ không gian ẩn ổn định."
      },
      {
        id: "mcq-3",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Vai trò của đại lượng regularization $\\lambda$ trong Matrix Factorization (MF) là gì?",
        options: [
          "Tăng độ phức tạp mô hình",
          "Ngăn chặn overfitting",
          "Loại bỏ sai số bình phương",
          "Đảm bảo giá trị vector luôn lớn hơn 0"
        ],
        correctIndex: 1,
        explanation: "Regularization không xóa bỏ thành phần sai số bình phương mà cộng thêm thành phần phạt chuẩn $L_2$ để ngăn overfitting."
      },
      {
        id: "mcq-4",
        topic: "Tổng quan RecSys",
        difficulty: "Dễ",
        question: "Đối với phản hồi tiềm ẩn (implicit feedback), giá trị rating thường được biểu diễn như thế nào?",
        options: [
          "Giá trị thực liên tục trên thang điểm sao",
          "Nhãn phân loại đa lớp",
          "Nhị phân Binary (0/1) dựa trên hành vi",
          "Vector embedding ngẫu nhiên"
        ],
        correctIndex: 2,
        explanation: "Implicit feedback được thu thập ngầm qua hành vi (click, xem, mua, thời gian đọc...) và thường được mã hóa dạng nhị phân $0/1$ (có tương tác / chưa quan sát) hoặc kèm trọng số độ tin cậy."
      },
      {
        id: "mcq-5",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "User-based Collaborative Filtering tính độ tương đồng (similarity) giữa ai với ai?",
        options: [
          "Các user với user",
          "Các item với item",
          "User với item",
          "Item với feature"
        ],
        correctIndex: 0,
        explanation: "User-based CF tìm nhóm láng giềng gồm các người dùng có lịch sử đánh giá tương tự active user (tính $\\text{sim}(u, v)$), rồi dùng đánh giá của họ để dự đoán."
      },
      {
        id: "mcq-6",
        topic: "Hệ lai ghép (Hybrid)",
        difficulty: "Dễ",
        question: "Cho $R_1 = 0.7$, $R_2 = 0.9$, $\\beta_1 = 0.5$, $\\beta_2 = 0.5$. Tính điểm Weighted Hybrid theo công thức $\\text{score} = \\beta_1 R_1 + \\beta_2 R_2$:",
        options: [
          "0.65",
          "0.8",
          "1.30",
          "0.30"
        ],
        correctIndex: 1,
        explanation: "Áp dụng công thức tổng có trọng số: $\\text{score} = 0.5 \\times 0.7 + 0.5 \\times 0.9 = 0.35 + 0.45 = 0.8$."
      },
      {
        id: "mcq-7",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Trung bình",
        question: "Dự đoán rating theo User-based CF sử dụng công thức nào là chuẩn nhất?",
        options: [
          "Trung bình rating của item",
          "Trung bình rating của user",
          "Weighted sum deviation của neighbor (tổng có trọng số độ lệch của láng giềng cộng trung bình user)",
          "Max rating của láng giềng"
        ],
        correctIndex: 2,
        explanation: "Công thức chuẩn trong bài giảng L2: $\\text{pred}(a, p) = \\bar{r}_a + \\frac{\\sum_{b \\in N} \\text{sim}(a,b)\\,(r_{b,p} - \\bar{r}_b)}{\\sum_{b \\in N} |\\text{sim}(a,b)|}$, giúp bù trừ thiên lệch chấm điểm (khó tính / dễ tính) giữa các người dùng."
      },
      {
        id: "mcq-8",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Khó",
        question: "Trong bài toán ví dụ User-based CF chuẩn trong bài giảng (Alice với Item 1..4 có điểm $[5,3,4,4]$), dự đoán rating cho Alice đối với Item 5 là bao nhiêu?",
        options: [
          "3.00",
          "3.75",
          "4.58",
          "4.00"
        ],
        correctIndex: 2,
        explanation: "Đây là ví dụ kinh điển trong bài giảng L2 (bảng Alice & User 1–4): dùng các láng giềng có tương quan dương lớn nhất (User 1 và User 4) kết hợp độ lệch rating quanh trung bình, kết quả dự đoán $\\text{pred}(\\text{Alice}, \\text{Item5}) \\approx 4.58$."
      },
      {
        id: "mcq-9",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Trung bình",
        question: "Deep Matrix Factorization (Deep MF) cải tiến điểm gì so với Matrix Factorization truyền thống?",
        options: [
          "Chỉ giải quyết bài toán dữ liệu thưa bằng quy tắc cứng",
          "Dùng mạng nơ-ron sâu để học các latent factors (biểu diễn ẩn)",
          "Quay về sử dụng User-based CF",
          "Thay bằng luật kết hợp Association Rule"
        ],
        correctIndex: 1,
        explanation: "Deep MF đưa biểu diễn hàng (user) và cột (item) qua các tầng mạng nơ-ron sâu (MLP) để ánh xạ vào không gian ẩn giàu thông tin hơn so với phân rã tuyến tính thuần túy."
      },
      {
        id: "mcq-10",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Dễ",
        question: "Ưu điểm nổi bật của Neural Collaborative Filtering (Neural CF / NCF) là gì?",
        options: [
          "Dễ triển khai không cần GPU",
          "Không cần dữ liệu tương tác",
          "Học được biểu diễn và tương tác phi tuyến phức tạp hơn MF truyền thống",
          "Dựa hoàn toàn trên TF-IDF"
        ],
        correctIndex: 2,
        explanation: "MF truyền thống chỉ dùng tích vô hướng tuyến tính $\\mathbf{p}_u^T \\mathbf{q}_i$, trong khi Neural CF sử dụng mạng nơ-ron đa tầng (MLP kết hợp GMF trong NeuMF) để mô hình hóa quan hệ phi tuyến giữa user và item."
      },
      {
        id: "mcq-11",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Collaborative Filtering gặp vấn đề gì khi có một item mới xuất hiện trong hệ thống?",
        options: [
          "Quá nhiều rating gây nhiễu",
          "Dữ liệu bị dư thừa",
          "Cold start problem (item mới chưa có rating)",
          "Overfitting tức thời"
        ],
        correctIndex: 2,
        explanation: "Item mới chưa nhận được tương tác/rating nào nên CF không có dữ liệu để tính độ tương đồng item-item hay ước lượng vector ẩn (Item Cold-Start)."
      },
      {
        id: "mcq-12",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Chỉ số Recall đo lường điều gì trong đánh giá hệ khuyến nghị?",
        options: [
          "Độ chính xác Precision",
          "Tổng số lượng item trong kho",
          "Tỉ lệ item đúng được gợi ý trên tổng số item đúng thực tế",
          "Kích thước danh sách Top-K"
        ],
        correctIndex: 2,
        explanation: "$\\text{Recall}@K = \\frac{|\\text{Recommended}@K \\cap \\text{Relevant}|}{|\\text{Relevant}|}$, đo khả năng bao phủ (tìm ra được bao nhiêu phần trăm) các mục thực sự liên quan."
      },
      {
        id: "mcq-13",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Trung bình",
        question: "Tính $\\text{DCG}@5$ với vector độ liên quan nhị phân $\\text{rel} = \\{1, 0, 1, 1, 0\\}$:",
        options: [
          "2.0",
          "1.93",
          "2.5",
          "3.0"
        ],
        correctIndex: 1,
        explanation: "Với $\\text{rel}_i \\in \\{0,1\\}$ (cả hai dạng $\\text{rel}_i$ và $2^{\\text{rel}_i}-1$ đều bằng nhau): $\\text{DCG}@5 = \\frac{1}{\\log_2(2)} + \\frac{0}{\\log_2(3)} + \\frac{1}{\\log_2(4)} + \\frac{1}{\\log_2(5)} + \\frac{0}{\\log_2(6)} = 1 + 0 + 0.5 + 0.4307 + 0 \\approx 1.93$."
      },
      {
        id: "mcq-14",
        topic: "Matrix Factorization",
        difficulty: "Trung bình",
        question: "'Latent Representation' (biểu diễn ẩn) giúp giải quyết vấn đề gì trong lọc cộng tác?",
        options: [
          "Thuộc tính nhân khẩu học bị khai báo sai",
          "Thiếu thông tin mô tả chi tiết của items và ma trận đánh giá thưa thớt",
          "Người dùng thay đổi mật khẩu",
          "Lỗi chính tả trong bình luận đánh giá"
        ],
        correctIndex: 1,
        explanation: "Học biểu diễn ẩn (latent factors) tự trích xuất các yếu tố ngầm định của user và item trong không gian số chiều thấp trực tiếp từ ma trận tương tác thưa, không cần metadata mô tả nội dung."
      },
      {
        id: "mcq-15",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Lift trong Luật kết hợp (Association Rule) được định nghĩa là gì?",
        options: [
          "$\\text{Support} / \\text{LHS}$",
          "$\\text{Confidence} / \\text{Sum}$",
          "$\\text{Confidence} / \\text{Support}(\\text{RHS})$",
          "Tỉ lệ số item trong giỏ hàng"
        ],
        correctIndex: 2,
        explanation: "$\\text{Lift}(A \\to B) = \\frac{\\text{Confidence}(A \\to B)}{\\text{Support}(B)} = \\frac{P(A \\cap B)}{P(A)P(B)}$, đo mức độ xuất hiện của vế phải $B$ khi có vế trái $A$ so với trường hợp độc lập ngẫu nhiên."
      },
      {
        id: "mcq-16",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Collaborative Filtering gặp vấn đề gì với user mới tham gia hệ thống?",
        options: [
          "Có quá nhiều neighbor",
          "Số lượng item quá ít",
          "Cold start problem (user mới chưa có rating)",
          "Lỗi thiên lệch (Bias) quá lớn"
        ],
        correctIndex: 2,
        explanation: "User mới chưa có lịch sử rating/tương tác nên hệ CF không thể tính tương đồng để tìm hàng xóm hay học vector ẩn (User Cold-Start)."
      },
      {
        id: "mcq-17",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Dễ",
        question: "Neural MF và Deep MF đại diện cho xu hướng phát triển nào của hệ khuyến nghị?",
        options: [
          "Quay lại phương pháp thống kê xác suất cổ điển",
          "Loại bỏ hoàn toàn ma trận user-item",
          "Sử dụng Deep Learning để nâng cao khả năng học biểu diễn",
          "Chỉ sử dụng dữ liệu văn bản thuần túy"
        ],
        correctIndex: 2,
        explanation: "Các mô hình hiện đại như Neural CF (NeuMF) và Deep MF tận dụng mạng nơ-ron sâu để học biểu diễn ẩn và hàm tương tác phi tuyến mạnh mẽ hơn."
      },
      {
        id: "mcq-18",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Khi sử dụng Decision Tree cho bài toán Lọc cộng tác (theo hướng Feature-as-Label), cần xây dựng bao nhiêu bộ phân loại (classifier)?",
        options: [
          "1 bộ phân loại duy nhất",
          "Bằng số lượng user",
          "Bằng số lượng item",
          "Bằng số lượng giá trị rating khả thi"
        ],
        correctIndex: 2,
        explanation: "Theo cơ chế Feature-as-Label, mỗi item đều có thể đóng vai trò nhãn (label) cần dự đoán khi khuyết giá trị, do đó với $M$ items cần xây dựng $M$ bộ phân loại tương ứng."
      },
      {
        id: "mcq-19",
        topic: "Hệ lai ghép (Hybrid)",
        difficulty: "Dễ",
        question: "Weighted Hybrid Recommendation (Lai ghép có trọng số) dùng để làm gì?",
        options: [
          "Chỉ sử dụng một bộ gợi ý duy nhất",
          "Kết hợp điểm số của nhiều bộ gợi ý với các trọng số tương ứng",
          "Dự đoán trực tiếp rating mà không cần mô hình thành phần",
          "Tính độ tương đồng Cosine"
        ],
        correctIndex: 1,
        explanation: "Chiến lược lai song song có trọng số tổng hợp điểm dự đoán từ $n$ bộ gợi ý: $\\text{rec}_{\\text{weighted}}(u,i) = \\sum_{k=1}^n \\beta_k \\cdot \\text{rec}_k(u,i)$."
      },
      {
        id: "mcq-20",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Trung bình",
        question: "Dự đoán rating theo Item-based CF dựa trên nguyên lý công thức nào?",
        options: [
          "Trung bình rating của toàn bộ item",
          "Weighted sum (hoặc weighted sum deviation) của các neighbor items mà user đã đánh giá",
          "Trung bình rating của user",
          "Min rating trong tập láng giềng"
        ],
        correctIndex: 1,
        explanation: "Item-based CF dự đoán điểm của user $u$ cho item $p$ bằng cách tổng hợp có trọng số theo độ tương đồng $\\text{sim}(i, p)$ từ các item láng giềng $i$ mà user $u$ đã đánh giá."
      },
      {
        id: "mcq-21",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Thuật toán SGD (Stochastic Gradient Descent) trong Matrix Factorization thực hiện nhiệm vụ gì?",
        options: [
          "Tìm kiếm lân cận gần nhất (k-NN)",
          "Xây dựng cấu trúc cây quyết định",
          "Cập nhật dần các vector ẩn để tối ưu hàm mục tiêu (giảm sai số + regularization)",
          "Tính xác suất tiên nghiệm cho Naïve Bayes"
        ],
        correctIndex: 2,
        explanation: "SGD duyệt qua từng cặp $(u, i)$ đã quan sát trong tập huấn luyện, tính sai số $e_{ui} = r_{ui} - \\hat{r}_{ui}$ và cập nhật ngược hướng gradient cho vector $\\mathbf{p}_u$ và $\\mathbf{q}_i$."
      },
      {
        id: "mcq-22",
        topic: "Đồ thị & LightGCN",
        difficulty: "Dễ",
        question: "Trong LightGCN, các vector embedding được lan truyền (propagate) qua bao nhiêu layer?",
        options: [
          "Luôn cố định đúng 1 layer",
          "Luôn cố định đúng 2 layers",
          "$L$ layers (có thể nhiều hơn 1 tầng để thu thông tin bậc cao)",
          "Không thực hiện lan truyền"
        ],
        correctIndex: 2,
        explanation: "LightGCN lan truyền embedding tuyến tính qua $L$ tầng trên đồ thị hai phía (rồi tổ hợp trọng số các tầng $0 \\dots L$) để nắm bắt kết nối bậc cao (high-order connectivity)."
      },
      {
        id: "mcq-23",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Trong Matrix Factorization, các nhân tố ẩn (latent factors) dùng để biểu diễn điều gì?",
        options: [
          "Các luật kết hợp giỏ hàng",
          "User và Item trong cùng một không gian đặc trưng ẩn",
          "Khoảng cách địa lý giữa các item",
          "Dữ liệu cảm biến thời gian thực"
        ],
        correctIndex: 1,
        explanation: "MF ánh xạ cả người dùng ($\\mathbf{p}_u \\in \\mathbb{R}^K$) và mục tin ($\\mathbf{q}_i \\in \\mathbb{R}^K$) vào chung một không gian ẩn $K$ chiều sao cho tích vô hướng xấp xỉ mức độ ưa thích."
      },
      {
        id: "mcq-24",
        topic: "Tổng quan RecSys",
        difficulty: "Dễ",
        question: "Vấn đề khởi động lạnh (Cold start problem) xảy ra khi nào?",
        options: [
          "Khi có quá nhiều user cũ",
          "Khi item đã cũ và nổi tiếng",
          "Khi user mới hoặc item mới chưa có lịch sử rating/tương tác",
          "Mỗi khi thuật toán CF bắt đầu chạy"
        ],
        correctIndex: 2,
        explanation: "Cold start xảy ra ở 3 mức độ: user mới (new user), item mới (new item), hoặc toàn hệ thống mới (new community) do chưa có đủ dữ liệu tương tác."
      },
      {
        id: "mcq-25",
        topic: "Đồ thị & LightGCN",
        difficulty: "Dễ",
        question: "Mô hình LightGCN biểu diễn quan hệ tương tác user-item dưới dạng cấu trúc nào?",
        options: [
          "Cây phân cấp (Hierarchical Tree)",
          "Ma trận kề đặc (Dense Adjacency Matrix)",
          "Đồ thị hai phía (User-Item Bipartite Graph)",
          "Chuỗi thời gian tuyến tính"
        ],
        correctIndex: 2,
        explanation: "Trong LightGCN, tập nút gồm 2 phía tách biệt (Users và Items), các cạnh nối giữa user $u$ và item $i$ biểu thị tương tác đã xảy ra (bipartite graph)."
      },
      {
        id: "mcq-26",
        topic: "Gợi ý dựa trên nội dung (CB)",
        difficulty: "Dễ",
        question: "Trong trọng số TF-IDF, thành phần $\\text{TF}(i, j)$ biểu thị điều gì?",
        options: [
          "Tần suất của từ $i$ trong toàn bộ kho văn bản",
          "Tần suất xuất hiện của từ $i$ trong văn bản $j$",
          "Xác suất tiên nghiệm của từ $i$",
          "Giá trị embedding của văn bản $j$"
        ],
        correctIndex: 1,
        explanation: "TF (Term Frequency) đo mức độ xuất hiện cục bộ của từ khóa $i$ bên trong một tài liệu cụ thể $j$ (có thể chuẩn hóa theo tổng số từ hoặc tần suất từ lớn nhất trong $j$)."
      },
      {
        id: "mcq-27",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Điểm khác biệt cốt lõi của Naïve Bayes khi áp dụng vào bài toán lọc cộng tác là gì?",
        options: [
          "Không cần sử dụng giả thiết độc lập có điều kiện",
          "Chỉ áp dụng được cho dữ liệu số thực liên tục",
          "Bất kỳ đặc trưng (item) nào cũng có thể đóng vai trò là nhãn (label)",
          "Nhãn (label) phải được cố định trước và không bao giờ thay đổi"
        ],
        correctIndex: 2,
        explanation: "Khác với phân lớp truyền thống có cột nhãn $Y$ cố định, trong CF bất kỳ cột item nào bị thiếu rating của user mục tiêu đều trở thành nhãn cần dự đoán (Feature-as-Label)."
      },
      {
        id: "mcq-28",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Dễ",
        question: "Trong bài giảng CF nâng cao, nhóm kỹ thuật học máy nào sau đây được nêu là nền tảng cơ bản để xây dựng hệ khuyến nghị theo hướng phân lớp/hồi quy?",
        options: [
          "K-means, PCA và SVM",
          "Naïve Bayes, Decision Tree và Mạng nơ-ron nhân tạo",
          "Random Forest và Logistic Regression",
          "Linear Regression và Q-Learning"
        ],
        correctIndex: 1,
        explanation: "Slide L3.1 liệt kê trực tiếp 3 kỹ thuật học máy cơ bản áp dụng cho CF: Naïve Bayes, Cây quyết định (Decision Tree) và Mạng nơ-ron nhân tạo (Artificial Neural Networks)."
      },
      {
        id: "mcq-29",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Dễ",
        question: "Trong mô hình lọc cộng tác dựa trên Naïve Bayes, một người dùng (user) được biểu diễn như thế nào?",
        options: [
          "Là một vector các thuộc tính nhân khẩu học",
          "Là một thực thể dữ liệu (data instance) với các đặc trưng (features) là các mục tiêu (items)",
          "Là một nút trong đồ thị tương tác xã hội",
          "Là một vector biểu diễn trong không gian ẩn"
        ],
        correctIndex: 1,
        explanation: "Mỗi dòng của ma trận rating (1 user) tương ứng 1 mẫu dữ liệu (data instance), các cột item là các thuộc tính (features)."
      },
      {
        id: "mcq-30",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Trong Matrix Factorization, công thức dự đoán rating cơ bản là gì?",
        options: [
          "$\\hat{r}_{ui} = \\mathbf{p}_u + \\mathbf{q}_i$",
          "$\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i$",
          "$\\hat{r}_{ui} = \\|\\mathbf{p}_u - \\mathbf{q}_i\\|$",
          "$\\hat{r}_{ui} = \\lambda\\|\\mathbf{p}_u - \\mathbf{q}_i\\|$"
        ],
        correctIndex: 1,
        explanation: "MF dự đoán rating bằng tích vô hướng (dot product) giữa vector ẩn của user $\\mathbf{p}_u$ và vector ẩn của item $\\mathbf{q}_i$."
      },
      {
        id: "mcq-31",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Trong khai phá Luật kết hợp (Association Rule Mining), một luật mạnh/hợp lệ cần thỏa mãn điều kiện nào?",
        options: [
          "$\\text{Support} > 0$",
          "$\\text{Confidence} > 0$",
          "$\\text{Support} \\ge \\text{min\\_sup}$ và $\\text{Confidence} \\ge \\text{min\\_conf}$",
          "Chỉ cần $\\text{Lift} > 1$"
        ],
        correctIndex: 2,
        explanation: "Theo định nghĩa bài toán phát hiện luật kết hợp (L6.1), các luật được giữ lại phải đồng thời đạt ngưỡng độ hỗ trợ tối thiểu (`minsup`) và độ tin cậy tối thiểu (`minconf`)."
      },
      {
        id: "mcq-32",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Công thức dự đoán rating tương đương trong Matrix Factorization là gì?",
        options: [
          "$r_{ui} \\approx \\mathbf{p}_u + \\mathbf{q}_i$",
          "$r_{ui} \\approx \\mathbf{q}_i^T \\mathbf{p}_u$",
          "$r_{ui} \\approx \\|\\mathbf{p}_u - \\mathbf{q}_i\\|^2$",
          "$r_{ui} \\approx \\lambda (\\mathbf{p}_u^T \\mathbf{q}_i)$"
        ],
        correctIndex: 1,
        explanation: "Vì phép nhân tích vô hướng có tính giao hoán: $\\mathbf{p}_u^T \\mathbf{q}_i = \\mathbf{q}_i^T \\mathbf{p}_u$."
      },
      {
        id: "mcq-33",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Trong Matrix Factorization, tham số regularization $\\lambda$ có tác dụng chính là gì?",
        options: [
          "Tăng tốc độ học",
          "Ngăn overfitting",
          "Giảm độ chính xác mô hình",
          "Không có tác dụng"
        ],
        correctIndex: 1,
        explanation: "Hệ số phạt $\\lambda > 0$ trong hàm mất mát giúp giảm phương sai mô hình và ngăn hiện tượng khớp quá mức (overfitting) trên các rating đã biết."
      },
      {
        id: "mcq-34",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Ưu điểm của User-based Collaborative Filtering là gì?",
        options: [
          "Giải quyết tốt bài toán cold-start",
          "Đơn giản, dễ hiểu, tính độ tương đồng trực tiếp giữa các user",
          "Không cần dữ liệu rating",
          "Chỉ dùng để dự đoán nhãn nhị phân"
        ],
        correctIndex: 1,
        explanation: "User-based CF rất trực quan theo tư duy truyền miệng: tìm những người có gu giống mình rồi tham khảo đánh giá của họ."
      },
      {
        id: "mcq-35",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Độ hỗ trợ (Support) trong Association Rule là gì?",
        options: [
          "Xác suất có điều kiện của vế phải",
          "Tỉ lệ giao dịch chứa itemset trên tổng số giao dịch",
          "Độ tin cậy của luật",
          "Hệ số nâng Lift"
        ],
        correctIndex: 1,
        explanation: "$\\text{Support}(X) = \\frac{\\sigma(X)}{|T|}$ đo tỉ lệ phần trăm các giao dịch chứa tập mục $X$ trên toàn bộ cơ sở dữ liệu giao dịch."
      },
      {
        id: "mcq-36",
        topic: "Gợi ý dựa trên nội dung (CB)",
        difficulty: "Trung bình",
        question: "Từ khóa `'RecSys'` xuất hiện 3 lần trong một văn bản dài 100 từ; tổng số văn bản trong kho $N = 1000$; số văn bản chứa từ khóa là $n = 50$. Tính giá trị TF-IDF (dùng $\\log_2$):",
        options: [
          "0.5",
          "0.13",
          "2.0",
          "50.0"
        ],
        correctIndex: 1,
        explanation: "$\\text{TF} = 3/100 = 0.03$; $\\text{IDF} = \\log_2(1000/50) = \\log_2(20) \\approx 4.3219$; suy ra $\\text{TF-IDF} = 0.03 \\times 4.3219 \\approx 0.1297 \\approx 0.13$."
      },
      {
        id: "mcq-37",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Khi sử dụng hệ số tương quan Pearson để tính độ tương đồng giữa 2 user, ta cần tính trên tập dữ liệu nào?",
        options: [
          "Tất cả các user trong hệ thống",
          "Tất cả các item trong hệ thống",
          "Các item chung mà cả 2 user cùng đã đánh giá",
          "Không cần tập chung"
        ],
        correctIndex: 2,
        explanation: "Tử số và mẫu số của Pearson $\\text{sim}(a,b)$ chỉ lấy tổng trên tập $P = I_a \\cap I_b$ gồm các mục tin mà cả user $a$ và user $b$ đều đã chấm điểm."
      },
      {
        id: "mcq-38",
        topic: "Gợi ý dựa trên nội dung (CB)",
        difficulty: "Trung bình",
        question: "Tính TF-IDF của một từ khóa xuất hiện 3 lần trong văn bản 100 từ, xuất hiện trong 50 văn bản của kho 1000 văn bản (tính theo $\\log_2$):",
        options: [
          "0.3",
          "0.5",
          "0.13",
          "1.2"
        ],
        correctIndex: 2,
        explanation: "$\\text{TF} = 3/100 = 0.03$, $\\text{IDF} = \\log_2(1000/50) = \\log_2(20) \\approx 4.322$, vậy $\\text{TF-IDF} = 0.03 \\times 4.322 \\approx 0.13$."
      },
      {
        id: "mcq-39",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Trong hệ thống lọc cộng tác thuần túy, dữ liệu đầu vào cốt lõi là gì?",
        options: [
          "Các thuộc tính mô tả nội dung của item",
          "Thông tin nhân khẩu học như tuổi tác và nghề nghiệp của người dùng",
          "Chỉ duy nhất ma trận đánh giá giữa người dùng và mục tiêu",
          "Danh sách các từ khóa tìm kiếm gần đây"
        ],
        correctIndex: 2,
        explanation: "CF thuần túy chỉ cần duy nhất ma trận tương tác/đánh giá User-Item mà không cần biết đặc trưng nội dung item hay thông tin cá nhân user."
      },
      {
        id: "mcq-40",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Ưu điểm quan trọng của Item-based CF so với User-based CF trong hệ thống lớn là gì?",
        options: [
          "Tăng độ chính xác cho item chưa có rating",
          "Ổn định hơn và mở rộng tốt hơn với lượng user lớn (có thể tiền tính toán offline)",
          "Không cần tính độ tương đồng",
          "Khắc phục hoàn toàn bài toán cold-start"
        ],
        correctIndex: 1,
        explanation: "Số lượng và tính chất của các item thường ít biến động hơn nhiều so với hàng triệu user, nên ma trận tương đồng item-item có thể tính trước ngoại tuyến (offline) và dùng nhanh trực tuyến."
      },
      {
        id: "mcq-41",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Giả thiết độc lập có điều kiện trong lọc cộng tác Naïve Bayes cho phép biến đổi hàm hợp lý (likelihood) như thế nào?",
        options: [
          "Chuyển từ tổng các xác suất sang tích các xác suất",
          "Chuyển từ xác suất đồng thời sang tích các xác suất thành phần của từng item",
          "Loại bỏ hoàn toàn xác suất tiên nghiệm (prior)",
          "Chuyển xác suất hậu nghiệm thành xác suất biên"
        ],
        correctIndex: 1,
        explanation: "Giả thiết độc lập có điều kiện giúp tách xác suất đồng thời thành tích: $P(r_{u1}, \\dots, r_{um} \\mid r_{uj}=v_s) = \\prod_{k \\in I_u} P(r_{uk} \\mid r_{uj}=v_s)$, giảm mạnh độ phức tạp ước lượng."
      },
      {
        id: "mcq-42",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Chỉ số nDCG (Normalized Discounted Cumulative Gain) được tính dựa trên yếu tố nào?",
        options: [
          "Giá trị rating dự đoán của mô hình",
          "Độ liên quan thực tế và vị trí xếp hạng trong danh sách gợi ý",
          "Chỉ số Precision thuần túy",
          "Chỉ số Recall thuần túy"
        ],
        correctIndex: 1,
        explanation: "nDCG xét cả mức độ liên quan thực tế ($\\text{rel}_i$, có thể nhiều bậc) lẫn chiết khấu theo vị trí ($1/\\log_2(i+1)$ — xếp càng cao điểm càng lớn), sau đó chia cho IDCG để chuẩn hóa về $[0, 1]$."
      },
      {
        id: "mcq-43",
        topic: "Hệ lai ghép (Hybrid)",
        difficulty: "Dễ",
        question: "Tính điểm Weighted Hybrid với $R_1 = 0.7$, $R_2 = 0.9$, $\\beta_1 = 0.5$, $\\beta_2 = 0.5$:",
        options: [
          "0.75",
          "0.8",
          "0.85",
          "0.9"
        ],
        correctIndex: 1,
        explanation: "$\\text{score} = 0.5 \\times 0.7 + 0.5 \\times 0.9 = 0.8$."
      },
      {
        id: "mcq-44",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Dễ",
        question: "Deep Matrix Factorization (Deep MF) khác với MF truyền thống ở điểm cốt lõi nào?",
        options: [
          "Chỉ áp dụng khi dữ liệu không thưa",
          "Loại bỏ hoàn toàn vấn đề cold start",
          "Sử dụng mạng nơ-ron sâu để học các đặc trưng ẩn (latent features)",
          "Dựa trên thuật toán User-based CF"
        ],
        correctIndex: 2,
        explanation: "Deep MF thay đổi cách xây dựng không gian ẩn bằng các mạng nơ-ron đa tầng thay vì trực tiếp phân rã tuyến tính."
      },
      {
        id: "mcq-45",
        topic: "Gợi ý dựa trên nội dung (CB)",
        difficulty: "Dễ",
        question: "Trong công thức $\\text{IDF}(i) = \\log(N / n_i)$, đại lượng $N$ là gì?",
        options: [
          "Số từ trong văn bản hiện tại",
          "Tổng số văn bản trong kho tài liệu (corpus)",
          "Số lần từ khóa xuất hiện",
          "Tổng số người dùng"
        ],
        correctIndex: 1,
        explanation: "$N$ là tổng số văn bản/item trong toàn bộ kho dữ liệu, còn $n_i$ (hay $df_i$) là số văn bản có chứa từ khóa $i$."
      },
      {
        id: "mcq-46",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Tính độ tương đồng Cosine giữa hai vector $\\text{UserA} = [1, 0, 1]$ và $\\text{UserB} = [0, 1, 1]$:",
        options: [
          "0.0",
          "0.9",
          "0.5",
          "1.0"
        ],
        correctIndex: 2,
        explanation: "Tích vô hướng $\\mathbf{a} \\cdot \\mathbf{b} = 1\\cdot 0 + 0\\cdot 1 + 1\\cdot 1 = 1$; chuẩn $\\|\\mathbf{a}\\| = \\sqrt{2}$, $\\|\\mathbf{b}\\| = \\sqrt{2}$. Suy ra $\\cos(\\mathbf{a}, \\mathbf{b}) = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} = 0.5$."
      },
      {
        id: "mcq-47",
        topic: "Đồ thị & LightGCN",
        difficulty: "Dễ",
        question: "Ưu điểm chính của việc sử dụng biểu diễn đồ thị trong LightGCN là gì?",
        options: [
          "Giảm thời gian huấn luyện xuống hằng số",
          "Khả năng nắm bắt các tương tác bậc cao (high-order connectivity)",
          "Không cần học các vector embedding",
          "Chỉ hiệu quả với dữ liệu explicit feedback"
        ],
        correctIndex: 1,
        explanation: "Nhờ lan truyền tin nhắn qua nhiều tầng trên đồ thị hai phía user-item, LightGCN khai thác được tín hiệu cộng tác gián tiếp qua nhiều bước nhảy (multi-hop)."
      },
      {
        id: "mcq-48",
        topic: "Đồ thị & LightGCN",
        difficulty: "Dễ",
        question: "Trong LightGCN, khái niệm 'high-order connectivity' (kết nối bậc cao) là gì?",
        options: [
          "Chỉ xét các tương tác trực tiếp 1-hop giữa user và item",
          "Các tương tác ngẫu nhiên không theo cấu trúc",
          "Các tương tác gián tiếp qua nhiều bước nhảy (multi-hop) trên đồ thị user-item",
          "Tương tác trực tiếp giữa user với user trên mạng xã hội"
        ],
        correctIndex: 2,
        explanation: "Đường đi độ dài $l > 1$ (ví dụ $u_1 - i_1 - u_2 - i_2$) mang tín hiệu hợp tác bậc cao giúp suy luận sở thích tiềm ẩn dù $u_1$ chưa trực tiếp tương tác với $i_2$."
      },
      {
        id: "mcq-49",
        topic: "Gợi ý dựa trên nội dung (CB)",
        difficulty: "Dễ",
        question: "Trong TF-IDF, giá trị $\\text{IDF}$ tăng lên khi nào?",
        options: [
          "Khi từ xuất hiện rất nhiều lần trong tất cả các văn bản",
          "Khi văn bản rất ngắn",
          "Khi từ khóa hiếm gặp trong kho tài liệu ($n_i$ nhỏ)",
          "Khi từ khóa là từ dừng phổ biến"
        ],
        correctIndex: 2,
        explanation: "Vì $\\text{IDF}(i) = \\log(N/n_i)$ nghịch biến với số văn bản chứa từ $n_i$, từ càng hiếm thì IDF càng lớn, thể hiện khả năng phân biệt nội dung càng tốt."
      },
      {
        id: "mcq-50",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Tính độ tin cậy (Confidence) của luật $\\{A, B\\} \\to \\{C\\}$ biết $\\text{support}(\\{A, B, C\\}) = 0.2$ và $\\text{support}(\\{A, B\\}) = 0.25$:",
        options: [
          "0.6",
          "0.8",
          "0.75",
          "0.9"
        ],
        correctIndex: 1,
        explanation: "$\\text{Confidence}(\\{A,B\\} \\to \\{C\\}) = \\frac{\\text{support}(\\{A,B,C\\})}{\\text{support}(\\{A,B\\})} = \\frac{0.2}{0.25} = 0.8$."
      },
      {
        id: "mcq-51",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Trong Association Rule, giá trị $\\text{Lift} > 1$ có ý nghĩa gì?",
        options: [
          "Luật không hiệu quả, cần loại bỏ",
          "Độ tin cậy Confidence quá thấp",
          "Luật tốt (tương quan dương): vế phải xuất hiện cùng vế trái thường xuyên hơn ngẫu nhiên",
          "Độ hỗ trợ Support quá thấp"
        ],
        correctIndex: 2,
        explanation: "$\\text{Lift} > 1$ nghĩa là $P(B|A) > P(B)$: sự xuất hiện của vế trái $A$ làm tăng xác suất xuất hiện vế phải $B$ so với độc lập ngẫu nhiên."
      },
      {
        id: "mcq-52",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Trung bình",
        question: "Tính độ tương đồng Pearson giữa $\\text{Alice} = [5, 3, 4, 4]$ và $\\text{User1} = [4, 2, 5, 3]$:",
        options: [
          "0.6",
          "0.632",
          "0.70",
          "-0.79"
        ],
        correctIndex: 1,
        explanation: "$\\bar{r}_{\\text{Alice}} = 4 \\Rightarrow d_A = [1, -1, 0, 0]$; $\\bar{r}_{U1} = 3.5 \\Rightarrow d_1 = [0.5, -1.5, 1.5, -0.5]$. Tử số $= 1(0.5) + (-1)(-1.5) = 2$; Mẫu số $= \\sqrt{2} \\cdot \\sqrt{5} = \\sqrt{10} \\approx 3.1623$. Do đó $\\text{sim} = 2/\\sqrt{10} \\approx 0.632$."
      },
      {
        id: "mcq-53",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Chỉ số $\\text{Precision}@K$ đo lường điều gì?",
        options: [
          "Tỉ lệ gợi ý đúng trên toàn bộ kho dữ liệu",
          "Tỉ lệ gợi ý đúng trong danh sách Top-$K$ được đề xuất",
          "Tổng số lượng item gợi ý",
          "Độ tương đồng user-item trung bình"
        ],
        correctIndex: 1,
        explanation: "$\\text{Precision}@K = \\frac{\\text{Số item liên quan trong Top-}K}{K}$, phản ánh độ tinh khiết của $K$ gợi ý hàng đầu."
      },
      {
        id: "mcq-54",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Trung bình",
        question: "Dự đoán rating của Alice cho Item 6 khi có 2 láng giềng: User 1 có $\\text{rating} = 3$ ($\\text{sim} = 0.8$), User 2 có $\\text{rating} = 4$ ($\\text{sim} = 0.6$), trung bình của Alice là $4$ (không cho trung bình của các láng giềng):",
        options: [
          "3.20",
          "Đáp án khác",
          "3.43",
          "3.71"
        ],
        correctIndex: 2,
        explanation: "Vì đề không cung cấp trung bình rating $\\bar{r}_1, \\bar{r}_2$ của các láng giềng, ta áp dụng công thức trung bình có trọng số trực tiếp: $\\hat{r} = \\frac{0.8 \\times 3 + 0.6 \\times 4}{0.8 + 0.6} = \\frac{4.8}{1.4} \\approx 3.43$."
      },
      {
        id: "mcq-55",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Trong bài toán lọc cộng tác Naïve Bayes (dữ liệu huấn luyện gồm 4 user, trong đó 2 user có giá trị nhãn Item 5 bằng 1/Like), xác suất tiên nghiệm (Prior Probability) $P(\\text{Item 5} = 1)$ là bao nhiêu?",
        options: [
          "0.25",
          "0.5",
          "0.20",
          "0.33"
        ],
        correctIndex: 1,
        explanation: "Xác suất tiên nghiệm được ước lượng theo tần suất xuất hiện trong tập huấn luyện: $P(\\text{Item 5} = 1) = 2/4 = 0.5$."
      },
      {
        id: "mcq-56",
        topic: "Tổng quan RecSys",
        difficulty: "Dễ",
        question: "Nếu hệ thống khuyến nghị được yêu cầu đưa ra đầu ra dạng 'Dự đoán' (Numerical Prediction), kết quả trả về là gì?",
        options: [
          "Một danh sách gồm $N$ mục tiêu có điểm cao nhất",
          "Một giá trị số thực thể hiện mức độ yêu thích dự kiến của người dùng đối với một mục tiêu cụ thể",
          "Một nhãn phân loại nhị phân",
          "Một tập hợp các đặc trưng ẩn của người dùng"
        ],
        correctIndex: 1,
        explanation: "Hệ khuyến nghị có hai dạng bài toán đầu ra chính: Dự đoán điểm số (Prediction — trả về một giá trị số thực $\\hat{r}_{u,i}$) và Xếp hạng Top-N (Recommendation / Ranking — trả về danh sách $N$ items tốt nhất)."
      },
      {
        id: "mcq-57",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Cho danh sách Top-3 gợi ý $\\{\\text{Item1}, \\text{Item2}, \\text{Item3}\\}$; các item đúng trong Top-3 là $\\{\\text{Item2}, \\text{Item3}\\}$; tổng số item đúng thực tế của user là $5$. Tính Precision@3 và Recall@3:",
        options: [
          "$\\text{Precision} = 0.667$; $\\text{Recall} = 0.4$",
          "$\\text{Precision} = 0.25$; $\\text{Recall} = 0.5$",
          "$\\text{Precision} = 0.5$; $\\text{Recall} = 0.5$",
          "$\\text{Precision} = 1.0$; $\\text{Recall} = 0.25$"
        ],
        correctIndex: 0,
        explanation: "Số gợi ý đúng trong Top-3 là $2$. Do đó $\\text{Precision}@3 = 2/3 \\approx 0.667$ và $\\text{Recall}@3 = 2/5 = 0.4$."
      },
      {
        id: "mcq-58",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Trung bình",
        question: "Vì sao lọc cộng tác nâng cao chuyển dịch từ hướng 'Feature as Label' sang 'Representation Learning' (học biểu diễn)?",
        options: [
          "Vì Feature as Label không cần dữ liệu đánh giá",
          "Để giải quyết tốt hơn dữ liệu thưa và tự học các đặc trưng ẩn ngầm định chung cho toàn ma trận",
          "Vì MF không sử dụng dữ liệu rating",
          "Vì Naïve Bayes không bao giờ chạy được trên máy tính"
        ],
        correctIndex: 1,
        explanation: "Feature-as-Label phải huấn luyện quá nhiều bộ phân loại rời rạc theo từng item và nhạy cảm với độ thưa; Representation Learning (MF, NCF, LightGCN) học không gian ẩn chia sẻ giúp khái quát hóa tốt hơn nhiều."
      },
      {
        id: "mcq-59",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Trong phương pháp k-NN cho Lọc cộng tác, bước đầu tiên cần thực hiện là gì?",
        options: [
          "Tính độ tương đồng (similarity) giữa các user hoặc giữa các item",
          "Phân tích cú pháp dữ liệu văn bản",
          "Huấn luyện mạng nơ-ron sâu",
          "Xóa bỏ toàn bộ dữ liệu thiếu khỏi cơ sở dữ liệu"
        ],
        correctIndex: 0,
        explanation: "Thuật toán k-NN dựa trên bộ nhớ (memory-based CF) bắt đầu bằng việc tính độ tương đồng giữa các user (User-based) hoặc giữa các item (Item-based) để chọn ra $k$ láng giềng gần nhất."
      },
      {
        id: "mcq-60",
        topic: "Hệ lai ghép (Hybrid)",
        difficulty: "Dễ",
        question: "Weighted Hybrid Recommendation sử dụng trọng số dựa trên nguyên tắc nào?",
        options: [
          "Bắt buộc mọi bộ gợi ý phải có trọng số bằng nhau",
          "Trọng số phản ánh độ tin cậy / tầm quan trọng của từng bộ gợi ý thành phần",
          "Chọn trọng số hoàn toàn ngẫu nhiên mỗi lượt",
          "Không sử dụng trọng số"
        ],
        correctIndex: 1,
        explanation: "Các trọng số $\\beta_k$ (có thể ước lượng theo kinh nghiệm để tối thiểu MAE hoặc học động) phản ánh mức độ tin cậy và đóng góp của từng recommender vào kết quả cuối."
      },
      {
        id: "mcq-61",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Độ tin cậy (Confidence) trong Luật kết hợp (Association Rule) là gì?",
        options: [
          "Xác suất xuất hiện độc lập của một item",
          "Độ hỗ trợ của toàn bộ tập mục",
          "Xác suất có điều kiện xảy ra vế phải (RHS) khi vế trái (LHS) đã xảy ra",
          "Chỉ số Lift"
        ],
        correctIndex: 2,
        explanation: "$\\text{Confidence}(A \\to B) = P(B \\mid A) = \\frac{\\text{support}(A \\cup B)}{\\text{support}(A)}$."
      },
      {
        id: "mcq-62",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Chỉ số $\\text{Recall}@K$ đo lường điều gì?",
        options: [
          "Tỉ lệ gợi ý đúng trong Top-$K$",
          "Tỉ lệ item đúng được gợi ý trong Top-$K$ trên tổng số item đúng thực tế",
          "Số lượng item được dự đoán",
          "Giá trị giống hệt Precision@K"
        ],
        correctIndex: 1,
        explanation: "$\\text{Recall}@K = \\frac{\\text{Số item đúng trong Top-}K}{\\text{Tổng số item đúng thực tế}}$."
      },
      {
        id: "mcq-63",
        topic: "Tổng quan RecSys",
        difficulty: "Dễ",
        question: "Tình huống nào sau đây gây ra Cold start problem trong hệ khuyến nghị?",
        options: [
          "Khi user cũ tương tác nhiều",
          "Khi item cũ có nhiều lượt mua",
          "Khi user mới hoặc item mới chưa có rating/lịch sử tương tác",
          "Khi hệ thống có quá nhiều người dùng hoạt động"
        ],
        correctIndex: 2,
        explanation: "Thiếu dữ liệu tương tác ban đầu cho user mới hoặc item mới làm các mô hình dựa trên lịch sử (như CF) không đủ thông tin để suy luận chính xác."
      },
      {
        id: "mcq-64",
        topic: "Hệ lai ghép (Hybrid)",
        difficulty: "Dễ",
        question: "Trong chiến lược Weighted Hybrid, điểm tổng hợp của một item được tính theo công thức nào?",
        options: [
          "Trung bình cộng giản đơn không trọng số",
          "Tổng các tích trọng số với điểm số thành phần: $\\sum_k \\beta_k \\cdot \\text{score}_k$",
          "Lấy giá trị nhỏ nhất (Min)",
          "Lấy giá trị lớn nhất (Max)"
        ],
        correctIndex: 1,
        explanation: "$\\text{rec}_{\\text{weighted}}(u,i) = \\sum_{k=1}^n \\beta_k \\cdot \\text{rec}_k(u,i)$."
      },
      {
        id: "mcq-65",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Chỉ số Precision đo lường điều gì?",
        options: [
          "Tương đương Recall",
          "Tương đương DCG",
          "Tỉ lệ item gợi ý đúng trên tổng số item được hệ thống gợi ý",
          "Tương đương nDCG"
        ],
        correctIndex: 2,
        explanation: "$\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{\\text{Số gợi ý đúng}}{\\text{Tổng số gợi ý đưa ra}}$."
      },
      {
        id: "mcq-66",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Dễ",
        question: "Tính Precision và Recall cho danh sách Top-5 gợi ý có 3 item đúng, biết tổng số item đúng thực tế của user là 10:",
        options: [
          "$\\text{Precision} = 0.6$; $\\text{Recall} = 0.3$",
          "$\\text{Precision} = 0.5$; $\\text{Recall} = 0.5$",
          "$\\text{Precision} = 0.4$; $\\text{Recall} = 0.3$",
          "$\\text{Precision} = 0.3$; $\\text{Recall} = 0.5$"
        ],
        correctIndex: 0,
        explanation: "$\\text{Precision}@5 = 3/5 = 0.6$; $\\text{Recall}@5 = 3/10 = 0.3$."
      },
      {
        id: "mcq-67",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Khi sử dụng độ tương đồng Cosine trong lọc cộng tác, đối tượng nào được biểu diễn dưới dạng vector?",
        options: [
          "Chỉ duy nhất item",
          "Chỉ duy nhất user",
          "Cả user hoặc item đều có thể biểu diễn dưới dạng vector",
          "Chỉ một giá trị rating đơn lẻ"
        ],
        correctIndex: 2,
        explanation: "Cosine similarity đo góc giữa hai vector; trong User-based CF mỗi vector là một hàng (user), còn trong Item-based CF mỗi vector là một cột (item)."
      },
      {
        id: "mcq-68",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Khi triển khai Lọc cộng tác bằng Cây quyết định (Decision Tree) hoặc Mạng nơ-ron (ANN) theo cơ chế Feature-as-Label, cần xây dựng bao nhiêu bộ phân loại (classifier)?",
        options: [
          "1 bộ phân loại",
          "Bằng số lượng người dùng",
          "Bằng số lượng items",
          "Bằng số lượng giá trị rating khả thi"
        ],
        correctIndex: 2,
        explanation: "Mỗi item có thể bị thiếu điểm và trở thành nhãn cần dự đoán, nên cần huấn luyện riêng 1 mô hình phân loại/hồi quy cho mỗi item (tổng bằng số lượng items)."
      },
      {
        id: "mcq-69",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Cho vector ẩn $\\mathbf{p}_u = [0.5, 1]$ và $\\mathbf{q}_i = [1, 0.5]$. Tính rating dự đoán $\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i$:",
        options: [
          "1.2",
          "3.2",
          "2.2",
          "1.0"
        ],
        correctIndex: 3,
        explanation: "$\\hat{r}_{ui} = 0.5 \\times 1 + 1 \\times 0.5 = 0.5 + 0.5 = 1.0$."
      },
      {
        id: "mcq-70",
        topic: "Luật kết hợp & Phiên",
        difficulty: "Dễ",
        question: "Biết $\\text{support}(\\{\\text{Sữa, Bỉm, Bia}\\}) = 0.15$ và $\\text{support}(\\{\\text{Sữa, Bỉm}\\}) = 0.20$. Độ tin cậy (Confidence) của luật $\\{\\text{Sữa, Bỉm}\\} \\to \\{\\text{Bia}\\}$ bằng bao nhiêu?",
        options: [
          "30%",
          "40%",
          "75%",
          "10%"
        ],
        correctIndex: 2,
        explanation: "$\\text{Confidence} = \\frac{0.15}{0.20} = 0.75 = 75\\%$."
      },
      {
        id: "mcq-71",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Dễ",
        question: "Mô hình Naïve Bayes áp dụng trong lọc cộng tác dựa trên giả thiết nào?",
        options: [
          "Các user độc lập tuyệt đối không có tương tác",
          "Mọi item đều mang giá trị liên tục",
          "Các đặc trưng (features/items) độc lập có điều kiện với nhau khi biết nhãn",
          "Mọi rating phải là số âm"
        ],
        correctIndex: 2,
        explanation: "Đây là giả thiết 'ngây thơ' (naïve) của Naïve Bayes: các đặc trưng độc lập có điều kiện theo lớp nhãn $P(x_1, \\dots, x_n | y) = \\prod_k P(x_k | y)$."
      },
      {
        id: "mcq-72",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Dự đoán rating theo Matrix Factorization với vector user $[0.5, 1]$ và vector item $[1, 0.5]$:",
        options: [
          "0.5",
          "1.5",
          "1.0",
          "1.25"
        ],
        correctIndex: 2,
        explanation: "Tích vô hướng: $0.5 \\times 1 + 1 \\times 0.5 = 1.0$."
      },
      {
        id: "mcq-73",
        topic: "Đồ thị & LightGCN",
        difficulty: "Dễ",
        question: "Phương pháp LightGCN chủ yếu xử lý loại dữ liệu đầu vào nào?",
        options: [
          "Dữ liệu văn bản bài báo",
          "Dữ liệu hình ảnh sản phẩm",
          "Dữ liệu tương tác user-item (dạng đồ thị hai phía)",
          "Dữ liệu chuỗi thời gian tài chính"
        ],
        correctIndex: 2,
        explanation: "LightGCN vận hành trực tiếp trên đồ thị tương tác user-item để học embedding bằng lan truyền lân cận tuyến tính."
      },
      {
        id: "mcq-74",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Dễ",
        question: "Xu hướng chung của các hệ lọc cộng tác hiện đại hiện nay là gì?",
        options: [
          "Quay về các mô hình thủ công đơn giản hóa cực đoan",
          "Chỉ tập trung vào explicit feedback",
          "Kết hợp Deep Learning và cấu trúc đồ thị (Graph Learning) để học biểu diễn",
          "Loại bỏ hoàn toàn dữ liệu hành vi người dùng"
        ],
        correctIndex: 2,
        explanation: "Từ MF tuyến tính truyền thống, các mô hình hiện đại tiến hóa sang mạng nơ-ron sâu (NCF, DeepMF) và mạng nơ-ron đồ thị (NGCF, LightGCN) để học biểu diễn giàu ngữ nghĩa."
      },
      {
        id: "mcq-75",
        topic: "CF Nâng cao (Feature-as-Label)",
        difficulty: "Trung bình",
        question: "Điểm tương đồng giữa Cây quyết định / Mạng nơ-ron nhân tạo với Naïve Bayes khi áp dụng làm lọc cộng tác cơ bản là gì?",
        options: [
          "Đều bắt buộc sử dụng thuật toán SGD",
          "Đều yêu cầu dữ liệu đầu vào là số thực liên tục",
          "Đều coi mỗi user là một data instance và áp dụng cơ chế 'Feature as Label'",
          "Đều không thể xử lý dữ liệu bị thiếu"
        ],
        correctIndex: 2,
        explanation: "Cả 3 mô hình học máy cơ bản trong L3.1 đều chuyển ma trận user-item thành bảng mẫu dữ liệu (user = instance, items = features) và coi item cần dự đoán là nhãn (Feature-as-Label)."
      },
      {
        id: "mcq-76",
        topic: "Lọc cộng tác (CF)",
        difficulty: "Dễ",
        question: "Item-based Collaborative Filtering tính độ tương đồng (similarity) giữa đối tượng nào?",
        options: [
          "User với user",
          "Item với item",
          "User với item",
          "Feature với item"
        ],
        correctIndex: 1,
        explanation: "Item-based CF đo độ tương đồng giữa các cặp item dựa trên các cột đánh giá chung của tập người dùng."
      },
      {
        id: "mcq-77",
        topic: "Tổng quan RecSys",
        difficulty: "Dễ",
        question: "Phản hồi rõ ràng (Explicit feedback) khác phản hồi tiềm ẩn (Implicit feedback) như thế nào?",
        options: [
          "Phản hồi rõ ràng luôn dễ thu thập và dồi dào hơn phản hồi tiềm ẩn",
          "Phản hồi rõ ràng là đánh giá trực tiếp từ user, còn phản hồi tiềm ẩn được suy ra qua hành vi",
          "Phản hồi tiềm ẩn luôn chính xác tuyệt đối hơn phản hồi rõ ràng",
          "Chỉ có phản hồi rõ ràng mới dùng được trong lọc cộng tác"
        ],
        correctIndex: 1,
        explanation: "Explicit feedback (chấm sao, like/dislike, bình luận) thể hiện ý kiến trực tiếp nhưng khó thu thập (thưa); Implicit feedback (click, xem, mua, thời lượng nghe) dồi dào nhưng chứa nhiễu và thiếu tín hiệu âm tường minh."
      },
      {
        id: "mcq-78",
        topic: "Đánh giá hệ gợi ý",
        difficulty: "Trung bình",
        question: "Cho vector điểm độ liên quan của Top-3 gợi ý là $\\text{rel} = \\{3, 2, 1\\}$. Tính $\\text{DCG}@3$ (dùng hàm gain mũ $2^{\\text{rel}_i} - 1$):",
        options: [
          "9.0",
          "9.35",
          "9.39",
          "2.13"
        ],
        correctIndex: 2,
        explanation: "Áp dụng công thức $\\text{DCG}@K = \\sum_{i=1}^K \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i+1)}$: $\\frac{2^3-1}{\\log_2(2)} + \\frac{2^2-1}{\\log_2(3)} + \\frac{2^1-1}{\\log_2(4)} = \\frac{7}{1} + \\frac{3}{1.585} + \\frac{1}{2} = 7 + 1.893 + 0.5 = 9.393 \\approx 9.39$."
      },
      {
        id: "mcq-79",
        topic: "Matrix Factorization",
        difficulty: "Dễ",
        question: "Mục đích chính của Matrix Factorization trong hệ khuyến nghị là gì?",
        options: [
          "Đáp án khác",
          "Chỉ để nén dung lượng lưu trữ tệp dữ liệu",
          "Học biểu diễn cho user và item trên cùng một không gian ẩn (latent space)",
          "Phân loại người dùng theo nhóm nhân khẩu học",
          "Tính toán độ tương đồng cosine trực tiếp không qua tối ưu"
        ],
        correctIndex: 2,
        explanation: "MF phân rã ma trận tương tác $R \\approx P Q^T$ để ánh xạ cả user và item vào chung một không gian ẩn nhằm suy luận các đánh giá còn khuyết."
      },
      {
        id: "mcq-80",
        topic: "CF Nâng cao & Deep Learning",
        difficulty: "Dễ",
        question: "Neural Collaborative Filtering (NCF / NeuMF) là sự kết hợp của hai kỹ thuật nào?",
        options: [
          "CF và Association Rule",
          "MF và Decision Tree",
          "Matrix Factorization (GMF) và Mạng nơ-ron (MLP / Neural Network)",
          "Naïve Bayes và MF"
        ],
        correctIndex: 2,
        explanation: "Kiến trúc NeuMF (Neural Matrix Factorization) kết hợp nhánh tuyến tính Generalized Matrix Factorization (GMF) với nhánh phi tuyến Multi-Layer Perceptron (MLP)."
      }
    ],
    essayQuestions: [
      {
        id: "eq-1",
        category: "Lý thuyết trọng tâm",
        difficulty: "Dễ",
        question: "So sánh Phản hồi rõ ràng (Explicit Feedback) và Phản hồi tiềm ẩn (Implicit Feedback). Tại sao các mô hình MF truyền thống không áp dụng trực tiếp tốt trên dữ liệu Implicit và cách WMF, BPR giải quyết vấn đề này?",
        keyPointsSummary: [
          "Explicit: điểm sao/like trực tiếp, giàu ý nghĩa (có thích/ghét) nhưng rất thưa và tốn công thu thập.",
          "Implicit: hành vi click/xem/mua dồi dào, không có tín hiệu âm tường minh (chưa tương tác có thể do chưa biết hoặc không thích).",
          "WMF (Hu 2008): tách sở thích nhị phân $p_{ui}$ và độ tin cậy $c_{ui} = 1 + \\alpha r_{ui}$, giải tối ưu bằng ALS.",
          "BPR (Rendle 2009): chuyển sang tối ưu thứ hạng theo cặp (pairwise) $i >_u j$ qua hàm sigmoid."
        ],
        answer: "**1. So sánh Explicit vs Implicit Feedback:**\n- **Explicit Feedback**: Đánh giá trực tiếp của người dùng (1–5 sao, thích/không thích). Ưu điểm là thể hiện rõ thái độ tích cực lẫn tiêu cực; nhược điểm là cực kỳ thưa thớt, khó thu thập.\n- **Implicit Feedback**: Suy ra từ hành vi (click, xem video, thời lượng xem, mua hàng). Ưu điểm là dồi dào, thu thập tự động; nhược điểm là **chỉ có tín hiệu dương (one-class)** và chứa nhiễu (ô bằng 0 là hỗn hợp giữa *không thích* và *chưa từng thấy*).\n\n**2. Lý do MF truyền thống kém hiệu quả trên Implicit:**\nMF chuẩn tối ưu bình phương sai số chỉ trên các ô đã quan sát $\\mathcal{K}$. Nếu toàn bộ ô quan sát đều bằng $1$ thì mô hình dễ suy biến (dự đoán mọi thứ đều là $1$), còn nếu gán tất cả ô chưa quan sát bằng $0$ thì lại đối xử bất công như *ghét tuyệt đối*.\n\n**3. Hai giải pháp kinh điển (L3.2):**\n- **WMF (Weighted Matrix Factorization)**: Tách biến sở thích $p_{ui} \\in \\{0, 1\\}$ khỏi trọng số độ tin cậy $c_{ui} = 1 + \\alpha r_{ui}$, tối ưu trên toàn bộ ma trận bằng công thức nghiệm ALS đóng.\n- **BPR (Bayesian Personalized Ranking)**: Tối ưu theo cặp $(u, i, j)$ với giả định nhẹ nhàng hơn là user $u$ thích item đã tương tác $i$ hơn item chưa tương tác $j$ ($i >_u j$), cực tiểu hóa $-\\sum \\ln \\sigma(\\hat{r}_{ui} - \\hat{r}_{uj}) + \\frac{\\lambda}{2}\\|\\Theta\\|^2$."
      },
      {
        id: "eq-2",
        category: "Lý thuyết trọng tâm",
        difficulty: "Trung bình",
        question: "So sánh User-based CF và Item-based CF về độ đo tương đồng, công thức dự đoán, khả năng mở rộng và giải thích. Tại sao Item-based CF dùng Adjusted Cosine thay vì Cosine thuần?",
        keyPointsSummary: [
          "User-based: tính tương đồng theo hàng (Pearson), dự đoán bù lệch quanh $\\bar{r}_a$.",
          "Item-based: tính tương đồng theo cột (Adjusted Cosine), dự đoán tổng trọng số từ các item user đã chấm.",
          "Khả năng mở rộng: trong TMĐT số user lớn hơn nhiều số item và thay đổi nhanh, nên ma trận item-item ổn định và tiền tính toán offline được.",
          "Adjusted Cosine trừ trung bình theo user $\\bar{r}_u$ để loại bỏ thiên lệch thang chấm (khó tính vs dễ tính)."
        ],
        answer: "**1. So sánh User-based CF và Item-based CF:**\n| Tiêu chí | User-based CF | Item-based CF |\n|---|---|---|\n| Tương đồng | Giữa các user (theo hàng) | Giữa các item (theo cột) |\n| Độ đo chuẩn | Tương quan Pearson | Adjusted Cosine |\n| Dự đoán | $\\bar{r}_a + \\frac{\\sum \\text{sim}(a,b)(r_{b,p}-\\bar{r}_b)}{\\sum \\lvert\\text{sim}(a,b)\\rvert}$ | $\\frac{\\sum \\text{sim}(i,p)\\, r_{u,i}}{\\sum \\lvert\\text{sim}(i,p)\\rvert}$ |\n| Mở rộng | Kém khi hàng triệu user thay đổi liên tục | Rất tốt (tính trước ma trận item-item offline) |\n| Giải thích | \"Người có gu giống bạn thích mục này\" | \"Vì bạn đã thích X, Y nên phù hợp với Z\" |\n\n**2. Tại sao dùng Adjusted Cosine thay vì Cosine thuần?**\nCosine thuần giữa 2 cột item không trừ đi xu hướng chấm điểm riêng của từng người dùng (người dễ tính hay chấm 4–5, người khó tính hay chấm 1–2). Adjusted Cosine trừ trung bình $\\bar{r}_u$ của từng user $u \\in U_a \\cap U_b$ trước khi tính Cosine, giúp phản ánh đúng mối tương quan sở thích thực sự giữa hai item."
      },
      {
        id: "eq-3",
        category: "Lý thuyết trọng tâm",
        difficulty: "Trung bình",
        question: "Giải thích sự chuyển dịch trong Lọc cộng tác nâng cao từ hướng 'Feature-as-Label' (Naïve Bayes, Decision Tree, ANN) sang 'Representation Learning' (MF, DeepMF, NeuMF, LightGCN).",
        keyPointsSummary: [
          "Feature-as-Label: mỗi user là 1 instance, mỗi item có thể là nhãn -> cần M mô hình rời rạc cho M item.",
          "Hạn chế: chi phí huấn luyện khổng lồ khi số item lớn, nhạy cảm với ma trận thưa.",
          "Representation Learning: ánh xạ đồng thời user và item vào không gian ẩn chung (embedding), chia sẻ tham số trên toàn ma trận.",
          "Tiến hóa: MF (tuyến tính) -> DeepMF & NeuMF (học phi tuyến bằng MLP + GMF) -> LightGCN (khai thác kết nối bậc cao trên đồ thị hai phía)."
        ],
        answer: "**1. Giai đoạn Feature-as-Label (L3.1):**\nCoi mỗi user là một mẫu dữ liệu và các cột item là đặc trưng; item nào bị thiếu điểm thì đóng vai trò làm nhãn (label). Với Naïve Bayes, giả thiết độc lập có điều kiện giúp tính nhanh xác suất hậu nghiệm; tuy nhiên với Decision Tree hay ANN, hệ thống phải huấn luyện tới **$M$ bộ phân loại riêng biệt** (bằng số lượng item) và suy giảm mạnh khi dữ liệu thưa.\n\n**2. Giai đoạn Representation Learning (L3.1 & L3.2):**\nThay vì học từng cột độc lập, hệ thống học trực tiếp vector biểu diễn ẩn (embedding) cho mọi user và item trong chung một không gian $K$ chiều:\n- **MF**: Tích vô hướng tuyến tính $\\mathbf{p}_u^T \\mathbf{q}_i$ có regularization $\\lambda$.\n- **DeepMF & NeuMF**: Dùng mạng nơ-ron đa tầng (MLP kết hợp GMF trong NeuMF) để bắt tương tác **phi tuyến** phức tạp.\n- **LightGCN**: Biểu diễn tương tác thành đồ thị hai phía user-item và lan truyền lân cận tuyến tính qua $L$ tầng để thu nhận **kết nối bậc cao (high-order connectivity)**."
      },
      {
        id: "eq-4",
        category: "Lý thuyết trọng tâm",
        difficulty: "Khó",
        question: "Trình bày kiến trúc và 3 lược giản cốt lõi của LightGCN so với GCN truyền thống. Tại sao bỏ biến đổi tuyến tính và hàm kích hoạt phi tuyến lại giúp LightGCN hoạt động tốt hơn cho bài toán Lọc cộng tác?",
        keyPointsSummary: [
          "Đồ thị hai phía User-Item, ma trận kề $A$ không có self-loop.",
          "3 lược giản: (1) bỏ ma trận trọng số biến đổi $W$, (2) bỏ activation phi tuyến, (3) bỏ self-connection.",
          "Tổ hợp đa tầng $\\mathbf{e}_u = \\sum_{k=0}^K \\alpha_k \\mathbf{e}_u^{(k)}$ tự đóng vai trò thay thế self-connection và chống over-smoothing.",
          "Lý do hiệu quả: nút trong CF chỉ có ID one-hot (không có đặc trưng giàu ngữ nghĩa như văn bản), nên phép biến đổi phi tuyến nặng gây khó tối ưu và dễ overfitting."
        ],
        answer: "**1. Ba lược giản cốt lõi của LightGCN (He et al., 2020 — Slide L3.2):**\n1. **Loại bỏ ma trận biến đổi đặc trưng $W$** tại mỗi tầng lan truyền.\n2. **Loại bỏ hàm kích hoạt phi tuyến** (như ReLU, LeakyReLU).\n3. **Loại bỏ tự kết nối (self-connection)** của đỉnh tới chính nó.\n\n**2. Công thức lan truyền & tổ hợp:**\n- Lan truyền lân cận chuẩn hóa đối xứng: $\\mathbf{e}_u^{(k+1)} = \\sum_{i \\in \\mathcal{N}_u} \\frac{1}{\\sqrt{|\\mathcal{N}_u|}\\sqrt{|\\mathcal{N}_i|}} \\mathbf{e}_i^{(k)}$ (dạng ma trận $\\mathbf{E}^{(k+1)} = D^{-1/2} A D^{-1/2} \\mathbf{E}^{(k)}$).\n- Tổ hợp tuyến tính các tầng: $\\mathbf{e}_u = \\sum_{k=0}^K \\alpha_k \\mathbf{e}_u^{(k)}$, với $\\mathbf{e}_u^{(0)}$ giữ thông tin tự thân của đỉnh (thay thế vai trò self-loop).\n\n**3. Lý do hiệu quả hơn GCN gốc:**\nTrong lọc cộng tác thuần túy, mỗi đỉnh user/item chỉ được mô tả bởi một định danh ID (one-hot) chứ không có vector đặc trưng giàu ngữ nghĩa như bài báo hay hình ảnh. Do đó, xếp chồng nhiều tầng biến đổi trọng số + phi tuyến không tạo thêm tri thức mới mà chỉ tăng số tham số, gây khó hội tụ và over-fitting; giữ lan truyền tuyến tính gọn nhẹ giúp LightGCN vừa nhanh vừa đạt độ chính xác cao hơn rõ rệt."
      },
      {
        id: "eq-5",
        category: "Lý thuyết trọng tâm",
        difficulty: "Dễ",
        question: "Phân tích quy trình hoạt động, các kỹ thuật biểu diễn/học hồ sơ người dùng và hai hạn chế lớn nhất của Hệ gợi ý dựa trên nội dung (Content-based Filtering).",
        keyPointsSummary: [
          "Biểu diễn item: có cấu trúc (thuộc tính cố định, hệ số Dice) hoặc phi cấu trúc (tiền xử lý + TF-IDF + Cosine).",
          "Học hồ sơ user: k-NN nội dung, Rocchio (tâm cụm $D^+$ và $D^-$), Naïve Bayes, Linear Classifier/SVM, Decision Tree/RIPPER.",
          "Ưu điểm: không cần cộng đồng user, giải quyết tốt Item Cold-start.",
          "Hạn chế: Chuyên môn hóa quá mức (Overspecialization), khó trích xuất đặc trưng đa phương tiện và không đo được chất lượng nội dung."
        ],
        answer: "**1. Quy trình 3 bước của Content-based Filtering (Slide L4):**\n- **Biểu diễn Item**: Với dữ liệu có cấu trúc dùng bảng thuộc tính (thể loại, tác giả, giá, từ khóa); với văn bản tự do dùng tiền xử lý (bỏ stop words, stemming, trích chọn đặc trưng $\\chi^2$/Fisher, cụm từ) và chuyển sang vector **TF-IDF**.\n- **Học hồ sơ User (User Profile)**: Dùng k-NN nội dung theo Cosine, cập nhật vector bằng **Rocchio** ($Q_{i+1} = \\alpha Q_i + \\beta\\bar{D}^+ - \\gamma\\bar{D}^-$), phân lớp Naïve Bayes, bộ phân loại tuyến tính ($\\mathbf{w}^T\\mathbf{x} > b$, SVM) hoặc cây quyết định / luật RIPPER.\n- **Khớp & Gợi ý**: Tính độ tương đồng giữa User Profile và các item chưa xem để xếp hạng Top-N.\n\n**2. Hai hạn chế lớn nhất:**\n1. **Chuyên môn hóa quá mức (Overspecialization)**: Hệ thống chỉ quanh quẩn gợi ý những thứ na ná những gì user đã từng xem, đánh mất tính đa dạng và bất ngờ thú vị (serendipity).\n2. **Giới hạn phân tích nội dung**: Từ khóa không thể đánh giá chất lượng, thẩm mỹ, tính cập nhật của nội dung; đồng thời rất khó trích xuất đặc trưng tự động đối với âm thanh, hình ảnh, video."
      },
      {
        id: "eq-6",
        category: "Lý thuyết trọng tâm",
        difficulty: "Trung bình",
        question: "Trình bày hai hướng tiếp cận của Hệ gợi ý dựa trên tri thức (Constraint-based và Case-based). Giải thích cách hệ Constraint-based xử lý khi 'No solution could be found' và cơ chế Dynamic Critiquing của hệ Case-based.",
        keyPointsSummary: [
          "Hoàn cảnh áp dụng: sản phẩm giá trị cao, ít mua lặp (nhà, xe, máy ảnh, tài chính), user có yêu cầu tường minh.",
          "Constraint-based: bài toán CSP $(X_I \\cup X_U, D, SRS \\cup KB \\cup I)$, truy vấn liên kết $\\sigma[\\text{criteria}](P)$, xếp hạng MAUT.",
          "Khi không tìm được nghiệm: tìm các tập xung đột $CS_i$ -> sinh chẩn đoán $d_i$ -> đề xuất phục hồi $\\pi[\\text{attr}(d)]\\sigma[REQ-d](P)$.",
          "Case-based: tính độ tương đồng có trọng số theo MIB/LIB; Dynamic Critiquing dùng Apriori sinh các compound critiques động sau mỗi vòng hội thoại."
        ],
        answer: "**1. Hai hướng tiếp cận Knowledge-based (Slide L5):**\n- **Constraint-based (Dựa trên ràng buộc)**: Khai báo cơ sở tri thức $KB$ gồm ràng buộc tương thích $C_R$, điều kiện lọc $C_F$, danh mục $C_{PROD}$; lọc sản phẩm qua truy vấn liên kết $\\sigma[\\text{criteria}](P)$ và xếp hạng theo **Lợi ích đa thuộc tính MAUT** (như Quality/Economy).\n- **Case-based (Dựa trên trường hợp)**: Xếp hạng item bằng độ tương đồng có trọng số $\\text{similarity}(p, REQ) = \\frac{\\sum w_r \\cdot \\text{sim}(p,r)}{\\sum w_r}$ với hai chuẩn hóa **MIB** (càng lớn càng tốt) và **LIB** (càng nhỏ càng tốt).\n\n**2. Xử lý bế tắc 'No solution could be found' (Constraint-based):**\nHệ thống xác định các **tập xung đột tối tiểu** $\\{CS_1, CS_2, \\dots\\}$, từ đó tính các **chẩn đoán** $d_i$ (tập nhỏ nhất các yêu cầu cần nới lỏng để hóa giải mọi xung đột), rồi thực thi truy vấn phục hồi $\\pi[\\text{attributes}(d)]\\sigma[REQ - d](P)$ để gợi ý phương án sửa yêu cầu tối thiểu cho khách hàng.\n\n**3. Cơ chế Dynamic Critiquing (Case-based):**\nThay vì chỉ phê bình từng thuộc tính rời rạc (unit critique), ở mỗi vòng lặp hệ thống tính mẫu khác biệt (Critique Patterns) giữa item hiện tại và tập ứng viên còn lại, chạy **Apriori** với ngưỡng $\\sigma_{\\min}$ để khai phá Top-$k$ **compound critiques** (phê bình tổ hợp nhiều thuộc tính cùng lúc) giúp người dùng hội tụ nhanh đến sản phẩm ưng ý."
      },
      {
        id: "eq-7",
        category: "Lý thuyết trọng tâm",
        difficulty: "Trung bình",
        question: "Trình bày 3 cách tiếp cận chính trong Gợi ý dựa trên phiên (Session-based Recommendation) theo bài giảng L6.1–L6.2. So sánh RNN, LSTM và các mở rộng Transformer (SASRec, BERT4Rec).",
        keyPointsSummary: [
          "Áp dụng khi user ẩn danh và cần nắm bắt ý định ngắn hạn theo thứ tự tương tác trong phiên.",
          "3 hướng: (1) Item-to-Item trong phiên (Cosine / xác suất có điều kiện phạt độ phổ biến $\\alpha$); (2) Luật kết hợp & Apriori; (3) Mạng chuỗi học sâu (RNN/LSTM/Transformer).",
          "RNN chuẩn bị vanishing/exploding gradient ở chuỗi dài -> LSTM thêm Memory Cell $C_t$ và 3 cổng Forget/Input/Output.",
          "SASRec dùng Self-Attention 1 chiều (nhân quả); BERT4Rec dùng Self-Attention 2 chiều (Cloze / Masked Item Prediction)."
        ],
        answer: "**1. Ba cách tiếp cận cốt lõi (Slide L6.1 & L6.2):**\n1. **Item-to-Item trong phiên**: Tìm Top-$K$ láng giềng cho từng item đã click trong phiên (dùng Cosine hoặc xác suất có điều kiện có hệ số phạt độ phổ biến $\\alpha$: $\\text{Sim}(u,v) = \\frac{\\text{freq}(uv)}{\\text{freq}(u)^\\alpha \\text{freq}(v)}$), lấy hợp ứng viên và xếp hạng theo tổng tương đồng.\n2. **Luật kết hợp (Association Rules & Apriori)**: Khai phá tập mục thường xuyên dựa trên tính phản đơn điệu của Support rồi sinh luật thỏa `minsup`, `minconf`.\n3. **Mô hình chuỗi học sâu**: Dự đoán item tiếp theo dựa trên trình tự thời gian của phiên $x_1 \\to x_2 \\to \\dots \\to x_t$, thường tối ưu bằng hàm lỗi **BPR** với $N_s$ negative samples.\n\n**2. So sánh RNN, LSTM, SASRec và BERT4Rec:**\n- **RNN**: Đơn giản ($h_t = F(Wh_{t-1}+Ux_t)$) nhưng gặp **vanishing/exploding gradient** khi phiên dài.\n- **LSTM**: Bổ sung **Memory Cell $C_t$** cùng 3 cổng **Forget ($f_t$), Input ($i_t$), Output ($o_t$)** giúp lưu giữ phụ thuộc dài hạn ổn định hơn.\n- **SASRec**: Dùng cơ chế **Self-Attention 1 chiều** (tự hồi quy trái $\\to$ phải), song song hóa tốt và tập trung trực tiếp vào các item quan trọng trước đó.\n- **BERT4Rec**: Dùng **Self-Attention 2 chiều** theo bài toán điền khuyết (`[MASK]`), học biểu diễn ngữ cảnh hai phía mạnh mẽ hơn cho chuỗi hành vi."
      },
      {
        id: "eq-8",
        category: "Lý thuyết trọng tâm",
        difficulty: "Dễ",
        question: "Phân loại 3 kiến trúc thiết kế lai ghép (Monolithic, Parallelized, Pipelined) và tóm tắt đầy đủ 7 chiến lược Hybrid theo Burke (2002). Phân biệt rõ Feature Augmentation và Meta-level.",
        keyPointsSummary: [
          "Lai khối (Monolithic): 1 bộ gợi ý duy nhất -> Feature Combination, Feature Augmentation.",
          "Lai song song (Parallelized): nhiều bộ chạy độc lập rồi gộp -> Weighted, Switching, Mixed.",
          "Lai đường ống (Pipelined): đầu ra bộ trước làm đầu vào bộ sau -> Cascade, Meta-level.",
          "Feature Augmentation bổ sung thêm đặc trưng/rating ảo; Meta-level truyền toàn bộ mô hình đã học $\\Delta$ làm đầu vào."
        ],
        answer: "**1. Phân loại 3 kiến trúc và 7 chiến lược Hybrid (Slide L7):**\n- **Lai khối (Monolithic — 1 thành phần)**:\n  1. *Feature Combination*: Gộp nhiều nguồn đặc trưng (rating + nội dung + nhân khẩu học) cho một mô hình duy nhất.\n  2. *Feature Augmentation*: Dùng mô hình 1 sinh thêm dữ liệu/đặc trưng mới (như Content-Boosted CF điền thêm rating ảo) để làm giàu đầu vào mô hình chính.\n- **Lai song song (Parallelized — gộp đầu ra nhiều bộ)**:\n  3. *Weighted*: Tính tổng có trọng số $\\sum \\beta_k \\cdot \\text{rec}_k(u,i)$ (có thể tối ưu $\\beta_k$ theo MAE).\n  4. *Switching*: Chuyển đổi sang đúng 1 bộ gợi ý theo điều kiện ngưỡng/ngữ cảnh (ví dụ cold-start dùng KB, đủ dữ liệu dùng CF).\n  5. *Mixed*: Hiển thị đồng thời danh sách kết quả của nhiều bộ gợi ý trên cùng giao diện UI.\n- **Lai kiểu đường ống (Pipelined — nối tiếp)**:\n  6. *Cascade*: Bộ trước lọc loại bỏ item bị cấm ($=0$); bộ sau chỉ sắp xếp, tinh chỉnh lại tập sống sót.\n  7. *Meta-level*: Bộ trước học toàn bộ một mô hình trung gian $\\Delta_{\\text{rec}_{n-1}}$ và cấp trực tiếp cho bộ sau (ví dụ hệ thống tin tức Fab).\n\n**2. Phân biệt Feature Augmentation vs Meta-level:**\n*Feature Augmentation* chỉ làm giàu/bổ sung thêm đặc trưng hoặc đánh giá phụ vào dữ liệu gốc của bộ chính, còn *Meta-level* dùng trọn vẹn **mô hình đã học $\\Delta$** của bộ 1 thay thế vai trò dữ liệu đầu vào gốc cho bộ 2."
      },
      {
        id: "eq-9",
        category: "Bài tập tự luận",
        difficulty: "Trung bình",
        question: "Cho hệ thống đánh giá Top-5 với kết quả gợi ý của hai mô hình cho cùng một user (tổng số item liên quan thực tế của user là $4$): Mô hình A có vector liên quan nhị phân $\\text{rel}_A = \\{1, 1, 0, 0, 1\\}$; Mô hình B có $\\text{rel}_B = \\{0, 0, 1, 1, 1\\}$. Tính Precision@5, Recall@5, F1@5 và nDCG@5 của hai mô hình, từ đó rút ra nhận xét về hạn chế của Precision/Recall.",
        keyPointsSummary: [
          "Cả A và B đều có 3 item đúng trong Top-5 -> Precision@5 = 0.6, Recall@5 = 0.75, F1@5 = 0.667 giống hệt nhau!",
          "IDCG@5 cho 3 item đúng (thứ tự lý tưởng {1,1,1,0,0}) = 1 + 0.6309 + 0.5 = 2.1309.",
          "DCG@5(A) = 1 + 0.6309 + 0.3869 = 2.0178 -> nDCG@5(A) ≈ 0.947.",
          "DCG@5(B) = 0.5 + 0.4307 + 0.3869 = 1.3176 -> nDCG@5(B) ≈ 0.618 -> nDCG phân biệt rõ chất lượng thứ hạng."
        ],
        answer: "**1. Precision@5, Recall@5 và F1@5 (Cả A và B giống nhau):**\n- Số gợi ý đúng trong Top-5 của cả A và B đều là $TP = 3$.\n- $\\text{Precision}@5 = 3/5 = 0.60$; $\\text{Recall}@5 = 3/4 = 0.75$.\n- $F_1@5 = \\frac{2 \\times 0.60 \\times 0.75}{0.60 + 0.75} = \\frac{0.90}{1.35} \\approx 0.667$.\n\n**2. Tính DCG@5 và nDCG@5:**\n- Thứ tự lý tưởng cho Top-5 với 4 item đúng thực tế (3 item nằm trong Top-5 đang xét, hoặc nếu tính IDCG với tối đa 4 item đúng thực tế ở Top-5: $\\{1,1,1,1,0\\} \\Rightarrow \\text{IDCG}_4@5 = 1 + 0.6309 + 0.5 + 0.4307 = 2.5616$; nếu chuẩn hóa theo chính tập kết quả $\\{1,1,1,0,0\\}$: $\\text{IDCG}_3@5 = 2.1309$).\n- $\\text{DCG}@5(A) = \\frac{1}{\\log_2(2)} + \\frac{1}{\\log_2(3)} + \\frac{1}{\\log_2(6)} = 1 + 0.6309 + 0.3869 = 2.0178$.\n- $\\text{DCG}@5(B) = \\frac{1}{\\log_2(4)} + \\frac{1}{\\log_2(5)} + \\frac{1}{\\log_2(6)} = 0.5 + 0.4307 + 0.3869 = 1.3176$.\n- Dùng $\\text{IDCG}_4@5 = 2.5616$: $\\text{nDCG}@5(A) \\approx 0.788$ vượt xa $\\text{nDCG}@5(B) \\approx 0.514$ (nếu dùng $\\text{IDCG}_3@5 = 2.1309$: $0.947$ vs $0.618$).\n\n**3. Nhận xét:**\nPrecision@K và Recall@K **mù về thứ tự xếp hạng** (không phân biệt item đúng đứng vị trí #1 hay #5), trong khi **nDCG@K** thưởng nặng các item đúng xếp ở đầu danh sách — sát với hành vi thực tế của người dùng hơn nhiều."
      },
      {
        id: "eq-10",
        category: "Bài tập tự luận",
        difficulty: "Khó",
        question: "Cho ma trận rating của 4 user và 3 item $(I_1, I_2, I_3)$: $U_1=(5, 4, 3)$, $U_2=(4, 5, 2)$, $U_3=(1, 2, 5)$, $U_4=(5, ?, 2)$. Tính hệ số tương quan Pearson giữa $U_4$ với $U_1, U_2, U_3$ trên tập item chung, chọn các láng giềng có tương quan dương và dự đoán điểm thiếu $r_{4, I_2}$ theo User-based CF.",
        keyPointsSummary: [
          "Tập item chung của $U_4$ với mọi user là $P = \\{I_1, I_3\\}$.",
          "Trên $P$: $U_4=(5,2) \\Rightarrow \\bar{r}_{4,P}=3.5, d_4=[+1.5, -1.5]$.",
          "$U_1=(5,3) \\Rightarrow d_1=[+1, -1] \\Rightarrow \\text{sim}(U_4, U_1) = +1.0$; $U_2=(4,2) \\Rightarrow d_2=[+1, -1] \\Rightarrow \\text{sim}(U_4, U_2) = +1.0$; $U_3=(1,5) \\Rightarrow d_3=[-2, +2] \\Rightarrow \\text{sim}(U_4, U_3) = -1.0$.",
          "Chọn $N = \\{U_1, U_2\\}$, dùng trung bình toàn hàng $\\bar{r}_1=4.0, \\bar{r}_2=3.67, \\bar{r}_4=3.5 \\Rightarrow \\text{pred}(U_4, I_2) \\approx 4.17$."
        ],
        answer: "**Bước 1 — Xác định tập item chung & tính độ lệch trên $P = \\{I_1, I_3\\}$:**\n- $U_4$: $(5, 2) \\Rightarrow \\bar{r}_4 = 3.5$, độ lệch $d_4 = [+1.5, -1.5]$.\n- $U_1$ trên $P$: $(5, 3) \\Rightarrow$ trung bình trên $P$ là $4.0$, độ lệch $d_1 = [+1, -1] \\Rightarrow \\text{sim}(U_4, U_1) = \\frac{1.5(1) + (-1.5)(-1)}{\\sqrt{4.5}\\sqrt{2}} = \\frac{3}{3} = +1.0$.\n- $U_2$ trên $P$: $(4, 2) \\Rightarrow$ trung bình trên $P$ là $3.0$, độ lệch $d_2 = [+1, -1] \\Rightarrow \\text{sim}(U_4, U_2) = +1.0$.\n- $U_3$ trên $P$: $(1, 5) \\Rightarrow$ trung bình trên $P$ là $3.0$, độ lệch $d_3 = [-2, +2] \\Rightarrow \\text{sim}(U_4, U_3) = \\frac{-3-3}{\\sqrt{4.5}\\sqrt{8}} = \\frac{-6}{6} = -1.0$.\n\n**Bước 2 — Chọn láng giềng dương & Dự đoán $r_{4, I_2}$:**\n- Chọn tập láng giềng dương $N = \\{U_1, U_2\\}$ (loại $U_3$ vì $\\text{sim} = -1.0$).\n- Trung bình toàn hàng của $U_1$ là $\\bar{r}_1 = (5+4+3)/3 = 4.0$ ($r_{1,2} - \\bar{r}_1 = 4 - 4 = 0$); của $U_2$ là $\\bar{r}_2 = (4+5+2)/3 = 11/3 \\approx 3.67$ ($r_{2,2} - \\bar{r}_2 = 5 - 3.67 = +1.33$).\n- Thay vào công thức User-based CF:\n$$\\text{pred}(U_4, I_2) = 3.5 + \\frac{1.0(0) + 1.0(1.33)}{1.0 + 1.0} = 3.5 + 0.67 = 4.17$$\n**Kết luận**: Dự đoán $U_4$ sẽ chấm khoảng **$4.17$** cho $I_2$."
      }
    ],
    vivaQuestions: [
      {
        id: "viva-1",
        level: "Dễ",
        question: "Trong BTL của nhóm em, dữ liệu đầu vào là Explicit hay Implicit feedback? Vì sao em chọn loại dữ liệu đó?",
        answer: "Em xác định rõ bản chất dữ liệu của dự án: nếu là điểm đánh giá sao 1–5 (MovieLens, Amazon Reviews) thì là Explicit feedback (biết rõ thích/ghét nhưng rất thưa); nếu là log hành vi click, xem, thêm giỏ, mua hàng (Retailrocket, Yoochoose, Gowalla) thì là Implicit feedback (dồi dào, sát thực tế sản xuất nhưng chỉ có tín hiệu 1 lớp dương). Lựa chọn mô hình & hàm mất mát phải ăn khớp với loại feedback này (MSE/RMSE cho Explicit; BPR/WMF/BCE + Negative Sampling cho Implicit).",
        followUpTip: "Giảng viên hay hỏi vặn: 'Nếu dữ liệu em có điểm sao 1–5 mà em đổi thành 0/1 theo ngưỡng >= 4 để chạy BPR/LightGCN thì có mất thông tin không?' -> Trả lời: có mất độ phân giải giữa mức thích vừa và rất thích, nhưng đổi lại tối ưu trực tiếp đúng bài toán xếp hạng Top-N thay vì tối ưu sai số điểm tuyệt đối."
      },
      {
        id: "viva-2",
        level: "Dễ",
        question: "Sự khác nhau cơ bản giữa hai bài toán Dự đoán (Prediction) và Gợi ý Top-N (Recommendation / Ranking) là gì?",
        answer: "Prediction dự đoán một con số cụ thể $\\hat{r}_{u,i}$ cho từng cặp $(u, i)$ và thường đo bằng MAE/RMSE. Còn Top-N Recommendation quan tâm đến **thứ tự tương đối** để chọn ra $N$ item tốt nhất cho user và đo bằng Precision@K, Recall@K, Hit Rate@K, MRR, nDCG@K. Thực tế thương mại đa số là bài toán Top-N Ranking vì một mô hình có RMSE thấp chưa chắc xếp đúng Top-5 item người dùng thực sự muốn click.",
        followUpTip: "Hỏi thêm: 'Cho ví dụ mô hình có RMSE tốt nhưng Top-K kém?' -> Khi mô hình dự đoán rất chuẩn các item 1–3 sao (chiếm số đông) nhưng dự đoán lẫn lộn ở nhóm 4.5–5 sao."
      },
      {
        id: "viva-3",
        level: "Dễ",
        question: "Cold-start problem gồm những loại nào và hệ thống trong BTL của em xử lý ra sao?",
        answer: "Cold-start có 3 loại: **New User** (user mới chưa có lịch sử), **New Item** (sản phẩm mới chưa có ai đánh giá) và **New System** (hệ thống mới tinh). Để khắc phục: (1) Với New Item dùng Content-based (TF-IDF/embedding mô tả, thể loại, ảnh) hoặc Hybrid Feature Augmentation; (2) Với New User dùng gợi ý Popularity/Trending ban đầu, onboarding hỏi sở thích (Knowledge-based), nhân khẩu học hoặc Session-based ngay sau 1–2 cú click đầu tiên.",
        followUpTip: "Đừng bao giờ trả lời 'Matrix Factorization giải quyết được Cold-start' — đó là lỗi sai nghiêm trọng!"
      },
      {
        id: "viva-4",
        level: "Dễ",
        question: "Tại sao trong thực tế các sàn thương mại điện tử như Amazon lại ưa chuộng Item-based CF hơn User-based CF?",
        answer: "Vì hai lý do: (1) **Khả năng mở rộng & độ ổn định**: số lượng user thường lớn hơn nhiều lần số item và sở thích user biến động nhanh, trong khi mối liên hệ giữa hai item (ví dụ chuột gaming và bàn phím cơ) rất ổn định, cho phép tính trước ma trận tương đồng item-item offline; (2) **Khả năng giải thích trực quan**: dễ hiển thị *'Khách hàng mua sản phẩm này cũng mua...'* tạo độ tin cậy cao.",
        followUpTip: "Hỏi thêm: 'Vậy trong hệ gợi ý tin tức có hàng chục nghìn bài mới mỗi ngày thì Item-based CF còn tốt không?' -> Không, vì tin tức gặp Item Cold-start liên tục và vòng đời cực ngắn, phải chuyển sang Content-based / News RecSys / Session-based."
      },
      {
        id: "viva-5",
        level: "Dễ",
        question: "Trong TF-IDF, tại sao không dùng nguyên TF mà phải nhân thêm thành phần IDF?",
        answer: "Nếu chỉ dùng TF, các từ phổ biến xuất hiện dày đặc ở mọi văn bản (như 'sản phẩm', 'hàng', 'rất', 'the') sẽ có trọng số rất lớn và lấn át các từ khóa chuyên biệt. Thành phần $\\text{IDF}(i) = \\log(N/n_i)$ tự động **giảm trọng số** các từ xuất hiện đại trà và **khuếch đại** những từ hiếm chỉ đặc trưng cho một nhóm tài liệu nhất định.",
        followUpTip: "Hỏi thêm: 'Chuyện gì xảy ra nếu từ khóa xuất hiện trong TẤT CẢ $N$ văn bản?' -> $n_i = N \\Rightarrow \\text{IDF} = \\log(1) = 0$, từ đó tự động bị triệt tiêu trọng số."
      },
      {
        id: "viva-6",
        level: "Trung bình",
        question: "Giải thích vai trò toán học của tham số regularization $\\lambda$ trong Matrix Factorization. Điều gì xảy ra nếu chọn $\\lambda$ quá nhỏ hoặc quá lớn?",
        answer: "Trong hàm mục tiêu $\\sum (r_{ui} - \\mathbf{p}_u^T\\mathbf{q}_i)^2 + \\lambda(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2)$, $\\lambda$ phạt độ lớn chuẩn $L_2$ của vector ẩn để hạn chế mô hình khớp nhiễu trên dữ liệu thưa (giảm phương sai). Nếu $\\lambda$ **quá nhỏ** ($\\to 0$): mô hình dễ **overfitting** (lỗi train rất thấp nhưng test cao). Nếu $\\lambda$ **quá lớn**: ép mọi vector ẩn tiến sát về $0$, gây **underfitting** (mô hình mất khả năng học mẫu sở thích).",
        followUpTip: "Hỏi thêm: 'Em tinh chỉnh $\\lambda$ và số chiều ẩn $K$ bằng cách nào?' -> Grid search / Random search trên tập **Validation** riêng biệt (không bao giờ chỉnh trên tập Test!)."
      },
      {
        id: "viva-7",
        level: "Trung bình",
        question: "Tại sao hệ số tương quan Pearson lại tốt hơn Cosine thuần trong User-based CF, và Adjusted Cosine khác gì Pearson?",
        answer: "Cosine thuần đo góc trực tiếp trên rating gốc nên hai user có gu giống hệt nhau nhưng một người chấm `[4, 5]` còn người kia khó tính chấm `[2, 3]` vẫn bị lệch thang. **Pearson** trừ đi trung bình của từng user $\\bar{r}_a, \\bar{r}_b$ nên chuẩn hóa được độ khó/dễ tính. Trong Item-based CF, nếu trừ trung bình cột item thì chỉ chuẩn hóa mức độ nổi tiếng của item chứ không xử lý độ khó tính của user; do đó **Adjusted Cosine** trừ trung bình theo từng **user** $\\bar{r}_u$ trên tập user đồng đánh giá.",
        followUpTip: "Hỏi thêm: 'Nhược điểm của Pearson khi 2 user chỉ có đúng 2 item chung là gì?' -> Dễ sinh tương đồng ảo $+1.0$ hoặc $-1.0$; khắc phục bằng Significance Weighting $\\frac{\\min(|P|, \\gamma)}{\\gamma}$."
      },
      {
        id: "viva-8",
        level: "Trung bình",
        question: "NeuMF (Neural Collaborative Filtering) khắc phục điểm yếu gì của Matrix Factorization truyền thống?",
        answer: "Matrix Factorization chỉ dùng tích vô hướng tuyến tính $\\mathbf{p}_u^T \\mathbf{q}_i$ để kết hợp vector user và item, nên có giới hạn biểu diễn (ví dụ không thể đồng thời bảo toàn khoảng cách hình học cho mọi bộ ba user có độ tương đồng chéo phức tạp trong không gian số chiều thấp). NeuMF kết hợp song song nhánh **GMF** (học tuyến tính bằng tích từng phần tử) với nhánh **MLP** (học tương tác phi tuyến qua các tầng ẩn có hàm kích hoạt), nhờ đó biểu diễn linh hoạt hơn nhiều.",
        followUpTip: "Hỏi thêm: 'Tại sao trong NeuMF không dùng chung một bảng embedding cho cả GMF và MLP?' -> Vì không gian biểu diễn tối ưu cho tương tác tuyến tính và phi tuyến có thể khác kích thước và phân bố, nên tách riêng $\\mathbf{p}_u^G, \\mathbf{p}_u^M$ cho độ linh hoạt cao nhất."
      },
      {
        id: "viva-9",
        level: "Trung bình",
        question: "Tại sao hệ gợi ý Content-based lại bị hiện tượng Overspecialization (chuyên môn hóa quá mức) và có những cách nào khắc phục?",
        answer: "Vì Content-based chấm điểm item thuần túy dựa trên độ tương đồng với hồ sơ lịch sử của chính user đó, nên nó tạo ra 'bong bóng lọc' (filter bubble) chỉ lặp đi lặp lại các nội dung cùng chủ đề/tác giả mà user đã biết. Cách khắc phục: (1) Đặt ngưỡng trần tương đồng để loại item quá giống hệt; (2) Kết hợp yếu tố ngẫu nhiên có kiểm soát hoặc tối ưu đa dạng (MMR — Maximal Marginal Relevance); (3) **Lai ghép (Hybrid)** với Lọc cộng tác để mang lại yếu tố bất ngờ thú vị (serendipity) từ cộng đồng.",
        followUpTip: "Liên hệ thực tế: TikTok/YouTube đều phải trộn một tỉ lệ nhỏ nội dung khám phá (exploration) ngoài sở thích cũ."
      },
      {
        id: "viva-10",
        level: "Trung bình",
        question: "Giải thích cách tính và ý nghĩa của Lift trong Luật kết hợp. Tại sao một luật có Confidence rất cao (ví dụ 90%) vẫn có thể là một luật vô ích?",
        answer: "$\\text{Lift}(A \\to B) = \\frac{\\text{Confidence}(A \\to B)}{\\text{Support}(B)}$. Nếu mặt hàng vế phải $B$ vốn dĩ quá phổ biến (ví dụ $\\text{Support}(B) = 95\\%$ khách hàng nào vào siêu thị cũng mua túi nilon/nước lọc), thì một luật $A \\to B$ có $\\text{Confidence} = 90\\%$ thực chất lại có $\\text{Lift} = 0.90/0.95 = 0.947 < 1$ — nghĩa là mua $A$ còn làm **giảm** xác suất mua $B$! Vì vậy luôn cần kiểm tra $\\text{Lift} > 1$ để xác nhận tương quan dương thực sự.",
        followUpTip: "Một câu trả lời chuẩn sách giáo khoa khiến giảng viên cực kỳ ấn tượng!"
      },
      {
        id: "viva-11",
        level: "Khó",
        question: "Trong BTL, nếu chia tập Train/Test ngẫu nhiên (Random Split) trên dữ liệu tương tác có mốc thời gian thì gây ra lỗi nghiêm trọng gì? Nên chia thế nào mới chuẩn khoa học?",
        answer: "Random Split gây **rò rỉ dữ liệu tương lai (Future Data Leakage)**: mô hình được huấn luyện trên hành vi tháng 5 để dự đoán ngược hành vi tháng 2 — hoàn toàn phi thực tế và làm phồng ảo chỉ số đánh giá (đặc biệt nghiêm trọng với Session-based và Sequential RecSys). Cách chuẩn khoa học: dùng **Temporal Split** (cắt theo mốc thời gian toàn cục, quá khứ làm train, tương lai làm val/test) hoặc **Leave-One-Out theo thời gian** (tương tác gần nhất của mỗi user làm test, áp chót làm validation).",
        followUpTip: "Hỏi thêm: 'Khi đánh giá Top-K theo Leave-One-Out, em rank trên toàn bộ kho item (full ranking) hay chỉ sample 99 negative items?' -> Full ranking phản ánh trung thực và công bằng hơn, vì sampled metrics có thể làm lệch thứ tự xếp hạng các mô hình."
      },
      {
        id: "viva-12",
        level: "Khó",
        question: "Tại sao LightGCN lại tổng hợp biểu diễn từ tất cả các tầng $k = 0 \\dots K$ bằng tổng trọng số $\\alpha_k$ thay vì chỉ lấy tầng cuối $K$, và điều gì xảy ra nếu xếp quá nhiều tầng ($K$ quá lớn)?",
        answer: "Có 3 lý do cốt lõi: (1) Embedding tầng $0$ ($\\mathbf{e}^{(0)}$) bảo toàn thông tin tự thân của đỉnh (thay thế hiệu quả cho self-connection đã bị bỏ); (2) Mỗi tầng $k$ bắt ngữ nghĩa cộng tác ở bậc khác nhau (tầng 1: láng giềng trực tiếp; tầng 2: user có chung item; tầng 3+: kết nối bậc cao); (3) Nếu tăng $K$ quá lớn (ví dụ $K > 4$) và chỉ lấy tầng cuối, hiện tượng **over-smoothing** xảy ra khiến embedding của mọi nút hội tụ về gần giống nhau, làm mất khả năng phân biệt cá nhân hóa.",
        followUpTip: "Thực nghiệm trong paper LightGCN thường đạt đỉnh tối ưu quanh $K = 2 \\sim 4$ tầng với $\\alpha_k = \\frac{1}{K+1}$."
      },
      {
        id: "viva-13",
        level: "Khó",
        question: "So sánh sâu sự khác biệt giữa BPR (Pairwise) và Binary Cross-Entropy (Pointwise) khi huấn luyện NCF hoặc LightGCN trên dữ liệu Implicit Feedback.",
        answer: "**Pointwise (BCE)** coi mỗi cặp $(u, i)$ độc lập là bài toán phân lớp nhị phân $0/1$: ép điểm của item dương tiến về $1$ và item âm mẫu hóa tiến về $0$. Nhược điểm là không trực tiếp tối ưu thứ tự tương đối giữa item dương và âm. **Pairwise (BPR)** lấy từng bộ ba $(u, i^+, j^-)$ và chỉ yêu cầu chênh lệch $\\hat{r}_{ui} - \\hat{r}_{uj}$ càng dương càng tốt qua $-\\ln\\sigma(\\hat{r}_{ui} - \\hat{r}_{uj})$ — khớp trực tiếp hơn với hàm mục tiêu xếp hạng (tối ưu xấp xỉ AUC) và rất hiệu quả cho bài toán Top-N.",
        followUpTip: "Hỏi thêm: 'Negative sampling chọn ngẫu nhiên đồng đều có nhược điểm gì?' -> Hay lấy trúng các mẫu âm quá dễ (easy negatives) có gradient gần 0; có thể cải thiện bằng Hard Negative Sampling hoặc lấy mẫu theo độ phổ biến."
      },
      {
        id: "viva-14",
        level: "Khó",
        question: "Trong hệ thống thực tế có hàng chục triệu sản phẩm (như Shopee, YouTube), không thể tính điểm NeuMF/Transformer cho mọi cặp (user, item) trong vài mili-giây. Kiến trúc công nghiệp giải quyết độ trễ này thế nào?",
        answer: "Các hệ khuyến nghị công nghiệp dùng kiến trúc **đa tầng dạng phễu (Multi-stage Funnel — biến thể Hybrid Cascade)**: (1) **Retrieval / Candidate Generation** (từ hàng chục triệu lọc xuống vài trăm ứng viên trong $<20$ms bằng Two-Tower / LightGCN embedding kết hợp tìm kiếm lân cận gần đúng **ANN** như FAISS/HNSW); (2) **Ranking / Scoring** (dùng mô hình sâu giàu đặc trưng như DeepFM, NeuMF, DIN chấm điểm chính xác vài trăm ứng viên); (3) **Re-ranking** (lọc quy tắc nghiệp vụ, tối ưu đa dạng, chống trùng lặp và chèn yếu tố mới lạ trước khi hiển thị).",
        followUpTip: "Đây là câu trả lời 'điểm 10' cho thấy bạn hiểu sâu cả lý thuyết Hybrid Cascade trong slide L7 lẫn triển khai hệ thống thực tế."
      }
    ],
    codingProblems: [
      {
        id: "code-1",
        level: "Dễ",
        title: "Cài đặt User-based CF: Pearson Similarity & Dự đoán rating bù lệch trung bình",
        problemStatement: "Viết hàm Python thuần (không cần thư viện ngoài) tính hệ số tương quan Pearson giữa hai người dùng trên tập item chung $P$, và hàm dự đoán rating cho active user bằng công thức Weighted Sum Deviation (dùng Top-$k$ láng giềng có tương quan dương).",
        sampleInput: "ratings = {\n  'Alice': {'I1': 5, 'I2': 3, 'I3': 4, 'I4': 4},\n  'User1': {'I1': 3, 'I2': 1, 'I3': 2, 'I4': 3, 'I5': 3},\n  'User2': {'I1': 4, 'I2': 3, 'I3': 4, 'I4': 3, 'I5': 5},\n  'User3': {'I1': 3, 'I2': 3, 'I3': 1, 'I4': 5, 'I5': 4},\n  'User4': {'I1': 1, 'I2': 5, 'I3': 5, 'I4': 2, 'I5': 1}\n}\npredict_user_cf(ratings, 'Alice', 'I5', k=2)",
        sampleOutput: "sim(Alice, User1) = 0.8528\nsim(Alice, User2) = 0.7071\nsim(Alice, User3) = 0.0000\nsim(Alice, User4) = -0.7921\nPredicted rating(Alice, I5) = 4.8712",
        approach: "1) Tìm giao các khóa item chung $P = I_a \\cap I_b$.\n2) Tính trung bình trên $P$ và tích vô hướng độ lệch chia tích chuẩn Euclid để ra Pearson.\n3) Lọc các láng giềng đã chấm item mục tiêu và có $\\text{sim} > 0$, lấy Top-$k$ và áp dụng công thức $\\bar{r}_a + \\frac{\\sum \\text{sim}(a,b)(r_{b,p}-\\bar{r}_b)}{\\sum |\\text{sim}(a,b)|}$.\nĐộ phức tạp cho một truy vấn dự đoán: $O(|U| \\cdot |I|)$.",
        solutionCode: "import math\n\ndef pearson_sim(u_ratings: dict, v_ratings: dict) -> float:\n    common = set(u_ratings.keys()) & set(v_ratings.keys())\n    if not common:\n        return 0.0\n    mean_u = sum(u_ratings[i] for i in common) / len(common)\n    mean_v = sum(v_ratings[i] for i in common) / len(common)\n    num = sum((u_ratings[i] - mean_u) * (v_ratings[i] - mean_v) for i in common)\n    den_u = math.sqrt(sum((u_ratings[i] - mean_u) ** 2 for i in common))\n    den_v = math.sqrt(sum((v_ratings[i] - mean_v) ** 2 for i in common))\n    if den_u == 0 or den_v == 0:\n        return 0.0\n    return num / (den_u * den_v)\n\ndef predict_user_cf(ratings: dict, target_user: str, target_item: str, k: int = 2) -> float:\n    target_r = ratings[target_user]\n    mean_target = sum(target_r.values()) / len(target_r)\n    neighbors = []\n    for other_u, other_r in ratings.items():\n        if other_u == target_user or target_item not in other_r:\n            continue\n        sim = pearson_sim(target_r, other_r)\n        if sim > 0:\n            mean_other = sum(other_r.values()) / len(other_r)\n            neighbors.append((sim, other_r[target_item] - mean_other))\n    neighbors.sort(key=lambda x: x[0], reverse=True)\n    top_k = neighbors[:k]\n    if not top_k:\n        return mean_target\n    num = sum(sim * dev for sim, dev in top_k)\n    den = sum(abs(sim) for sim, _ in top_k)\n    return mean_target + (num / den)\n",
        edgeCases: [
          "Hai user không có item chung ($|P| = 0$) -> trả về $0.0$.",
          "Một user chấm cùng một số sao cho mọi item chung (phương sai $= 0$, mẫu số $= 0$) -> tránh ZeroDivisionError bằng cách trả về $0.0$.",
          "Không có láng giềng nào dương hoặc chưa ai chấm item mục tiêu -> fallback về $\\bar{r}_a$."
        ]
      },
      {
        id: "code-2",
        level: "Trung bình",
        title: "Hệ gợi ý dựa trên nội dung (Content-based TF-IDF + Cosine Similarity)",
        problemStatement: "Xây dựng hàm Python tính ma trận trọng số TF-IDF (dùng $\\log_2(N / df_t)$ chuẩn bài giảng L4) cho danh sách mô tả item dạng văn bản, tạo vector hồ sơ người dùng từ các item user đã thích và gợi ý Top-K item tương đồng nhất theo Cosine Similarity.",
        sampleInput: "docs = {\n  'D1': 'deep learning graph neural recommender',\n  'D2': 'matrix factorization collaborative filtering recommender',\n  'D3': 'cooking pasta italian recipe',\n  'D4': 'neural network deep recommender system'\n}\nliked = ['D1']\nrecommend_cb(docs, liked, top_k=2)",
        sampleOutput: "[('D4', 0.4215), ('D2', 0.0894)]",
        approach: "1) Tách từ thường hóa (lowercase), đếm tần suất văn bản $df_t$ cho mỗi từ.\n2) Tính vector TF-IDF dạng từ điển thưa (`dict`) cho mỗi tài liệu với $\\text{TF} = f_{t,d}/|d|$ và $\\text{IDF} = \\log_2(N/df_t)$.\n3) Hồ sơ user là trung bình cộng các vector TF-IDF của item đã thích.\n4) Tính Cosine với các item chưa xem và sắp xếp giảm dần.",
        solutionCode: "import math\nfrom collections import Counter\n\ndef build_tfidf(docs: dict) -> dict:\n    N = len(docs)\n    tokenized = {doc_id: text.lower().split() for doc_id, text in docs.items()}\n    df = Counter()\n    for tokens in tokenized.values():\n        for term in set(tokens):\n            df[term] += 1\n    vectors = {}\n    for doc_id, tokens in tokenized.items():\n        tf_counts = Counter(tokens)\n        doc_len = max(len(tokens), 1)\n        vectors[doc_id] = {\n            term: (count / doc_len) * math.log2(N / df[term])\n            for term, count in tf_counts.items()\n        }\n    return vectors\n\ndef cosine_sparse(v1: dict, v2: dict) -> float:\n    common = set(v1.keys()) & set(v2.keys())\n    dot = sum(v1[t] * v2[t] for t in common)\n    n1 = math.sqrt(sum(x * x for x in v1.values()))\n    n2 = math.sqrt(sum(x * x for x in v2.values()))\n    return dot / (n1 * n2) if n1 > 0 and n2 > 0 else 0.0\n\ndef recommend_cb(docs: dict, liked_ids: list, top_k: int = 3) -> list:\n    vecs = build_tfidf(docs)\n    profile = Counter()\n    for lid in liked_ids:\n        for term, w in vecs[lid].items():\n            profile[term] += w / len(liked_ids)\n    scores = [\n        (doc_id, round(cosine_sparse(profile, vec), 4))\n        for doc_id, vec in vecs.items()\n        if doc_id not in liked_ids\n    ]\n    scores.sort(key=lambda x: x[1], reverse=True)\n    return scores[:top_k]\n",
        edgeCases: [
          "Từ xuất hiện ở mọi văn bản ($df_t = N$) cho $\\text{IDF} = 0$, nếu mọi từ đều có IDF $= 0$ thì chuẩn vector bằng $0$ — cần kiểm tra `n1 > 0 and n2 > 0`.",
          "Văn bản rỗng -> dùng `max(len(tokens), 1)` tránh chia cho 0."
        ]
      },
      {
        id: "code-3",
        level: "Dễ",
        title: "Bộ chấm điểm Ranking Evaluator (Precision@K, Recall@K, DCG@K & nDCG@K)",
        problemStatement: "Viết module Python đánh giá chất lượng danh sách xếp hạng Top-K gồm: `precision_at_k`, `recall_at_k`, `dcg_at_k` (hỗ trợ cả hai chế độ gain tuyến tính và gain mũ $2^{\\text{rel}} - 1$) và `ndcg_at_k` — dùng trực tiếp cho phần thực nghiệm BTL.",
        sampleInput: "dcg_at_k([1, 0, 1, 1, 0], k=5, exp_gain=False)  # -> 1.9307\ndcg_at_k([3, 2, 1], k=3, exp_gain=True)        # -> 9.3928\nndcg_at_k([1, 3, 2], k=3, exp_gain=True)       # -> 0.7364",
        sampleOutput: "DCG@5 (binary)  = 1.9307\nDCG@3 (exp)     = 9.3928\nnDCG@3 ([1,3,2])= 0.7364",
        approach: "Duyệt qua $K$ vị trí đầu tiên (đánh chỉ số `idx` từ $1$ đến $K$), tính tử số `gain` và chia cho `math.log2(idx + 1)`. Để tính `IDCG@K`, sắp xếp danh sách độ liên quan giảm dần rồi gọi lại `dcg_at_k`. Độ phức tạp $O(K \\log K)$.",
        solutionCode: "import math\n\ndef precision_recall_at_k(recommended: list, relevant: set, k: int) -> tuple:\n    top_k = recommended[:k]\n    hits = sum(1 for item in top_k if item in relevant)\n    p_at_k = hits / k if k > 0 else 0.0\n    r_at_k = hits / len(relevant) if relevant else 0.0\n    return p_at_k, r_at_k\n\ndef dcg_at_k(relevances: list, k: int, exp_gain: bool = True) -> float:\n    dcg = 0.0\n    for idx, rel in enumerate(relevances[:k], start=1):\n        gain = (2 ** rel - 1) if exp_gain else rel\n        dcg += gain / math.log2(idx + 1)\n    return dcg\n\ndef ndcg_at_k(relevances: list, k: int, exp_gain: bool = True) -> float:\n    dcg = dcg_at_k(relevances, k, exp_gain=exp_gain)\n    ideal = sorted(relevances, reverse=True)\n    idcg = dcg_at_k(ideal, k, exp_gain=exp_gain)\n    return dcg / idcg if idcg > 0 else 0.0\n",
        edgeCases: [
          "Tập relevant rỗng hoặc tất cả phần tử trong danh sách có $\\text{rel} = 0$ ($\\text{IDCG} = 0$) -> trả về `0.0` thay vì chia cho 0.",
          "Danh sách gợi ý trả về ngắn hơn $K$ -> slicing `[:k]` xử lý an toàn mà không báo lỗi chỉ số."
        ]
      }
    ]
  },
  flashcards: [
    {
      id: "fc-1",
      category: "Khái niệm",
      front: "Hai dạng đầu ra chính của Hệ Khuyến Nghị là gì?",
      back: "1) **Numerical Prediction**: dự đoán giá trị số thực $\\hat{r}_{u,i}$ cho 1 cặp user–item. 2) **Top-N Recommendation (Ranking)**: trả về danh sách có thứ tự $N$ items phù hợp nhất."
    },
    {
      id: "fc-2",
      category: "So sánh",
      front: "Explicit Feedback khác Implicit Feedback ở điểm cốt lõi nào?",
      back: "**Explicit**: đánh giá trực tiếp (sao, like/dislike), rõ thích/ghét nhưng rất thưa. **Implicit**: suy ra từ hành vi (click, xem, mua), dồi dào, thường mã hóa $0/1$ và chỉ có phản hồi tích cực (chứa nhiễu)."
    },
    {
      id: "fc-3",
      category: "Khái niệm",
      front: "Cold-start problem xảy ra trong những tình huống nào?",
      back: "Khi có **User mới** (chưa có lịch sử rating), **Item mới** (chưa ai đánh giá), hoặc **Hệ thống mới** chưa có đủ dữ liệu cộng đồng."
    },
    {
      id: "fc-4",
      category: "Khái niệm",
      front: "Lọc cộng tác (Collaborative Filtering) thuần túy chỉ cần dữ liệu đầu vào nào?",
      back: "Chỉ duy nhất **ma trận đánh giá / tương tác User-Item** — không cần mô tả nội dung item hay thông tin nhân khẩu học của user."
    },
    {
      id: "fc-5",
      category: "Công thức",
      front: "Hệ số tương quan Pearson giữa 2 user được tính trên tập item nào?",
      back: "Tính trên tập **item chung** $P = I_a \\cap I_b$ mà cả 2 user đều đã đánh giá: $\\text{sim}(a,b) = \\frac{\\sum_{p \\in P}(r_{a,p}-\\bar{r}_a)(r_{b,p}-\\bar{r}_b)}{\\sqrt{\\sum (r_{a,p}-\\bar{r}_a)^2}\\sqrt{\\sum (r_{b,p}-\\bar{r}_b)^2}}$."
    },
    {
      id: "fc-6",
      category: "Công thức",
      front: "Công thức dự đoán rating chuẩn của User-based CF là gì?",
      back: "$\\text{pred}(a, p) = \\bar{r}_a + \\frac{\\sum_{b \\in N} \\text{sim}(a,b)(r_{b,p} - \\bar{r}_b)}{\\sum_{b \\in N} |\\text{sim}(a,b)|}$ (trung bình của user $a$ cộng tổng trọng số độ lệch của láng giềng)."
    },
    {
      id: "fc-7",
      category: "So sánh",
      front: "Tại sao Item-based CF lại dùng Adjusted Cosine thay vì Cosine thuần?",
      back: "Vì Cosine thuần không xử lý khác biệt thang chấm (dễ tính vs khó tính) giữa các người dùng. **Adjusted Cosine** trừ đi trung bình **của từng user $\\bar{r}_u$** trên tập user cùng đánh giá cả 2 item."
    },
    {
      id: "fc-8",
      category: "So sánh",
      front: "Ưu điểm quan trọng nhất của Item-based CF so với User-based CF ở quy mô lớn là gì?",
      back: "Quan hệ tương đồng giữa các item **ổn định hơn** và **mở rộng tốt hơn** khi lượng user cực lớn (có thể tiền tính toán ma trận item-item offline)."
    },
    {
      id: "fc-9",
      category: "Công thức",
      front: "Công thức dự đoán rating và hàm mục tiêu có Regularization của Matrix Factorization?",
      back: "$\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i$; hàm mục tiêu $\\min \\sum_{(u,i) \\in \\mathcal{K}} (r_{ui} - \\mathbf{p}_u^T \\mathbf{q}_i)^2 + \\lambda(\\|\\mathbf{p}_u\\|^2 + \\|\\mathbf{q}_i\\|^2)$."
    },
    {
      id: "fc-10",
      category: "Khái niệm",
      front: "Tham số điều chuẩn (Regularization) $\\lambda$ trong Matrix Factorization có tác dụng gì?",
      back: "**Ngăn chặn overfitting** và kiểm soát độ lớn của các vector nhân tố ẩn trên dữ liệu thưa."
    },
    {
      id: "fc-11",
      category: "Công thức",
      front: "Quy tắc cập nhật 1 bước SGD trong Matrix Factorization (Slide L2)?",
      back: "$e_{ui} = r_{ui} - \\mathbf{p}_u^T\\mathbf{q}_i$; $\\mathbf{p}_u \\leftarrow \\mathbf{p}_u + \\gamma(e_{ui}\\mathbf{q}_i - \\lambda\\mathbf{p}_u)$; $\\mathbf{q}_i \\leftarrow \\mathbf{q}_i + \\gamma(e_{ui}\\mathbf{p}_u - \\lambda\\mathbf{q}_i)$."
    },
    {
      id: "fc-12",
      category: "Khái niệm",
      front: "Cơ chế 'Feature-as-Label' trong Lọc cộng tác nâng cao (L3.1) nghĩa là gì?",
      back: "Mỗi user là một data instance, các item là features, và **bất kỳ item nào bị thiếu rating đều có thể đóng vai trò là nhãn (label)** cần dự đoán (không cố định 1 cột nhãn)."
    },
    {
      id: "fc-13",
      category: "Thuật toán",
      front: "Khi áp dụng Decision Tree hoặc ANN cho lọc cộng tác theo hướng Feature-as-Label, cần xây dựng bao nhiêu bộ phân loại?",
      back: "Cần xây dựng số bộ phân loại **bằng số lượng items ($M$)**, vì mỗi item đều có thể trở thành nhãn cần dự đoán."
    },
    {
      id: "fc-14",
      category: "Thuật toán",
      front: "Giả thiết độc lập có điều kiện trong Naïve Bayes CF giúp ích gì cho việc tính Likelihood?",
      back: "Biến xác suất đồng thời phức tạp thành **tích các xác suất thành phần**: $P(I_u \\mid r_{uj}=v_s) = \\prod_{k \\in I_u} P(r_{uk} \\mid r_{uj}=v_s)$."
    },
    {
      id: "fc-15",
      category: "Khái niệm",
      front: "Deep Matrix Factorization (Deep MF) cải tiến điểm gì so với MF truyền thống?",
      back: "Dùng **mạng nơ-ron sâu (MLP)** trên vector hàng (user) và vector cột (item) để học biểu diễn ẩn (latent representations) giàu ngữ nghĩa hơn phân rã tuyến tính thuần túy."
    },
    {
      id: "fc-16",
      category: "Thuật toán",
      front: "Neural Collaborative Filtering (NeuMF) kết hợp hai nhánh kiến trúc nào?",
      back: "Kết hợp nhánh **GMF** (Generalized Matrix Factorization — tích từng phần tử tuyến tính $\\mathbf{p}_u^G \\odot \\mathbf{q}_i^G$) và nhánh **MLP** (mạng nơ-ron đa tầng học tương tác phi tuyến)."
    },
    {
      id: "fc-17",
      category: "Khái niệm",
      front: "LightGCN biểu diễn dữ liệu tương tác dưới cấu trúc nào và bắt được thông tin gì?",
      back: "Biểu diễn thành **đồ thị hai phía User-Item (Bipartite Graph)** và lan truyền qua $L$ tầng để nắm bắt **kết nối bậc cao (high-order connectivity / multi-hop)**."
    },
    {
      id: "fc-18",
      category: "Thuật toán",
      front: "Nêu chính xác 3 lược giản của LightGCN so với GCN gốc (Slide L3.2)!",
      back: "1) **Loại bỏ ma trận biến đổi đặc trưng $W$**; 2) **Loại bỏ hàm kích hoạt phi tuyến**; 3) **Loại bỏ tự kết nối (self-connection)** của đỉnh tới chính nó."
    },
    {
      id: "fc-19",
      category: "Công thức",
      front: "Trong Weighted Matrix Factorization (WMF — Hu et al., 2008), biến sở thích $p_{ui}$ và độ tin cậy $c_{ui}$ được định nghĩa thế nào?",
      back: "$p_{ui} = 1$ nếu $r_{ui} > 0$, ngược lại $0$; độ tin cậy $c_{ui} = 1 + \\alpha r_{ui}$ tăng theo cường độ tương tác tiềm ẩn $r_{ui}$."
    },
    {
      id: "fc-20",
      category: "Thuật toán",
      front: "Bayesian Personalized Ranking (BPR) khác MF truyền thống ở điểm cốt lõi nào?",
      back: "MF truyền thống tối ưu pointwise (dự đoán điểm từng ô), còn BPR tối ưu **theo cặp (pairwise)** thứ tự $i >_u j$ (item đã quan sát $i$ được xếp cao hơn item chưa quan sát $j$) qua hàm sigmoid."
    },
    {
      id: "fc-21",
      category: "So sánh",
      front: "Phân biệt nhanh Co-rating, NMTR và ITE trong kết hợp Implicit + Explicit feedback (L3.2)?",
      back: "**Co-rating**: tối ưu chung 2 ma trận với trọng số $\\eta$. **NMTR**: học đa nhiệm chuỗi $R$ hành vi có thứ tự phụ thuộc nhau. **ITE**: lấy tầng cuối nhánh Implicit ($\\phi_I$) đưa sang nhánh Explicit ($\\phi_{\\text{ITE}}$)."
    },
    {
      id: "fc-22",
      category: "Công thức",
      front: "Trong TF-IDF, thành phần $\\text{TF}(i, j)$, $N$ và điều kiện để $\\text{IDF}$ tăng cao là gì?",
      back: "$\\text{TF}(i, j)$ là tần suất từ $i$ trong văn bản $j$; $N$ là tổng số văn bản trong kho; $\\text{IDF}(i) = \\log(N/n_i)$ tăng cao khi từ khóa **hiếm gặp** ($n_i$ nhỏ)."
    },
    {
      id: "fc-23",
      category: "Công thức",
      front: "Công thức cập nhật truy vấn / hồ sơ người dùng Rocchio (Slide L4)?",
      back: "$Q_{i+1} = \\alpha Q_i + \\beta\\left(\\frac{1}{|D^+|}\\sum_{d^+ \\in D^+} d^+\\right) - \\gamma\\left(\\frac{1}{|D^-|}\\sum_{d^- \\in D^-} d^-\\right)$ (kéo về tâm cụm thích $D^+$, đẩy xa tâm không thích $D^-$)."
    },
    {
      id: "fc-24",
      category: "Khái niệm",
      front: "Hiện tượng 'Chuyên môn hóa quá mức' (Overspecialization) là nhược điểm đặc trưng của họ thuật toán nào?",
      back: "Là hạn chế lớn nhất của **Content-based Filtering**: hệ thống chỉ gợi ý các mục quá giống với lịch sử cũ, thiếu đa dạng và bất ngờ thú vị (serendipity)."
    },
    {
      id: "fc-25",
      category: "Khái niệm",
      front: "Khi nào nên dùng Hệ gợi ý dựa trên tri thức (Knowledge-based) thay vì CF hay CB?",
      back: "Khi sản phẩm có giá trị cao, ít mua lặp nên **rất ít rating** (nhà, ô tô, máy ảnh, tài chính), đánh giá cũ lỗi thời, và khách hàng muốn **nêu rõ yêu cầu ràng buộc tường minh**."
    },
    {
      id: "fc-26",
      category: "Thuật toán",
      front: "Trong Constraint-based RecSys (L5), hệ thống xử lý thế nào khi 'No solution could be found'?",
      back: "Tìm các **tập xung đột (Conflict Sets $CS_i$)** $\\to$ sinh các **chẩn đoán ($d_i$)** (tập tối tiểu cần nới lỏng) $\\to$ thực hiện **phục hồi (Repair)** bằng $\\pi[\\text{attr}(d)]\\sigma[REQ-d](P)$."
    },
    {
      id: "fc-27",
      category: "So sánh",
      front: "Phân biệt MIB và LIB trong Case-based Recommendation (Slide L5)?",
      back: "**MIB (More-Is-Better)**: thuộc tính càng lớn càng tốt (mpix, chất lượng) $\\to \\frac{\\phi-\\min}{\\max-\\min}$. **LIB (Less-Is-Better)**: thuộc tính càng nhỏ càng tốt (giá tiền) $\\to \\frac{\\max-\\phi}{\\max-\\min}$."
    },
    {
      id: "fc-28",
      category: "Thuật toán",
      front: "Dynamic Critiquing (Algorithm 4.4 — Slide L5) sử dụng thuật toán khai phá dữ liệu nào để sinh compound critiques?",
      back: "Sử dụng giải thuật **Apriori** trên các mẫu phê bình (Critique Patterns) với ngưỡng $\\sigma_{\\min}$ để tìm Top-$k$ phê bình tổ hợp (compound critiques) xuất hiện thường xuyên nhất."
    },
    {
      id: "fc-29",
      category: "Khái niệm",
      front: "Hai hoàn cảnh chính cần dùng Gợi ý dựa trên phiên (Session-based Recommendation)?",
      back: "1) Hệ thống **khó định danh user** (người dùng ẩn danh không đăng nhập). 2) Ưu tiên mô hình hóa **sở thích ngắn hạn** trong phiên làm việc hiện tại."
    },
    {
      id: "fc-30",
      category: "Công thức",
      front: "Ý nghĩa của hệ số $\\alpha$ trong công thức tương đồng phiên $\\text{Sim}(u,v) = \\frac{\\text{freq}(uv)}{\\text{freq}(u)^\\alpha \\cdot \\text{freq}(v)}$?",
      back: "Hệ số $\\alpha$ dùng để **phạt mức độ phổ biến của item đích $u$**, tránh việc hệ thống luôn chỉ gợi ý những mặt hàng quá đại trà."
    },
    {
      id: "fc-31",
      category: "Công thức",
      front: "Điều kiện để một luật kết hợp $X \\to Y$ hợp lệ và ý nghĩa của $\\text{Lift} > 1$?",
      back: "Hợp lệ khi $\\text{Support} \\ge \\text{minsup}$ **và** $\\text{Confidence} \\ge \\text{minconf}$. $\\text{Lift} = \\frac{\\text{Conf}(X \\to Y)}{\\text{Support}(Y)} > 1$ nghĩa là tương quan dương (luật tốt, tốt hơn ngẫu nhiên)."
    },
    {
      id: "fc-32",
      category: "Thuật toán",
      front: "Nguyên lý cắt tỉa (Anti-monotone) của giải thuật Apriori là gì?",
      back: "$\\forall X \\subseteq Y \\Rightarrow s(X) \\ge s(Y)$. Nếu một tập mục là **không thường xuyên**, thì **mọi tập cha (superset)** của nó chắc chắn cũng không thường xuyên và được loại bỏ ngay."
    },
    {
      id: "fc-33",
      category: "Thuật toán",
      front: "Nêu vai trò của 3 cổng trong LSTM (Slide L6.2) khi mô hình hóa chuỗi phiên dài!",
      back: "1) **Forget gate ($f_t$)**: quyết định quên bao nhiêu thông tin cũ trong $C_{t-1}$. 2) **Input gate ($i_t$)**: lưu bao nhiêu thông tin mới vào Memory Cell $C_t$. 3) **Output gate ($o_t$)**: trích xuất thông tin từ $C_t$ ra $h_t$ — giúp giảm vanishing/exploding gradient."
    },
    {
      id: "fc-34",
      category: "So sánh",
      front: "SASRec khác BERT4Rec như thế nào trong gợi ý tuần tự dựa trên Transformer?",
      back: "**SASRec** dùng Self-Attention **1 chiều (nhân quả trái $\\to$ phải)** để dự đoán item tiếp theo; **BERT4Rec** dùng Self-Attention **2 chiều** theo nhiệm vụ che khuyết (`[MASK]` — Cloze task)."
    },
    {
      id: "fc-35",
      category: "Khái niệm",
      front: "Liệt kê đủ 3 nhóm thiết kế Hybrid và 7 chiến lược Burke tương ứng (Slide L7)!",
      back: "**Lai khối (2)**: Feature Combination, Feature Augmentation. **Lai song song (3)**: Weighted, Switching, Mixed. **Lai đường ống (2)**: Cascade, Meta-level."
    },
    {
      id: "fc-36",
      category: "So sánh",
      front: "Điểm khác biệt quan trọng giữa Cascade Hybrid và Weighted Hybrid là gì?",
      back: "**Weighted** chạy song song và cộng điểm có trọng số mọi bộ; **Cascade** chạy nối tiếp dạng thác nước — bộ trước gán $0$ (loại bỏ) thì bộ sau **không thể thêm lại** item đó, chỉ xếp hạng lại tập sống sót."
    },
    {
      id: "fc-37",
      category: "Công thức",
      front: "Phân biệt mẫu số của Precision@K và Recall@K?",
      back: "$\\text{Precision}@K = \\frac{TP}{K}$ (chia cho **số item gợi ý $K$**); $\\text{Recall}@K = \\frac{TP}{|\\text{Rel}|}$ (chia cho **tổng số item đúng thực tế** của user)."
    },
    {
      id: "fc-38",
      category: "Công thức",
      front: "nDCG@K đo lường điều gì và tại sao vượt trội hơn Precision@K?",
      back: "nDCG@K đo cả **mức độ liên quan thực tế** (có thể đa bậc) lẫn **vị trí xếp hạng** nhờ hệ số chiết khấu $\\frac{1}{\\log_2(i+1)}$ rồi chuẩn hóa chia cho IDCG về $[0,1]$, trong khi Precision@K bỏ qua thứ tự trong Top-K."
    }
  ]
};
