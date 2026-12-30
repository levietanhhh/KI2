window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["bigdata"] = {
  id: "bigdata",
  code: "",
  name: "Khai phá dữ liệu lớn",
  shortName: "Dữ liệu lớn (MMDS)",
  englishName: "Mining of Massive Datasets (MMDS)",
  instructor: "Giáo trình Stanford MMDS — Jure Leskovec, Anand Rajaraman, Jeffrey D. Ullman (ấn bản v3, 13 chương)",
  accent: "#d97706",
  accentSoft: "rgba(217, 119, 6, 0.10)",
  icon: "database",
  folderPath: "../Khai phá dữ liệu lớn",
  description: "Hệ thống thuật toán và kiến trúc phân tán xử lý dữ liệu quy mô cực lớn (Big Data): MapReduce/Spark, LSH, khai phá luồng dữ liệu, PageRank/HITS, luật kết hợp, phân cụm ngoài RAM, quảng cáo trực tuyến, hệ khuyến nghị, đồ thị mạng xã hội, giảm chiều SVD/CUR, học máy quy mô lớn và học sâu.",
  sourceFiles: [
    { label: "Ch01 — Slide: Giới thiệu Data Mining (ch01-intro.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 1/ch01-intro.pdf", type: "pdf" },
    { label: "Ch01 — Sách: Data Mining (ch1n.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 1/ch1n.pdf", type: "pdf" },
    { label: "Ch02 — Slide: MapReduce & Spark (ch02-mapreduce.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 2/ch02-mapreduce.pdf", type: "pdf" },
    { label: "Ch02 — Sách: MapReduce & New Software Stack (ch2n.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 2/ch2n.pdf", type: "pdf" },
    { label: "Ch03 — Slide: Finding Similar Items & LSH (ch03-lsh.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 3/ch03-lsh.pdf", type: "pdf" },
    { label: "Ch03 — Sách: Finding Similar Items (ch3n.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 3/ch3n.pdf", type: "pdf" },
    { label: "Ch04 — Slide 1: Mining Data Streams (ch04-streams1.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 4/ch04-streams1.pdf", type: "pdf" },
    { label: "Ch04 — Slide 2: Stream Moments & Windows (ch04-streams2.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 4/ch04-streams2.pdf", type: "pdf" },
    { label: "Ch04 — Sách: Mining Data Streams (ch4.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 4/ch4.pdf", type: "pdf" },
    { label: "Ch05 — Slide 1: Link Analysis — PageRank (ch05-linkanalysis1.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 5/ch05-linkanalysis1.pdf", type: "pdf" },
    { label: "Ch05 — Slide 2: Topic PageRank, Spam & HITS (ch05-linkanalysis2.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 5/ch05-linkanalysis2.pdf", type: "pdf" },
    { label: "Ch05 — Sách: Link Analysis (ch5.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 5/ch5.pdf", type: "pdf" },
    { label: "Ch06 — Slide: Frequent Itemsets & Association Rules (ch06-assocrules.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 6/ch06-assocrules.pdf", type: "pdf" },
    { label: "Ch06 — Sách: Frequent Itemsets (ch6.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 6/ch6.pdf", type: "pdf" },
    { label: "Ch07 — Slide: Clustering (ch07-clustering.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 7/ch07-clustering.pdf", type: "pdf" },
    { label: "Ch07 — Sách: Clustering (ch7.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 7/ch7.pdf", type: "pdf" },
    { label: "Ch08 — Slide: Advertising on the Web (ch08-advertising.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 8/ch08-advertising.pdf", type: "pdf" },
    { label: "Ch08 — Sách: Advertising on the Web (ch8.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 8/ch8.pdf", type: "pdf" },
    { label: "Ch09 — Slide 1: Recommender Systems — CB & CF (ch09-recsys1.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 9/ch09-recsys1.pdf", type: "pdf" },
    { label: "Ch09 — Slide 2: Latent Factors & Netflix Prize (ch09-recsys2.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 9/ch09-recsys2.pdf", type: "pdf" },
    { label: "Ch09 — Sách: Recommendation Systems (ch9.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 9/ch9.pdf", type: "pdf" },
    { label: "Ch10 — Slide 1: Social Graphs — GN & Spectral (ch10-graphs1.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 10/ch10-graphs1.pdf", type: "pdf" },
    { label: "Ch10 — Slide 2: Overlapping Communities — AGM & BigCLAM (ch10-graphs2.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 10/ch10-graphs2.pdf", type: "pdf" },
    { label: "Ch10 — Sách: Mining Social-Network Graphs (ch10n.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 10/ch10n.pdf", type: "pdf" },
    { label: "Ch11 — Slide: Dimensionality Reduction — SVD & CUR (ch11-dimred.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 11/ch11-dimred.pdf", type: "pdf" },
    { label: "Ch11 — Sách: Dimensionality Reduction (ch11.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 11/ch11.pdf", type: "pdf" },
    { label: "Ch12 — Slide 1: Large-Scale ML — SVM & SGD (ch12-ml1.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 12/ch12-ml1.pdf", type: "pdf" },
    { label: "Ch12 — Slide 2: Decision Trees & k-NN (ch12-ml2.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 12/ch12-ml2.pdf", type: "pdf" },
    { label: "Ch12 — Sách: Large-Scale Machine Learning (ch12n.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 12/ch12n.pdf", type: "pdf" },
    { label: "Ch13 — Sách: Neural Nets and Deep Learning (ch13.pdf)", path: "../Khai phá dữ liệu lớn/Chapter 13/ch13.pdf", type: "pdf" }
  ],
  examProfile: {
    assessmentBreakdown: [
      { component: "Nguồn học liệu trong thư mục", weight: "13 chương MMDS", note: "Thư mục môn học chứa trọn bộ slide bài giảng và sách giáo trình gốc Stanford MMDS (Leskovec, Rajaraman, Ullman — ấn bản v3 từ Chương 1 đến Chương 13), chưa kèm slide phân bổ tỷ trọng điểm riêng của lớp PTIT." },
      { component: "Trụ cột 1 — Lý thuyết thuật toán Big Data", weight: "Trọng tâm", note: "Hiểu bản chất đánh đổi RAM / Disk I/O / Communication Cost, giả định toán học và ưu nhược điểm từng họ thuật toán." },
      { component: "Trụ cột 2 — Bài tập tính tay từng bước", weight: "Trọng tâm", note: "MapReduce, MinHash/LSH, Bloom/FM/AMS/DGIM, PageRank/HITS, A-Priori/PCY, BFR/Mahalanobis, BALANCE, UV-Decomposition, Girvan-Newman/Laplacian, SVD/CUR/SVM." },
      { component: "Trụ cột 3 — Trắc nghiệm & Vấn đáp", weight: "Trọng tâm", note: "Câu hỏi nhận diện nhanh công thức, độ phức tạp, bẫy sai số (false positive vs false negative) và bảo vệ bài tập lớn/PySpark." }
    ],
    finalExamFormat: "Tự luận tính tay + Lý thuyết thuật toán / Trắc nghiệm hiểu bản chất (slide gốc Stanford MMDS không nêu cấu trúc đề riêng của lớp)",
    duration: "Chưa ghi trong slide (thường 75–90 phút theo chuẩn học phần đại học)",
    examPlatform: "",
    structure: "Vì thư mục tài liệu là bộ giáo trình chuẩn Stanford MMDS (13 chương, gồm cả Chương 13: Neural Nets and Deep Learning ở bản v3), bộ ôn tập này bao phủ cân bằng 4 mũi nhọn: (1) Lý thuyết cốt lõi 13 chương, (2) 10 sổ tay giải bài tập tính tay chi tiết, (3) 25 câu trắc nghiệm + 18 câu tự luận + 15 câu vấn đáp, và (4) 4 mẫu cài đặt Python/MapReduce chuẩn.",
    keyRules: [
      "Tài liệu gốc không đính kèm đề cương tỷ trọng điểm riêng; sinh viên cần đối chiếu thêm thông báo của giảng viên bộ môn về phạm vi chương thi (thường Chương 2–11 là lõi Big Data, Chương 12–13 là ML & Deep Learning quy mô lớn).",
      "Mọi bài toán MMDS đều xoay quanh một nút cổ chai tài nguyên: băng thông mạng (MapReduce), bộ nhớ chính RAM (Streams, A-Priori/PCY, BFR), số lượt đọc đĩa (Disk Passes) hoặc độ phức tạp cặp O(N^2) (LSH).",
      "Trong bài tập tính tay, luôn viết rõ công thức trước khi thay số, giữ phân số tối giản (PageRank, MinHash, Girvan-Newman) hoặc làm tròn 3–4 chữ số thập phân nhất quán."
    ],
    studyStrategy: [
      "Giai đoạn 1 (Nền tảng 4 chương xương sống): Nắm chắc Chương 2 (MapReduce), Chương 3 (MinHash & LSH), Chương 4 (Streams: Bloom/FM/AMS/DGIM) và Chương 5 (PageRank/HITS) — chiếm tỷ trọng câu hỏi tính tay cao nhất trong các đề MMDS.",
      "Giai đoạn 2 (Thuật toán khai phá & Đồ thị): Luyện thành thạo Chương 6 (A-Priori, PCY, SON, Toivonen), Chương 7 (BFR & Mahalanobis, CURE), Chương 8 (Online Matching & BALANCE) và Chương 10 (Girvan-Newman, Laplacian/Fiedler, AGM/BigCLAM).",
      "Giai đoạn 3 (Ma trận, ML & Deep Learning): Ôn Chương 9 (UV-Decomposition cập nhật u_rs, v_rs), Chương 11 (SVD bảo toàn năng lượng & CUR giữ tính thưa), Chương 12 (Perceptron, SVM Hinge Loss + SGD, Decision Tree GINI/Entropy) và Chương 13 (Backprop, CNN, RNN/LSTM, Regularization).",
      "Giai đoạn 4 (Tổng duyệt): Học thuộc Bảng chọn thuật toán & Cheat Sheet 1 trang, làm 25 câu MCQ + 40 Flashcards để loại bỏ hoàn toàn các bẫy công thức."
    ]
  },
  theoryChapters: [
    {
      id: "ch1",
      number: "Chương 1",
      title: "Tổng quan Khai phá dữ liệu lớn (Data Mining)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 1/ch01-intro.pdf",
      sourceLabel: "ch01-intro.pdf & ch1n.pdf",
      overview: "Định nghĩa khai phá dữ liệu lớn dưới góc nhìn mô hình thống kê và thuật toán tính toán, giới hạn thống kê qua Nguyên lý Bonferroni, và các công cụ toán học nền tảng (TF.IDF, hàm băm, đĩa cứng, hằng số e và quy luật lũy thừa).",
      keyPoints: [
        {
          id: "ch1-1",
          title: "1.1 Bản chất Khai phá dữ liệu (Modeling: Statistical vs Computational)",
          blocks: [
            {
              type: "definition",
              term: "Khai phá dữ liệu lớn (Mining of Massive Datasets)",
              content: "Là việc sử dụng phần cứng mạnh, hệ thống lập trình phân tán và các thuật toán hiệu quả để trích xuất **mô hình (model)** hoặc **tóm tắt xấp xỉ (summarization)** và **đặc trưng nổi bật (feature extraction)** từ tập dữ liệu khổng lồ vượt quá bộ nhớ chính."
            },
            {
              type: "table",
              caption: "So sánh các góc nhìn về Khai phá dữ liệu",
              headers: ["Góc nhìn", "Trọng tâm", "Ví dụ tiêu biểu trong MMDS"],
              rows: [
                ["Thống kê (Statistical Modeling)", "Giả định dữ liệu sinh ra từ phân phối xác suất ẩn, ước lượng tham số.", "Phân phối chuẩn Gaussian, MLE cho đồ thị mạng xã hội (AGM)."],
                ["Học máy (Machine Learning)", "Dùng tập huấn luyện xây bộ phân lớp/dự đoán khi khó mô tả luật bằng tay.", "Netflix Prize, SVM, Decision Forests, Neural Nets (nhưng mô hình sâu khó giải thích)."],
                ["Khoa học máy tính (Computational)", "Xem mô hình như kết quả thuật toán tóm tắt xấp xỉ hoặc trích xuất đặc trưng.", "PageRank (tóm tắt đồ thị Web), Clustering (John Snow 1854), Frequent Itemsets, LSH."]
              ]
            }
          ]
        },
        {
          id: "ch1-2",
          title: "1.2 Giới hạn thống kê — Nguyên lý Bonferroni (Bonferroni's Principle)",
          blocks: [
            {
              type: "definition",
              term: "Nguyên lý Bonferroni (Bonferroni's Principle)",
              content: "Nếu ta tìm kiếm các mẫu/sự kiện trong một tập dữ liệu khổng lồ, số lượng sự kiện xuất hiện **chỉ do ngẫu nhiên thuần túy** tăng rất nhanh theo kích thước dữ liệu. Nếu kỳ vọng số lượng trường hợp giả (bogus / statistical artifacts) lớn hơn nhiều so với số trường hợp thật cần tìm, hầu hết phát hiện sẽ là nhiễu."
            },
            {
              type: "callout",
              variant: "exam",
              title: "Ví dụ kinh điển: Bài toán khách sạn (Total Information Awareness — TIA)",
              content: "Giả sử có $10^9$ người, mỗi người ở khách sạn xác suất $0.01$/ngày, có $10^5$ khách sạn (mỗi nơi chứa 100 người), theo dõi $1000$ ngày. Tìm cặp người ở cùng khách sạn vào 2 ngày khác nhau:\n- Xác suất 2 người bất kỳ ở cùng khách sạn trong 1 ngày cụ thể: $(0.01)^2 / 10^5 = 10^{-9}$.\n- Xác suất trong 2 ngày cụ thể: $(10^{-9})^2 = 10^{-18}$.\n- Số cặp người $\\binom{10^9}{2} \\approx 5 \\times 10^{17}$; số cặp ngày $\\binom{1000}{2} \\approx 5 \\times 10^5$.\n- Kỳ vọng số sự kiện ngẫu nhiên: $5\\times 10^{17} \\times 5\\times 10^5 \\times 10^{-18} = 250{,}000$ cặp giả! Nếu chỉ có 10 cặp tội phạm thật thì gần như toàn bộ báo động đều là vô tội."
            }
          ]
        },
        {
          id: "ch1-3",
          title: "1.3 Các công cụ nền tảng: TF.IDF, Hàm băm, Bộ nhớ ngoài, Hằng số e & Power Laws",
          blocks: [
            {
              type: "formula",
              title: "Trọng số TF.IDF chuẩn trong MMDS",
              latex: "\\text{TF}_{ij} = \\frac{f_{ij}}{\\max_k f_{kj}}, \\quad \\text{IDF}_i = \\log_2\\!\\left(\\frac{N}{n_i}\\right), \\quad \\text{TF.IDF}_{ij} = \\text{TF}_{ij} \\times \\text{IDF}_i",
              legend: [
                "$f_{ij}$: số lần xuất hiện của từ $i$ trong tài liệu $j$ (chuẩn hóa theo từ xuất hiện nhiều nhất $\\max_k f_{kj}$ trong tài liệu $j$).",
                "$N$: tổng số tài liệu trong kho; $n_i$: số tài liệu có chứa từ $i$.",
                "Từ đặc trưng cho chủ đề có tần suất cao trong vài tài liệu nhưng xuất hiện ít trong toàn bộ kho (khác stop words và khác từ hiếm xuất hiện rời rạc)."
              ]
            },
            {
              type: "formula",
              title: "Xấp xỉ hằng số e và Quy luật lũy thừa (Power Laws)",
              latex: "(1 + a)^b \\approx e^{ab}, \\quad (1 - a)^b \\approx e^{-ab} \\;(|a| \\ll 1); \\qquad y = c \\cdot x^{a} \\iff \\log y = b + a \\log x",
              legend: [
                "Xấp xỉ $(1 - 1/x)^x \\to e^{-1} \\approx 0.3679$ dùng liên tục trong Bloom Filter, LSH và Flajolet-Martin.",
                "Power Laws (Zipf's Law, hiệu ứng Matthew — 'người giàu càng giàu'): bậc vào trang Web ($a \\approx -2.1$), doanh số sách Amazon (Long Tail), tần suất từ vựng."
              ]
            },
            {
              type: "bullets",
              title: "Lưu ý kiến trúc phần cứng & Hàm băm",
              items: [
                "**Hàm băm (Hash Functions)**: $h(x) = x \\bmod B$ nên chọn số bucket $B$ là **số nguyên tố** để tránh ước chung với khóa (tránh dồn vào một số bucket như khóa chẵn với $B=10$).",
                "**Bộ nhớ ngoài (Secondary Storage / Disk)**: Truy cập block đĩa (64 KB) mất ~10 ms — chậm hơn truy cập RAM tới **$10^5$ lần**! Băng thông đọc tuần tự tối đa ~100 MB/s. Do đó mọi thuật toán Big Data đều tối ưu giảm số lượt đọc đĩa (passes) và tránh tráo trang (thrashing)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch2",
      number: "Chương 2",
      title: "MapReduce và Kiến trúc phần mềm mới (MapReduce & Spark)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 2/ch02-mapreduce.pdf",
      sourceLabel: "ch02-mapreduce.pdf & ch2n.pdf",
      overview: "Hệ thống tệp phân tán DFS (GFS/HDFS), mô hình tính toán chịu lỗi MapReduce, các thuật toán ma trận và đại số quan hệ, mở rộng sang Spark/TensorFlow/Pregel, mô hình chi phí truyền thông và lý thuyết độ phức tạp (Reducer Size vs Replication Rate).",
      keyPoints: [
        {
          id: "ch2-1",
          title: "2.1 Cụm máy tính & Hệ thống tệp phân tán (DFS: GFS / HDFS)",
          blocks: [
            {
              type: "diagram",
              title: "Kiến trúc cụm máy tính & Luồng xử lý MapReduce",
              content: "[Input File trên DFS: chia thành các Chunk 64MB, nhân bản 3x khác Rack]\n          │\n          ▼\n  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐\n  │  Map Task 1  │   │  Map Task 2  │   │  Map Task m  │  (chạy gần dữ liệu)\n  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘\n         │ (Combiner tùy chọn: kết hợp & giao hoán)\n         ▼\n  ══════════════ Shuffle / Group by Key (hash(k) mod r) ══════════════\n         │                                             │\n         ▼                                             ▼\n  ┌──────────────┐                             ┌──────────────┐\n  │ Reduce Task 1│  (k, [v1, v2, ...])         │ Reduce Task r│\n  └──────┬───────┘                             └──────┬───────┘\n         └──────────────────────┬─────────────────────┘\n                                ▼\n                    [Output File ghi lên DFS]"
            },
            {
              type: "bullets",
              title: "Đặc điểm DFS & Cơ chế chịu lỗi MapReduce",
              items: [
                "**DFS (GFS / HDFS / Colossus)**: Phù hợp tệp cực lớn (TB), hiếm khi cập nhật tại chỗ (chỉ đọc và append). Tệp chia thành **chunk 64 MB**, nhân bản mặc định **3 bản trên các rack khác nhau** để chống lỗi cả node lẫn lỗi switch rack; quản lý vị trí bởi **Master Node / NameNode** (cũng được nhân bản).",
                "**Blocking Property (Tính chất chặn)**: Mỗi tác vụ Map/Reduce chỉ phát đầu ra khi đã hoàn thành trọn vẹn → cho phép Master khởi chạy lại (restart) tác vụ hỏng mà không gây trùng lặp dữ liệu.",
                "**Xử lý lỗi (Node Failures)**: Nếu **Map worker** hỏng → phải chạy lại **cả các Map task đã hoàn thành** trên worker đó (vì tệp trung gian lưu trên đĩa cục bộ của nó đã mất). Nếu **Reduce worker** hỏng → chỉ chạy lại các Reduce task đang thực thi. Nếu **Master** hỏng → phải chạy lại toàn bộ job.",
                "**Combiner**: Gom cục bộ các cặp `(k, v)` cùng khóa ngay tại Map task để giảm mạnh lưu lượng mạng Shuffle. **Điều kiện bắt buộc**: phép Reduce phải có tính **kết hợp (associative)** và **giao hoán (commutative)** (ví dụ: `SUM`, `MAX`, `MIN`, lọc trùng; KHÔNG áp dụng trực tiếp cho `AVG` nếu không truyền cặp `(sum, count)`)."
              ]
            }
          ]
        },
        {
          id: "ch2-2",
          title: "2.2 Các thuật toán kinh điển trên MapReduce",
          blocks: [
            {
              type: "table",
              caption: "Thiết kế hàm Map và Reduce cho các bài toán cốt lõi",
              headers: ["Bài toán", "Map(input) → (key, value)", "Reduce(key, list_values) → output"],
              rows: [
                ["WordCount", "Mỗi từ $w$ trong tài liệu → `(w, 1)`", "Tính tổng danh sách 1 → `(w, sum)` (dùng được Combiner)"],
                ["Nhân ma trận–vector $x = Mv$ ($v$ vừa RAM)", "Đọc $v$ vào RAM; mỗi $m_{ij}$ → `(i, m_ij * v_j)`", "Cộng các giá trị theo khóa `i` → `(i, x_i)`"],
                ["Nhân $Mv$ ($v$ quá lớn — Striping)", "Chia $M$ thành $k$ dải dọc, $v$ thành $k$ dải ngang; Map xử lý dải $M_p$ với $v_p$ vừa RAM → `(i, m_ij * v_j)`", "Cộng theo khóa `i` → `(i, x_i)`"],
                ["Selection $\\sigma_C(R)$", "Nếu tuple $t$ thỏa $C$ → `(t, t)`", "Identity: trả về `(t, t)`"],
                ["Projection $\\pi_S(R)$", "Chiếu $t \\to t'$ trên tập thuộc tính $S$ → `(t', t')`", "Khử trùng: `(t', [t', ...])` → `(t', t')`"],
                ["Set Difference $R - S$", "Tuple $t \\in R \\to (t, R)$; $t \\in S \\to (t, S)$", "Chỉ xuất `(t, t)` nếu danh sách giá trị đúng bằng `[R]`"],
                ["Natural Join $R(A,B) \\bowtie S(B,C)$", "$(a,b) \\in R \\to (b, (R, a))$; $(b,c) \\in S \\to (b, (S, c))$", "Ghép tích Đề-các mọi $(R, a)$ với $(S, c)$ → `(a, b, c)`"],
                ["Grouping & Aggregation $\\gamma_{A, \\theta(B)}(R)$", "Tuple $(a,b,c) \\to (a, b)$", "Áp dụng hàm $\\theta$ (SUM/MAX/MIN/COUNT/AVG) lên list → `(a, agg)`"],
                ["Nhân ma trận $P = MN$ (2 bước MR)", "**MR1 Map**: $m_{ij} \\to (j, (M, i, m_{ij}))$; $n_{jk} \\to (j, (N, k, n_{jk}))$. **MR1 Reduce**: cặp cùng $j \\to ((i,k), m_{ij}n_{jk})$", "**MR2 Map**: Identity. **MR2 Reduce**: cộng theo khóa `(i, k)` → `((i, k), p_ik)`"],
                ["Nhân ma trận $P = MN$ (1 bước MR)", "$m_{ij} \\to ((i,k), (M, j, m_{ij})) \\; \\forall k$; $n_{jk} \\to ((i,k), (N, j, n_{jk})) \\; \\forall i$", "Với khóa `(i, k)`, ghép $m_{ij}$ và $n_{jk}$ có cùng $j$, nhân rồi cộng $\\sum_j m_{ij}n_{jk}$"]
              ]
            }
          ]
        },
        {
          id: "ch2-3",
          title: "2.3 Mở rộng MapReduce: Spark, TensorFlow & Pregel",
          blocks: [
            {
              type: "bullets",
              title: "Ba hướng mở rộng hệ thống phân tán",
              items: [
                "**Workflow Systems & Apache Spark**: Tổng quát hóa 2 bước Map–Reduce thành đồ thị luồng không chu trình (DAG). Trung tâm của Spark là **RDD (Resilient Distributed Dataset)**, phân chia thành các *splits*, hỗ trợ **Transformations** (`Map`, `FlatMap`, `Filter`, `Join`, `GroupByKey`) và **Actions** (`Reduce`, lưu tệp). Hai đột phá giúp Spark nhanh gấp nhiều lần Hadoop: **Lazy Evaluation** (đánh giá lười, gộp pipeline trên RAM, tránh ghi trung gian xuống đĩa) và **Lineage** (lưu phả hệ biến đổi để tái tạo split khi node hỏng thay vì nhân bản lưu trữ trung gian).",
                "**TensorFlow**: Hệ thống workflow chuyên biệt cho học máy, dùng **Tensors** (mảng đa chiều) và tích hợp sẵn các toán tử đại số tuyến tính + Gradient Descent.",
                "**Hệ thống đệ quy & Bulk-Synchronous (Google Pregel / Giraph)**: Các bài toán đệ quy (PageRank, Transitive Closure) không có tính chất chặn (blocking). Pregel tổ chức dữ liệu dạng đồ thị, tính toán theo các **Supersteps** (gom gói thông điệp giữa các nút để giảm chi phí mạng) và chịu lỗi bằng **Checkpointing định kỳ**."
              ]
            }
          ]
        },
        {
          id: "ch2-4",
          title: "2.4 Mô hình chi phí truyền thông & Lý thuyết độ phức tạp MapReduce",
          blocks: [
            {
              type: "definition",
              term: "Chi phí truyền thông (Communication Cost), Reducer Size ($q$) & Replication Rate ($r$)",
              content: "Trong cụm máy tính, băng thông mạng là nút cổ chai lớn nhất nên chi phí thuật toán được đo bằng **tổng kích thước dữ liệu đầu vào của mọi tác vụ**. Hai tham số đánh đổi cốt lõi của họ thuật toán MapReduce:\n- **Reducer Size ($q$)**: số lượng phần tử đầu vào tối đa một reducer được phép nhận (quyết định khả năng vừa RAM và mức độ song song).\n- **Replication Rate ($r$)**: số lượng cặp key-value trung bình mà Map sinh ra cho mỗi phần tử đầu vào ($r = \\frac{\\sum_i q_i}{|\\text{Inputs}|}$)."
            },
            {
              type: "formula",
              title: "Tối ưu Multiway Join 3 bảng $R(A,B) \\bowtie S(B,C) \\bowtie T(C,D)$ bằng nhân tử Lagrange",
              latex: "b \\cdot c = k, \\quad b = \\sqrt{\\frac{kr}{t}}, \\quad c = \\sqrt{\\frac{kt}{r}}, \\quad \\text{Comm}_{\\text{Reduce}} = s + cr + bt = s + 2\\sqrt{krt}",
              legend: [
                "$r, s, t$: kích thước các quan hệ $R, S, T$; $k = bc$: tổng số reducer chia lưới $b \\times c$ theo thuộc tính $B$ và $C$.",
                "Tổng chi phí cả Map và Reduce: $r + 2s + t + 2\\sqrt{krt}$. Thường thắng hai phép 2-way join tuần tự khi bảng trung gian $R \\bowtie S$ phình to."
              ]
            },
            {
              type: "formula",
              title: "Cận dưới Replication Rate & So sánh nhân ma trận $n \\times n$ (1-pass vs 2-pass)",
              latex: "\\text{All-Pairs: } r \\ge \\frac{p}{q} \\;(\\text{nhóm } g \\text{ cụm đạt } r \\approx \\frac{2p}{q}) \\qquad \\text{MatMul 1-pass: } r \\ge \\frac{2n^2}{q} \\implies \\text{Comm}_{1\\text{-pass}} = \\frac{4n^4}{q}",
              legend: [
                "Với nhân ma trận **2-pass chia khối vuông** ($g \\times g$ khối): $q = 2n^2/g^2 \\implies g = n\\sqrt{2/q}$, tổng chi phí truyền thông là $\\frac{3\\sqrt{2}\\,n^3}{\\sqrt{q}}$ (giảm còn $\\frac{4n^3}{\\sqrt{q}}$ với khối chữ nhật).",
                "**Kết luận quan trọng**: Khi $q \\approx 2n$ (nhỏ), thuật toán **2-pass tiết kiệm chi phí truyền thông gấp $O(\\sqrt{n})$ lần** so với 1-pass!"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch3",
      number: "Chương 3",
      title: "Tìm kiếm đối tượng tương tự & LSH (Finding Similar Items)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 3/ch03-lsh.pdf",
      sourceLabel: "ch03-lsh.pdf & ch3n.pdf",
      overview: "Pipeline 3 bước kinh điển (k-Shingling → MinHashing → LSH Banding) để phá vỡ độ phức tạp O(N^2) khi tìm tài liệu gần trùng lặp; các độ đo khoảng cách chuẩn; lý thuyết tổng quát họ hàm LSH cho Jaccard, Hamming, Cosine và Euclidean; và phương pháp chính xác cho độ tương tự rất cao.",
      keyPoints: [
        {
          id: "ch3-1",
          title: "3.1 Độ tương tự Jaccard & Kỹ thuật k-Shingling",
          blocks: [
            {
              type: "formula",
              title: "Độ tương tự Jaccard (Tập hợp và Đa tập/Bag)",
              latex: "\\text{SIM}(S, T) = \\frac{|S \\cap T|}{|S \\cup T|}, \\qquad d_{\\text{Jaccard}}(S, T) = 1 - \\text{SIM}(S, T)",
              legend: [
                "Với **đa tập (bags)** theo chuẩn SQL (hợp là tổng số lần xuất hiện ở cả hai bag), giá trị tối đa của Jaccard bag similarity là $1/2$ (không phải 1!).",
                "**k-Shingle**: mọi chuỗi con liên tiếp dài $k$ ký tự trong văn bản. Quy tắc chọn $k$: đủ lớn để xác suất một shingle xuất hiện ngẫu nhiên rất thấp ($20^k$ khả năng thực tế cho tiếng Anh → $k=5$ cho email ngắn, $k=9$ cho tài liệu dài/Web).",
                "**Hashing Shingles**: Băm 9-shingle thành số nguyên 4 byte ($0 \\dots 2^{32}-1$) giúp nén 9 byte → 4 byte nhưng vẫn giữ khả năng phân biệt tốt hơn nhiều so với dùng 4-shingle thô.",
                "**News Articles Shingling**: Dùng **stop word + 2 từ kế tiếp** để thiên vị phần nội dung bài báo (nhiều stop words) và bỏ qua quảng cáo/tiêu đề xung quanh."
              ]
            }
          ]
        },
        {
          id: "ch3-2",
          title: "3.2 Minhashing & Ma trận chữ ký (Signature Matrix)",
          blocks: [
            {
              type: "definition",
              term: "Định lý cốt lõi của Minhashing",
              content: "Biểu diễn các tập hợp dưới dạng **ma trận đặc trưng (characteristic matrix)** $M$ (hàng = phần tử vũ trụ, cột = tập hợp). Với một hoán vị ngẫu nhiên $\\pi$ các hàng, giá trị minhash $h_\\pi(C)$ là **chỉ số hàng đầu tiên theo thứ tự hoán vị có giá trị 1 trong cột $C$**. Khi đó:\n$$\\Pr[h_\\pi(C_1) = h_\\pi(C_2)] = \\text{SIM}(C_1, C_2)$$"
            },
            {
              type: "bullets",
              title: "Chứng minh nhanh & Thuật toán mô phỏng thực tế (1 lượt quét)",
              items: [
                "**Chứng minh 3 loại hàng**: Xét 2 cột $C_1, C_2$: hàng loại **X** có $(1,1)$ ($x$ hàng), loại **Y** có $(1,0)$ hoặc $(0,1)$ ($y$ hàng), loại **Z** có $(0,0)$. Hàng Z bị bỏ qua; $h(C_1)=h(C_2)$ khi và chỉ khi hàng khác Z đầu tiên gặp phải thuộc loại X → xác suất là $\\frac{x}{x+y} = \\text{SIM}(C_1, C_2)$.",
                "**Thuật toán tính Signature Matrix bằng $n$ hàm băm** $h_1, \\dots, h_n$ (không thể hoán vị trực tiếp hàng tỷ hàng): Khởi tạo $SIG(i, c) = \\infty$. Quét từng hàng $r = 0, 1, \\dots$: tính $h_1(r), \\dots, h_n(r)$; với mỗi cột $c$ có $M[r, c] = 1$, cập nhật $SIG(i, c) \\leftarrow \\min(SIG(i, c), h_i(r))$.",
                "**Tăng tốc Minhashing**: Chia $k$ hàng thành $k/m$ nhóm con $m$ hàng để lấy nhiều giá trị minhash trong 1 pass; xử lý giá trị $\\infty$ (cả hai cột cùng $\\infty$ → bỏ qua không tính; một cột $\\infty$ cột kia hữu hạn → tính là khác nhau)."
              ]
            }
          ]
        },
        {
          id: "ch3-3",
          title: "3.3 Locality-Sensitive Hashing (LSH) & Kỹ thuật chia dải (Banding)",
          blocks: [
            {
              type: "diagram",
              title: "Pipeline 3 bước Tìm văn bản tương tự (LSH cho MinHash)",
              content: "[Văn bản gốc] ──(k-Shingling)──▶ [Tập Shingles] ──(MinHash n hàm)──▶ [Ma trận chữ ký n × D]\n                                                                              │\n                                                  Chia thành b dải (bands), mỗi dải r hàng (b·r = n)\n                                                                              ▼\n   [Cặp thực sự tương tự] ◀──(Kiểm tra ứng viên)── [Cặp ứng viên: trùng ít nhất 1 band]"
            },
            {
              type: "formula",
              title: "Xác suất trở thành cặp ứng viên (Đường cong chữ S — S-Curve) & Ngưỡng chuyển tiếp",
              latex: "p(s) = 1 - (1 - s^r)^b, \\qquad t \\approx \\left(\\frac{1}{b}\\right)^{1/r}",
              legend: [
                "$s = \\text{SIM}(C_1, C_2)$: độ tương tự Jaccard thực giữa 2 tài liệu; $b$: số dải (bands); $r$: số hàng mỗi dải ($br = n$).",
                "$s^r$: xác suất trùng toàn bộ $r$ hàng trong 1 band cụ thể (phép AND); $1-(1-s^r)^b$: xác suất trùng ở **ít nhất 1 band** (phép OR).",
                "Tăng $r$ (giảm $b$) → đẩy ngưỡng $t$ sang phải (ít False Positive hơn, tăng nguy cơ False Negative). Tăng $b$ (giảm $r$) → kéo $t$ sang trái (ít False Negative hơn, tăng False Positive)."
              ]
            }
          ]
        },
        {
          id: "ch3-4",
          title: "3.4 Các độ đo khoảng cách & Lý thuyết tổng quát họ hàm LSH",
          blocks: [
            {
              type: "definition",
              term: "Họ hàm $(d_1, d_2, p_1, p_2)$-sensitive & Khuếch đại AND/OR",
              content: "Họ hàm $F$ là $(d_1, d_2, p_1, p_2)$-sensitive (với $d_1 < d_2$) nếu: (1) $d(x,y) \\le d_1 \\implies \\Pr[f(x)=f(y)] \\ge p_1$; và (2) $d(x,y) \\ge d_2 \\implies \\Pr[f(x)=f(y)] \\le p_2$.\n- **AND-construction ($r$ hàm)**: biến $(d_1, d_2, p_1, p_2) \\to (d_1, d_2, p_1^r, p_2^r)$ (kéo giảm mọi xác suất).\n- **OR-construction ($b$ hàm)**: biến $(d_1, d_2, p_1, p_2) \\to (d_1, d_2, 1-(1-p_1)^b, 1-(1-p_2)^b)$ (đẩy tăng mọi xác suất)."
            },
            {
              type: "table",
              caption: "Tổng hợp Độ đo khoảng cách & Họ hàm LSH tương ứng",
              headers: ["Độ đo khoảng cách", "Định nghĩa", "Họ hàm LSH cơ sở", "Tham số $(d_1, d_2, p_1, p_2)$"],
              rows: [
                ["Jaccard Distance", "$1 - |S\\cap T|/|S\\cup T|$", "MinHash (hoán vị hàng)", "$(d_1, d_2, 1-d_1, 1-d_2)$"],
                ["Hamming Distance", "Số vị trí khác nhau của vector $d$ chiều", "Chọn bit ngẫu nhiên thứ $i$: $f_i(x) = x_i$", "$(d_1, d_2, 1-d_1/d, 1-d_2/d)$ (họ chỉ có $d$ hàm)"],
                ["Cosine Distance", "Góc $\\theta = \\arccos(\\frac{x\\cdot y}{\\|x\\|\\|y\\|}) \\in [0^\\circ, 180^\\circ]$", "Siêu phẳng ngẫu nhiên (**Random Hyperplanes / SimHash**, vector $\\pm 1$ tạo *sketch*)", "$(d_1, d_2, 1 - d_1/180, 1 - d_2/180)$"],
                ["Euclidean ($L_2$)", "$\\sqrt{\\sum (x_i - y_i)^2}$", "Chiếu lên đường thẳng ngẫu nhiên chia đoạn dài $a$", "$(\\frac{a}{2}, 2a, \\frac{1}{2}, \\frac{1}{3})$ trong 2D"],
                ["Edit Distance", "$|x| + |y| - 2|\\text{LCS}(x, y)|$ (chỉ thêm/xóa)", "Không có họ LSH trực tiếp đơn giản (thường chuyển sang shingle)", "Thỏa 4 tiên đề metric"]
              ]
            },
            {
              type: "callout",
              variant: "tip",
              title: "Phương pháp chính xác cho độ tương tự rất cao ($J \\ge 0.9$, Section 3.9)",
              content: "Khi ngưỡng Jaccard $J$ rất cao và không chấp nhận False Negative, biểu diễn tập hợp thành chuỗi đã sắp xếp theo thứ tự **hiếm nhất trước (rarest-first)**:\n1. **Length-based filtering**: chỉ so chuỗi $s$ với chuỗi $t$ thỏa $L_s \\le L_t \\le L_s / J$.\n2. **Prefix indexing**: chỉ đánh chỉ mục tiền tố dài $p = \\lfloor (1 - J) L_s \\rfloor + 1$ ký tự đầu tiên.\n3. **Position & Suffix-length indexing**: ràng buộc vị trí khớp $j \\le (L_s(1-J) - i + 1 + J)/J$ để cắt tỉa thêm ứng viên."
            }
          ]
        }
      ]
    },
    {
      id: "ch4",
      number: "Chương 4",
      title: "Khai phá luồng dữ liệu (Mining Data Streams)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 4/ch04-streams1.pdf",
      sourceLabel: "ch04-streams1.pdf, ch04-streams2.pdf & ch4.pdf",
      overview: "Mô hình xử lý luồng dữ liệu tốc độ cao với bộ nhớ làm việc hạn chế: lấy mẫu theo khóa & Reservoir Sampling, lọc luồng bằng Bloom Filter, đếm phần tử phân biệt Flajolet-Martin, ước lượng mô-men AMS, đếm bit 1 trong cửa sổ trượt DGIM và cửa sổ suy giảm hàm mũ.",
      keyPoints: [
        {
          id: "ch4-1",
          title: "4.1 Mô hình luồng dữ liệu & Lấy mẫu luồng (Stream Sampling)",
          blocks: [
            {
              type: "bullets",
              title: "Đặc thù DSMS & Kỹ thuật lấy mẫu đúng bản chất",
              items: [
                "**DSMS (Data-Stream Management System)**: Dữ liệu đến liên tục không kiểm soát tốc độ; chỉ có **Working Store** nhỏ (RAM) để trả lời **Standing Queries** (truy vấn thường trực) và **Ad-hoc Queries** trên **Sliding Window** ($N$ phần tử gần nhất hoặc khoảng thời gian $t$).",
                "**Bẫy lấy mẫu ngẫu nhiên độc lập**: Nếu giữ $1/10$ số truy vấn ngẫu nhiên để tính tỷ lệ truy vấn lặp lại của người dùng ($s$ lần đơn, $d$ lần đôi), đáp án đúng là $\\frac{d}{s+d}$ nhưng mẫu cho ra $\\frac{d}{10s + 19d}$ (sai hoàn toàn!).",
                "**Hash-based Key Sampling**: Muốn lấy mẫu tỷ lệ $a/b$ theo khóa $K$ (ví dụ `user`), băm $h(K) \\in \\{0, \\dots, b-1\\}$ và giữ toàn bộ tuple có $h(K) < a$ — không cần lưu danh sách user đã chọn trong RAM!",
                "**Reservoir Sampling (Lấy mẫu kích thước cố định $s$)**: Giữ $s$ phần tử đầu; khi phần tử thứ $n+1$ đến, chọn nó với xác suất $s/(n+1)$ và thay thế ngẫu nhiên đều 1 trong $s$ phần tử cũ → chứng minh quy nạp mọi phần tử luôn có xác suất được giữ bằng nhau $s/(n+1)$."
              ]
            }
          ]
        },
        {
          id: "ch4-2",
          title: "4.2 Lọc luồng dữ liệu — Bloom Filter",
          blocks: [
            {
              type: "definition",
              term: "Cấu trúc & Nguyên lý Bloom Filter",
              content: "Gồm mảng $n$ bit (khởi tạo toàn 0) và $k$ hàm băm độc lập $h_1, \\dots, h_k$ ánh xạ khóa vào $\\{0, \\dots, n-1\\}$ để biểu diễn tập cho phép $S$ có $m$ phần tử. Với mỗi $x \\in S$, bật tất cả $k$ bit $h_i(x) \\leftarrow 1$. Khi phần tử $y$ đến, chấp nhận $y$ khi và chỉ khi **tất cả $k$ bit $h_i(y)$ đều bằng 1**."
            },
            {
              type: "formula",
              title: "Xác suất dương tính giả (False Positive) & Số hàm băm tối ưu",
              latex: "P(\\text{bit} = 0) \\approx e^{-km/n}, \\qquad P_{\\text{FP}} = \\left(1 - e^{-km/n}\\right)^k, \\qquad k_{\\text{opt}} = \\frac{n}{m}\\ln 2 \\approx 0.693\\,\\frac{n}{m}",
              legend: [
                "**Tính chất vàng**: **KHÔNG BAO GIỜ có False Negative** (nếu $y \\in S$ chắc chắn qua lọc), chỉ có thể có **False Positive** (khi $y \\notin S$ nhưng vô tình băm trúng các bit 1 của phần tử khác).",
                "Tại $k = k_{\\text{opt}}$, xác suất một bit bằng 0 đúng bằng $1/2$, và $P_{\\text{FP}} = (1/2)^{k_{\\text{opt}}} \\approx (0.6185)^{n/m}$."
              ]
            }
          ]
        },
        {
          id: "ch4-3",
          title: "4.3 Đếm phần tử phân biệt (Flajolet-Martin) & Ước lượng mô-men (AMS)",
          blocks: [
            {
              type: "formula",
              title: "Thuật toán Flajolet-Martin (FM) cho $F_0$ & Thuật toán AMS cho $F_k$",
              latex: "\\hat{F}_0 = 2^R \\quad (R = \\max_{a \\in \\text{stream}} \\text{tail}(h(a))), \\qquad F_k = \\sum_i m_i^k, \\qquad \\hat{F}_2 = n(2v - 1), \\qquad \\hat{F}_k = n\\!\\left(v^k - (v-1)^k\\right)",
              legend: [
                "**Flajolet-Martin**: $h(a)$ ánh xạ phần tử thành chuỗi bit; $\\text{tail}(h(a))$ là số bit 0 liên tiếp ở tận cùng bên phải. Xác suất không có phần tử nào trong $m$ phần tử phân biệt đạt đuôi $\\ge r$ là $(1 - 2^{-r})^m \\approx e^{-m 2^{-r}}$.",
                "**Kết hợp nhiều hàm băm FM (Cực hay hỏi thi!)**: KHÔNG lấy trung bình thuần (vì $\\mathbb{E}[2^R] = \\infty$, cực nhạy ngoại lai), KHÔNG lấy trung vị thuần (vì kết quả luôn là lũy thừa của 2). Giải pháp chuẩn: chia nhóm cỡ $\\sim O(\\log_2 m)$, lấy **trung bình trong từng nhóm**, rồi lấy **trung vị giữa các nhóm (Median of Group Averages)**!",
                "**AMS (Alon-Matias-Szegedy)**: Với biến $X$ chọn vị trí ngẫu nhiên trong luồng dài $n$, đếm $v = X.\\text{value}$ là số lần xuất hiện của $X.\\text{element}$ từ vị trí đó đến cuối luồng. Chứng minh không chệch nhờ tổng số lẻ $1 + 3 + 5 + \\dots + (2m_a - 1) = m_a^2 \\implies \\mathbb{E}[n(2v-1)] = \\sum_a m_a^2 = F_2$ (**Surprise Number**). Với luồng vô hạn, dùng Reservoir Sampling duy trì $s$ biến $X$."
              ]
            }
          ]
        },
        {
          id: "ch4-4",
          title: "4.4 Đếm số bit 1 trong cửa sổ trượt (DGIM) & Cửa sổ suy giảm hàm mũ",
          blocks: [
            {
              type: "bullets",
              title: "Thuật toán DGIM (Datar-Gionis-Indyk-Motwani) — Bộ nhớ $O(\\log^2 N)$ bit",
              items: [
                "**Cận dưới chính xác**: Để đếm chính xác số bit 1 trong cửa sổ $N$ bit bắt buộc cần $\\Omega(N)$ bit (nguyên lý Dirichlet trên $2^N$ chuỗi). DGIM nén còn **$O(\\log^2 N)$ bit** ($O(\\log N)$ bucket $\\times$ $O(\\log N)$ bit/bucket gồm timestamp $\\bmod N$ tốn $\\log_2 N$ bit và lũy thừa kích thước tốn $\\log_2\\log_2 N$ bit).",
                "**6 quy tắc bất biến của DGIM**: (1) Đầu phải (mới nhất) của mỗi bucket luôn là bit 1; (2) Mọi bit 1 thuộc đúng 1 bucket; (3) Các bucket không chồng lấn; (4) Kích thước bucket là lũy thừa của 2 ($1, 2, 4, 8, \\dots$); (5) Có **1 hoặc 2 bucket** cho mỗi kích thước; (6) Kích thước không giảm khi đi sang trái (về quá khứ).",
                "**Cập nhật khi bit mới đến ($O(\\log N)$)**: Xóa bucket trái nhất nếu timestamp của nó rời khỏi cửa sổ ($t_{\\text{now}} - t_{\\text{bucket}} \\ge N$). Nếu bit mới = 0 → xong. Nếu bit mới = 1 → tạo bucket cỡ 1 tại $t_{\\text{now}}$; nếu xuất hiện **3 bucket cùng cỡ** → gộp **2 bucket cũ nhất (bên trái nhất)** thành 1 bucket cỡ gấp đôi giữ **timestamp của bucket mới hơn (bên phải)**, lan truyền sang trái nếu cần.",
                "**Trả lời truy vấn $k$ bit gần nhất**: Cộng toàn bộ kích thước các bucket nằm hoàn toàn trong $k$ bit cuối + **một nửa kích thước bucket cũ nhất bị cắt biên** → sai số tương đối đảm bảo **$\\le 50\\%$**. Nếu cho phép $r-1$ hoặc $r$ bucket mỗi cỡ → sai số giảm còn **$\\le \\frac{1}{r-1}$**."
              ]
            },
            {
              type: "formula",
              title: "Cửa sổ suy giảm hàm mũ (Exponentially Decaying Windows)",
              latex: "S_t = \\sum_{i=0}^{t-1} a_{t-i}(1 - c)^i \\approx \\sum_{i=0}^{t-1} a_{t-i} e^{-ci}, \\qquad S_{t+1} = S_t(1 - c) + a_{t+1}",
              legend: [
                "Hằng số suy giảm $c$ nhỏ (vd $10^{-6}$); tổng trọng số bằng $\\sum_{i=0}^\\infty (1-c)^i = 1/c$ (tương đương cửa sổ cố định cỡ $1/c$).",
                "Tìm phần tử phổ biến gần đây: mỗi khi phần tử mới đến, nhân mọi điểm số hiện giữ với $(1-c)$, cộng 1 cho phần tử vừa đến, xóa mọi phần tử có điểm $< 1/2 \\implies$ tại mọi thời điểm chỉ lưu tối đa **$2/c$ phần tử**."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch5",
      number: "Chương 5",
      title: "Phân tích liên kết: PageRank, Link Spam & HITS (Link Analysis)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 5/ch05-linkanalysis1.pdf",
      sourceLabel: "ch05-linkanalysis1.pdf, ch05-linkanalysis2.pdf & ch5.pdf",
      overview: "Thuật toán PageRank dựa trên mô hình người lướt Web ngẫu nhiên, cấu trúc nơ bướm của Web, khắc phục Đường cụt (Dead Ends) và Bẫy nhện (Spider Traps) bằng Taxation, tối ưu tính toán Block-Stripe, Topic-Sensitive PageRank, chống Link Spam (TrustRank, Spam Mass) và HITS (Hubs & Authorities).",
      keyPoints: [
        {
          id: "ch5-1",
          title: "5.1 PageRank cơ bản, Dead Ends, Spider Traps & Taxation",
          blocks: [
            {
              type: "formula",
              title: "Phương trình PageRank lý tưởng & PageRank có thuế/dịch chuyển tức thời (Taxation / Teleportation)",
              latex: "\\mathbf{r} = M\\mathbf{r} \\quad (M_{ij} = \\frac{1}{d_{\\text{out}}(j)} \\text{ nếu } j \\to i); \\qquad \\mathbf{r}' = \\beta M\\mathbf{r} + (1 - \\beta)\\frac{\\mathbf{e}}{n}",
              legend: [
                "$M$: ma trận chuyển trạng thái cột ngẫu nhiên (column-stochastic, tổng mỗi cột bằng 1 nếu không có dead end); $\\mathbf{r}$ là vector riêng chính ứng với trị riêng $\\lambda = 1$, tìm bằng **Power Iteration** (~50–75 vòng cho Web).",
                "$\\beta \\in [0.8, 0.9]$ (thường $\\beta = 0.85$): xác suất đi theo liên kết; $1 - \\beta$: xác suất nhảy ngẫu nhiên (teleport) tới một trang bất kỳ trong $n$ trang ($\\mathbf{e} = [1, \\dots, 1]^T$).",
                "**Dead Ends (Đường cụt)**: nút bậc ra = 0 làm cột bằng 0 ($M$ trở thành *substochastic*) → toàn bộ PageRank rò rỉ về 0. Khắc phục: (a) xóa đệ quy dead ends rồi tính ngược lại, hoặc (b) dùng Taxation / thay cột 0 bằng $\\frac{1}{n}\\mathbf{e}$ (dịch chuyển xác suất 1 khi gặp dead end).",
                "**Spider Traps (Bẫy nhện)**: tập nút không có cạnh ra ngoài → hút toàn bộ 100% PageRank vào bẫy. Khắc phục triệt để bằng **Taxation** ($\\beta < 1$)."
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Cấu trúc Bowtie của Web & Tính toán PageRank hiệu quả (Block-Stripe)",
              content: "Đồ thị Web gồm thành phần liên thông mạnh lõi (**SCC**), **IN**, **OUT**, **Tendrils**, **Tubes** và thành phần rời rạc.\nĐể tính PageRank khi $M$ cực thưa (~10 link/trang) và $\\mathbf{r}$ không vừa RAM: mã hóa thưa theo cột `(Source, Degree, Destinations)` chỉ tốn ~4 byte/cạnh, và chia $M$ thành $k^2$ khối vuông $M_{ij}$ (**Block-Stripe Update**) để giữ đồng thời dải $v_j$ và dải $v'_i$ trong RAM, loại bỏ hoàn toàn lỗi tráo trang (thrashing)."
            }
          ]
        },
        {
          id: "ch5-2",
          title: "5.2 Topic-Sensitive PageRank, Link Spam, TrustRank & Spam Mass",
          blocks: [
            {
              type: "formula",
              title: "Topic-Sensitive PageRank, Phân tích Spam Farm & Chỉ số Spam Mass",
              latex: "\\mathbf{r}' = \\beta M\\mathbf{r} + (1 - \\beta)\\frac{\\mathbf{e}_S}{|S|}, \\qquad y = \\frac{x}{1 - \\beta^2} + \\frac{\\beta}{1 + \\beta}\\frac{m}{n}, \\qquad \\text{SpamMass}(p) = \\frac{r_p - t_p}{r_p}",
              legend: [
                "**Topic-Sensitive PageRank**: chỉ teleport vào tập trang hạt giống $S$ thuộc chủ đề quan tâm (vd 16 danh mục gốc DMOZ).",
                "**Spam Farm**: 1 trang đích $t$ liên kết tới $m$ trang hỗ trợ và $m$ trang này chỉ trỏ về $t$, cộng thêm lượng PageRank ngoài $x$ từ các trang truy cập được (blog comments). Với $\\beta = 0.85$: $y \\approx 3.6x + 0.46\\frac{m}{n}$ — khuếch đại 360% lượng $x$ và chiếm 46% tỷ trọng trang hỗ trợ!",
                "**TrustRank**: chính là Topic-Sensitive PageRank với tập teleport $S$ là các trang đáng tin cậy (`.edu`, `.gov`, hoặc trang uy tín do người chọn).",
                "**Spam Mass**: so sánh PageRank thường $r_p$ với TrustRank $t_p$. Nếu $\\text{SpamMass}(p) \\to 1$ → trang rất có khả năng là spam; âm hoặc gần 0 → trang sạch."
              ]
            }
          ]
        },
        {
          id: "ch5-3",
          title: "5.3 Thuật toán HITS — Hubs & Authorities (Kleinberg)",
          blocks: [
            {
              type: "formula",
              title: "Quan hệ đệ quy tương hỗ giữa Hub ($\\mathbf{h}$) và Authority ($\\mathbf{a}$)",
              latex: "\\mathbf{h} = \\lambda L \\mathbf{a}, \\qquad \\mathbf{a} = \\mu L^T \\mathbf{h} \\implies \\mathbf{h} = (\\lambda\\mu) L L^T \\mathbf{h}, \\quad \\mathbf{a} = (\\lambda\\mu) L^T L \\mathbf{a}",
              legend: [
                "$L$: ma trận kề liên kết ($L_{ij} = 1$ nếu $i \\to j$, không chia bậc ra như $M$ của PageRank).",
                "**Authority (Trang thẩm quyền)**: chứa thông tin giá trị, được nhiều Hub tốt trỏ tới ($a = L^T h$).",
                "**Hub (Trang trung chuyển)**: liệt kê đường dẫn tốt, trỏ tới nhiều Authority tốt ($h = L a$).",
                "**Lặp HITS**: Khởi tạo $\\mathbf{h} = \\mathbf{1}$; lặp (1) $\\mathbf{a} \\leftarrow L^T \\mathbf{h}$, chuẩn hóa chia cho phần tử lớn nhất (hoặc chuẩn $L_2$); (2) $\\mathbf{h} \\leftarrow L \\mathbf{a}$, chuẩn hóa tương tự. **Điểm khác biệt**: HITS không bị hỏng bởi Dead Ends hay Spider Traps nên không cần Taxation."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch6",
      number: "Chương 6",
      title: "Tập phổ biến và Luật kết hợp (Frequent Itemsets)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 6/ch06-assocrules.pdf",
      sourceLabel: "ch06-assocrules.pdf & ch6.pdf",
      overview: "Mô hình giỏ hàng (Market-Basket), độ hỗ trợ/độ tin cậy/độ thú vị, nút cổ chai RAM khi đếm cặp, thuật toán A-Priori, họ cải tiến dựa trên băm PCY/Multistage/Multihash, và các thuật toán giới hạn số lượt đọc đĩa (Sampling, SON trên MapReduce, Toivonen với Negative Border).",
      keyPoints: [
        {
          id: "ch6-1",
          title: "6.1 Mô hình giỏ hàng & Các độ đo luật kết hợp",
          blocks: [
            {
              type: "formula",
              title: "Support, Confidence, Interest & Lift của luật $I \\to j$",
              latex: "\\text{conf}(I \\to j) = \\frac{\\text{supp}(I \\cup \\{j\\})}{\\text{supp}(I)}, \\quad \\text{Interest}(I \\to j) = \\text{conf}(I \\to j) - \\Pr[j], \\quad \\text{Lift}(I \\to j) = \\frac{\\text{conf}(I \\to j)}{\\Pr[j]}",
              legend: [
                "**Support**: số lượng (hoặc tỷ lệ) giỏ hàng chứa tất cả phần tử của tập $I$. Tập $I$ phổ biến nếu $\\text{supp}(I) \\ge s$.",
                "**Interest**: phân biệt luật thực sự có quan hệ nhân quả/bổ trợ (Interest dương cao, vd `{diaper} -> beer`; hoặc âm mạnh, vd `{coke} -> pepsi`) với luật có confidence cao chỉ vì mặt hàng $j$ vốn quá phổ biến (như sữa `milk`).",
                "**Maximal Frequent Itemset**: tập phổ biến không có tập cha trực tiếp nào phổ biến (nén mạnh nhưng mất số đếm chính xác). **Closed Itemset**: không có tập cha trực tiếp nào có cùng số đếm $> 0$ (bảo toàn trọn vẹn thông tin đếm)."
              ]
            }
          ]
        },
        {
          id: "ch6-2",
          title: "6.2 Nút cổ chai đếm cặp & Thuật toán A-Priori",
          blocks: [
            {
              type: "bullets",
              title: "Hai cấu trúc lưu số đếm cặp trong RAM & Tính đơn điệu (Monotonicity)",
              items: [
                "**Triangular Matrix (Ma trận tam giác)**: lưu chỉ số 1 chiều $k = (i-1)(n - i/2) + j - i$ cho $1 \\le i < j \\le n$, tốn **4 byte/cặp** (tổng $2n^2$ byte), lưu cả các cặp có số đếm bằng 0.",
                "**Triples Method**: lưu bộ ba `[i, j, count]` trong bảng băm, tốn **12 byte/cặp có count > 0**. Tốt hơn Triangular Matrix khi **ít hơn $1/3$ số cặp khả dĩ** thực sự xuất hiện.",
                "**Tính đơn điệu (Monotonicity)**: Nếu tập $I$ phổ biến thì **mọi tập con $J \\subseteq I$ đều phổ biến** (phản đảo: nếu 1 phần tử không phổ biến thì không có cặp nào chứa nó phổ biến).",
                "**A-Priori**: Cần $k$ passes đọc đĩa cho tập cỡ $k$. Pass 1 đếm từng item đơn ($C_1 \\to L_1$); Pass 2 chỉ đếm các cặp mà cả 2 item thuộc $L_1$ ($C_2 \\to L_2$, đánh số lại item phổ biến $1 \\dots m$ để dùng Triangular Matrix cỡ $2m^2$); Pass $k$ sinh $C_k$ gồm tập cỡ $k$ mà mọi tập con cỡ $k-1$ thuộc $L_{k-1}$."
              ]
            }
          ]
        },
        {
          id: "ch6-3",
          title: "6.3 PCY, Multistage, Multihash & Thuật toán giới hạn 2 lượt (SON, Toivonen)",
          blocks: [
            {
              type: "table",
              caption: "So sánh các thuật toán tìm Tập phổ biến quy mô lớn",
              headers: ["Thuật toán", "Số lượt đĩa", "Ý tưởng cốt lõi", "Độ chính xác / Điều kiện thắng"],
              rows: [
                ["A-Priori", "$k$ passes", "Dùng $L_{k-1}$ lọc ứng viên $C_k$ bằng tính đơn điệu.", "Chính xác 100%. Pass 1 lãng phí phần lớn RAM nhàn rỗi."],
                ["PCY (Park-Chen-Yu)", "$k$ passes (2 cho cặp)", "Pass 1 dùng RAM nhàn rỗi lập Hash Table đếm tổng số cặp rơi vào mỗi bucket → nén thành **Bitmap** (giảm 32 lần). Pass 2 chỉ đếm cặp có cả 2 item $\\in L_1$ **VÀ** băm vào bucket phổ biến (bit = 1).", "Chính xác 100%. Bắt buộc dùng Triples ở Pass 2 → phải loại được $\\ge 2/3$ cặp ứng viên mới thắng A-Priori dùng Triangular Matrix."],
                ["Multistage", "3 passes cho cặp", "Thêm Pass trung gian băm lại *chỉ các cặp sống sót sau Pass 1* vào bảng băm 2 độc lập → giữ 2 Bitmap sang Pass 3 (phải kiểm tra **cả 2 bitmap**!).", "Chính xác 100%. Giảm sâu False Positive nhưng tốn thêm 1 pass đọc đĩa."],
                ["Multihash", "2 passes cho cặp", "Chia RAM Pass 1 thành nhiều Hash Table độc lập song song (mỗi bảng ít bucket hơn → trung bình count/bucket tăng).", "Chính xác 100%. Hiệu quả khi trung bình count/bucket vẫn thấp hơn nhiều so với $s$."],
                ["Random Sampling", "1–2 passes", "Lấy mẫu tỷ lệ $p$ vừa RAM, chạy A-Priori với ngưỡng $ps$ (hoặc $0.9ps$). Pass 2 tùy chọn lọc False Positive.", "Xấp xỉ: có thể sót **False Negative** (tập phổ biến toàn cục nhưng không phổ biến trong mẫu)."],
                ["SON (MapReduce)", "2 passes", "Chia toàn bộ file thành các chunk tỷ lệ $p$, tìm tập phổ biến từng chunk với ngưỡng $ps$, **hợp lại** làm ứng viên; Pass 2 đếm toàn bộ ứng viên trên cả file.", "**Chính xác 100%** (không FP, không FN nhờ tính đơn điệu: phổ biến toàn cục $\\implies$ phổ biến ít nhất 1 chunk). Cực hợp MapReduce 2 giai đoạn!"],
                ["Toivonen", "2 passes (trung bình)", "Chạy trên mẫu với ngưỡng hạ thấp ($0.8ps$), tạo thêm **Negative Border ($N^-$)** (tập không phổ biến trong mẫu nhưng mọi tập con trực tiếp đều phổ biến). Pass 2 đếm mẫu $\\cup N^-$.", "**Chính xác 100%** nếu không phần tử nào của $N^-$ phổ biến toàn cục; nếu có → lặp lại với mẫu mới."]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch7",
      number: "Chương 7",
      title: "Phân cụm dữ liệu lớn (Clustering: Hierarchical, K-Means, BFR, CURE)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 7/ch07-clustering.pdf",
      sourceLabel: "ch07-clustering.pdf & ch7.pdf",
      overview: "Lời nguyền số chiều (Curse of Dimensionality), phân cụm phân cấp (Centroid vs Clustroid), K-Means và cách chọn k, hai thuật toán Big Data ngoài RAM cốt lõi là BFR (dùng DS/CS/RS và khoảng cách Mahalanobis) và CURE (cụm hình dạng bất kỳ), cùng GRGPF cho không gian phi-Euclidean và BDMO cho luồng dữ liệu.",
      keyPoints: [
        {
          id: "ch7-1",
          title: "7.1 Lời nguyền số chiều, Hierarchical Clustering & K-Means",
          blocks: [
            {
              type: "bullets",
              title: "Đặc thù không gian chiều cao & Hai chiến lược phân cụm kinh điển",
              items: [
                "**Curse of Dimensionality**: Trong không gian $d$ chiều lớn: (1) khoảng cách giữa hầu hết mọi cặp điểm ngẫu nhiên gần như **bằng nhau**; (2) hầu hết mọi cặp vector ngẫu nhiên gần như **trực giao** (góc $\\approx 90^\\circ$, $\\cos \\to 0$).",
                "**Hierarchical (Agglomerative) Clustering**: Bắt đầu mỗi điểm là 1 cụm, lặp gộp 2 cụm gần nhất. Trong Euclidean dùng **Centroid** (trung bình tọa độ — điểm nhân tạo); trong phi-Euclidean (Jaccard, Edit distance) dùng **Clustroid** (một **điểm dữ liệu thực** trong cụm tối thiểu hóa tổng khoảng cách / khoảng cách lớn nhất / tổng bình phương khoảng cách tới các điểm khác). Độ phức tạp $O(N^3)$, tối ưu bằng Priority Queue còn $O(N^2 \\log N)$ — vẫn quá đắt cho dữ liệu lớn.",
                "**K-Means (Point-Assignment, Euclidean)**: Khởi tạo $k$ tâm (chọn 1 điểm ngẫu nhiên rồi chọn $k-1$ điểm tiếp theo có khoảng cách nhỏ nhất tới tập đã chọn là lớn nhất — *Furthest-First*, hoặc phân cụm phân cấp một mẫu nhỏ). Chọn $k$ bằng phương pháp khuỷu tay (Elbow) hoặc **tìm kiếm nhị phân theo lũy thừa 2** ($1, 2, 4, 8, \\dots$) tốn $O(\\log k)$ lần chạy."
              ]
            }
          ]
        },
        {
          id: "ch7-2",
          title: "7.2 Thuật toán BFR (Bradley-Fayyad-Reina) — K-Means ngoài RAM",
          blocks: [
            {
              type: "definition",
              term: "Giả định & Ba tập dữ liệu của BFR",
              content: "BFR mở rộng K-Means cho dữ liệu trên đĩa (1 pass đọc từng chunk vừa RAM), với giả định mạnh: các cụm tuân theo **phân phối chuẩn quanh tâm và các trục ellipse song song trục tọa độ (axis-aligned, các chiều độc lập)**.\nBộ nhớ chính duy trì 3 tập:\n1. **Discard Set (DS)**: tóm tắt các điểm đã đủ gần một trong $k$ tâm cụm (điểm gốc bị hủy sau khi cộng vào thống kê).\n2. **Compressed Set (CS)**: tóm tắt các tiểu cụm (miniclusters) điểm gần nhau nhưng chưa gần tâm nào.\n3. **Retained Set (RS)**: các điểm ngoại lai đơn lẻ lưu nguyên vẹn trong RAM."
            },
            {
              type: "formula",
              title: "Thống kê đủ $(2d+1)$ giá trị & Khoảng cách Mahalanobis đồng trục",
              latex: "c_i = \\frac{\\text{SUM}_i}{N}, \\quad \\sigma_i^2 = \\frac{\\text{SUMSQ}_i}{N} - \\left(\\frac{\\text{SUM}_i}{N}\\right)^2, \\qquad d_M(p, c) = \\sqrt{\\sum_{i=1}^{d} \\left(\\frac{p_i - c_i}{\\sigma_i}\\right)^2}",
              legend: [
                "Mỗi cụm DS hoặc tiểu cụm CS chỉ tốn **$2d+1$ số**: $(N, \\text{SUM}, \\text{SUMSQ})$, cho phép cập nhật/gộp bằng **phép cộng trực tiếp** cực nhanh (nếu bỏ giả định đồng trục phải lưu ma trận hiệp phương sai $d \\times d$ quá lớn!).",
                "Điểm $p$ được gán vào cụm gần nhất (và đưa vào DS) nếu $d_M(p, c)$ nhỏ hơn ngưỡng (vd $2\\sqrt{d}$ hoặc $3\\sqrt{d}$, hay ngưỡng độ lệch chuẩn chuẩn hóa). Cuối vòng cuối cùng, gộp các CS và RS vào cụm gần nhất (hoặc giữ làm ngoại lai)."
              ]
            }
          ]
        },
        {
          id: "ch7-3",
          title: "7.3 CURE, GRGPF & Phân cụm luồng dữ liệu (BDMO)",
          blocks: [
            {
              type: "table",
              caption: "So sánh 4 thuật toán phân cụm dữ liệu lớn trong MMDS",
              headers: ["Thuật toán", "Không gian", "Hình dạng cụm", "Cơ chế tóm tắt & Số lượt đọc"],
              rows: [
                ["BFR", "Euclidean", "Phân phối chuẩn, ellipse **đồng trục**", "3 tập DS/CS/RS lưu $(N, \\text{SUM}, \\text{SUMSQ})$, 1 pass theo chunk."],
                ["CURE", "Euclidean", "**Hình dạng bất kỳ** (chữ S, hình nhẫn bao vòng tròn)", "2 passes: Pass 1 phân cụm phân cấp mẫu → chọn tập **điểm đại diện (representatives)** xa nhau nhất → **kéo vào 20% về tâm cụm** → gộp cụm gần; Pass 2 gán mọi điểm theo đại diện gần nhất."],
                ["GRGPF", "Phi-Euclidean (bất kỳ metric)", "Tổng quát", "Cây giống B-tree lưu $N$, **clustroid**, $\\text{ROWSUM}$, $k$ điểm gần nhất & $k$ điểm xa nhất; ước lượng $\\text{ROWSUM}(p) \\approx \\text{ROWSUM}(c) + N d^2(p, c)$ nhờ trực giao chiều cao."],
                ["BDMO", "Euclidean hoặc Phi-Euclidean (Stream)", "Biến đổi chậm theo thời gian", "Dùng hệ thống bucket lũy thừa của 2 kiểu DGIM lưu tâm/clustroid cho cửa sổ trượt $N$ điểm."]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch8",
      number: "Chương 8",
      title: "Quảng cáo trực tuyến & Thuật toán Online (Advertising on the Web)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 8/ch08-advertising.pdf",
      sourceLabel: "ch08-advertising.pdf & ch8.pdf",
      overview: "Mô hình thuật toán trực tuyến (Online Algorithms) và tỷ số cạnh tranh (Competitive Ratio), bài toán ghép cặp đồ thị hai phía trực tuyến, bài toán Google AdWords (Bid × CTR, ngân sách), thuật toán BALANCE và Generalized BALANCE tối ưu với tỷ số cạnh tranh 1 - 1/e, cùng kỹ thuật khớp từ khóa vào văn bản theo thứ tự hiếm nhất trước.",
      keyPoints: [
        {
          id: "ch8-1",
          title: "8.1 Thuật toán Online, Tỷ số cạnh tranh & Ghép cặp hai phía (Online Matching)",
          blocks: [
            {
              type: "definition",
              term: "Thuật toán Online & Tỷ số cạnh tranh (Competitive Ratio)",
              content: "Khác với thuật toán **Offline** (nhìn thấy toàn bộ dữ liệu trước khi quyết định), thuật toán **Online** phải đưa ra quyết định **không thể đảo ngược ngay khi từng phần tử đầu vào đến**, không biết tương lai. Chất lượng đo bằng **Tỷ số cạnh tranh**:\n$$c = \\min_{\\text{mọi input } I} \\frac{\\text{Giá trị}(\\text{ALG}(I))}{\\text{Giá trị}(\\text{OPT}(I))}$$"
            },
            {
              type: "bullets",
              title: "Online Bipartite Matching (Ghép cặp đồ thị hai phía trực tuyến)",
              items: [
                "**Bài toán**: Tập đỉnh trái (Boys/Servers) cho trước; mỗi vòng 1 đỉnh phải (Girl/Task) cùng các cạnh kề xuất hiện và phải quyết định ghép ngay hay bỏ qua.",
                "**Thuật toán Greedy**: Ghép đỉnh mới với bất kỳ đỉnh kề hợp lệ nào chưa bị ghép.",
                "**Chứng minh Competitive Ratio = $1/2$**: Gọi $G$ là tập đỉnh phải được ghép trong $M_{\\text{opt}}$ nhưng không được ghép trong $M_{\\text{greedy}}$, và $B$ là tập đỉnh trái kề với $G$. Mọi đỉnh trong $B$ chắc chắn đã bị ghép bởi Greedy (nếu chưa thì Greedy đã ghép nó với một đỉnh thuộc $G$). Suy ra $|G| \\le |B| \\le |M_{\\text{greedy}}|$ và $|M_{\\text{opt}}| \\le |M_{\\text{greedy}}| + |G| \\le 2|M_{\\text{greedy}}| \\implies \\frac{|M_{\\text{greedy}}|}{|M_{\\text{opt}}|} \\ge \\frac{1}{2}$."
              ]
            }
          ]
        },
        {
          id: "ch8-2",
          title: "8.2 Bài toán AdWords, BALANCE & Generalized BALANCE",
          blocks: [
            {
              type: "bullets",
              title: "Bản chất bài toán Google AdWords",
              items: [
                "**Chuyển dịch mô hình**: Từ Banner Ads tính theo lượt hiển thị (**CPM** — Cost per Mille) sang Search Ads theo hiệu quả nhấp chuột (**CPC** — AdWords): mỗi truy vấn hiển thị giới hạn số quảng cáo, xếp hạng theo **doanh thu kỳ vọng = $\\text{Bid} \\times \\text{CTR}$**, ràng buộc **ngân sách (budget)** mỗi nhà quảng cáo, và thực tế dùng **đấu giá giá thứ hai (second-price auction)** + đánh đổi **Khám phá vs Khai thác (Exploration vs Exploitation)** khi chưa biết CTR.",
                "**Phiên bản giản lược** (1 ad/query, bid 0/1, budget $B$ bằng nhau): Thuật toán **Greedy** chỉ đạt Competitive Ratio $= 1/2$.",
                "**Thuật toán BALANCE (Mehta–Saberi–Vazirani–Vazirani)**: Chọn nhà quảng cáo có đấu giá từ khóa này và còn **ngân sách chưa tiêu lớn nhất**. Với 2 nhà quảng cáo đạt Competitive Ratio $= 3/4$; với $N$ nhà quảng cáo tổng quát đạt **$1 - 1/e \\approx 0.632$** — là **cận trên tối ưu** của mọi thuật toán online!"
              ]
            },
            {
              type: "formula",
              title: "Chứng minh $1 - 1/e$ (BALANCE) & Công thức Generalized BALANCE",
              latex: "\\sum_{i=N-j+1}^{N} \\frac{1}{i} \\approx \\ln\\!\\left(\\frac{N}{N-j}\\right) = 1 \\implies j = N\\!\\left(1 - \\frac{1}{e}\\right); \\qquad \\Psi_i(q) = x_i \\left(1 - e^{-f_i}\\right), \\quad f_i = 1 - \\frac{m_i}{b_i}",
              legend: [
                "BALANCE thuần thất bại (competitive ratio $\\to 0$) khi giá thầu $x_i$ và ngân sách $b_i$ khác nhau (vd $A_1$ bid 1, budget 110 luôn thắng $A_2$ bid 10, budget 100).",
                "**Generalized BALANCE**: $x_i$ là giá thầu (hoặc $\\text{Bid}_i \\times \\text{CTR}_{i,q}$), $b_i$ là tổng ngân sách, $m_i$ là số tiền đã chi, $f_i$ là **tỷ lệ ngân sách còn lại** ($f_i \\in [0, 1]$). Chọn nhà quảng cáo cực đại hóa $\\Psi_i(q)$ → vẫn giữ nguyên Competitive Ratio tối ưu **$1 - 1/e \\approx 0.632$**!"
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Cài đặt hệ thống khớp truy vấn / văn bản với Bid (Section 8.5)",
              content: "- **Khớp chính xác truy vấn tìm kiếm**: Sắp xếp các từ của bid và truy vấn theo thứ tự bảng chữ cái rồi tra bảng băm.\n- **Khớp bid (tập từ) trong văn bản dài (Email/Tweet)**: Sắp xếp các từ trong mọi bid và văn bản theo thứ tự **hiếm nhất trước (rarest-first)**, duy trì 2 bảng băm (*all bids* lập chỉ mục theo từ đầu tiên và *partially matched bids* kèm trạng thái `status` số từ đã khớp) để tối thiểu hóa số bid bị kích hoạt trong RAM."
            }
          ]
        }
      ]
    },
    {
      id: "ch9",
      number: "Chương 9",
      title: "Hệ khuyến nghị trong MMDS (Recommendation Systems)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 9/ch09-recsys1.pdf",
      sourceLabel: "ch09-recsys1.pdf, ch09-recsys2.pdf & ch9.pdf",
      overview: "Ma trận tiện ích thưa và hiện tượng Đuôi dài (Long Tail), khuyến nghị dựa trên nội dung (Content-Based), lọc cộng tác User-User và Item-Item kèm Baseline Estimator, mô hình nhân tử ẩn (UV-Decomposition / Matrix Factorization với Regularization & SGD) và bài học Netflix Prize.",
      keyPoints: [
        {
          id: "ch9-1",
          title: "9.1 Ma trận tiện ích, Long Tail, Content-Based & Collaborative Filtering",
          blocks: [
            {
              type: "bullets",
              title: "Bức tranh tổng quan Hệ khuyến nghị trong MMDS",
              items: [
                "**Long Tail (Đuôi dài — Chris Anderson)**: Cửa hàng vật lý bị giới hạn kệ hàng nên chỉ bán sản phẩm phổ biến nhất; thương mại điện tử cung cấp hàng triệu mặt hàng ở phần đuôi dài nên bắt buộc cần hệ khuyến nghị cá nhân hóa.",
                "**Ma trận tiện ích (Utility Matrix $R$)**: Cực kỳ thưa; phản hồi **tường minh (explicit)** (1–5 sao) hoặc **ngầm định (implicit)** (mua/xem — chỉ có 1 và trống, không biết không thích). Thách thức: **Cold Start** (user/item mới) và **Sparsity**.",
                "**Content-Based**: Xây *Item Profile* (TF.IDF, diễn viên/thể loại, chuẩn hóa thuộc tính số bằng hệ số $\\alpha$) và *User Profile* (trung bình có trọng số trừ điểm trung bình user). Dự đoán bằng Cosine Similarity. Ưu: không cold-start item mới, dễ giải thích; Nhược: khó trích đặc trưng ảnh/nhạc, **quá chuyên biệt hóa (overspecialization)**.",
                "**Collaborative Filtering (CF)**: So sánh hàng (User-User) hoặc cột (Item-Item) của $R$. **Cần trừ trung bình hàng/cột (Centered Cosine / Pearson)** vì Cosine thô xem ô trống = 0 (như đánh giá tiêu cực). Thực tế **Item-Item thường vượt trội User-User** vì item đơn giản (thuộc 1–2 thể loại), còn user có nhiều sở thích pha trộn."
              ]
            },
            {
              type: "formula",
              title: "Dự đoán Item-Item CF kết hợp Baseline Estimator",
              latex: "b_{xi} = \\mu + b_x + b_i, \\qquad \\hat{r}_{xi} = b_{xi} + \\frac{\\sum_{j \\in N(i; x)} s_{ij}(r_{xj} - b_{xj})}{\\sum_{j \\in N(i; x)} s_{ij}}",
              legend: [
                "$\\mu$: điểm đánh giá trung bình toàn hệ thống; $b_x$: độ lệch đánh giá của user $x$ (khó tính/dễ tính); $b_i$: độ lệch chất lượng của item $i$.",
                "$N(i; x)$: tập $k$ item tương tự $i$ nhất đã được user $x$ đánh giá; $s_{ij}$: độ tương tự giữa item $i$ và $j$."
              ]
            }
          ]
        },
        {
          id: "ch9-2",
          title: "9.2 Phân rã UV (UV-Decomposition), Regularization, SGD & Netflix Prize",
          blocks: [
            {
              type: "formula",
              title: "Công thức dạng đóng cập nhật tối ưu từng phần tử $u_{rs}$ và $v_{rs}$ (giảm RMSE)",
              latex: "u_{rs} = \\frac{\\sum_{j \\in \\text{nonblank}(r)} v_{sj}\\left(m_{rj} - \\sum_{k \\neq s} u_{rk} v_{kj}\\right)}{\\sum_{j \\in \\text{nonblank}(r)} v_{sj}^2}, \\qquad v_{rs} = \\frac{\\sum_{i \\in \\text{nonblank}(s)} u_{ir}\\left(m_{is} - \\sum_{k \\neq r} u_{ik} v_{ks}\\right)}{\\sum_{i \\in \\text{nonblank}(s)} u_{ir}^2}",
              legend: [
                "Xấp xỉ ma trận $M_{n \\times m} \\approx U_{n \\times d} V_{d \\times m}$ **chỉ tính sai số trên các ô đã biết (nonblank)** — khắc phục nhược điểm của SVD cổ điển (SVD không định nghĩa khi khuyết ô và coi ô trống là 0).",
                "Khởi tạo tốt: điền các phần tử bằng $\\sqrt{a/d}$ (với $a$ là trung bình các ô đã biết của $M$) cộng nhiễu ngẫu nhiên nhỏ, chạy từ nhiều điểm khởi đầu để tránh cực tiểu địa phương; chống overfitting bằng dịch chuyển một phần, dừng sớm hoặc trung bình nhiều phân rã."
              ]
            },
            {
              type: "formula",
              title: "Latent Factor Model có Regularization, Biases & Temporal Dynamics (Netflix Prize)",
              latex: "\\min_{P, Q, b} \\sum_{(x,i) \\in R} \\left(r_{xi} - (\\mu + b_x + b_i + q_i \\cdot p_x)\\right)^2 + \\lambda_1 \\sum_x \\|p_x\\|^2 + \\lambda_2 \\sum_i \\|q_i\\|^2 + \\lambda_3 \\sum_x b_x^2 + \\lambda_4 \\sum_i b_i^2",
              legend: [
                "Cập nhật **SGD** cho mỗi rating $r_{xi}$: sai số $\\epsilon_{xi} = 2(r_{xi} - q_i \\cdot p_x)$; $q_i \\leftarrow q_i + \\eta(\\epsilon_{xi} p_x - 2\\lambda_2 q_i)$, $p_x \\leftarrow p_x + \\eta(\\epsilon_{xi} q_i - 2\\lambda_1 p_x)$.",
                "**Bài học Netflix Prize (1 triệu USD)**: CineMatch RMSE = `0.9514` → Basic CF `0.94` → Latent Factors `0.90` → + Biases `0.89` → + Temporal Dynamics $b_x(t), b_i(t), p_x(t)$ `0.876` → Ensemble đa mô hình (BellKor's Pragmatic Chaos) thắng giải tại **`0.8563`** (giảm >10%)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch10",
      number: "Chương 10",
      title: "Khai phá đồ thị mạng xã hội (Mining Social-Network Graphs)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 10/ch10-graphs1.pdf",
      sourceLabel: "ch10-graphs1.pdf, ch10-graphs2.pdf & ch10n.pdf",
      overview: "Phát hiện cộng đồng tách rời bằng Girvan-Newman (Edge Betweenness & Modularity), phát hiện trực tiếp đồ thị hai phía đầy đủ K_{s,t}, phân hoạch phổ bằng ma trận Laplacian và vector Fiedler, cộng đồng chồng lấn (AGM & BigCLAM), SimRank, đếm tam giác tối ưu O(m^{3/2}) và đóng bắc cầu / ANF.",
      keyPoints: [
        {
          id: "ch10-1",
          title: "10.1 Girvan-Newman (Edge Betweenness), Modularity & Đồ thị hai phía $K_{s,t}$",
          blocks: [
            {
              type: "bullets",
              title: "Thuật toán Girvan-Newman (3 bước BFS) — Độ phức tạp $O(n \\cdot e)$",
              items: [
                "**Edge Betweenness**: Tổng tỷ lệ số đường đi ngắn nhất giữa mọi cặp đỉnh $(x, y)$ đi qua cạnh $e$. Cạnh nối giữa hai cộng đồng (cầu nối) có betweenness cực cao → lặp lại bước xóa cạnh có betweenness lớn nhất để tách cộng đồng phân cấp.",
                "**Bước 1 (BFS từ đỉnh gốc $X$)**: Phân tầng theo khoảng cách ngắn nhất từ $X$; chỉ giữ các cạnh đi giữa hai tầng liên tiếp (**DAG edges**), bỏ cạnh cùng tầng.",
                "**Bước 2 (Từ trên xuống — Đếm số đường đi ngắn nhất)**: Gán nhãn gốc $p_X = 1$; mỗi đỉnh $Y$ nhận nhãn bằng **tổng nhãn các đỉnh cha** của nó ở tầng ngay trên.",
                "**Bước 3 (Từ dưới lên — Tính Credit)**: Mỗi lá có credit $= 1$; đỉnh không phải lá có credit $= 1 + \\sum \\text{credit(cạnh đi xuống)}$; cạnh từ cha $Y_i$ xuống $Z$ nhận phần credit tỷ lệ với nhãn cha: $\\text{credit}(Y_i, Z) = \\text{credit}(Z) \\cdot \\frac{p_{Y_i}}{\\sum_j p_{Y_j}}$. Lặp với mọi gốc $X$, cộng dồn credit mọi cạnh rồi **CHIA 2** (vì mỗi đường đi ngắn nhất bị đếm 2 lần từ 2 đầu mút)."
              ]
            },
            {
              type: "formula",
              title: "Độ đo Modularity $Q$ & Điều kiện tồn tại đồ thị hai phía đầy đủ $K_{s,t}$",
              latex: "Q = \\frac{1}{2m} \\sum_{s \\in S} \\sum_{i, j \\in s} \\left(A_{ij} - \\frac{k_i k_j}{2m}\\right), \\qquad n\\left(\\frac{d}{n}\\right)^t \\ge s",
              legend: [
                "**Modularity $Q \\in [-1, 1]$**: so sánh số cạnh thực trong cộng đồng với kỳ vọng của mô hình ngẫu nhiên giữ nguyên phân phối bậc (Configuration Model). $Q \\in [0.3, 0.7]$ báo hiệu cấu trúc cộng đồng rất rõ — dùng để chọn điểm dừng tối ưu trong Girvan-Newman.",
                "**Tìm cộng đồng trực tiếp $K_{s,t}$**: Quy về bài toán **Frequent Itemsets** (mỗi nút bên phải là 1 giỏ hàng chứa các láng giềng bên trái; tập phổ biến cỡ $t$ có support $\\ge s$ chính là một $K_{s,t}$!)."
              ]
            }
          ]
        },
        {
          id: "ch10-2",
          title: "10.2 Phân hoạch đồ thị & Spectral Clustering (Ma trận Laplacian & Vector Fiedler)",
          blocks: [
            {
              type: "formula",
              title: "Normalized Cut, Ma trận Laplacian $L = D - A$ & Bài toán tối ưu Vector Fiedler",
              latex: "\\text{NCut}(A, B) = \\frac{\\text{cut}(A, B)}{\\text{vol}(A)} + \\frac{\\text{cut}(A, B)}{\\text{vol}(B)}, \\qquad L = D - A, \\qquad \\lambda_2 = \\min_{\\|x\\|=1,\\; x \\perp \\mathbf{1}} x^T L x = \\min \\sum_{(i,j)\\in E} (x_i - x_j)^2",
              legend: [
                "**Normalized Cut (Shi-Malik)**: khắc phục nhược điểm của Min-Cut thuần (hay cắt rời 1 đỉnh cô lập) bằng cách chia cho thể tích $\\text{vol}(A) = \\sum_{i \\in A} d_i$.",
                "**Tính chất ma trận Laplacian $L$**: đối xứng, nửa xác định dương (mọi trị riêng $\\lambda_i \\ge 0$), tổng mỗi hàng/cột bằng 0. Trị riêng nhỏ nhất luôn là $\\lambda_1 = 0$ ứng với $x_1 = \\mathbf{1}$.",
                "**Vector Fiedler $x_2$**: vector riêng ứng với trị riêng nhỏ thứ hai $\\lambda_2$ (thỏa $\\sum x_i = 0$). Để cực tiểu hóa $\\sum_{(i,j)\\in E}(x_i - x_j)^2$, các đỉnh nối với nhau có xu hướng cùng dấu → tách đồ thị thành 2 cụm theo dấu của $x_2$ (hoặc quét ngưỡng tối ưu NCut). Đảm bảo xấp xỉ Cheeger: $2\\alpha \\ge \\lambda_2 \\ge \\frac{\\alpha^2}{2 d_{\\max}}$."
              ]
            }
          ]
        },
        {
          id: "ch10-3",
          title: "10.3 Cộng đồng chồng lấn (AGM & BigCLAM), SimRank, Đếm tam giác & ANF",
          blocks: [
            {
              type: "formula",
              title: "Mô hình sinh AGM & BigCLAM (Overlapping Community Detection)",
              latex: "\\text{AGM: } P(u,v) = 1 - \\prod_{c \\in M_u \\cap M_v} (1 - p_c); \\qquad \\text{BigCLAM: } P(u,v) = 1 - e^{-F_u F_v^T}, \\quad \\ell(F) = \\sum_{(u,v)\\in E} \\log(1 - e^{-F_u F_v^T}) - \\sum_{(u,v)\\notin E} F_u F_v^T",
              legend: [
                "**Quan sát thực tế**: Vùng giao nhau (overlap) giữa nhiều cộng đồng có **mật độ cạnh cao hơn** vùng chỉ thuộc 1 cộng đồng.",
                "**BigCLAM**: nới lỏng thành viên rời rạc của AGM thành ma trận cường độ không âm $F \\ge 0$, tối ưu Log-Likelihood bằng Coordinate Gradient Ascent cực nhanh trong $O(|N(u)|)$ nhờ lưu sẵn tổng $\\sum_v F_v$ (xử lý đồ thị 100 triệu cạnh)."
              ]
            },
            {
              type: "bullets",
              title: "SimRank, Đếm tam giác & Đóng bắc cầu (Transitive Closure / ANF)",
              items: [
                "**SimRank (Random Walk with Restart)**: Đo độ tương tự với đỉnh nguồn $S$ bằng Topic-Sensitive PageRank chỉ teleport về đúng 1 đỉnh $S$: $v' = \\beta M v + (1-\\beta) e_S$. **Approximate SimRank** chỉ lan truyền phần dư $q_U > \\epsilon \\cdot d_U$ (giữ lại một nửa và chia một nửa cho láng giềng) giúp tìm cộng đồng cục bộ cực tiểu **Conductance** $\\phi(C) = \\frac{\\text{cut}(C, \\bar{C})}{\\min(\\text{vol}(C), \\text{vol}(\\bar{C}))}$.",
                "**Đếm tam giác (Counting Triangles)**: Thuật toán **Heavy-Hitter** đạt cận dưới tối ưu **$O(m^{3/2})$**: nút heavy-hitter có bậc $\\ge \\sqrt{m}$ (tối đa $2\\sqrt{m}$ nút → kiểm tra bộ ba hết $O(m^{3/2})$); các tam giác khác duyệt từ cạnh $(v_1, v_2)$ có $v_1$ không phải heavy-hitter ($v_1 \\prec v_2$) hết $O(m\\sqrt{m})$. Trên MapReduce: 3-way join với $b^3$ reducers tốn $3mb$ comm; tối ưu thứ tự $(h(i), i)$ giảm còn $\\binom{b+2}{3} \\approx b^3/6$ reducers và $mb$ comm.",
                "**Transitive Closure & ANF**: Linear TC cần $d$ vòng MapReduce ($d$ là đường kính đồ thị); **Recursive Doubling** & **Smart TC** chỉ cần **$\\log_2 d$ vòng** (Smart TC chia đường đi thành đầu dài $2^i$ và đuôi $\\le 2^i$ để không khám phá lặp cùng 1 đường); **ANF** dùng **Flajolet-Martin** lan truyền độ dài đuôi $R_i(x, d+1) = \\max(R_i(x, d), \\max_{x \\to y} R_i(y, d))$ để ước lượng kích thước lân cận mọi đỉnh."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch11",
      number: "Chương 11",
      title: "Giảm chiều dữ liệu: PCA, SVD & CUR (Dimensionality Reduction)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 11/ch11-dimred.pdf",
      sourceLabel: "ch11-dimred.pdf & ch11.pdf",
      overview: "Trị riêng/vector riêng ma trận đối xứng và Power Iteration với Deflation, phân tích thành phần chính PCA, phân rã giá trị kỳ dị SVD (xấp xỉ hạng-k tối ưu theo chuẩn Frobenius, quy tắc 80–90% năng lượng, truy vấn không gian khái niệm), và phân rã CUR bảo toàn tính thưa cho ma trận lớn.",
      keyPoints: [
        {
          id: "ch11-1",
          title: "11.1 Power Iteration, PCA & Phân rã giá trị kỳ dị SVD",
          blocks: [
            {
              type: "formula",
              title: "Phân rã SVD, Liên hệ Eigen-decomposition & Xấp xỉ hạng-$k$ tối ưu (Eckart-Young)",
              latex: "M_{m \\times n} = U_{m \\times r} \\Sigma_{r \\times r} V_{n \\times r}^T = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T; \\qquad M^T M = V \\Sigma^2 V^T, \\quad M M^T = U \\Sigma^2 U^T",
              legend: [
                "$U$ ($m \\times r$) và $V$ ($n \\times r$) là ma trận **trực chuẩn cột** ($U^TU = I, V^TV = I$); $\\Sigma$ đường chéo chứa các giá trị kỳ dị sắp giảm dần $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r > 0$.",
                "**Diễn giải khái niệm (Concepts)**: $U$ nối hàng (user/tài liệu) với khái niệm; $\\Sigma$ là cường độ mỗi khái niệm; $V$ nối cột (phim/từ) với khái niệm. Ánh xạ truy vấn mới $q$ vào không gian khái niệm: **$q_{\\text{concept}} = q V$** (có thể khớp 2 user dù không có rating chung!).",
                "**Tối ưu chuẩn Frobenius**: Giữ $k$ giá trị kỳ dị lớn nhất (đặt $\\sigma_{k+1} = \\dots = \\sigma_r = 0$) tạo ma trận $M_k$ hạng $k$ tối thiểu hóa $\\|M - M_k\\|_F^2 = \\sum_{i=k+1}^r \\sigma_i^2$. **Quy tắc thực nghiệm**: chọn $k$ giữ **80–90% năng lượng (energy)** $\\frac{\\sum_{i=1}^k \\sigma_i^2}{\\sum_{i=1}^r \\sigma_i^2}$.",
                "**Power Iteration + Deflation**: Tìm cặp riêng lớn nhất $(\\lambda_1, x_1)$ qua $x_{t+1} = Mx_t / \\|Mx_t\\|$, $\\lambda_1 = x_1^T M x_1$; sau đó triệt tiêu $M^* = M - \\lambda_1 x_1 x_1^T$ để tìm cặp riêng thứ hai."
              ]
            }
          ]
        },
        {
          id: "ch11-2",
          title: "11.2 Phân rã CUR (CUR Decomposition) — Bảo toàn tính thưa của Big Data",
          blocks: [
            {
              type: "definition",
              term: "Vì sao cần CUR thay SVD trên ma trận thưa khổng lồ?",
              content: "Ngay cả khi ma trận dữ liệu gốc $M$ rất **thưa (sparse)**, hai ma trận $U$ và $V$ của SVD đều **dày đặc (dense)** (tốn RAM khủng khiếp) và khó diễn giải (mỗi vector kỳ dị là tổ hợp tuyến tính của tất cả cột/hàng). **CUR** chọn trực tiếp $c$ cột thực ($C$) và $r$ hàng thực ($R$) từ $M$ nên **$C, R$ giữ nguyên tính thưa và dễ diễn giải**; chỉ ma trận lõi $U$ kích thước nhỏ là dày đặc!"
            },
            {
              type: "formula",
              title: "Xác suất lấy mẫu Frobenius, Chuẩn hóa & Ma trận lõi $U$ của CUR",
              latex: "q_j = \\frac{\\sum_i m_{ij}^2}{\\|M\\|_F^2}, \\quad p_i = \\frac{\\sum_j m_{ij}^2}{\\|M\\|_F^2}; \\qquad C_{:, t} = \\frac{M_{:, j}}{\\sqrt{c\\, q_j}}, \\quad R_{t, :} = \\frac{M_{i, :}}{\\sqrt{r\\, p_i}}; \\qquad W = X\\Sigma Y^T",
              legend: [
                "Lấy mẫu ngẫu nhiên có hoàn lại (quan trọng hơn → xác suất cao hơn theo bình phương chuẩn Frobenius). Nếu 1 cột/hàng bị chọn trùng $k$ lần, có thể gộp thành 1 bản và nhân với $\\sqrt{k}$.",
                "**Lưu ý 2 quy ước ma trận $U$ trong tài liệu MMDS**: Khi lấy $W$ là giao của các cột/hàng đã chọn từ $M$ và phân rã $W = X\\Sigma Y^T$: (a) **Trong sách giáo trình Mục 11.4.1** (với $C, R$ đã chia $\\sqrt{c q_j}, \\sqrt{r p_i}$): dùng $U = Y(\\Sigma^+)^2 X^T$; (b) **Trong slide `ch11-dimred.pdf`** (chuẩn Drineas với $W$ là giao trực tiếp của $C$ và $R$): dùng giả nghịch đảo Moore-Penrose $U = W^+ = Y\\Sigma^+ X^T$ (với $\\Sigma^+_{ii} = 1/\\sigma_i$ nếu $\\sigma_i \\neq 0$, còn lại $0$).",
                "**Định lý Drineas et al.**: CUR chạy trong $O(mn)$ đạt $\\|M - CUR\\|_F \\le \\|M - M_k\\|_F + \\epsilon \\|M\\|_F$ với xác suất $\\ge 1 - \\delta$ (thực tế thường chọn $c = r \\approx 4k$)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch12",
      number: "Chương 12",
      title: "Học máy quy mô lớn (Large-Scale Machine Learning)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 12/ch12-ml1.pdf",
      sourceLabel: "ch12-ml1.pdf, ch12-ml2.pdf & ch12n.pdf",
      overview: "Kiến trúc học có giám sát (Batch, Online, Active Learning), Perceptron & thuật toán Winnow, Support-Vector Machines (lề cực đại, Hinge Loss và giải bằng Batch/Stochastic/Minibatch Gradient Descent song song), học láng giềng gần nhất (k-NN, Voronoi, Kernel Regression, VA-Files/LSH) và Cây quyết định / Rừng quyết định song song.",
      keyPoints: [
        {
          id: "ch12-1",
          title: "12.1 Perceptron, Thuật toán Winnow & Song song hóa trên MapReduce",
          blocks: [
            {
              type: "formula",
              title: "Quy tắc cập nhật Perceptron & Thủ thuật hấp thụ ngưỡng $\\theta$",
              latex: "y' = w \\cdot x; \\quad \\text{Nếu } y' \\cdot y \\le 0: \\; w \\leftarrow w + \\eta\\, y\\, x; \\qquad w' = [w_1, \\dots, w_d, \\theta], \\; x' = [x_1, \\dots, x_d, -1]",
              legend: [
                "**Perceptron** hội tụ nếu và chỉ nếu dữ liệu **tách tuyến tính (linearly separable)**; nếu không tách tuyến tính sẽ lặp vô hạn (cần điều kiện dừng: số vòng cố định, lỗi trên tập kiểm định không giảm, giảm dần $\\eta_t = \\eta_0 / (1+ct)$).",
                "**Winnow Algorithm**: dành cho đặc trưng nhị phân $0/1$ với trọng số luôn dương (khởi tạo $w = \\mathbf{1}, \\theta = d$). Khi $y=+1$ bị đoán sai ($w\\cdot x \\le \\theta$): nhân đôi $w_i \\leftarrow 2w_i$ tại các chiều $x_i=1$; khi $y=-1$ bị đoán sai ($w\\cdot x \\ge \\theta$): chia đôi $w_i \\leftarrow w_i/2$ tại các chiều $x_i=1$.",
                "**Song song hóa Perceptron (Batch MapReduce)**: Cố định vector $w$, các Map task tính lượng cập nhật $\\eta y x_i$ cho các điểm sai trong chunk của mình và phát `(i, eta*y*x_i)`; Reduce cộng dồn theo chiều `i` cập nhật $w$."
              ]
            }
          ]
        },
        {
          id: "ch12-2",
          title: "12.2 Support-Vector Machines (SVM), Hinge Loss & Gradient Descent / SGD",
          blocks: [
            {
              type: "formula",
              title: "Hàm mục tiêu Soft-Margin SVM (Hinge Loss) & Đạo hàm dưới (Subgradient)",
              latex: "f(w, b) = \\frac{1}{2}\\|w\\|^2 + C \\sum_{i=1}^{n} \\max\\!\\big(0,\\; 1 - y_i(w \\cdot x_i + b)\\big), \\qquad \\frac{\\partial f}{\\partial w_j} = w_j + C \\sum_{i=1}^{n} \\begin{cases} 0 & \\text{nếu } y_i(w\\cdot x_i + b) \\ge 1 \\\\ -y_i x_{ij} & \\text{ngược lại} \\end{cases}",
              legend: [
                "**Chuẩn hóa siêu phẳng**: Đặt hai biên hỗ trợ tại $w\\cdot x + b = \\pm 1 \\implies$ độ rộng lề $\\gamma = \\frac{1}{\\|w\\|}$. Cực đại lề $\\gamma$ tương đương cực tiểu $\\frac{1}{2}\\|w\\|^2$.",
                "**Tham số điều chuẩn $C$**: $C$ **lớn** → phạt nặng điểm sai/vi phạm lề (chấp nhận lề hẹp hơn); $C$ **nhỏ** → ưu tiên lề rộng $\\|w\\|$ nhỏ (chấp nhận một số điểm lọt vào trong lề).",
                "**Batch GD vs SGD vs Minibatch GD**: Batch GD quét cả $n$ điểm mỗi bước (dễ song song hóa trên MapReduce nhưng chậm khi $n$ cực lớn); **SGD** cập nhật sau từng điểm (hội tụ cực nhanh trên Big Data nhưng tuần tự, dao động nhiễu); **Minibatch GD** cân bằng giữa tốc độ hội tụ và khả năng song song."
              ]
            }
          ]
        },
        {
          id: "ch12-3",
          title: "12.3 k-Nearest Neighbors (k-NN), Decision Trees & Decision Forests",
          blocks: [
            {
              type: "formula",
              title: "Ba độ đo độ hỗn tạp (Impurity) của Decision Tree & Kernel Regression",
              latex: "\\text{Accuracy} = 1 - \\max_i p_i, \\quad \\text{GINI} = 1 - \\sum_{i=1}^{k} p_i^2, \\quad \\text{Entropy} = \\sum_{i=1}^{k} p_i \\log_2\\!\\left(\\frac{1}{p_i}\\right); \\qquad \\hat{y}(q) = \\frac{\\sum_i w_i y_i}{\\sum_i w_i}",
              legend: [
                "**Tính lồi (Convexity)**: GINI và Entropy là hàm lõm chặt (sách MMDS gọi là *convex* theo chiều nằm trên dây cung) nên luôn phân biệt tốt các phép chia cải thiện độ thuần khiết; **Accuracy không lồi chặt** nên dễ bỏ sót phép chia tốt!",
                "**Chọn điểm chia nút Decision Tree**: Thuộc tính số → sắp xếp + tổng tích lũy song song $O(\\log n)$ bước; thuộc tính phân loại (2 lớp) → sắp xếp các giá trị theo tỷ lệ thuộc lớp 1 rồi chia tiền tố. Chống overfitting bằng **Node Pruning** (dùng tập validation) và **Decision Forests** (tập hợp nhiều cây nông xây song song, bỏ phiếu hoặc học trọng số tổ hợp).",
                "**k-NN cho dữ liệu lớn**: 2D dùng **Voronoi Diagram** ($O(n\\log n)$ xây, $O(\\log n)$ truy vấn); chiều cao gặp lời nguyền số chiều → dùng **VA-Files** (nén bit cao lọc ứng viên 2 bước), **Giảm chiều SVD/PCA**, hoặc **LSH** cho khoảng cách phi-Euclidean."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch13",
      number: "Chương 13",
      title: "Mạng nơ-ron và Học sâu (Neural Nets and Deep Learning)",
      sourceFile: "../Khai phá dữ liệu lớn/Chapter 13/ch13.pdf",
      sourceLabel: "ch13.pdf (MMDS ấn bản v3)",
      overview: "Chương mới của MMDS v3: Mạng truyền thẳng dày đặc (Dense Feedforward Nets), các hàm kích hoạt & hàm mất mát (Sigmoid, Tanh, Softmax, ReLU/ELU; MSE, Huber Loss, Cross-Entropy & KL-Divergence), đồ thị tính toán và thuật toán Lan truyền ngược (Backpropagation), Mạng tích chập CNN (im2col trên GPU), Mạng hồi quy RNN/BPTT/LSTM và các kỹ thuật điều chuẩn (L1/L2, Dropout, Early Stopping, Augmentation).",
      keyPoints: [
        {
          id: "ch13-1",
          title: "13.1 Mạng truyền thẳng, Hàm kích hoạt & Hàm mất mát",
          blocks: [
            {
              type: "formula",
              title: "Hàm kích hoạt cốt lõi & Đạo hàm + Softmax ổn định số",
              latex: "\\sigma(x) = \\frac{1}{1+e^{-x}} \\;(\\sigma' = y(1-y)), \\quad \\tanh(x) = 2\\sigma(2x)-1 \\;(\\tanh' = 1-y^2), \\quad \\mu(x_i) = \\frac{e^{x_i - c}}{\\sum_j e^{x_j - c}} \\;(c = \\max_j x_j)",
              legend: [
                "**ReLU** $f(x) = \\max(0, x)$: không bão hòa khi $x > 0$, tính toán siêu nhanh (không hàm mũ), nhưng gặp **dying ReLU** khi $x < 0$ → khắc phục bằng **Leaky ReLU** ($\\alpha x$ khi $x < 0$), **PReLU** (học $\\alpha$) và **ELU** ($\\alpha(e^x - 1)$ khi $x < 0$).",
                "**Mẹo ổn định Softmax**: trừ $c = \\max_j x_j$ ở mọi thành phần để $e^{x_j - c} \\in (0, 1]$, tránh tràn số floating-point."
              ]
            },
            {
              type: "formula",
              title: "Hàm mất mát Hồi quy (MSE, Huber) & Phân loại (Cross-Entropy, KL-Divergence)",
              latex: "L_{\\delta}(z) = \\begin{cases} z^2 & |z| \\le \\delta \\\\ 2\\delta(|z| - \\frac{1}{2}\\delta) & |z| > \\delta \\end{cases}; \\qquad H(p, q) = -\\sum_i p_i \\log q_i, \\quad D(p \\| q) = H(p, q) - H(p)",
              legend: [
                "**Huber Loss**: bình phương khi sai số nhỏ (mượt quanh 0) và tuyến tính khi $|z| > \\delta$ → **chống nhiễu ngoại lai (outliers)** tốt hơn nhiều so với MSE.",
                "**Cross-Entropy & KL-Divergence**: cực tiểu $D(p \\| q)$ tương đương cực tiểu $H(p, q)$ vì $H(p)$ không phụ thuộc tham số mô hình. Khi kết hợp **Softmax + Cross-Entropy**, đạo hàm cực kỳ gọn đẹp và không bão hòa: **$\\nabla_y l = q - p$**!"
              ]
            }
          ]
        },
        {
          id: "ch13-2",
          title: "13.2 Đồ thị tính toán (Compute Graphs) & Lan truyền ngược (Backpropagation)",
          blocks: [
            {
              type: "formula",
              title: "Quy tắc dây chuyền vector–Jacobian trong Backpropagation",
              latex: "g(a) = \\nabla_a L = J_a(b)\\, g(b), \\qquad u = Wx,\\; v = u+b,\\; y = \\sigma(v) \\implies g(v) = [y \\circ (1-y)] \\circ g(y),\\; g(b)=g(u)=g(v),\\; g(w_i)=g(u_i)x",
              legend: [
                "**Compute Graph**: là đồ thị có hướng không chu trình (DAG); lan truyền xuôi (forward) tính mất mát $L$, lan truyền ngược (backward) tính gradient từ đầu ra về từng tham số bằng quy tắc dây chuyền.",
                "**Tensors**: mảng $n$ chiều biểu diễn dữ liệu ảnh/lớp; cài đặt Backprop quy về vector bằng thao tác **duỗi phẳng (flattening)**."
              ]
            }
          ]
        },
        {
          id: "ch13-3",
          title: "13.3 Mạng tích chập CNN & Mạng hồi quy RNN / LSTM",
          blocks: [
            {
              type: "formula",
              title: "Kích thước đầu ra, Số tham số CNN & Cài đặt GPU (im2col)",
              latex: "n = \\frac{m - f + 2p}{s} + 1, \\qquad \\text{\\#Params} = k(d f^2 + 1), \\qquad C = Y^T F + B",
              legend: [
                "Ảnh đầu vào $m \\times m \\times d$ ($d$ kênh màu), $k$ bộ lọc (filters) kích thước $f \\times f$, bước trượt (stride) $s$, đệm 0 (zero padding) $p$ → đầu ra $n \\times n \\times k$. **Chia sẻ trọng số (Weight Sharing)** giảm hàng chục triệu tham số xuống chỉ vài nghìn!",
                "**Pooling Layer** (Max/Avg Pooling, phổ biến $f=2, s=2$): giảm kích thước không gian, bảo toàn số kênh, tạo tính bất biến với dịch chuyển nhỏ. Cài đặt CNN trên GPU biến đổi tích chập thành 1 phép nhân ma trận lớn $C = Y^T F + B$ (ma trận $Y$ kích thước $df^2 \\times n^2$)."
              ]
            },
            {
              type: "formula",
              title: "Phương trình RNN & Kiến trúc LSTM (giải quyết Vanishing Gradients)",
              latex: "\\text{RNN: } s_t = f(Ux_t + Ws_{t-1} + b), \\quad y_t = g(Vs_t + c); \\qquad \\text{LSTM: } c_t = c_{t-1} \\circ f_t + h_t \\circ i_t, \\quad s_t = \\tanh(c_t \\circ o_t)",
              legend: [
                "**BPTT (Backpropagation Through Time)** trên RNN sinh tích chuỗi ma trận $\\prod_{k=i+1}^t Q_k$: với `tanh` dẫn đến **tiêu biến đạo hàm (Vanishing Gradients)** không học được phụ thuộc xa; với ReLU dẫn đến **bùng nổ đạo hàm (Exploding Gradients)** (khắc phục tạm bằng *gradient clipping*).",
                "**LSTM** tách 2 trạng thái: bộ nhớ dài hạn (**cell state $c_t$**) và bộ nhớ làm việc (**hidden state $s_t$**), điều khiển qua 3 cổng Sigmoid: **Forget Gate** $f_t = \\sigma(W_f s_{t-1} + U_f x_t + b_f)$, **Input Gate** $i_t = \\sigma(W_i s_{t-1} + U_i x_t + b_i)$ (cùng ứng viên $h_t = \\tanh(W_h s_{t-1} + U_h x_t + b_h)$), **Output Gate** $o_t = \\sigma(W_o s_{t-1} + U_o x_t + b_o)$. Biến thể gọn hơn: **GRU** (gộp còn 1 trạng thái).",
                "Xử lý chuỗi độ dài thay đổi: **Zero-padding** + **Bucketing**."
              ]
            }
          ]
        },
        {
          id: "ch13-4",
          title: "13.4 Điều chuẩn chống Overfitting trong Học sâu (Regularization)",
          blocks: [
            {
              type: "table",
              caption: "4 kỹ thuật Regularization cốt lõi trong MMDS Chương 13",
              headers: ["Kỹ thuật", "Cơ chế hoạt động", "Đặc điểm nổi bật"],
              rows: [
                ["Norm Penalties ($L_2$ / $L_1$)", "$L = L_0 + \\alpha\\|w\\|^2$ ($L_2$) hoặc $L = L_0 + \\alpha\\sum |w_i|$ ($L_1$).", "$L_2$ phổ biến và hiệu quả nhất; $L_1$ đẩy nhiều trọng số về đúng 0 (nén mô hình thưa)."],
                ["Dropout", "Mỗi minibatch SGD xóa ngẫu nhiên tỷ lệ $p$ nút ẩn; khi dự đoán giữ đủ nút nhưng nhân trọng số đầu ra với tỷ lệ phù hợp.", "Giả lập **ensemble** của vô số mạng nơ-ron con có cấu trúc khác nhau mà không tốn chi phí lưu nhiều mạng."],
                ["Early Stopping", "Tách 3 tập **Train / Validation / Test**; dừng huấn luyện ngay khi **Validation Loss** bắt đầu tăng trở lại.", "KHÔNG được dừng theo Test Loss vì sẽ làm rò rỉ thông tin và overfit vào tập Test."],
                ["Dataset Augmentation", "Tạo thêm mẫu huấn luyện tổng hợp bằng phép biến đổi giữ nguyên nhãn (xoay nhẹ ảnh chữ số, thêm nhiễu).", "Đưa tri thức miền (domain knowledge) vào giúp tăng kích thước tập train hiệu quả."]
              ]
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
      title: "Thiết kế MapReduce (Join, Nhân ma trận 1-step/2-step) & Tính Communication Cost",
      relatedChapter: "Chương 2 — MapReduce & Complexity",
      recognition: "Đề bài yêu cầu: viết cặp hàm Map & Reduce (mã giả hoặc luồng `(key, value)`) cho bài toán thống kê/quan hệ/nhân ma trận, đánh giá có dùng được Combiner không, hoặc tối ưu chi phí truyền thông (Communication Cost) / Replication Rate cho Multiway Join hoặc Matrix Multiply.",
      coreFormulas: [
        { name: "Natural Join R(A,B) ⋈ S(B,C)", latex: "\\text{Map}: (a,b)\\in R \\mapsto (b,(R,a)),\\; (b,c)\\in S \\mapsto (b,(S,c))", note: "Khóa là thuộc tính chung B; nhớ gắn thẻ nguồn R/S!" },
        { name: "Multiway Join R(A,B) ⋈ S(B,C) ⋈ T(C,D)", latex: "b = \\sqrt{\\frac{kr}{t}}, \\quad c = \\sqrt{\\frac{kt}{r}}, \\quad \\text{Comm}_{\\text{Red}} = s + 2\\sqrt{krt}", note: "Với bc = k reducers; tổng chi phí cả Map là r + 2s + t + 2√(krt)." },
        { name: "Replication Rate & MatMul 1-pass vs 2-pass", latex: "r = \\frac{\\sum_{i} q_i}{|\\text{Inputs}|}, \\quad \\text{Comm}_{1\\text{-pass}} = \\frac{4n^4}{q}, \\quad \\text{Comm}_{2\\text{-pass}} = \\frac{3\\sqrt{2}\\,n^3}{\\sqrt{q}}", note: "q là reducer size; 2-pass thắng 1-pass hệ số O(√n) khi q nhỏ." }
      ],
      steps: [
        { step: "Bước 1: Xác định khóa gom nhóm (Key)", detail: "Tự hỏi: những phần tử đầu vào nào CẦN GẶP NHAU tại cùng một Reducer để tính ra 1 kết quả? Biến chỉ số chung đó làm `key` (ví dụ: thuộc tính chung `b` cho Natural Join; chỉ số chung `j` cho MR1 của nhân ma trận 2 bước; cặp `(i, k)` cho nhân ma trận 1 bước)." },
        { step: "Bước 2: Thiết kế Value kèm thẻ định danh (Tag)", detail: "Nếu đầu vào đến từ nhiều bảng/ma trận (như $R, S$ hoặc $M, N$), BẮT BUỘC gắn nhãn nguồn (`'R'`, `'S'` hoặc `'M'`, `'N'`) và tọa độ phụ vào `value` để Reduce phân biệt được nguồn gốc." },
        { step: "Bước 3: Viết hàm Reduce & kiểm tra Combiner", detail: "Reduce nhận `(key, [v1, v2, ...])`, tách danh sách theo thẻ nguồn rồi ghép cặp/tổng hợp. Kiểm tra Combiner: chỉ dùng trực tiếp nếu Reduce có tính **kết hợp và giao hoán**." },
        { step: "Bước 4: Tính Communication Cost & Replication Rate", detail: "Đếm tổng số cặp `(k, v)` đầu vào Map (bằng kích thước dữ liệu gốc) + tổng số cặp `(k, v)` từ Map gửi tới Reduce. Nếu tối ưu số bucket $b, c$, lập hàm Lagrange $L = \\text{Comm} - \\lambda(bc - k)$ và giải đạo hàm bằng 0." }
      ],
      presentationTemplate: "1. **Biểu diễn Input/Output**: Nêu rõ dạng tuple đầu vào và cặp `(key, value)` đầu ra.\n2. **Hàm Map**: Viết rõ với mỗi phần tử input sẽ phát ra các cặp `(key, value)` nào.\n3. **Giai đoạn Shuffle/Group**: Mô tả danh sách giá trị hội tụ tại mỗi khóa.\n4. **Hàm Reduce**: Viết rõ cách xử lý danh sách và kết quả phát ra (kèm nhận xét Combiner).\n5. **Đánh giá chi phí**: Tính rõ Reducer Size $q$, Replication Rate $r$ và Communication Cost.",
      workedExamples: [
        {
          title: "Ví dụ 1.1: Tối ưu Multiway Join $R(A,B) \\bowtie S(B,C) \\bowtie T(C,D)$ và so sánh với 2-way Join",
          problem: "Cho 3 bảng $R(A,B)$, $S(B,C)$, $T(C,D)$ có kích thước lần lượt là $r = 10^6$, $s = 2\\times 10^6$, $t = 4\\times 10^6$ bản ghi. Thực hiện phép nối 3 chiều trong 1 job MapReduce với $k = 16$ reducers (băm $B$ vào $b$ bucket, $C$ vào $c$ bucket với $bc = 16$). Hãy tìm $b, c$ tối ưu và tính chi phí truyền thông (Map + Reduce).",
          solutionSteps: [
            "**Bước 1 (Lập biểu thức chi phí Reduce)**: Mỗi tuple của $S(v, w)$ biết cả $B, C$ nên gửi đến đúng $1$ reducer $(h(v), g(w))$ → tốn $s$. Mỗi tuple của $R(u, v)$ không biết $C$ nên phải gửi đến cả $c$ reducers $(h(v), y)$ → tốn $cr$. Tương tự, mỗi tuple của $T(w, x)$ gửi đến $b$ reducers $(z, g(w))$ → tốn $bt$. Vậy $\\text{Comm}_{\\text{Red}} = s + cr + bt$.",
            "**Bước 2 (Tìm $b, c$ tối ưu theo Lagrange)**: Áp dụng công thức tối ưu với $bc = k = 16$:\n$$b = \\sqrt{\\frac{kr}{t}} = \\sqrt{\\frac{16 \\times 10^6}{4\\times 10^6}} = \\sqrt{4} = 2$$\n$$c = \\sqrt{\\frac{kt}{r}} = \\sqrt{\\frac{16 \\times 4\\times 10^6}{10^6}} = \\sqrt{64} = 8$$\nKiểm tra điều kiện: $b \\cdot c = 2 \\times 8 = 16 = k$ (thỏa mãn!).",
            "**Bước 3 (Tính Communication Cost)**:\n- Chi phí đầu vào Map: $r + s + t = 10^6 + 2\\times 10^6 + 4\\times 10^6 = 7\\times 10^6$ tuples.\n- Chi phí đầu vào Reduce: $s + cr + bt = 2\\times 10^6 + 8(10^6) + 2(4\\times 10^6) = (2 + 8 + 8)\\times 10^6 = 18\\times 10^6$ tuples (kiểm chứng: $s + 2\\sqrt{krt} = 2\\times 10^6 + 2\\sqrt{16\\cdot 4\\cdot 10^{12}} = 2\\times 10^6 + 16\\times 10^6 = 18\\times 10^6$).\n- Tổng Communication Cost $= 7\\times 10^6 + 18\\times 10^6 = 25\\times 10^6$ tuples."
          ],
          finalAnswer: "Chọn $b = 2$ bucket cho thuộc tính $B$ và $c = 8$ bucket cho thuộc tính $C$; tổng chi phí truyền thông tối ưu là $25 \\times 10^6$ bản ghi ($7 \\times 10^6$ cho Map và $18 \\times 10^6$ cho Reduce)."
        },
        {
          title: "Ví dụ 1.2: So sánh Nhân ma trận $2\\times 2$ bằng 1 bước vs 2 bước MapReduce",
          problem: "Cho $M = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ và $N = \\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$. Trình bày các cặp `(key, value)` sinh ra tại bước Map và Reduce để tính $P = MN$ bằng phương pháp 1 bước (1-step) và cho biết Replication Rate $r$, Reducer Size $q$.",
          solutionSteps: [
            "**Bước 1 (Hàm Map 1-step)**: Với ma trận $2\\times 2$ ($n=2$):\n- Từ $M$: $m_{11}=1 \\mapsto ((1,1),(M,1,1)),\\; ((1,2),(M,1,1))$; $m_{12}=2 \\mapsto ((1,1),(M,2,2)),\\; ((1,2),(M,2,2))$; tương tự $m_{21}=3, m_{22}=4$ phát cho khóa $(2,1)$ và $(2,2)$.\n- Từ $N$: $n_{11}=5 \\mapsto ((1,1),(N,1,5)),\\; ((2,1),(N,1,5))$; $n_{21}=7 \\mapsto ((1,1),(N,2,7)),\\; ((2,1),(N,2,7))$; tương tự $n_{12}=6, n_{22}=8$ phát cho khóa $(1,2)$ và $(2,2)$.",
            "**Bước 2 (Hàm Reduce tại khóa `(1, 1)`)**: Danh sách nhận được là `[(M,1,1), (M,2,2), (N,1,5), (N,2,7)]`. Ghép theo $j$: $j=1 \\Rightarrow 1\\times 5 = 5$; $j=2 \\Rightarrow 2\\times 7 = 14$. Cộng lại: $p_{11} = 5 + 14 = 19$. Tương tự thu được $p_{12}=22, p_{21}=43, p_{22}=50$.",
            "**Bước 3 (Thông số $q$ và $r$)**: Có $2n^2 = 8$ đầu vào; mỗi đầu vào tạo $n = 2$ cặp key-value → tổng 16 cặp → **Replication Rate $r = 16/8 = 2 = n$**. Mỗi reducer `(i, k)` nhận đúng $2n = 4$ giá trị → **Reducer Size $q = 4 = 2n$** (thỏa mãn $qr = 8 = 2n^2$)."
          ],
          finalAnswer: "$P = \\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$, với $r = 2$ và $q = 4$."
        }
      ],
      mnemonics: [
        "Nhớ mẹo Join: **Khóa = Cột chung**, **Value = (Tên bảng, Cột riêng)**.",
        "Nhớ mẹo Multiway Join: Bảng $R$ lớn hơn $T$ thì phải nhân bản $R$ ít hơn ($c$ nhỏ, $b$ lớn) → **$b$ tỷ lệ thuận với $\\sqrt{r/t}$**!"
      ],
      commonTraps: [
        "Quên gắn thẻ nguồn `(M, ...)` / `(N, ...)` hoặc `(R, ...)` / `(S, ...)` khiến Reducer không biết phần tử thuộc bảng nào để ghép.",
        "Dùng Combiner trực tiếp cho hàm `AVG` (SAI! Vì trung bình không có tính kết hợp: $\\text{avg}(\\text{avg}(1,3), 5) = 3.5 \\neq \\text{avg}(1,3,5)=3$; phải xuất `(sum, count)` mới dùng Combiner được).",
        "Nhầm lẫn trong nhân ma trận 1-step: $m_{ij}$ nhân bản theo số cột $k$ của $N$, còn $n_{jk}$ nhân bản theo số hàng $i$ của $M$."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex2",
      tag: "Dạng 2",
      difficulty: "Trọng tâm thi",
      title: "Tìm văn bản tương tự: k-Shingling, MinHash Signature Matrix & LSH Banding",
      relatedChapter: "Chương 3 — Finding Similar Items",
      recognition: "Đề bài cho chuỗi văn bản hoặc ma trận đặc trưng 0/1 (Characteristic Matrix) kèm các hàm băm $h_1(x), h_2(x), \\dots$ yêu cầu tính ma trận chữ ký MinHash, ước lượng Jaccard Similarity, hoặc cho $n$ hàng chia thành $b$ bands $\\times r$ rows yêu cầu tính xác suất thành cặp ứng viên và ngưỡng $t$.",
      coreFormulas: [
        { name: "Độ tương tự Jaccard", latex: "\\text{SIM}(S, T) = \\frac{|S \\cap T|}{|S \\cup T|}", note: "Với MinHash: Pr[h(S) = h(T)] = SIM(S, T)." },
        { name: "Cập nhật Ma trận chữ ký MinHash", latex: "\\text{Nếu } M[r, c] = 1: \\quad \\text{SIG}(i, c) \\leftarrow \\min\\big(\\text{SIG}(i, c),\\; h_i(r)\\big)", note: "Khởi tạo SIG toàn +∞; quét từ hàng r = 0 đến cuối." },
        { name: "Đường cong chữ S (LSH Banding)", latex: "p(s) = 1 - (1 - s^r)^b, \\qquad t \\approx \\left(\\frac{1}{b}\\right)^{1/r}", note: "b bands × r rows = n chữ ký." }
      ],
      steps: [
        { step: "Bước 1: Lập bảng giá trị hàm băm cho mọi hàng $r$", detail: "Tính sẵn cột $h_1(r), h_2(r), \\dots$ với $r = 0, 1, \\dots, k-1$. Kiểm tra xem hàm băm $h(x) = (ax+b) \\bmod m$ có phải hoán vị thật không (chỉ là hoán vị thật khi $\\gcd(a, m) = 1$)." },
        { step: "Bước 2: Quét từng hàng cập nhật Signature Matrix", detail: "Khởi tạo bảng `SIG` toàn $\\infty$. Với mỗi hàng $r$, chỉ nhìn các cột $c$ có giá trị `1` tại hàng $r$ và lấy $\\min$ với $h_i(r)$. (Mẹo kiểm tra nhanh cuối bài: giá trị $SIG(i, c)$ chính là $\\min\\{h_i(r) \\mid M[r, c] = 1\\}$!)" },
        { step: "Bước 3: So sánh ước lượng MinHash vs Jaccard thực", detail: "Ước lượng $\\widehat{\\text{SIM}}(C_a, C_b) = \\frac{\\text{số hàng trùng nhau trong SIG}}{\\text{tổng số hàm băm}}$." },
        { step: "Bước 4: Tính xác suất ứng viên & chọn $(b, r)$ trong LSH", detail: "Thay trực tiếp $s, r, b$ vào $1 - (1 - s^r)^b$ và ước lượng ngưỡng $t \\approx (1/b)^{1/r}$." }
      ],
      presentationTemplate: "1. **Bảng hàm băm**: Liệt kê đầy đủ cột $h_1(r), h_2(r), \\dots$ cạnh ma trận đặc trưng.\n2. **Quá trình cập nhật từng hàng**: Ghi rõ ma trận `SIG` sau mỗi hàng $r = 0, 1, \\dots$ (hoặc trình bày bảng tiến trình).\n3. **Kết quả Signature Matrix & Kiểm chứng**: Đối chiếu $\\widehat{\\text{SIM}}$ từ chữ ký với $\\text{SIM}$ thực.\n4. **Phân tích LSH**: Tính rõ $s^r$, $1-s^r$, $(1-s^r)^b$, $1-(1-s^r)^b$ và ngưỡng $t$.",
      workedExamples: [
        {
          title: "Ví dụ 2.1: Tính Ma trận chữ ký MinHash (MMDS Example 3.8)",
          problem: "Cho ma trận đặc trưng 5 hàng (đánh số $0 \\dots 4$) cho 4 tập $S_1 = \\{0,3\\}, S_2 = \\{2\\}, S_3 = \\{1,3,4\\}, S_4 = \\{0,2,3\\}$ và hai hàm băm $h_1(x) = (x+1) \\bmod 5$, $h_2(x) = (3x+1) \\bmod 5$. Tính ma trận chữ ký MinHash và so sánh ước lượng $\\widehat{\\text{SIM}}(S_1, S_4)$ với Jaccard thực.",
          solutionSteps: [
            "**Bước 1 (Tính giá trị băm cho hàng $r = 0, 1, 2, 3, 4$)**:\n- $r=0$: $h_1(0)=1, h_2(0)=1$ (cột có 1: $S_1, S_4$)\n- $r=1$: $h_1(1)=2, h_2(1)=4$ (cột có 1: $S_3$)\n- $r=2$: $h_1(2)=3, h_2(2)=2$ (cột có 1: $S_2, S_4$)\n- $r=3$: $h_1(3)=4, h_2(3)=0$ (cột có 1: $S_1, S_3, S_4$)\n- $r=4$: $h_1(4)=0, h_2(4)=3$ (cột có 1: $S_3$).",
            "**Bước 2 (Cập nhật `SIG` tuần tự từ $\\infty$)**:\n- Sau $r=0$: $S_1=[1,1],\\; S_2=[\\infty,\\infty],\\; S_3=[\\infty,\\infty],\\; S_4=[1,1]$.\n- Sau $r=1$: $S_3 \\leftarrow [2, 4]$.\n- Sau $r=2$: $S_2 \\leftarrow [3, 2]$; $S_4$ giữ $[1, 1]$ vì $\\min(1,3)=1, \\min(1,2)=1$.\n- Sau $r=3$: $h_1(3)=4$ lớn hơn giá trị hiện có ở $S_1, S_3, S_4$ nên giữ nguyên hàng 1; $h_2(3)=0$ nhỏ hơn nên hàng 2 của $S_1, S_3, S_4$ đều thành $0$ → $S_1=[1,0], S_2=[3,2], S_3=[2,0], S_4=[1,0]$.\n- Sau $r=4$: $S_3$ cập nhật $h_1: \\min(2,0)=0$, giữ $h_2=0$ → $S_3=[0, 0]$.",
            "**Bước 3 (Đối chiếu Jaccard)**: Từ chữ ký cuối cùng $S_1=[1,0]^T$ và $S_4=[1,0]^T$ trùng nhau $2/2$ hàng → $\\widehat{\\text{SIM}}(S_1, S_4) = 1.0$. Độ tương tự thực $\\text{SIM}(S_1, S_4) = |\\{0,3\\}| / |\\{0,2,3\\}| = 2/3 \\approx 0.667$ (lệch do chỉ dùng 2 hàm băm nhỏ; với 100–200 hàm sẽ tiệm cận sát $2/3$)."
          ],
          finalAnswer: "Ma trận chữ ký cuối: $S_1 = [1, 0]^T,\\; S_2 = [3, 2]^T,\\; S_3 = [0, 0]^T,\\; S_4 = [1, 0]^T$."
        },
        {
          title: "Ví dụ 2.2: Tính xác suất ứng viên & ngưỡng LSH Banding (MMDS Example 3.12)",
          problem: "Với chữ ký dài $n = 100$ được chia thành $b = 20$ bands, mỗi band $r = 5$ rows. Tính ngưỡng chuyển tiếp gần đúng $t$ và xác suất trở thành cặp ứng viên của cặp tài liệu có Jaccard $s = 0.8$ (cần phát hiện) và $s = 0.3$ (cần loại bỏ).",
          solutionSteps: [
            "**Bước 1 (Tính ngưỡng $t$)**: $t \\approx (1/b)^{1/r} = (1/20)^{1/5} = (0.05)^{0.2} \\approx 0.5493$.",
            "**Bước 2 (Tại $s = 0.8$)**:\n- Xác suất trùng 1 band: $s^r = 0.8^5 = 0.32768$.\n- Xác suất lệch 1 band: $1 - 0.32768 = 0.67232$.\n- Xác suất lệch cả 20 bands (False Negative): $(0.67232)^{20} \\approx 0.00036$.\n- Xác suất trở thành ứng viên: $p(0.8) = 1 - 0.00036 = 0.99964$ (99.964%!).",
            "**Bước 3 (Tại $s = 0.3$)**:\n- $s^r = 0.3^5 = 0.00243$.\n- Xác suất thành ứng viên (False Positive): $p(0.3) = 1 - (1 - 0.00243)^{20} \\approx 1 - 0.95251 = 0.04749$ (chỉ 4.75%)."
          ],
          finalAnswer: "Ngưỡng $t \\approx 0.5493$; $p(0.8) \\approx 99.96\\%$ (rất ít sót), $p(0.3) \\approx 4.75\\%$ (lọc bỏ >95% cặp không tương tự)."
        }
      ],
      mnemonics: [
        "Công thức đường cong chữ S: **'Trong 1 band phải khớp TẤT CẢ ($s^r$ — AND), giữa các band chỉ cần khớp ÍT NHẤT 1 ($1-(1-\\cdot)^b$ — OR)'**.",
        "Kiểm tra nhanh MinHash: $SIG(i, c) = \\min \\{ h_i(r) : M[r,c] = 1 \\}$."
      ],
      commonTraps: [
        "Đánh số hàng từ 1 thay vì từ 0 (hoặc ngược lại) khác với quy ước đề bài làm sai toàn bộ giá trị `mod`.",
        "Quên rằng trong thuật toán mô phỏng MinHash, ta chỉ cập nhật `SIG(i, c)` cho các cột có giá trị `1` ở hàng `r` (cột có `0` bỏ qua).",
        "Nhầm vai trò $b$ và $r$ trong ngưỡng $t \\approx (1/b)^{1/r}$ (lũy thừa $1/r$ là căn bậc số hàng trong band, KHÔNG phải $1/b$!)."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex3",
      tag: "Dạng 3",
      difficulty: "Trọng tâm thi",
      title: "Khai phá luồng dữ liệu: Bloom Filter, Flajolet-Martin, AMS & DGIM",
      relatedChapter: "Chương 4 — Mining Data Streams",
      recognition: "Đề bài yêu cầu: (a) tính tỷ lệ False Positive / số hàm băm tối ưu $k$ của Bloom Filter; (b) chạy Flajolet-Martin ước lượng số phần tử phân biệt $2^R$; (c) tính Surprise Number $F_2$ và ước lượng AMS $n(2v-1)$; (d) phân vùng bucket DGIM, cập nhật khi thêm bit mới và ước lượng số bit 1 trong $k$ bit cuối.",
      coreFormulas: [
        { name: "Bloom Filter False Positive & k tối ưu", latex: "P_{\\text{FP}} = \\left(1 - e^{-km/n}\\right)^k, \\qquad k_{\\text{opt}} = \\frac{n}{m}\\ln 2", note: "n bits, m phần tử trong S, k hàm băm; KHÔNG có False Negative." },
        { name: "Flajolet-Martin (FM)", latex: "\\hat{F}_0 = 2^R, \\quad R = \\max_a \\text{tail}_0(h(a))", note: "Nhiều hàm băm → Median of Group Averages." },
        { name: "AMS Second & k-th Moment", latex: "\\hat{F}_2 = n(2v - 1), \\qquad \\hat{F}_k = n\\!\\left(v^k - (v-1)^k\\right)", note: "v = X.value: số lần X.element xuất hiện từ vị trí chọn đến hết luồng." },
        { name: "DGIM Truy vấn & Cận sai số", latex: "\\widehat{C}_k = \\sum_{B \\text{ nằm trọn}} |B| + \\frac{1}{2}|B_{\\text{biên}}|, \\qquad \\text{Sai số} \\le 50\\% \\;\\left(\\text{tổng quát } \\le \\frac{1}{r-1}\\right)", note: "Bộ nhớ O(log^2 N) bits." }
      ],
      steps: [
        { step: "Bước 1 (Bloom Filter)", detail: "Xác định rõ $n$ (số **bit**, chú ý đổi Byte $\\times 8$ sang bit!), $m$ (số khóa trong $S$) và $k$. Tính $km/n$, suy ra $e^{-km/n}$, lấy $(1 - e^{-km/n})^k$." },
        { step: "Bước 2 (Flajolet-Martin)", detail: "Áp dụng $h(x)$ lên từng phần tử luồng, đổi kết quả sang nhị phân, đếm số bit `0` liên tiếp ở **bên phải** (trailing zeros). Lưu ý quy ước đặc biệt: nếu $h(x)=0$ trên chuỗi $L$-bit thì tail $= L$ (hoặc tránh hàm tạo 0). Tìm $R = \\max$ và trả về $2^R$." },
        { step: "Bước 3 (AMS)", detail: "Xác định tổng độ dài luồng $n$. Với mỗi vị trí $p$ được chọn, xác định $X.\\text{element} = e(p)$, đếm $v = X.\\text{value}$ **tính cả chính vị trí $p$** đến cuối luồng (bỏ qua các lần xuất hiện TRƯỚC $p$!). Tính $n(2v-1)$ rồi lấy trung bình các biến." },
        { step: "Bước 4 (DGIM)", detail: "Khi có bit `1` mới: (1) Xóa bucket quá hạn ($t_{\\text{now}} - t_{\\text{bucket}} \\ge N$); (2) Tạo bucket cỡ 1 tại $t_{\\text{now}}$; (3) Nếu có **3 bucket cùng cỡ** → gộp **2 bucket cũ nhất (bên trái)**, giữ **timestamp của bucket mới hơn trong 2 cái bị gộp**, lan truyền sang trái. Khi truy vấn $k$ bit cuối: cộng hết các bucket có timestamp $\\ge t_{\\text{now}} - k + 1$, trừ bucket cũ nhất trong số đó chỉ cộng $1/2$ kích thước." }
      ],
      presentationTemplate: "- **Bloom Filter**: Đổi đơn vị ra bit → Ghi công thức → Thay số tính $e^{-km/n}$ → Tính $P_{FP}$.\n- **FM / AMS**: Kẻ bảng từng phần tử/vị trí → Tính đuôi bit 0 (FM) hoặc đếm $v$ từ vị trí trở về sau (AMS) → Tính ước lượng và so sánh với giá trị thật.\n- **DGIM**: Liệt kê danh sách bucket dạng `(size, timestamp)` từ cũ (trái) sang mới (phải) sau mỗi bước cập nhật → Nêu rõ bucket trọn vẹn và bucket cắt biên khi truy vấn.",
      workedExamples: [
        {
          title: "Ví dụ 3.1: Bloom Filter (MMDS Example 4.4) & Flajolet-Martin (Exercise 4.4.1b)",
          problem: "(a) Một Bloom Filter dùng 1 GB RAM ($n = 8\\times 10^9$ bit) để lọc tập $S$ gồm $m = 10^9$ địa chỉ email. Tính $P_{\\text{FP}}$ với $k = 2$, tìm $k_{\\text{opt}}$ và $P_{\\text{FP}}$ tương ứng.\n(b) Cho luồng `3, 1, 4, 1, 5, 9, 2, 6, 5` và hàm băm 5-bit $h(x) = (3x + 7) \\bmod 32$. Ước lượng số phần tử phân biệt theo Flajolet-Martin.",
          solutionSteps: [
            "**Phần (a) — Bloom Filter**:\n- Ta có $n/m = 8$. Với $k = 2$: $km/n = 2/8 = 0.25 \\implies e^{-0.25} \\approx 0.77880$.\n- $P_{\\text{FP}}(k=2) = (1 - 0.77880)^2 = (0.22120)^2 \\approx 0.04893$ ($\\approx 4.89\\%$, giảm mạnh so với $11.75\\%$ khi $k=1$).\n- Số hàm băm tối ưu: $k_{\\text{opt}} = \\frac{n}{m}\\ln 2 = 8 \\times 0.69315 \\approx 5.545$. Thử $k=5 \\Rightarrow P_{\\text{FP}} = (1 - e^{-5/8})^5 \\approx 0.02168$; thử $k=6 \\Rightarrow P_{\\text{FP}} = (1 - e^{-6/8})^6 \\approx 0.02158$ (nhỏ nhất!).",
            "**Phần (b) — Flajolet-Martin**: Các phần tử phân biệt là $\\{3, 1, 4, 5, 9, 2, 6\\}$ (thực tế $m = 7$):\n- $x=3 \\to h=16 = (10000)_2 \\to \\text{tail} = 4$\n- $x=1 \\to h=10 = (01010)_2 \\to \\text{tail} = 1$\n- $x=4 \\to h=19 = (10011)_2 \\to \\text{tail} = 0$\n- $x=5 \\to h=22 = (10110)_2 \\to \\text{tail} = 1$\n- $x=9 \\to h=2 = (00010)_2 \\to \\text{tail} = 1$\n- $x=2 \\to h=13 = (01101)_2 \\to \\text{tail} = 0$\n- $x=6 \\to h=25 = (11001)_2 \\to \\text{tail} = 0$.\n- Độ dài đuôi lớn nhất $R = 4 \\implies \\hat{F}_0 = 2^4 = 16$."
          ],
          finalAnswer: "(a) $P_{\\text{FP}}(k=2) \\approx 4.89\\%$; tối ưu tại $k = 6$ cho $P_{\\text{FP}} \\approx 2.16\\%$. (b) $R = 4 \\implies$ ước lượng FM là $16$ phần tử phân biệt (thực tế 7)."
        },
        {
          title: "Ví dụ 3.2: Ước lượng AMS ($F_2$) & Cập nhật/Truy vấn DGIM (MMDS Examples 4.7, 4.12, 4.13)",
          problem: "(a) Cho luồng dài $n = 15$: `a, b, c, b, d, a, c, d, a, b, d, c, a, a, b`. Tính $F_2$ chính xác và ước lượng AMS từ 3 biến chọn tại vị trí $3, 8, 13$.\n(b) Cho dãy bucket DGIM hiện tại (từ cũ sang mới) ở thời điểm $t = 25$ là `(8, t-15), (4, t-12), (4, t-8), (2, t-4), (1, t-2), (1, t-1)`. Hãy ước lượng số bit 1 trong $k = 10$ bit gần nhất, và cập nhật danh sách bucket nếu bit mới tại $t+1$ là `1` (giả sử $N = 24$).",
          solutionSteps: [
            "**Phần (a) — AMS**:\n- Tần suất thực: $m_a=5, m_b=4, m_c=3, m_d=3 \\implies F_2 = 5^2 + 4^2 + 3^2 + 3^2 = 25+16+9+9 = 59$.\n- Biến $X_1$ tại vị trí 3: phần tử `c`, xuất hiện tại các vị trí $\\{3, 7, 12\\} \\implies v_1 = 3 \\implies \\hat{F}_{2,1} = 15(2\\cdot 3 - 1) = 75$.\n- Biến $X_2$ tại vị trí 8: phần tử `d`, xuất hiện tại $\\{8, 11\\}$ (bỏ vị trí 5 đứng trước 8!) $\\implies v_2 = 2 \\implies \\hat{F}_{2,2} = 15(2\\cdot 2 - 1) = 45$.\n- Biến $X_3$ tại vị trí 13: phần tử `a`, xuất hiện tại $\\{13, 14\\} \\implies v_3 = 2 \\implies \\hat{F}_{2,3} = 15(2\\cdot 2 - 1) = 45$.\n- Trung bình 3 ước lượng: $(75 + 45 + 45)/3 = 55$ (rất gần $59$).",
            "**Phần (b) — DGIM**:\n- Truy vấn $k = 10$ bit gần nhất (gồm các timestamp từ $t-9$ đến $t$): các bucket có timestamp $\\ge t-9$ là `(4, t-8), (2, t-4), (1, t-2), (1, t-1)`. Bucket cũ nhất là `(4, t-8)` bị cắt biên nên chỉ lấy một nửa: $\\widehat{C}_{10} = 1 + 1 + 2 + \\frac{4}{2} = 6$.\n- Khi bit `1` mới đến tại $t' = t+1$: bucket cũ nhất `(8, t-15)` có độ tuổi $(t+1)-(t-15) = 16 < 24$ nên chưa hết hạn. Thêm bucket mới `(1, t+1)` → xuất hiện 3 bucket cỡ 1: `(1, t-2), (1, t-1), (1, t+1)`. Gộp 2 bucket cỡ 1 cũ nhất thành `(2, t-1)` (giữ timestamp của cái mới hơn là $t-1$). Lúc này có 2 bucket cỡ 2 (`(2, t-4)` và `(2, t-1)`) — hợp lệ nên dừng!"
          ],
          finalAnswer: "(a) $F_2 = 59$, ước lượng AMS $= 55$. (b) $\\widehat{C}_{10} = 6$; dãy bucket mới: `(8, t-15), (4, t-12), (4, t-8), (2, t-4), (2, t-1), (1, t+1)`."
        }
      ],
      mnemonics: [
        "Bloom Filter: **'1 GB = 8 tỷ BIT'** (đừng quên nhân 8!), **'0 False Negative, chỉ có False Positive'**.",
        "DGIM gộp bucket: **'Quá 2 thì gộp 2 CŨ NHẤT, giữ timestamp của thằng MỚI HƠN trong cặp gộp'**."
      ],
      commonTraps: [
        "Trong Bloom Filter, quên đổi Gigabyte/Megabyte sang **bit** (sai lệch hệ số 8 lần!).",
        "Trong Flajolet-Martin, chọn hàm băm như $h(x) = (2x+1) \\bmod 32$ luôn ra số lẻ (đuôi 0 luôn bằng 0) hoặc $4x \\bmod 32$ luôn chia hết cho 4 (đuôi luôn $\\ge 2$) → phải chọn $a$ lẻ!",
        "Trong AMS, đếm nhầm cả các lần xuất hiện TRƯỚC vị trí được chọn (sai bản chất công thức không chệch!).",
        "Trong DGIM, gộp nhầm 2 bucket mới nhất thay vì 2 bucket cũ nhất, hoặc giữ nhầm timestamp cũ hơn khi gộp."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex4",
      tag: "Dạng 4",
      difficulty: "Trọng tâm thi",
      title: "Phân tích liên kết: PageRank (Taxation, Dead Ends, Spider Traps), Topic-Specific & HITS",
      relatedChapter: "Chương 5 — Link Analysis",
      recognition: "Đề bài cho đồ thị có hướng $3\\text{--}6$ đỉnh, yêu cầu: lập ma trận chuyển $M$, tính vài vòng lặp Power Iteration hoặc giải nghiệm hội tụ PageRank (có/không Taxation $\\beta$), xử lý Dead End / Spider Trap, tính Topic-Specific PageRank / TrustRank / Spam Mass, hoặc chạy 2 vòng lặp HITS tính vector Hub $\\mathbf{h}$ và Authority $\\mathbf{a}$.",
      coreFormulas: [
        { name: "PageRank có Taxation", latex: "\\mathbf{r}^{(t+1)} = \\beta M \\mathbf{r}^{(t)} + (1 - \\beta)\\frac{\\mathbf{e}}{n}, \\qquad \\text{Topic-Specific: } \\mathbf{r}^{(t+1)} = \\beta M \\mathbf{r}^{(t)} + (1 - \\beta)\\frac{\\mathbf{e}_S}{|S|}", note: "Cột j của M ứng với các cạnh RA từ nút j: M_ij = 1/d_out(j)." },
        { name: "Spam Farm & Spam Mass", latex: "y = \\frac{x}{1 - \\beta^2} + \\frac{\\beta}{1+\\beta}\\frac{m}{n}, \\qquad \\text{SpamMass}(p) = \\frac{r_p - t_p}{r_p}", note: "r_p: PageRank thường; t_p: TrustRank." },
        { name: "Thuật toán HITS (Hubs & Authorities)", latex: "\\mathbf{a} = L^T \\mathbf{h} \\;(\\text{chuẩn hóa max}=1), \\qquad \\mathbf{h} = L \\mathbf{a} \\;(\\text{chuẩn hóa max}=1)", note: "L_ij = 1 nếu i → j (ngược hàng/cột với M của PageRank!)." }
      ],
      steps: [
        { step: "Bước 1: Lập đúng ma trận (Chú ý chiều mũi tên!)", detail: "**PageRank**: cột $j$ ghi các cạnh **đi ra từ $j$** ($M_{ij} = 1/d_{\\text{out}}(j)$ nếu $j \\to i$), kiểm tra tổng mỗi cột $= 1$ (trừ cột Dead End $= 0$). **HITS**: hàng $i$ ghi các cạnh **đi ra từ $i$** ($L_{ij} = 1$ nếu $i \\to j$)." },
        { step: "Bước 2: Kiểm tra Dead Ends & Spider Traps", detail: "Cột toàn 0 là Dead End; nhóm đỉnh không có cạnh ra ngoài nhóm là Spider Trap. Nếu đề yêu cầu loại đệ quy Dead Ends: xóa dần các nút bậc ra 0, tính PageRank phần lõi rồi khôi phục theo thứ tự ngược lại." },
        { step: "Bước 3: Thực hiện Power Iteration hoặc giải hệ tuyến tính", detail: "Nếu đề hỏi 2–3 bước lặp: khởi tạo $\\mathbf{r}^{(0)} = [1/n, \\dots, 1/n]^T$ và nhân từng bước. Nếu đề hỏi nghiệm giới hạn (limit) cho đồ thị nhỏ ($n \\le 5$): giải thẳng hệ phương trình $\\mathbf{r} = \\beta M \\mathbf{r} + (1-\\beta)\\mathbf{e}/n$ (với $\\beta=1$ nhớ kèm điều kiện $\\sum r_i = 1$)." },
        { step: "Bước 4: Tính HITS (nếu yêu cầu)", detail: "Khởi tạo $\\mathbf{h}^{(0)} = [1, \\dots, 1]^T$. Mỗi vòng: tính $\\mathbf{a} = L^T \\mathbf{h}$, chia toàn bộ cho $\\max(a_i)$; sau đó dùng $\\mathbf{a}$ mới tính $\\mathbf{h} = L \\mathbf{a}$, chia toàn bộ cho $\\max(h_i)$." }
      ],
      presentationTemplate: "1. **Lập ma trận $M$ (hoặc $L, L^T$)**: Ghi rõ thứ tự đỉnh hàng/cột.\n2. **Viết phương trình cập nhật**: Thay số $\\beta, n, S$ tường minh.\n3. **Tính từng bước lặp hoặc giải hệ nghiệm giới hạn**: Kiểm tra tổng xác suất $= 1$ (nếu không có dead end).\n4. **Kết luận xếp hạng**: Sắp xếp các trang từ quan trọng nhất xuống thấp nhất.",
      workedExamples: [
        {
          title: "Ví dụ 4.1: PageRank với Spider Trap và Taxation $\\beta = 0.8$ (MMDS Example 5.6)",
          problem: "Cho đồ thị 4 đỉnh $A, B, C, D$ với các cạnh: $A \\to \\{B, C, D\\}$, $B \\to \\{A, D\\}$, $C \\to \\{C\\}$ (spider trap 1 nút), $D \\to \\{B, C\\}$. Tính vector PageRank giới hạn với $\\beta = 0.8$.",
          solutionSteps: [
            "**Bước 1 (Lập ma trận chuyển $M$ theo thứ tự $A, B, C, D$)**:\n$$M = \\begin{bmatrix} 0 & 1/2 & 0 & 0 \\\\ 1/3 & 0 & 0 & 1/2 \\\\ 1/3 & 0 & 1 & 1/2 \\\\ 1/3 & 1/2 & 0 & 0 \\end{bmatrix}$$",
            "**Bước 2 (Viết hệ phương trình cố định $\\mathbf{r} = 0.8 M \\mathbf{r} + 0.05 \\mathbf{e}$)**: Vì $(1-0.8)/4 = 1/20 = 0.05$:\n- $r_A = \\frac{2}{5} r_B + \\frac{1}{20}$\n- $r_B = \\frac{4}{15} r_A + \\frac{2}{5} r_D + \\frac{1}{20}$\n- $r_C = \\frac{4}{15} r_A + \\frac{4}{5} r_C + \\frac{2}{5} r_D + \\frac{1}{20}$\n- $r_D = \\frac{4}{15} r_A + \\frac{2}{5} r_B + \\frac{1}{20}$.",
            "**Bước 3 (Giải hệ nhanh bằng đối xứng)**: Trừ phương trình $r_B$ và $r_D$: $r_B - r_D = \\frac{2}{5}(r_D - r_B) \\implies r_B = r_D$. Thay vào phương trình $r_B$: $r_B = \\frac{4}{15}r_A + \\frac{2}{5}r_B + \\frac{1}{20} \\implies \\frac{3}{5}r_B = \\frac{4}{15}r_A + \\frac{1}{20}$.\nThay $r_A = \\frac{2}{5}r_B + \\frac{1}{20}$ vào:\n$$\\frac{3}{5}r_B = \\frac{4}{15}\\left(\\frac{2}{5}r_B + \\frac{1}{20}\\right) + \\frac{1}{20} = \\frac{8}{75}r_B + \\frac{1}{75} + \\frac{1}{20} = \\frac{8}{75}r_B + \\frac{19}{300}$$\n$$\\implies \\frac{37}{75}r_B = \\frac{19}{300} \\implies r_B = r_D = \\frac{19}{148}$$\nSuy ra $r_A = \\frac{2}{5}\\cdot\\frac{19}{148} + \\frac{1}{20} = \\frac{15}{148}$, và $r_C = 1 - r_A - r_B - r_D = 1 - \\frac{15+19+19}{148} = \\frac{95}{148}$."
          ],
          finalAnswer: "Vector PageRank hội tụ là $\\mathbf{r} = \\left[\\frac{15}{148},\\; \\frac{19}{148},\\; \\frac{95}{148},\\; \\frac{19}{148}\\right]^T \\approx [0.101,\\; 0.128,\\; 0.642,\\; 0.128]^T$. Dù $C$ là spider trap, Taxation giúp các trang khác không bị hút về 0."
        },
        {
          title: "Ví dụ 4.2: Tính 1 vòng lặp đầu của thuật toán HITS (MMDS Example 5.15)",
          problem: "Cho đồ thị 5 đỉnh $A, B, C, D, E$ với cạnh $A \\to \\{B, C, D\\}$, $B \\to \\{A, D\\}$, $C \\to \\{E\\}$, $D \\to \\{B, C\\}$, $E$ là dead end. Khởi tạo $\\mathbf{h}^{(0)} = [1, 1, 1, 1, 1]^T$. Tính $\\mathbf{a}^{(1)}$ và $\\mathbf{h}^{(1)}$ theo chuẩn hóa chia cho phần tử lớn nhất.",
          solutionSteps: [
            "**Bước 1 (Lập $L$ và $L^T$)**: Hàng $A=[0,1,1,1,0]$, $B=[1,0,0,1,0]$, $C=[0,0,0,0,1]$, $D=[0,1,1,0,0]$, $E=[0,0,0,0,0]$.",
            "**Bước 2 (Tính Authority $\\mathbf{a}^{(1)}$)**: $L^T \\mathbf{h}^{(0)}$ chính là vector **bậc vào (in-degree)** của từng nút: $A:1 (\\text{từ } B),\\; B:2 (A,D),\\; C:2 (A,D),\\; D:2 (A,B),\\; E:1 (C) \\implies L^T \\mathbf{h}^{(0)} = [1, 2, 2, 2, 1]^T$.\nChia cho $\\max = 2 \\implies \\mathbf{a}^{(1)} = [1/2,\\; 1,\\; 1,\\; 1,\\; 1/2]^T$.",
            "**Bước 3 (Tính Hub $\\mathbf{h}^{(1)}$)**: Nhân $L \\mathbf{a}^{(1)}$ (tổng authority các nút mà đỉnh đó trỏ tới):\n- $A$: $a_B + a_C + a_D = 1 + 1 + 1 = 3$\n- $B$: $a_A + a_D = 1/2 + 1 = 3/2$\n- $C$: $a_E = 1/2$\n- $D$: $a_B + a_C = 1 + 1 = 2$\n- $E$: $0$.\nChia cho $\\max = 3 \\implies \\mathbf{h}^{(1)} = [1,\\; 1/2,\\; 1/6,\\; 2/3,\\; 0]^T$."
          ],
          finalAnswer: "Sau vòng 1: $\\mathbf{a}^{(1)} = [0.5, 1, 1, 1, 0.5]^T$ và $\\mathbf{h}^{(1)} = [1, 0.5, 0.167, 0.667, 0]^T$."
        }
      ],
      mnemonics: [
        "Nhớ chiều ma trận: **PageRank $M$ = 'cột đi ra, hàng đi vào'** (column-stochastic); **HITS $L$ = 'hàng đi ra, cột đi vào'** (ma trận kề chuẩn).",
        "HITS: **'H trước L, A trước $L^T$'** ($h = La$, $a = L^T h$)."
      ],
      commonTraps: [
        "Viết ngược ma trận chuyển $M$ (lấy hàng-ngẫu-nhiên thay vì cột-ngẫu-nhiên) khiến kết quả sai hoàn toàn!",
        "Trong Topic-Specific PageRank, chia $(1-\\beta)$ cho tổng số nút $n$ thay vì chia cho $|S|$ (số nút trong tập teleport $S$).",
        "Trong HITS, dùng vector $\\mathbf{h}^{(0)}$ cũ để tính $\\mathbf{h}^{(1)}$ hoặc quên bước chuẩn hóa ngay sau khi tính $\\mathbf{a}$."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex5",
      tag: "Dạng 5",
      difficulty: "Trọng tâm thi",
      title: "Tập phổ biến & Luật kết hợp: A-Priori, PCY, Multistage, SON & Toivonen",
      relatedChapter: "Chương 6 — Frequent Itemsets",
      recognition: "Đề bài cho danh sách giỏ hàng (baskets), ngưỡng hỗ trợ $s$, hàm băm cặp $h(i, j)$ (PCY/Multistage/Multihash), yêu cầu tìm tập phổ biến, tính Confidence/Interest/Lift, xác định các cặp ứng viên ở Pass 2 của PCY, tính bộ nhớ RAM Triangular vs Triples, hoặc tìm Negative Border cho Toivonen.",
      coreFormulas: [
        { name: "Confidence, Interest & Lift", latex: "\\text{conf}(I\\to j)=\\frac{\\text{supp}(I\\cup\\{j\\})}{\\text{supp}(I)}, \\quad \\text{Interest}=\\text{conf}-\\Pr[j], \\quad \\text{Lift}=\\frac{\\text{conf}}{\\Pr[j]}", note: "Interest ∈ [-1, 1]; Lift > 1 tương quan dương." },
        { name: "Chỉ số Ma trận tam giác (1 ≤ i < j ≤ n)", latex: "k = (i - 1)\\left(n - \\frac{i}{2}\\right) + j - i, \\qquad \\text{Bytes}_{\\text{Tri}} = 2n^2", note: "4 byte/cặp; Triples (12 byte/cặp) tốt hơn khi < 1/3 cặp xuất hiện." },
        { name: "Điều kiện cặp ứng viên PCY ở Pass 2", latex: "\\{i, j\\} \\in C_2 \\iff (i \\in L_1) \\land (j \\in L_1) \\land (\\text{Bitmap}[h(i, j)] = 1)", note: "Multistage Pass 3 phải thỏa CẢ Bitmap 1 VÀ Bitmap 2." }
      ],
      steps: [
        { step: "Bước 1 (Pass 1 — Đếm đơn & Băm cặp)", detail: "Duyệt từng giỏ hàng: cộng 1 cho mỗi item, đồng thời sinh mọi cặp $\\{i, j\\}$ ($i < j$) trong giỏ, tính $h(i, j)$ và cộng 1 vào bộ đếm của bucket tương ứng." },
        { step: "Bước 2 (Giữa Pass 1 và Pass 2)", detail: "Lọc $L_1 = \\{i \\mid \\text{count}(i) \\ge s\\}$. Chuyển bảng đếm bucket thành **Bitmap** (`1` nếu $\\text{bucket\\_count} \\ge s$, ngược lại `0`)." },
        { step: "Bước 3 (Pass 2 — Xác định ứng viên $C_2$ & $L_2$)", detail: "Kiểm tra mọi cặp tạo từ $L_1$: chỉ giữ cặp nào có $\\text{Bitmap}[h(i,j)] = 1$ làm ứng viên $C_2$. Đếm hỗ trợ của các cặp trong $C_2$ để thu $L_2$." },
        { step: "Bước 4 (Negative Border cho Toivonen nếu có)", detail: "Liệt kê tất cả tập $T$ KHÔNG phổ biến trong mẫu sao cho **mọi tập con thu được bằng cách bỏ đúng 1 phần tử khỏi $T$ đều phổ biến** trong mẫu (lưu ý: các item đơn không phổ biến luôn nằm trong $N^-$ vì tập con $\\emptyset$ phổ biến!)." }
      ],
      presentationTemplate: "1. **Bảng đếm Pass 1**: Liệt kê support từng item ($\\Rightarrow L_1$) và bảng băm từng bucket ($\\Rightarrow$ Bitmap).\n2. **Danh sách ứng viên Pass 2**: Ghi rõ từng cặp từ $L_1$, bucket băm vào, trạng thái bitmap → kết luận $C_2$.\n3. **Tập phổ biến & Luật kết hợp**: Xuất $L_2, L_3$ và tính Support/Confidence/Interest theo đúng công thức.",
      workedExamples: [
        {
          title: "Ví dụ 5.1: Chạy thuật toán PCY hoàn chỉnh (MMDS Exercise 6.3.1)",
          problem: "Cho 12 giỏ hàng gồm 6 mặt hàng $\\{1..6\\}$: `{1,2,3}, {2,3,4}, {3,4,5}, {4,5,6}, {1,3,5}, {2,4,6}, {1,3,4}, {2,4,5}, {3,5,6}, {1,2,4}, {2,3,5}, {3,4,6}`. Ngưỡng hỗ trợ $s = 4$. Dùng PCY với bảng băm 11 buckets, hàm $h(i,j) = (i \\times j) \\bmod 11$. Xác định $L_1$, các bucket phổ biến, tập ứng viên $C_2$ của PCY và tập cặp phổ biến $L_2$.",
          solutionSteps: [
            "**Bước 1 (Đếm item đơn trong Pass 1)**: `1:4, 2:6, 3:8, 4:8, 5:6, 6:4`. Vì tất cả $\\ge 4$ nên cả 6 item đều phổ biến: $L_1 = \\{1, 2, 3, 4, 5, 6\\}$ (A-Priori sẽ phải đếm toàn bộ $\\binom{6}{2} = 15$ cặp ở Pass 2).",
            "**Bước 2 (Đếm các cặp & tổng vào 11 bucket của $h(i,j) = i\\cdot j \\bmod 11$)**:\n- Số lần xuất hiện thực các cặp: `{1,2}:2, {1,3}:3, {1,4}:2, {1,5}:1, {1,6}:0, {2,3}:3, {2,4}:4, {2,5}:2, {2,6}:1, {3,4}:4, {3,5}:4, {3,6}:2, {4,5}:3, {4,6}:3, {5,6}:2` (tổng 36 lần cặp từ 12 giỏ $\\times 3$ cặp).\n- Phân bổ vào bucket:\n  - Bucket `0`: 0\n  - Bucket `1`: `{3,4}`(4) + `{2,6}`(1) = **5** ($\\ge 4$, bit=1)\n  - Bucket `2`: `{1,2}`(2) + `{4,6}`(3) = **5** ($\\ge 4$, bit=1)\n  - Bucket `3`: `{1,3}`(3) = 3 (bit=0)\n  - Bucket `4`: `{1,4}`(2) + `{3,5}`(4) = **6** ($\\ge 4$, bit=1)\n  - Bucket `5`: `{1,5}`(1) = 1 (bit=0)\n  - Bucket `6`: `{2,3}`(3) + `{1,6}`(0) = 3 (bit=0)\n  - Bucket `7`: `{3,6}`(2) = 2 (bit=0)\n  - Bucket `8`: `{2,4}`(4) + `{5,6}`(2) = **6** ($\\ge 4$, bit=1)\n  - Bucket `9`: `{4,5}`(3) = 3 (bit=0)\n  - Bucket `10`: `{2,5}`(2) = 2 (bit=0).",
            "**Bước 3 (Bitmap & Cặp ứng viên $C_2$ của PCY)**: Các bucket phổ biến là $\\{1, 2, 4, 8\\}$, Bitmap $= [0,1,1,0,1,0,0,0,1,0,0]$.\n- Chỉ **8 cặp** băm vào $\\{1,2,4,8\\}$ được đếm ở Pass 2: `{1,2}, {1,4}, {2,4}, {2,6}, {3,4}, {3,5}, {4,6}, {5,6}` (PCY loại bỏ được 7/15 cặp!).\n- Lọc các cặp có support $\\ge 4$ thu được $L_2 = \\{\\{2,4\\}, \\{3,4\\}, \\{3,5\\}\\}$."
          ],
          finalAnswer: "Buckets phổ biến: $\\{1, 2, 4, 8\\}$; 8 cặp ứng viên PCY ở Pass 2: `{1,2}, {1,4}, {2,4}, {2,6}, {3,4}, {3,5}, {4,6}, {5,6}`; Tập cặp phổ biến $L_2 = \\{\\{2,4\\}, \\{3,4\\}, \\{3,5\\}\\}$."
        },
        {
          title: "Ví dụ 5.2: Tìm Negative Border trong thuật toán Toivonen (MMDS Example 6.11)",
          problem: "Với tập mặt hàng $\\{A, B, C, D, E\\}$, giả sử các tập phổ biến trong mẫu là $\\{A\\}, \\{B\\}, \\{C\\}, \\{D\\}, \\{B, C\\}, \\{C, D\\}$ (và $\\emptyset$). Hãy xác định Negative Border $N^-$.",
          solutionSteps: [
            "**Bước 1 (Cỡ 1)**: Chỉ `{E}` không phổ biến trong mẫu; tập con trực tiếp duy nhất của nó là $\\emptyset$ (phổ biến) $\\implies \\{E\\} \\in N^-$.",
            "**Bước 2 (Cỡ 2)**: Xét các cặp không phổ biến trong mẫu mà cả 2 phần tử đều phổ biến (không chứa `E`): đó là `{A,B}, {A,C}, {A,D}, {B,D}`. Cả 4 cặp đều có mọi tập con trực tiếp phổ biến $\\implies \\{A,B\\}, \\{A,C\\}, \\{A,D\\}, \\{B,D\\} \\in N^-$. Các cặp chứa `E` không vào $N^-$ vì `{E}` không phổ biến.",
            "**Bước 3 (Cỡ 3 trở lên)**: Bất kỳ bộ ba nào (như `{B,C,D}`) đều chứa ít nhất 1 cặp không phổ biến (`{B,D}`), nên không có tập cỡ $\\ge 3$ nào nằm trong $N^-$."
          ],
          finalAnswer: "Negative Border $N^- = \\{\\{E\\},\\; \\{A,B\\},\\; \\{A,C\\},\\; \\{A,D\\},\\; \\{B,D\\}\\}$."
        }
      ],
      mnemonics: [
        "So sánh 3 thuật toán cải tiến: **PCY** = 1 bảng băm Pass 1; **Multistage** = thêm Pass giữa (3 passes); **Multihash** = nhiều bảng băm song song trong Pass 1 (2 passes).",
        "Triangular vs Triples: **'4 byte vs 12 byte $\\implies$ ngưỡng $1/3$'**; PCY dùng Triples phải lọc được **$\\ge 2/3$** cặp!"
      ],
      commonTraps: [
        "Trong Multistage Pass 3, quên kiểm tra Bitmap 1 (nghĩ rằng không qua Bitmap 1 thì không băm vào bảng 2 — SAI! Cặp không băm vào bảng 2 vẫn có thể tình cờ rơi vào 1 bucket phổ biến của bảng 2 do các cặp khác tạo nên!).",
        "Trong PCY, nhầm rằng chỉ băm các cặp gồm 2 item phổ biến ở Pass 1 (SAI! Ở Pass 1 chưa biết item nào phổ biến nên phải băm TẤT CẢ các cặp xuất hiện trong giỏ hàng!).",
        "Trong Toivonen, quên đưa các item đơn không phổ biến vào Negative Border."
      ],
      pythonTemplate: ""
    },
    {
      id: "ex6",
      tag: "Dạng 6",
      difficulty: "Trung bình",
      title: "Phân cụm: K-Means, BFR, phân cấp",
      relatedChapter: "Chương 7",
      recognition: "Đề cho tập điểm và yêu cầu chia cụm, tính tâm cụm mới, hoặc phân loại điểm vào DS/CS/RS của BFR.",
      coreFormulas: [
        { name: "Khoảng cách Euclid", latex: "d(x,y)=\\sqrt{\\sum_i (x_i-y_i)^2}", note: "Dùng cho K-Means và phân cụm phân cấp." },
        { name: "Mahalanobis chuẩn hóa (BFR)", latex: "d(x,c)=\\sqrt{\\sum_i \\left(\\frac{x_i-c_i}{\\sigma_i}\\right)^2}", note: "Gán điểm vào cụm nếu khoảng cách nhỏ hơn ngưỡng (thường $2\\sqrt d$)." }
      ],
      steps: [
        { step: "Bước 1: Chọn tâm khởi tạo", detail: "K-Means: chọn $k$ điểm xa nhau nhất hoặc điểm đề cho." },
        { step: "Bước 2: Gán điểm", detail: "Gán mỗi điểm vào tâm gần nhất, ghi rõ bảng khoảng cách." },
        { step: "Bước 3: Cập nhật tâm", detail: "Tâm mới = trung bình tọa độ các điểm trong cụm. Lặp đến khi không đổi." },
        { step: "Bước 4: BFR", detail: "Lưu $N$, SUM, SUMSQ cho mỗi cụm. Tâm = SUM/N, phương sai = SUMSQ/N − (SUM/N)²." }
      ],
      presentationTemplate: "Lập bảng khoảng cách từng điểm tới từng tâm, ghi cụm được chọn, rồi tính tâm mới. Kết luận khi tâm hội tụ.",
      workedExamples: [
        {
          title: "K-Means 1 chiều",
          problem: "Điểm: 1, 2, 9, 10, 20. $k=2$, tâm ban đầu $c_1=1$, $c_2=20$.",
          solutionSteps: ["**Vòng 1**: 1, 2, 9, 10 gần $c_1=1$ hơn? $|9-1|=8<|9-20|=11$ nên 9 thuộc cụm 1; $|10-1|=9<10$ nên 10 thuộc cụm 1. Cụm 1 = {1,2,9,10}, cụm 2 = {20}.", "**Tâm mới**: $c_1=(1+2+9+10)/4=5.5$, $c_2=20$.", "**Vòng 2**: 9 → $|9-5.5|=3.5<11$ cụm 1; 10 → 4.5 < 10 cụm 1. Không đổi nên dừng."],
          finalAnswer: "Cụm 1 = {1,2,9,10} tâm 5,5; Cụm 2 = {20} tâm 20."
        }
      ],
      mnemonics: ["BFR chỉ cần 3 con số cho mỗi cụm: **N, SUM, SUMSQ**.", "DS = đã nén, CS = cụm nhỏ tạm, RS = điểm lẻ giữ nguyên."],
      commonTraps: ["Quên cập nhật tâm sau mỗi vòng.", "K-Means nhạy với tâm khởi tạo, kết quả có thể khác nhau."],
      pythonTemplate: ""
    },
    {
      id: "ex7",
      tag: "Dạng 7",
      difficulty: "Trung bình",
      title: "Quảng cáo trực tuyến: Greedy và BALANCE",
      relatedChapter: "Chương 8",
      recognition: "Đề cho người mua có ngân sách, các từ khóa họ thầu, chuỗi truy vấn đến lần lượt, yêu cầu phân bổ theo Greedy hoặc BALANCE và tính tỉ lệ cạnh tranh.",
      coreFormulas: [
        { name: "Tỉ lệ cạnh tranh", latex: "\\text{CR}=\\min_{\\text{input}}\\frac{|M_{alg}|}{|M_{opt}|}", note: "Greedy: 1/2. BALANCE (2 người mua): 3/4. BALANCE tổng quát: $1-1/e\\approx 0.63$." }
      ],
      steps: [
        { step: "Bước 1: Xác định ngân sách còn lại", detail: "Lập bảng ngân sách từng người mua." },
        { step: "Bước 2: Xử lý từng truy vấn", detail: "Greedy chọn tùy ý người đã thầu. BALANCE chọn người còn nhiều ngân sách nhất." },
        { step: "Bước 3: So sánh với tối ưu", detail: "Tính $|M_{opt}|$ và tỉ lệ $|M_{alg}|/|M_{opt}|$." }
      ],
      presentationTemplate: "Vẽ đồ thị hai phía người mua – từ khóa, lập bảng theo từng truy vấn (ai thắng, ngân sách còn lại).",
      workedExamples: [
        {
          title: "BALANCE với hai người mua",
          problem: "A thầu x, y; B thầu x. Mỗi người có ngân sách 2. Truy vấn: x, x, y, y.",
          solutionSteps: ["**x**: A, B cùng 2 → chọn tùy ý, giả sử A (A còn 1).", "**x**: B còn 2 > A còn 1 → chọn B (B còn 1).", "**y**: chỉ A thầu, A còn 1 → thắng (A còn 0).", "**y**: A hết ngân sách, không ai thầu → mất."],
          finalAnswer: "BALANCE đạt 3 truy vấn; tối ưu đạt 4 (x→B, x→B, y→A, y→A), tỉ lệ 3/4."
        }
      ],
      mnemonics: ["**BALANCE = ưu tiên người còn nhiều tiền nhất**."],
      commonTraps: ["Nhầm tỉ lệ Greedy (1/2) với BALANCE (3/4 hoặc 1−1/e)."],
      pythonTemplate: ""
    },
    {
      id: "ex8",
      tag: "Dạng 8",
      difficulty: "Nâng cao",
      title: "Giảm chiều SVD, UV-decomposition và Girvan-Newman",
      relatedChapter: "Chương 9, 10, 11",
      recognition: "Đề yêu cầu tính năng lượng SVD, RMSE của phân rã UV, hoặc tính độ trung gian cạnh (betweenness).",
      coreFormulas: [
        { name: "SVD", latex: "M=U\\Sigma V^T", note: "Giữ $k$ giá trị suy biến lớn nhất. Năng lượng = $\\sum\\sigma_i^2$." },
        { name: "RMSE", latex: "\\text{RMSE}=\\sqrt{\\frac{1}{|S|}\\sum_{(i,j)\\in S}(m_{ij}-(UV)_{ij})^2}", note: "Chỉ tính trên các ô đã biết." },
        { name: "Laplacian", latex: "L=D-A", note: "Vector riêng thứ hai nhỏ nhất (vector Fiedler) dùng để chia đồ thị." }
      ],
      steps: [
        { step: "Bước 1: Xác định bài toán", detail: "SVD: tính tổng $\\sigma_i^2$. UV: tính $UV$ rồi sai số từng ô." },
        { step: "Bước 2: Thay số", detail: "Giữ năng lượng ≥ 90% khi chọn $k$." },
        { step: "Bước 3: Girvan-Newman", detail: "BFS từ mỗi nút, chia lượng đường đi ngắn nhất, cộng dồn lên cạnh, chia đôi kết quả cuối." }
      ],
      presentationTemplate: "Viết công thức, thay số từng ô, kết luận bằng số liệu.",
      workedExamples: [
        {
          title: "Năng lượng SVD",
          problem: "Giá trị suy biến: 12, 9, 1. Giữ $k=2$ thì giữ bao nhiêu năng lượng?",
          solutionSteps: ["Tổng năng lượng: $144+81+1=226$.", "Năng lượng giữ lại: $144+81=225$.", "Tỉ lệ: $225/226\\approx 99.6\\%$."],
          finalAnswer: "Giữ khoảng 99,6% năng lượng."
        }
      ],
      mnemonics: ["Năng lượng = **bình phương** giá trị suy biến."],
      commonTraps: ["Quên bình phương $\\sigma_i$.", "Tính RMSE cả ô trống."],
      pythonTemplate: ""
    }
  ],
  cheatSheet: {
    formulaGroups: [
      {
        groupTitle: "Tìm tương tự và luồng dữ liệu",
        items: [
          { name: "Xác suất LSH", latex: "p=1-(1-s^r)^b", whenToUse: "Tính xác suất một cặp thành ứng viên.", quickTip: "Ngưỡng $t\\approx(1/b)^{1/r}$." },
          { name: "Bloom filter", latex: "P_{FP}\\approx(1-e^{-km/n})^k", whenToUse: "Ước lượng dương tính giả.", quickTip: "$k^*=\\frac nm\\ln2$." },
          { name: "Flajolet-Martin", latex: "\\hat D=2^R", whenToUse: "Ước lượng số phần tử khác nhau.", quickTip: "$R$ là số đuôi 0 dài nhất." },
          { name: "AMS bậc hai", latex: "\\hat F_2=n(2c-1)", whenToUse: "Ước lượng moment bậc hai.", quickTip: "$c$ là số lần xuất hiện từ vị trí chọn." }
        ]
      },
      {
        groupTitle: "Liên kết, luật kết hợp, khuyến nghị",
        items: [
          { name: "PageRank có taxation", latex: "r=\\beta Mr+\\frac{1-\\beta}{n}\\mathbf 1", whenToUse: "Xử lý dead end và spider trap.", quickTip: "Thường $\\beta=0.85$." },
          { name: "Confidence & Lift", latex: "\\text{conf}(A\\to B)=\\frac{\\text{supp}(A\\cup B)}{\\text{supp}(A)}, \\quad \\text{Lift}=\\frac{\\text{conf}(A\\to B)}{P(B)}", whenToUse: "Đánh giá luật kết hợp.", quickTip: "Lift > 1: tương quan dương." },
          { name: "SVD", latex: "M=U\\Sigma V^T", whenToUse: "Giảm chiều.", quickTip: "Năng lượng là tổng $\\sigma^2$." },
          { name: "UV-Decomposition RMSE", latex: "\\text{RMSE}=\\sqrt{\\frac{1}{|S|}\\sum_{(i,j)\\in S}(m_{ij}-(UV)_{ij})^2}", whenToUse: "Đánh giá hệ khuyến nghị ma trận.", quickTip: "Chỉ tính trên các ô đã biết $S$." }
        ]
      },
      {
        groupTitle: "MapReduce, Phân cụm, Quảng cáo & Đồ thị",
        items: [
          { name: "Chi phí truyền thông MapReduce", latex: "\\text{Comm Cost} = \\sum_{\\text{mapper}} |\\text{output}|", whenToUse: "Đánh giá hiệu năng Join / Matrix Multiply.", quickTip: "Combiner giảm dữ liệu qua mạng." },
          { name: "BFR Mahalanobis chuẩn hóa", latex: "d(x,c)=\\sqrt{\\sum_{i=1}^d \\left(\\frac{x_i-c_i}{\\sigma_i}\\right)^2}", whenToUse: "Phân cụm streaming không gian lớn.", quickTip: "Lưu $(N,\\text{SUM},\\text{SUMSQ})$: $2d+1$ số." },
          { name: "Tỉ lệ cạnh tranh (Online Ads)", latex: "\\text{CR}_{\\text{Greedy}}=\\frac{1}{2}, \\quad \\text{CR}_{\\text{BALANCE}}=1-\\frac{1}{e}\\approx 0.632", whenToUse: "Phân tích khớp hai phía trực tuyến.", quickTip: "2 người mua BALANCE đạt $3/4$." },
          { name: "Laplacian đồ thị & Girvan-Newman", latex: "L = D - A, \\qquad \\text{Modularity } Q=\\frac{1}{2m}\\sum_{ij}\\left(A_{ij}-\\frac{k_ik_j}{2m}\\right)\\delta(c_i,c_j)", whenToUse: "Phát hiện cộng đồng mạng xã hội.", quickTip: "Vector riêng nhỏ thứ 2 (Fiedler)." }
        ]
      }
    ],
    decisionMatrix: {
      title: "Bài toán Big Data nào dùng thuật toán nào",
      headers: ["Bài toán", "Thuật toán", "Lý do"],
      rows: [
        ["Tìm văn bản gần trùng lặp", "Shingling + MinHash + LSH", "Tránh so sánh mọi cặp"],
        ["Kiểm tra phần tử thuộc tập", "Bloom filter", "Tiết kiệm bộ nhớ, không âm tính giả"],
        ["Đếm phần tử khác nhau trong luồng", "Flajolet-Martin", "Bộ nhớ $O(\\log n)$"],
        ["Đếm bit 1 trong cửa sổ", "DGIM", "Sai số tối đa 50%"],
        ["Xếp hạng trang web", "PageRank", "Phân bố dừng của bước ngẫu nhiên"],
        ["Tìm tập phổ biến", "A-Priori, PCY, SON", "Giảm số ứng viên và số lượt đọc"],
        ["Phân cụm dữ liệu lớn", "BFR, CURE", "Không cần nạp toàn bộ vào RAM"]
      ]
    },
    memoryTricks: [
      { title: "LSH", content: "Nhiều band, ít hàng → bắt được nhiều cặp (tăng recall). Ít band, nhiều hàng → chặt hơn." },
      { title: "MapReduce", content: "Map: sinh cặp khóa-giá trị. Shuffle: nhóm theo khóa. Reduce: gộp giá trị cùng khóa." }
    ]
  },
  examBank: {
    mcqs: [
      { id: "mcq-1", topic: "MapReduce", difficulty: "Dễ", question: "Bước nào nhóm các cặp khóa-giá trị theo khóa?", options: ["Map", "Shuffle and sort", "Reduce", "Combine"], correctIndex: 1, explanation: "Hệ thống tự nhóm theo khóa giữa Map và Reduce (Shuffle and sort)." },
      { id: "mcq-2", topic: "LSH", difficulty: "Trung bình", question: "Với $b=20$ band, $r=5$ hàng, ngưỡng xấp xỉ là?", options: ["$(1/20)^{1/5}\\approx0.55$", "$(1/5)^{1/20}\\approx0.92$", "0.5", "0.95"], correctIndex: 0, explanation: "$t\\approx(1/b)^{1/r}=(1/20)^{1/5}\\approx0.55$." },
      { id: "mcq-3", topic: "Luồng dữ liệu", difficulty: "Trung bình", question: "Bloom filter có thể xảy ra lỗi nào?", options: ["Âm tính giả", "Dương tính giả", "Cả hai", "Không lỗi"], correctIndex: 1, explanation: "Bloom filter không có âm tính giả, nhưng có dương tính giả." },
      { id: "mcq-4", topic: "PageRank", difficulty: "Dễ", question: "Spider trap là gì?", options: ["Trang không có liên kết ra", "Nhóm trang chỉ liên kết trong nhóm, hút hết PageRank", "Trang có nhiều liên kết vào", "Trang bị xóa"], correctIndex: 1, explanation: "Spider trap giữ toàn bộ PageRank trong nhóm; xử lý bằng taxation." },
      { id: "mcq-5", topic: "Luật kết hợp", difficulty: "Dễ", question: "Lift > 1 nghĩa là?", options: ["A và B độc lập", "A và B tương quan dương", "A và B tương quan âm", "Luật sai"], correctIndex: 1, explanation: "Lift = conf / P(B). Lớn hơn 1 là tương quan dương." },
      { id: "mcq-6", topic: "Quảng cáo", difficulty: "Trung bình", question: "Tỉ lệ cạnh tranh của thuật toán BALANCE tổng quát?", options: ["1/2", "3/4", "$1-1/e$", "1"], correctIndex: 2, explanation: "BALANCE đạt $1-1/e\\approx0.63$." },
      { id: "mcq-7", topic: "SVD", difficulty: "Trung bình", question: "Năng lượng của SVD được tính bằng?", options: ["$\\sum\\sigma_i$", "$\\sum\\sigma_i^2$", "$\\max\\sigma_i$", "$\\prod\\sigma_i$"], correctIndex: 1, explanation: "Năng lượng là tổng bình phương các giá trị suy biến." },
      { id: "mcq-8", topic: "DGIM", difficulty: "Khó", question: "DGIM dùng bao nhiêu bộ nhớ cho cửa sổ $N$ bit?", options: ["$O(N)$", "$O(\\log^2 N)$", "$O(1)$", "$O(N\\log N)$"], correctIndex: 1, explanation: "DGIM dùng $O(\\log^2 N)$ bit." }
    ],
    essayQuestions: [
      { id: "eq-1", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Trình bày quy trình tìm văn bản tương tự bằng Shingling, MinHash và LSH.", keyPointsSummary: ["k-shingle", "Ma trận chữ ký MinHash", "Banding", "Xác suất $1-(1-s^r)^b$"], answer: "**1. Shingling**: biến mỗi văn bản thành tập $k$-shingle.\n\n**2. MinHash**: dùng nhiều hàm băm hoán vị để tạo chữ ký; xác suất hai chữ ký trùng bằng độ tương đồng Jaccard.\n\n**3. LSH banding**: chia chữ ký thành $b$ band, mỗi band $r$ hàng; hai văn bản là ứng viên nếu trùng ít nhất một band.\n\n**4.** Xác suất thành ứng viên: $1-(1-s^r)^b$." },
      { id: "eq-2", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Giải thích PageRank, dead end, spider trap và cách khắc phục.", keyPointsSummary: ["Công thức $r=Mr$", "Dead end", "Spider trap", "Taxation"], answer: "PageRank là vector riêng chính của ma trận chuyển $M$: $r=Mr$. **Dead end** làm rò rỉ xác suất; **spider trap** hút hết xác suất. Khắc phục bằng taxation: $r=\\beta Mr+\\frac{1-\\beta}{n}\\mathbf 1$, tức là với xác suất $1-\\beta$ nhảy ngẫu nhiên đến trang bất kỳ." },
      { id: "eq-3", category: "Bài tập tự luận", difficulty: "Trung bình", question: "Tính xác suất thành ứng viên của LSH với $s=0.6$, $b=20$, $r=5$.", keyPointsSummary: ["$s^r$", "$(1-s^r)^b$"], answer: "$s^r=0.6^5=0.07776$. $1-s^r=0.92224$. $(0.92224)^{20}\\approx0.1995$. Vậy $p\\approx1-0.1995=0.80$." }
    ],
    vivaQuestions: [
      { id: "viva-1", level: "Dễ", question: "MapReduce gồm những bước nào?", answer: "Map, shuffle and sort, Reduce.", followUpTip: "Hỏi thêm: combiner là gì?" },
      { id: "viva-2", level: "Trung bình", question: "Vì sao dùng MinHash thay vì so sánh trực tiếp Jaccard?", answer: "Chữ ký MinHash ngắn, cố định, ước lượng Jaccard bằng tỉ lệ vị trí trùng, tiết kiệm bộ nhớ và thời gian.", followUpTip: "Hỏi: cần bao nhiêu hàm băm để sai số nhỏ?" },
      { id: "viva-3", level: "Khó", question: "Tại sao PCY giảm được số ứng viên cặp?", answer: "Ở lượt 1, băm các cặp vào bucket và đếm. Bucket dưới ngưỡng loại bỏ mọi cặp trong nó; chỉ cặp có hai item phổ biến và bucket phổ biến mới thành ứng viên.", followUpTip: "Hỏi: multistage và multihash khác gì?" }
    ],
    codingProblems: [
      {
        id: "code-1",
        level: "Dễ",
        title: "MapReduce WordCount mô phỏng",
        problemStatement: "Mô phỏng Map, Shuffle, Reduce để đếm từ.",
        sampleInput: "a b a",
        sampleOutput: "a 2\nb 1",
        approach: "Map sinh (từ, 1), nhóm theo khóa, Reduce cộng.",
        solutionCode: "from collections import defaultdict\n\ndef mapper(line):\n    return [(w, 1) for w in line.split()]\n\ndef reducer(k, vs):\n    return k, sum(vs)\n\ngroups = defaultdict(list)\nfor k, v in mapper('a b a'):\n    groups[k].append(v)\nfor k in sorted(groups):\n    print(*reducer(k, groups[k]))",
        edgeCases: ["Dòng rỗng.", "Phân biệt hoa/thường."]
      },
      {
        id: "code-2",
        level: "Trung bình",
        title: "PageRank power iteration",
        problemStatement: "Cài đặt PageRank với taxation $\\beta$.",
        sampleInput: "edges: y->y, y->a, a->y, a->m, m->a",
        sampleOutput: "Các giá trị PageRank của y, a, m.",
        approach: "Lặp $r\\leftarrow\\beta Mr+(1-\\beta)/n$ đến khi hội tụ. Mỗi vòng $O(E)$.",
        solutionCode: "def pagerank(edges, beta=0.85, it=50):\n    nodes = sorted({u for e in edges for u in e})\n    out = {u: [] for u in nodes}\n    for u, v in edges:\n        out[u].append(v)\n    n = len(nodes)\n    r = {u: 1 / n for u in nodes}\n    for _ in range(it):\n        nr = {u: (1 - beta) / n for u in nodes}\n        for u in nodes:\n            if out[u]:\n                for v in out[u]:\n                    nr[v] += beta * r[u] / len(out[u])\n            else:\n                for v in nodes:\n                    nr[v] += beta * r[u] / n\n        r = nr\n    return r\n\nprint(pagerank([('y','y'),('y','a'),('a','y'),('a','m'),('m','a')]))",
        edgeCases: ["Dead end: chia đều xác suất.", "Tổng PageRank phải bằng 1."]
      }
    ]
  },
  flashcards: [
    { id: "fc-1", category: "Công thức", front: "Xác suất LSH banding?", back: "$p=1-(1-s^r)^b$; ngưỡng $t\\approx(1/b)^{1/r}$." },
    { id: "fc-2", category: "Khái niệm", front: "Bloom filter có lỗi nào?", back: "Chỉ có dương tính giả, không có âm tính giả." },
    { id: "fc-3", category: "Công thức", front: "Tỉ lệ dương tính giả Bloom filter?", back: "$(1-e^{-km/n})^k$." },
    { id: "fc-4", category: "Thuật toán", front: "Flajolet-Martin ước lượng gì?", back: "Số phần tử khác nhau: $2^R$, $R$ là số đuôi 0 dài nhất." },
    { id: "fc-5", category: "Thuật toán", front: "DGIM dùng cho việc gì?", back: "Đếm số bit 1 trong $N$ bit gần nhất với sai số ≤ 50%, bộ nhớ $O(\\log^2N)$." },
    { id: "fc-6", category: "Công thức", front: "PageRank có taxation?", back: "$r=\\beta Mr+\\frac{1-\\beta}{n}\\mathbf1$." },
    { id: "fc-7", category: "Khái niệm", front: "Spider trap vs dead end?", back: "Dead end: không liên kết ra, làm rò rỉ xác suất. Spider trap: nhóm liên kết kín, hút hết xác suất." },
    { id: "fc-8", category: "Thuật toán", front: "A-Priori dựa trên tính chất nào?", back: "Tính đơn điệu: tập con của tập phổ biến cũng phổ biến." },
    { id: "fc-9", category: "So sánh", front: "PCY khác A-Priori ở đâu?", back: "Lượt 1 băm các cặp vào bucket và đếm, tạo bitmap để lọc ứng viên ở lượt 2." },
    { id: "fc-10", category: "Công thức", front: "Lift và Interest?", back: "Lift = conf/P(B). Interest = conf − P(B)." },
    { id: "fc-11", category: "Khái niệm", front: "BFR lưu gì cho mỗi cụm?", back: "$N$, SUM và SUMSQ của các điểm." },
    { id: "fc-12", category: "Khái niệm", front: "Tỉ lệ cạnh tranh của Greedy trong khớp hai phía trực tuyến?", back: "1/2 (BALANCE 2 người mua: 3/4; tổng quát $1-1/e$)." },
    { id: "fc-13", category: "Công thức", front: "Năng lượng SVD?", back: "$\\sum\\sigma_i^2$." },
    { id: "fc-14", category: "Thuật toán", front: "Girvan-Newman làm gì?", back: "Tính độ trung gian cạnh bằng BFS và loại dần cạnh có độ trung gian cao nhất để tách cộng đồng." },
    { id: "fc-15", category: "Công thức", front: "Laplacian đồ thị?", back: "$L=D-A$; vector riêng thứ hai nhỏ nhất (Fiedler) dùng để chia đồ thị." }
  ]
};
