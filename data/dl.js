window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["dl"] = {
  id: "dl",
  code: "",
  name: "Nhập môn học sâu",
  shortName: "Học sâu",
  englishName: "Introduction to Deep Learning",
  instructor: "TS. Nguyễn Xuân Đức — PTIT, Khoa CNTT1. Giáo trình: Dive into Deep Learning (d2l.ai / d2l.aivivn.com), Goodfellow (2016), Chollet (2021), Bishop (2006)",
  accent: "#0891b2",
  accentSoft: "rgba(8, 145, 178, 0.10)",
  icon: "cpu",
  folderPath: "../học sâu",
  description: "Hệ thống hóa đầy đủ 11 bài giảng từ Đại số tuyến tính, Giải tích, Xác suất đến Mô hình tuyến tính, MLP, CNN, RNN/LSTM, Attention, Transformer và AI tạo sinh (AE, VAE, GAN, Diffusion, tấn công đối kháng).",
  sourceFiles: [
    { label: "Bài 1 — Giới thiệu môn học (36 trang)", path: "../học sâu/1-Intro.pdf", type: "pdf" },
    { label: "Bài 2 — Đại số tuyến tính (26 trang)", path: "../học sâu/2-Linear-algebra.pdf", type: "pdf" },
    { label: "Bài 3 — Giải tích & Xác suất (17 trang)", path: "../học sâu/3-Calculus.pdf", type: "pdf" },
    { label: "Bài 4 — Mô hình tuyến tính (16 trang)", path: "../học sâu/4-Linear-models.pdf", type: "pdf" },
    { label: "Bài 5 — Perceptron nhiều lớp MLP (29 trang)", path: "../học sâu/5-MLP.pdf", type: "pdf" },
    { label: "Bài 6 — Mạng tích chập CNN (39 trang)", path: "../học sâu/6-CNN.pdf", type: "pdf" },
    { label: "Bài 7 — Mạng hồi quy RNN (37 trang)", path: "../học sâu/7-RNN.pdf", type: "pdf" },
    { label: "Bài 7.2 — LSTM & biến thể (24 trang)", path: "../học sâu/7.2-LSTM.pdf", type: "pdf" },
    { label: "Bài 8 — Seq2Seq & Attention (30 trang)", path: "../học sâu/8-Attention.pdf", type: "pdf" },
    { label: "Bài 9 — Transformers & LLM (65 trang)", path: "../học sâu/9-Transformers.pdf", type: "pdf" },
    { label: "Bài 10 — AI tạo sinh & An toàn mô hình (55 trang)", path: "../học sâu/10-GenAI.pdf", type: "pdf" }
  ],
  examProfile: {
    assessmentBreakdown: [
      { component: "Chuyên cần", weight: "10%", note: "Theo slide 1-Intro.pdf của TS. Nguyễn Xuân Đức." },
      { component: "Điểm quá trình", weight: "20%", note: "Bài tập trên lớp/về nhà + bài kiểm tra giữa kỳ." },
      { component: "Cuối kỳ", weight: "70%", note: "**Bài tập lớn (BTL)** — xây dựng, huấn luyện, đánh giá và bảo vệ mô hình học sâu." }
    ],
    finalExamFormat: "Bài tập lớn (70%) + Kiểm tra quá trình (20%)",
    duration: "Slide không nêu thời lượng thi viết cố định",
    examPlatform: "",
    structure: "Trọng tâm đánh giá nằm ở Bài tập lớn (70%): chọn bài toán thực tế, tiền xử lý dữ liệu, cài đặt mô hình bằng PyTorch/TensorFlow, so sánh với baseline, thực hiện ablation study và phân tích lỗi định tính/định lượng. Phần giữa kỳ thường kiểm tra tính toán tay (tham số CNN, kích thước tensor, đạo hàm/backprop, Softmax/Cross-Entropy, Attention) và câu hỏi bản chất.",
    keyRules: [
      "Mục tiêu môn học: nắm vững nền tảng toán học, hiểu bản chất MLP, CNN, RNN/LSTM, Attention, Transformer và GenAI; thành thạo PyTorch/TensorFlow để xây dựng và đánh giá mô hình.",
      "Giáo trình chính: Dive into Deep Learning (d2l.ai / bản tiếng Việt d2l.aivivn.com); tham khảo Goodfellow et al. (2016), Chollet (2021), Bishop (2006).",
      "Luôn tách biệt rõ 3 tập Train / Validation / Test — tuyệt đối không dùng tập Test để chọn siêu tham số hay early stopping (tránh data leakage)."
    ],
    studyStrategy: [
      "Thành thạo tính tay trước khi code: kiểm tra shape tensor ở mọi tầng, tính số tham số MLP/CNN/Inception 1×1, chạy 1 bước Backprop, Softmax Temperature & Cross-Entropy, BLEU và Scaled Dot-Product Attention.",
      "Khi bảo vệ Bài tập lớn, giảng viên luôn hỏi sâu vào **lý do thiết kế**: tại sao chọn kiến trúc này, tại sao LayerNorm thay vì BatchNorm (NLP), tại sao dùng Xavier/He, xử lý overfitting và class imbalance ra sao.",
      "Chuẩn bị báo cáo thực nghiệm khoa học: cố định random seed, có bảng so sánh baseline, biểu đồ train/val loss qua từng epoch, confusion matrix hoặc case study lỗi thực tế.",
      "Nắm chắc các cặp so sánh kinh điển trong slide: Batch GD vs Minibatch vs SGD, Sigmoid/Tanh vs ReLU/GELU, BatchNorm vs LayerNorm, Vanilla RNN vs LSTM/GRU, SMT vs NMT, AE vs VAE vs GAN vs Diffusion."
    ]
  },
  theoryChapters: [
    {
      id: "ch1",
      number: "Bài 1",
      title: "Giới thiệu Học sâu & Bức tranh Học máy",
      sourceFile: "../học sâu/1-Intro.pdf",
      sourceLabel: "1-Intro.pdf",
      overview: "Bốn thành phần cốt lõi của một hệ thống học máy, phân loại các mô hình học (có giám sát, không giám sát, tăng cường) và dòng thời gian tiến hóa của học sâu từ 1958 đến 2025.",
      keyPoints: [
        {
          id: "ch1-1",
          title: "1.1 Bốn thành phần của hệ thống Học máy & Quy trình dữ liệu",
          blocks: [
            {
              type: "definition",
              term: "Học sâu (Deep Learning)",
              content: "Là nhánh của học máy sử dụng mạng nơ-ron nhiều tầng để tự động **học biểu diễn đặc trưng phân cấp** (hierarchical representation learning) từ dữ liệu thô, giảm phụ thuộc vào thiết kế đặc trưng thủ công (feature engineering)."
            },
            {
              type: "bullets",
              title: "4 thành phần bắt buộc của mọi hệ thống học máy",
              items: [
                "**Dữ liệu (Data)**: Tập mẫu gồm đặc trưng đầu vào (**feature**) và nhãn/mục tiêu (**target**). Nguyên tắc: đủ nhiều, đại diện tốt và sạch (garbage in, garbage out).",
                "**Mô hình (Model)**: Hàm tính toán có tham số $f_\\theta(x)$ biến đầu vào thành dự đoán. Học sâu tận dụng được lượng dữ liệu lớn nhờ dung lượng mô hình cao.",
                "**Hàm mục tiêu / mất mát (Objective / Loss Function)**: Đo sai lệch giữa dự đoán và thực tế (càng thấp càng tốt). Hồi quy thường dùng bình phương sai số (MSE); phân loại dùng Cross-Entropy / NLL.",
                "**Thuật toán tối ưu (Optimizer)**: Điều chỉnh tham số $\\theta$ dựa trên gradient của hàm mục tiêu — ví dụ **SGD**, **Adagrad**, **RMSProp**, **Adam**."
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Nguyên tắc chia 3 tập dữ liệu",
              content: "- **Train**: dùng để cập nhật trọng số mô hình.\n- **Validation** (tách từ tập huấn luyện): dùng để chọn kiến trúc, tinh chỉnh siêu tham số (learning rate, dropout, số epoch) và **Early Stopping**.\n- **Test**: giữ kín hoàn toàn đến cuối cùng để đánh giá khách quan khả năng tổng quát hóa."
            }
          ]
        },
        {
          id: "ch1-2",
          title: "1.2 Phân loại các dạng Học máy theo slide bài giảng",
          blocks: [
            {
              type: "table",
              caption: "Ba nhánh học máy chính và các bài toán tiêu biểu trong 1-Intro.pdf",
              headers: ["Dạng học", "Bản chất", "Các bài toán tiêu biểu"],
              rows: [
                ["**Có giám sát (Supervised)**", "Học ánh xạ $f_\\theta: x \\mapsto y$ từ các cặp có nhãn $(x_i, y_i)$", "Hồi quy (Regression), Phân loại (Classification), Gán thẻ đa nhãn (Tagging), Tìm kiếm & Xếp hạng (Search/Ranking), Khuyến nghị (RecSys), Học chuỗi (Sequence Learning: POS tagging, STT, TTS, Dịch máy MT)"],
                ["**Không giám sát (Unsupervised)**", "Không có nhãn $y$; tìm cấu trúc ẩn, phân bố dữ liệu", "Phân cụm (Clustering), Giảm chiều / Không gian con (PCA), Học biểu diễn / Word Embeddings, Mô hình đồ thị xác suất (PGM), Mô hình tạo sinh (AE, VAE, GAN, Diffusion)"],
                ["**Học tăng cường (Reinforcement)**", "Tác nhân (agent) tương tác với môi trường, tối đa hóa phần thưởng dài hạn qua chính sách $\\pi(a,s) = P(A_t = a \\mid S_t = s)$", "Chơi game (Atari, AlphaGo), điều khiển robot, tối ưu quyết định tuần tự"]
              ]
            }
          ]
        },
        {
          id: "ch1-3",
          title: "1.3 Lịch sử phát triển Học sâu (1958–2025)",
          blocks: [
            {
              type: "bullets",
              title: "Các cột mốc nổi bật trong slide 1-Intro.pdf",
              items: [
                "**1958**: **Perceptron** (Rosenblatt) — nơ-ron nhân tạo đầu tiên.",
                "**1980–1986**: **Neocognitron** (tiền thân CNN), **Backpropagation** (Rumelhart, Hinton, Williams) và **RNN**.",
                "**1989–1997**: **LeNet** (nhận dạng chữ số viết tay bưu điện) và **LSTM** (Hochreiter & Schmidhuber, 1997).",
                "**2012–2016**: **AlexNet** (2012, kỷ nguyên GPU + ImageNet), **Word2Vec** (2013), **GAN** (2014), **ResNet** (2015), **AlphaGo** (2016).",
                "**2017–2022**: **Transformer** (Vaswani et al., 2017), BERT/GPT, **ChatGPT** (cuối 2022).",
                "**2023–2025**: Kỷ nguyên mô hình nền tảng đa phương thức và suy luận: **GPT-4 / o1 / o3 / GPT-5**, **Gemini 1 / 1.5 / 2**, **DeepSeek-V2 / R1**, mô hình tạo video **Sora**, **Veo**."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch2",
      number: "Bài 2",
      title: "Đại số tuyến tính & Thao tác Tensor (PyTorch)",
      sourceFile: "../học sâu/2-Linear-algebra.pdf",
      sourceLabel: "2-Linear-algebra.pdf",
      overview: "Vô hướng, vector, ma trận, tensor trong PyTorch, các phép rút gọn/nhân, chuẩn (norm), trị riêng – vector riêng và phân rã SVD cùng mối liên hệ chặt chẽ với PCA.",
      keyPoints: [
        {
          id: "ch2-1",
          title: "2.1 Tensor & Các phép toán cơ bản trong PyTorch",
          blocks: [
            {
              type: "bullets",
              title: "Cấp bậc đối tượng & kiểu dữ liệu (dtype)",
              items: [
                "**Vô hướng (Scalar)** bậc 0: $x \\in \\mathbb{R}$; **Vector** bậc 1: $\\mathbf{x} \\in \\mathbb{R}^n$; **Ma trận (Matrix)** bậc 2: $A \\in \\mathbb{R}^{m\\times n}$; **Tensor** bậc $k$: mảng nhiều chiều (ví dụ ảnh RGB là tensor bậc 3 $(C, H, W)$, lô ảnh là bậc 4 $(B, C, H, W)$).",
                "**Kiểu dữ liệu hay dùng**: số thực `float16` (mixed precision), `float32` (mặc định trong PyTorch), `float64`; số nguyên `int8`, `int16`, `int32`, `int64` (`long` cho nhãn lớp Cross-Entropy); logic `bool`.",
                "**Thao tác hay dùng**: `torch.tensor(...)`, `torch.arange(n)`, `.reshape(m, n)`, `.clone()` (tạo bản sao bộ nhớ độc lập tránh ghi đè in-place), `.T` (chuyển vị)."
              ]
            },
            {
              type: "table",
              caption: "Các phép toán Tensor cốt lõi và hàm PyTorch tương ứng",
              headers: ["Phép toán", "Ký hiệu toán học", "Hàm PyTorch", "Ghi chú kích thước"],
              rows: [
                ["Tích Hadamard (từng phần tử)", "$A \\odot B$", "`A * B`", "Cùng shape (hoặc broadcast được)"],
                ["Rút gọn theo trục (Reduction)", "$\\sum_i A_{ij}$", "`A.sum(axis=0, keepdims=True)`", "`keepdims=True` giữ bậc để broadcast khi chia chuẩn"],
                ["Tích vô hướng (Dot product)", "$\\mathbf{x}^\\top \\mathbf{y} = \\sum_i x_i y_i$", "`torch.dot(x, y)`", "Hai vector 1D cùng độ dài $n \\to$ scalar"],
                ["Nhân ma trận–vector", "$(A\\mathbf{x})_i = \\sum_j a_{ij}x_j$", "`torch.mv(A, x)` hoặc `A @ x`", "$(m\\times n)(n) \\to (m)$"],
                ["Nhân ma trận–ma trận", "$C_{ij} = \\sum_k a_{ik}b_{kj}$", "`torch.mm(A, B)` hoặc `A @ B`", "$(m\\times n)(n\\times p) \\to (m\\times p)$"]
              ]
            },
            {
              type: "code",
              language: "python",
              title: "Minh họa thao tác PyTorch trong 2-Linear-algebra.pdf",
              code: "import torch\n\nA = torch.arange(12, dtype=torch.float32).reshape(3, 4)\nB = A.clone()                  # bản sao độc lập\nrow_sum = A.sum(axis=1, keepdims=True)  # shape (3, 1)\nA_norm = A / row_sum           # broadcasting theo cột\n\nx = torch.tensor([1., 2., 3., 4.])\ny = torch.mv(A, x)             # tương đương A @ x -> shape (3,)\nprint(row_sum.shape, y.shape)"
            }
          ]
        },
        {
          id: "ch2-2",
          title: "2.2 Chuẩn (Norms) & Ba tiên đề của Chuẩn",
          blocks: [
            {
              type: "formula",
              title: "Chuẩn L1, L2, Lp của vector và chuẩn Frobenius của ma trận",
              latex: "\\|x\\|_1 = \\sum_{i=1}^n |x_i|, \\qquad \\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}, \\qquad \\|x\\|_p = \\left(\\sum_{i=1}^n |x_i|^p\\right)^{1/p}, \\qquad \\|A\\|_F = \\sqrt{\\sum_{i,j} a_{ij}^2}",
              legend: [
                "**$L_1$ (Manhattan)**: khuyến khích nghiệm thưa (Lasso).",
                "**$L_2$ (Euclid)**: đo độ dài hình học, dùng cho Weight Decay (Ridge).",
                "**Frobenius ($\\|A\\|_F$)**: tương đương chuẩn $L_2$ sau khi trải phẳng ma trận thành vector."
              ]
            },
            {
              type: "bullets",
              title: "3 tiên đề bắt buộc của mọi hàm chuẩn $f(\\mathbf{x}) = \\|\\mathbf{x}\\|$",
              items: [
                "**1. Tỷ lệ thuần nhất (Scaling)**: $\\|\\alpha \\mathbf{x}\\| = |\\alpha| \\cdot \\|\\mathbf{x}\\|$ với mọi $\\alpha \\in \\mathbb{R}$.",
                "**2. Bất đẳng thức tam giác (Triangle Inequality)**: $\\|\\mathbf{x} + \\mathbf{y}\\| \\le \\|\\mathbf{x}\\| + \\|\\mathbf{y}\\|$.",
                "**3. Không âm & xác định dương (Non-negativity)**: $\\|\\mathbf{x}\\| \\ge 0$, và $\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0}$."
              ]
            }
          ]
        },
        {
          id: "ch2-3",
          title: "2.3 Trị riêng, Vector riêng, SVD & Liên hệ với PCA",
          blocks: [
            {
              type: "definition",
              term: "Trị riêng (Eigenvalue) & Vector riêng (Eigenvector)",
              content: "Với ma trận vuông $A \\in \\mathbb{R}^{n\\times n}$, vector $\\mathbf{v} \\ne \\mathbf{0}$ là vector riêng ứng với trị riêng $\\lambda$ nếu $A\\mathbf{v} = \\lambda \\mathbf{v}$. Tìm $\\lambda$ từ phương trình đặc trưng $\\det(A - \\lambda I) = 0$. Khi $A$ chéo hóa được: $A = W \\Sigma W^{-1}$."
            },
            {
              type: "formula",
              title: "Phân rã giá trị kỳ dị (SVD) và liên hệ PCA",
              latex: "A = U \\Sigma V^\\top, \\qquad A A^\\top = U (\\Sigma \\Sigma^\\top) U^{-1}, \\qquad C_{\\text{PCA}} = \\frac{1}{n-1} X^\\top X = V \\frac{S^2}{n-1} V^\\top",
              legend: [
                "$U \\in \\mathbb{R}^{m\\times m}$ (trực giao): các vector riêng của $AA^\\top$ (left singular vectors).",
                "$V \\in \\mathbb{R}^{n\\times n}$ (trực giao): các vector riêng của $A^\\top A$ (right singular vectors — chính là các **trục thành phần chính** của PCA khi $X$ đã trừ trung bình!).",
                "$\\Sigma \\in \\mathbb{R}^{m\\times n}$: ma trận đường chéo chứa các giá trị kỳ dị $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$.",
                "**Ứng dụng trong Học sâu**: nén trọng số mô hình, phân tích PCA giảm chiều dữ liệu, khử nhiễu ảnh và hệ khuyến nghị."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch3",
      number: "Bài 3",
      title: "Giải tích, Tối ưu hóa & Xác suất thống kê",
      sourceFile: "../học sâu/3-Calculus.pdf",
      sourceLabel: "3-Calculus.pdf",
      overview: "Đạo hàm, gradient, hạ gradient (Batch / Minibatch / SGD), tính lồi, quy tắc chuỗi, định lý Bayes và đánh đổi Bias–Variance.",
      keyPoints: [
        {
          id: "ch3-1",
          title: "3.1 Đạo hàm, Gradient & Quy tắc chuỗi (Chain Rule)",
          blocks: [
            {
              type: "formula",
              title: "Định nghĩa đạo hàm & Vector Gradient",
              latex: "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}, \\qquad \\nabla_{\\mathbf{x}} f(\\mathbf{x}) = \\left[\\frac{\\partial f}{\\partial x_1}, \\frac{\\partial f}{\\partial x_2}, \\dots, \\frac{\\partial f}{\\partial x_n}\\right]^\\top",
              legend: [
                "Vector gradient $\\nabla_{\\mathbf{x}} f$ chỉ **hướng tăng nhanh nhất** của hàm $f$. Muốn giảm hàm mất mát $L$, ta bước ngược hướng gradient."
              ]
            },
            {
              type: "formula",
              title: "Quy tắc chuỗi (1 biến và nhiều biến — nền tảng của Backpropagation)",
              latex: "\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}, \\qquad \\frac{\\partial z}{\\partial x_j} = \\sum_{i=1}^m \\frac{\\partial z}{\\partial y_i}\\cdot\\frac{\\partial y_i}{\\partial x_j}",
              legend: [
                "Trong mạng nơ-ron, nếu biến $x_j$ ảnh hưởng tới mất mát $z$ qua nhiều nhánh $y_1, \\dots, y_m$, ta **cộng** đóng góp đạo hàm từ tất cả các nhánh đó."
              ]
            }
          ]
        },
        {
          id: "ch3-2",
          title: "3.2 Hạ gradient (Gradient Descent) & Hàm lồi / không lồi",
          blocks: [
            {
              type: "formula",
              title: "Quy tắc cập nhật Gradient Descent",
              latex: "\\theta_j \\leftarrow \\theta_j - \\alpha \\frac{\\partial}{\\partial \\theta_j} L(\\theta)",
              legend: [
                "$\\alpha$ (hoặc $\\eta$): tốc độ học (learning rate). Quá lớn $\\Rightarrow$ dao động/phân kỳ; quá nhỏ $\\Rightarrow$ hội tụ rất chậm."
              ]
            },
            {
              type: "table",
              caption: "So sánh 3 biến thể Gradient Descent",
              headers: ["Biến thể", "Số mẫu mỗi bước cập nhật", "Ưu điểm", "Nhược điểm"],
              rows: [
                ["**Batch GD**", "Toàn bộ $N$ mẫu", "Gradient chính xác, đường loss mượt", "Chậm, tốn RAM/VRAM khi $N$ lớn"],
                ["**SGD** (Thuần)", "$1$ mẫu ngẫu nhiên", "Rất nhanh, nhiễu giúp thoát cực tiểu cục bộ nông", "Dao động mạnh, khó tận dụng song song GPU"],
                ["**Minibatch SGD**", "$B$ mẫu (VD: 32, 64, 128)", "Cân bằng tốc độ, độ ổn định và tận dụng tốt SIMD/GPU", "Phải chọn thêm siêu tham số $B$"]
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Hàm lồi (Convex) vs Không lồi (Non-convex)",
              content: "Hàm lồi (như MSE của Hồi quy tuyến tính) chỉ có **một cực tiểu toàn cục** duy nhất nên GD đảm bảo hội tụ về nghiệm tốt nhất. Mạng nơ-ron sâu là hàm **không lồi**, tồn tại nhiều cực tiểu cục bộ (local minima) và điểm yên ngựa (saddle points)."
            }
          ]
        },
        {
          id: "ch3-3",
          title: "3.3 Xác suất, Định lý Bayes & Đánh đổi Bias–Variance",
          blocks: [
            {
              type: "bullets",
              title: "Các công cụ xác suất – thống kê trọng tâm trong 3-Calculus.pdf",
              items: [
                "**Luật số lớn (Law of Large Numbers)**: Khi số phép thử $n \\to \\infty$, tần suất tương đối hội tụ về xác suất thật $P(A)$.",
                "**Biến ngẫu nhiên & PDF**: $p(x) \\ge 0$, $\\int p(x)\\,dx = 1$.",
                "**Xác suất biên (Marginalization)**: $P(X = x) = \\sum_y P(X = x, Y = y)$.",
                "**Kỳ vọng & Phương sai**: $E[X] = \\sum x P(x)$, $\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$."
              ]
            },
            {
              type: "formula",
              title: "Định lý Bayes & Phân rã Sai số Bias–Variance",
              latex: "P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}, \\qquad E\\!\\left[(y_0 - \\hat{f}(x_0))^2\\right] = \\text{Var}\\!\\left(\\hat{f}(x_0)\\right) + \\text{Bias}\\!\\left(\\hat{f}(x_0)\\right)^2 + \\text{Var}(\\varepsilon)",
              legend: [
                "**Bias² (Độ chệch bình phương)**: sai lệch do giả thiết mô hình quá đơn giản (**Underfitting**).",
                "**Variance (Phương sai)**: độ nhạy của mô hình với nhiễu dữ liệu huấn luyện (**Overfitting**).",
                "**$\\text{Var}(\\varepsilon)$**: nhiễu bất khả giảm (irreducible error) có sẵn trong dữ liệu."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch4",
      number: "Bài 4",
      title: "Các mô hình tuyến tính: Linear & Softmax Regression",
      sourceFile: "../học sâu/4-Linear-models.pdf",
      sourceLabel: "4-Linear-models.pdf",
      overview: "Hồi quy tuyến tính (nghiệm đóng Normal Equation, Minibatch SGD, Ridge), hồi quy Softmax đa lớp, nhiệt độ Softmax (Temperature), ổn định số và hàm mất mát Cross-Entropy.",
      keyPoints: [
        {
          id: "ch4-1",
          title: "4.1 Hồi quy tuyến tính, Normal Equation & Ridge Regression",
          blocks: [
            {
              type: "formula",
              title: "Mô hình, mất mát bình phương, nghiệm giải tích và Ridge (L2)",
              latex: "\\hat{y} = \\mathbf{w}^\\top \\mathbf{x} + b, \\qquad L = \\frac{1}{2n}\\sum_{i=1}^n (\\hat{y}_i - y_i)^2, \\qquad \\mathbf{w}^* = (X^\\top X)^{-1} X^\\top \\mathbf{y}",
              legend: [
                "Hệ số $\\frac{1}{2}$ giúp triệt tiêu số 2 khi lấy đạo hàm: $\\nabla_{\\mathbf{w}} L = \\frac{1}{n} X^\\top (X\\mathbf{w} - \\mathbf{y})$.",
                "**Normal Equation** chỉ phù hợp khi số chiều $d$ nhỏ (vì nghịch đảo ma trận $X^\\top X$ tốn $O(d^3)$ và yêu cầu khả nghịch); mạng sâu luôn dùng **Minibatch SGD / Adam**.",
                "**Ridge Regression (Weight Decay / L2)**: cộng thêm số hạng phạt $\\frac{\\lambda}{2}\\|\\mathbf{w}\\|_2^2$ vào mất mát để chống overfitting và giúp $(X^\\top X + \\lambda I)$ luôn khả nghịch."
              ]
            }
          ]
        },
        {
          id: "ch4-2",
          title: "4.2 Hồi quy Softmax, Nhiệt độ $\\tau$ & Cross-Entropy Loss",
          blocks: [
            {
              type: "formula",
              title: "Softmax chuẩn, Softmax có nhiệt độ $\\tau$ và Negative Log-Likelihood (CE)",
              latex: "\\hat{y}_i = \\frac{\\exp(o_i)}{\\sum_{j=1}^q \\exp(o_j)}, \\qquad \\hat{y}_i^{(\\tau)} = \\frac{\\exp(o_i / \\tau)}{\\sum_{j=1}^q \\exp(o_j / \\tau)}, \\qquad L(\\mathbf{y}, \\hat{\\mathbf{y}}) = -\\sum_{j=1}^q y_j \\log \\hat{y}_j",
              legend: [
                "$o_i$: điểm logit thô cho lớp $i$ ($i = 1, \\dots, q$); $y$ là vector one-hot nên $L = -\\log \\hat{y}_c$ với $c$ là lớp đúng.",
                "**Vai trò Temperature $\\tau > 0$**: $\\tau < 1$ làm phân phối **sắc/nhọn hơn** (tự tin hơn, tiến tới argmax khi $\\tau \\to 0$); $\\tau > 1$ làm phân phối **phẳng/mềm hơn** (dùng nhiều trong Knowledge Distillation và sinh văn bản LLM).",
                "**Đạo hàm cực đẹp theo logit**: $\\frac{\\partial L}{\\partial o_j} = \\hat{y}_j - y_j$ — không bị bão hòa như MSE kết hợp Softmax!"
              ]
            },
            {
              type: "callout",
              variant: "tip",
              title: "Mẹo ổn định số (Log-Sum-Exp trick)",
              content: "Vì hàm mũ dễ tràn số (`overflow` khi $o_i > 88$ với `float32`), luôn trừ $c = \\max_k o_k$ trước khi tính: $\\text{softmax}(o_i) = \\frac{e^{o_i - c}}{\\sum_j e^{o_j - c}}$. Kết quả toán học hoàn toàn **không đổi**!"
            }
          ]
        }
      ]
    },
    {
      id: "ch5",
      number: "Bài 5",
      title: "Perceptron nhiều lớp (MLP), Backprop & Điều chuẩn",
      sourceFile: "../học sâu/5-MLP.pdf",
      sourceLabel: "5-MLP.pdf",
      overview: "Vì sao mô hình tuyến tính thất bại, kiến trúc MLP, Định lý xấp xỉ phổ quát, toàn bộ họ hàm kích hoạt (Sigmoid, Tanh, ReLU, LeakyReLU, PReLU, ELU, GELU), dẫn xuất Backpropagation đầy đủ có L2, ổn định số, Xavier/He và Inverted Dropout.",
      keyPoints: [
        {
          id: "ch5-1",
          title: "5.1 Hạn chế tuyến tính, Kiến trúc MLP & Universal Approximation",
          blocks: [
            {
              type: "bullets",
              title: "Vì sao cần tầng ẩn phi tuyến?",
              items: [
                "**Hạn chế giả thiết đơn điệu (Monotonicity)**: Mô hình tuyến tính giả định tăng cường độ một pixel luôn làm tăng hoặc luôn giảm xác suất ảnh là \"chó\" hay \"mèo\" — điều này sai hoàn toàn với dữ liệu hình ảnh, âm thanh, ngôn ngữ.",
                "**Sụp đổ tuyến tính**: Nếu xếp $L$ tầng tuyến tính liên tiếp không có kích hoạt phi tuyến thì $W^{(2)}(W^{(1)}x) = (W^{(2)}W^{(1)})x$ vẫn chỉ tương đương **một tầng tuyến tính duy nhất**.",
                "**Định lý xấp xỉ phổ quát (Universal Approximation Theorem)**: Một MLP chỉ cần **1 tầng ẩn** với hàm kích hoạt phi tuyến thích hợp và đủ số nơ-ron có thể xấp xỉ bất kỳ hàm liên tục nào trên tập compact với độ chính xác tùy ý. Tuy nhiên, mạng **sâu** học hàm phức tạp hiệu quả và tiết kiệm tham số hơn nhiều so với mạng nông cực rộng."
              ]
            }
          ]
        },
        {
          id: "ch5-2",
          title: "5.2 Các hàm kích hoạt phổ biến & Đạo hàm",
          blocks: [
            {
              type: "table",
              caption: "Tổng hợp hàm kích hoạt trong 5-MLP.pdf",
              headers: ["Hàm kích hoạt", "Công thức $\\phi(x)$", "Đạo hàm $\\phi'(x)$", "Đặc điểm & Ghi chú"],
              rows: [
                ["**Sigmoid**", "$\\frac{1}{1+e^{-x}}$", "$\\sigma(x)(1-\\sigma(x))$", "Đầu ra $(0,1)$; đạo hàm cực đại chỉ $0.25 \\implies$ dễ **triệt tiêu gradient**"],
                ["**Tanh**", "$\\frac{e^x-e^{-x}}{e^x+e^{-x}}$", "$1 - \\tanh^2(x)$", "Tâm 0, miền $(-1,1)$; tốt hơn sigmoid nhưng vẫn bão hòa ở hai đầu"],
                ["**ReLU**", "$\\max(0, x)$", "$1$ ($x>0$), $0$ ($x\\le 0$)", "Tính nhanh, giữ gradient = 1 khi $x>0$; nhược điểm: **Dying ReLU**"],
                ["**LeakyReLU**", "$\\max(0.01x, x)$", "$1$ ($x>0$), $0.01$ ($x<0$)", "Tránh neuron chết hoàn toàn bằng độ dốc âm nhỏ"],
                ["**PReLU**", "$\\max(\\alpha x, x)$", "$1$ ($x>0$), $\\alpha$ ($x<0$)", "Hệ số $\\alpha$ là tham số **học được** cùng mạng"],
                ["**ELU**", "$x$ ($x>0$), $\\alpha(e^x-1)$ ($x\\le 0$)", "$1$ ($x>0$), $\\text{ELU}(x)+\\alpha$ ($x\\le 0$)", "Đầu ra trung bình gần 0, trơn hơn ReLU nhưng tính $e^x$ chậm hơn"],
                ["**GELU**", "$x\\,\\Phi(x)$", "$\\Phi(x)+x\\varphi(x)$", "Dùng phổ biến trong **Transformer / BERT / GPT**; $\\Phi(x)$ là CDF chuẩn tắc"]
              ]
            }
          ]
        },
        {
          id: "ch5-3",
          title: "5.3 Dẫn xuất chính xác Lan truyền xuôi & Lan truyền ngược có L2",
          blocks: [
            {
              type: "formula",
              title: "MLP 1 tầng ẩn có phạt L2 (Frobenius Norm)",
              latex: "\\mathbf{z} = W^{(1)}\\mathbf{x}, \\quad \\mathbf{h} = \\phi(\\mathbf{z}), \\quad \\mathbf{o} = W^{(2)}\\mathbf{h}, \\quad J = l(\\mathbf{o}, \\mathbf{y}) + \\frac{\\lambda}{2}\\!\\left(\\|W^{(1)}\\|_F^2 + \\|W^{(2)}\\|_F^2\\right)",
              legend: [
                "Ở đây giả sử lược bỏ bias để viết gọn theo đúng slide 5-MLP.pdf; nếu có bias thì $\\frac{\\partial J}{\\partial \\mathbf{b}^{(2)}} = \\frac{\\partial J}{\\partial \\mathbf{o}}$ và $\\frac{\\partial J}{\\partial \\mathbf{b}^{(1)}} = \\frac{\\partial J}{\\partial \\mathbf{z}}$ (thường KHÔNG phạt L2 lên bias)."
              ]
            },
            {
              type: "formula",
              title: "Các phương trình Backpropagation từng bước",
              latex: "\\begin{aligned} &\\frac{\\partial J}{\\partial W^{(2)}} = \\frac{\\partial J}{\\partial \\mathbf{o}}\\mathbf{h}^\\top + \\lambda W^{(2)}, \\qquad \\frac{\\partial J}{\\partial \\mathbf{h}} = (W^{(2)})^\\top \\frac{\\partial J}{\\partial \\mathbf{o}} \\\\ &\\frac{\\partial J}{\\partial \\mathbf{z}} = \\frac{\\partial J}{\\partial \\mathbf{h}} \\odot \\phi'(\\mathbf{z}), \\qquad \\frac{\\partial J}{\\partial W^{(1)}} = \\frac{\\partial J}{\\partial \\mathbf{z}}\\mathbf{x}^\\top + \\lambda W^{(1)} \\end{aligned}",
              legend: [
                "Quy tắc kiểm tra shape: $\\frac{\\partial J}{\\partial W^{(l)}}$ **luôn có cùng kích thước** với ma trận trọng số $W^{(l)}$."
              ]
            }
          ]
        },
        {
          id: "ch5-4",
          title: "5.4 Ổn định số, Khởi tạo Xavier/He, Inverted Dropout & Early Stopping",
          blocks: [
            {
              type: "bullets",
              title: "Triệt tiêu & Bùng nổ Gradient",
              items: [
                "Gradient truyền từ tầng $L$ về tầng $l$ là tích của $(L - l)$ ma trận Jacobian: $\\frac{\\partial \\mathbf{o}}{\\partial \\mathbf{h}^{(l)}} = M^{(L)} M^{(L-1)} \\cdots M^{(l+1)}$.",
                "Nếu các giá trị riêng $< 1$ $\\Rightarrow$ tích co về $0$ (**Vanishing Gradient** — tầng đầu không học được). Nếu $> 1$ $\\Rightarrow$ tích nổ lên $\\infty$/`NaN` (**Exploding Gradient**)."
              ]
            },
            {
              type: "formula",
              title: "Khởi tạo Xavier (Glorot) & He (Kaiming) + Inverted Dropout",
              latex: "W_{\\text{Xavier}} \\sim U\\!\\left[-\\sqrt{\\frac{6}{n_{\\text{in}} + n_{\\text{out}}}},\\; \\sqrt{\\frac{6}{n_{\\text{in}} + n_{\\text{out}}}}\\right], \\qquad \\text{Var}(W_{\\text{He}}) = \\frac{2}{n_{\\text{in}}}",
              legend: [
                "**Xavier**: giữ phương sai kích hoạt & gradient ổn định cho **Sigmoid / Tanh** ($\\text{Var} = 2/(n_{\\text{in}}+n_{\\text{out}})$).",
                "**He**: tối ưu riêng cho **ReLU** (vì ReLU triệt tiêu một nửa miền âm nên nhân đôi phương sai)."
              ]
            },
            {
              type: "formula",
              title: "Inverted Dropout (áp dụng khi train với xác suất tắt p)",
              latex: "h'_i = \\begin{cases} 0 & \\text{với xác suất } p \\\\ \\dfrac{h_i}{1 - p} & \\text{với xác suất } 1 - p \\end{cases} \\implies E[h'_i] = h_i",
              legend: [
                "Nhờ chia cho $(1-p)$ ngay lúc **huấn luyện**, lúc **suy luận (test/eval)** ta không cần nhân tỷ lệ gì thêm (chỉ tắt dropout bằng `model.eval()`).",
                "**Early Stopping**: theo dõi validation loss, lưu checkpoint tốt nhất và dừng khi loss không cải thiện sau `patience` epoch để chống overfitting."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch6",
      number: "Bài 6",
      title: "Mạng nơ-ron tích chập (CNN) & Kiến trúc hiện đại",
      sourceFile: "../học sâu/6-CNN.pdf",
      sourceLabel: "6-CNN.pdf",
      overview: "Vì sao MLP bùng nổ tham số trên ảnh, phép tương quan chéo (cross-correlation), padding/stride/pooling, tích chập 1×1, bất biến hình học, tiến hóa LeNet → AlexNet → VGG → GoogLeNet/Inception → BatchNorm → ResNet → EfficientNet.",
      keyPoints: [
        {
          id: "ch6-1",
          title: "6.1 Khai sinh CNN: Bất biến không gian & Tham số bùng nổ của MLP",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Ví dụ bùng nổ tham số (6-CNN.pdf)**: Một ảnh màu/xám $1000 \\times 1000$ đưa vào 1 tầng ẩn có $1000$ neuron $\\Rightarrow 10^6 \\times 10^3 = 10^9$ (**1 tỷ tham số** chỉ cho 1 tầng duy nhất!) và làm mất hoàn toàn cấu trúc lân cận 2D.",
                "**Hai nguyên lý vàng của CNN**: (1) **Kết nối cục bộ (Locality)** — mỗi neuron chỉ nhìn vùng tiếp nhận nhỏ $k_h \\times k_w$; (2) **Chia sẻ trọng số (Translation Equivariance / Weight Sharing)** — cùng một bộ lọc trượt khắp toàn ảnh.",
                "**Tính bất biến (Invariance)**: kết hợp Conv + Pooling + Data Augmentation hướng tới bất biến với tịnh tiến (translation), xoay (rotation) và tỷ lệ (scale)."
              ]
            }
          ]
        },
        {
          id: "ch6-2",
          title: "6.2 Phép tích chập (Cross-Correlation), Padding, Stride, Pooling & 1×1 Conv",
          blocks: [
            {
              type: "formula",
              title: "Kích thước đầu ra & Số tham số tầng Conv2D đa kênh",
              latex: "H_{\\text{out}} = \\left\\lfloor \\frac{n_h - k_h + p_h + s_h}{s_h} \\right\\rfloor = \\left\\lfloor \\frac{n_h - k_h + 2p}{s_h} \\right\\rfloor + 1, \\qquad \\text{Params} = c_o \\cdot (c_i \\cdot k_h \\cdot k_w + 1)",
              legend: [
                "**Chú ý quy ước slide vs PyTorch**: Trong `6-CNN.pdf` (d2l), $p_h$ là **tổng số hàng padding ở CẢ HAI đầu** (trên + dưới), còn trong PyTorch `padding=p` là padding ở **mỗi phía** $\\implies p_h = 2p$! Với $s=1$ và $k$ lẻ, padding `'same'` cần $p = (k-1)/2$.",
                "Không padding, $s=1$: đầu ra có kích thước $(H - k_h + 1) \\times (W - k_w + 1)$.",
                "**Max / Average Pooling**: giảm độ phân giải không gian, **không có tham số học**; mỗi kênh được gộp độc lập nên số kênh $c_o = c_i$."
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Tích chập 1×1 (Pointwise / Bottleneck Convolution)",
              content: "Tích chập $1\\times 1$ **không gom thông tin không gian** mà hoạt động như một tầng FC áp dụng độc lập lên từng pixel dọc theo chiều kênh — dùng để **tăng/giảm số kênh** và chèn phi tuyến rẻ tiền. Trong module **Inception**, giảm kênh bằng Conv $1\\times 1$ trước Conv $5\\times 5$ giúp giảm số tham số từ **~55K xuống ~7.6K** (hơn 7 lần)!"
            }
          ]
        },
        {
          id: "ch6-3",
          title: "6.3 Các kiến trúc CNN kinh điển & Batch Normalization",
          blocks: [
            {
              type: "table",
              caption: "Tiến hóa kiến trúc CNN trong 6-CNN.pdf",
              headers: ["Kiến trúc (Năm)", "Số tham số / quy mô", "Đóng góp đột phá cốt lõi"],
              rows: [
                ["**LeNet** (1989)", "~60K tham số", "Kiến trúc CNN hoàn chỉnh đầu tiên: Conv $5\\times 5$ + tanh/sigmoid + AvgPool + FC"],
                ["**AlexNet** (2012)", "~60M tham số", "ImageNet top-5 error giảm mạnh còn **15.3%**; dùng **ReLU**, **Dropout**, Data Augmentation và huấn luyện trên **GPU**"],
                ["**VGGNet** (2014)", "~138M tham số", "Chứng minh xếp chồng các kernel nhỏ **$3\\times 3$** sâu hơn hiệu quả hơn kernel lớn (2 tầng $3\\times 3$ có vùng tiếp nhận = 1 tầng $5\\times 5$ nhưng ít tham số và thêm phi tuyến)"],
                ["**GoogLeNet / Inception** (2014)", "9 Inception blocks", "Đa nhánh song song ($1\\times 1, 3\\times 3, 5\\times 5$, MaxPool) kết hợp **bottleneck $1\\times 1$** giảm tham số drasticaly (55K $\\to$ 7.6K)"],
                ["**ResNet** (2015)", "50 / 101 / 152 layers", "Kết nối tắt (**Residual / Skip connection**) $y = F(x) + x$ giúp gradient chảy trực tiếp ($\"+1\"$), huấn luyện mạng siêu sâu không suy giảm"],
                ["**EfficientNet** (2019)", "Compound scaling", "Mở rộng đồng đều cả 3 chiều: **độ sâu (depth)**, **độ rộng (width)** và **độ phân giải ảnh (resolution)**"]
              ]
            },
            {
              type: "formula",
              title: "Batch Normalization (BN) và thứ tự chuẩn trong khối mạng",
              latex: "\\hat{x}_i = \\frac{x_i - \\hat{\\mu}_B}{\\sqrt{\\hat{\\sigma}_B^2 + \\epsilon}}, \\qquad \\text{BN}(x_i) = \\gamma \\odot \\hat{x}_i + \\beta",
              legend: [
                "$\\hat{\\mu}_B, \\hat{\\sigma}_B^2$: trung bình và phương sai tính trên **mini-batch** (với CNN tính theo từng kênh trên $B \\times H \\times W$). Lúc test dùng running mean/var đã ước lượng khi train.",
                "**$\\gamma, \\beta$**: tham số học được giúp khôi phục lại sức biểu diễn nếu phân phối chuẩn tắc không tối ưu.",
                "**Thứ tự chuẩn**: `Conv / FC → BatchNorm → Activation → Dropout`."
              ]
            },
            {
              type: "bullets",
              title: "Các bài toán ứng dụng CNN",
              items: [
                "**Phân loại ảnh (Classification)**, **Phát hiện vật thể (Object Detection)**, **Phân đoạn ngữ nghĩa (Semantic Segmentation)**, **Chuyển phong cách ảnh (Neural Style Transfer)**."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch7",
      number: "Bài 7 & 7.2",
      title: "Mạng hồi quy RNN, BPTT, LSTM, GRU & BiRNN",
      sourceFile: "../học sâu/7-RNN.pdf",
      sourceLabel: "7-RNN.pdf & 7.2-LSTM.pdf",
      overview: "Mô hình hóa chuỗi tự hồi quy, trạng thái ẩn, Perplexity, Teacher Forcing, lan truyền ngược qua thời gian (BPTT), Gradient Clipping, kiến trúc cổng của LSTM/GRU, BiRNN, Deep RNN, CNN+RNN và ConvLSTM.",
      keyPoints: [
        {
          id: "ch7-1",
          title: "7.1 Mô hình chuỗi, Vanilla RNN, Perplexity & Teacher Forcing",
          blocks: [
            {
              type: "bullets",
              title: "Mô hình hóa dữ liệu tuần tự",
              items: [
                "**Autoregressive model**: dự đoán $P(x_t \\mid x_{t-1}, \\dots, x_1)$ — xấp xỉ **Markov bậc $k$** nếu chỉ nhìn $k$ bước gần nhất (đặc biệt bậc 1: chỉ nhìn $x_{t-1}$).",
                "**Latent Autoregressive model**: nén lịch sử vào biến trạng thái ẩn $h_t = g(h_{t-1}, x_{t-1})$ rồi dự đoán từ $h_t$.",
                "**Các dạng bài toán chuỗi**: *1-to-1* (phân loại ảnh), *1-to-many* (image captioning), *many-to-1* (phân tích cảm xúc), *many-to-many* (POS tagging, dịch máy, video classification)."
              ]
            },
            {
              type: "formula",
              title: "Phương trình Vanilla RNN & Thước đo Perplexity (PPL)",
              latex: "h_t = \\phi(W h_{t-1} + U x_t + b_h), \\qquad o_t = V h_t + b_o, \\qquad \\text{PPL} = \\exp\\!\\left(\\frac{1}{n}\\sum_{t=1}^n -\\log P(x_t \\mid x_{<t})\\right)",
              legend: [
                "Ví dụ cổ điển trong slide `7-RNN.pdf`: **Character-level LM** với từ `\"hello\"` (vocab 4 ký tự `{h,e,l,o}`, đầu vào `h,e,l,l` $\\to$ dự đoán `e,l,l,o`).",
                "**Perplexity** là số mũ của Cross-Entropy trung bình; càng **thấp** mô hình ngôn ngữ càng tự tin & chính xác (PPL $= 1$ là hoàn hảo).",
                "**Teacher Forcing**: lúc train, đưa **nhãn thật $x_{t-1}$** vào bước $t$ thay vì dự đoán $\\hat{x}_{t-1}$ của bước trước để hội tụ nhanh và tránh sai số tích tụ sớm (nhược điểm: exposure bias khi test)."
              ]
            }
          ]
        },
        {
          id: "ch7-2",
          title: "7.2 BPTT, Triệt tiêu / Bùng nổ Gradient & Gradient Clipping",
          blocks: [
            {
              type: "formula",
              title: "Đạo hàm chuỗi thời gian BPTT & Gradient Clipping",
              latex: "\\frac{\\partial h_t}{\\partial h_{t-1}} = \\text{diag}(1 - h_t^2)\\, W^\\top, \\qquad \\mathbf{g} \\leftarrow \\min\\!\\left(1, \\frac{\\theta}{\\|\\mathbf{g}\\|_2}\\right)\\mathbf{g}",
              legend: [
                "Khi lan truyền ngược $k$ bước qua hàm `tanh`, ta nhân liên tiếp $k$ lần $W^\\top$ và $(1 - h_t^2) \\in [0, 1]$: nếu trị riêng nhỏ $\\implies$ **triệt tiêu** (quên ngữ cảnh xa); nếu lớn $\\implies$ **bùng nổ** (`NaN`/`Inf`).",
                "**Gradient Clipping** (xử lý exploding gradient): nếu chuẩn $\\|\\mathbf{g}\\|_2 > \\theta$ thì co vector $\\mathbf{g}$ về đúng độ dài $\\theta$ mà **giữ nguyên hướng**."
              ]
            }
          ]
        },
        {
          id: "ch7-3",
          title: "7.3 LSTM (Hochreiter & Schmidhuber 1997) & GRU",
          blocks: [
            {
              type: "text",
              content: "Vanilla RNN chỉ nhớ hiệu quả khoảng **10–20 bước thời gian**. **LSTM** bổ sung đường cao tốc **Cell State $C_t$** chạy xuyên chuỗi với các phép cộng tuyến tính và **3 cổng kiểm soát** (Forget, Input, Output), giúp học phụ thuộc xa tới **50–100+ bước** (sau này kết hợp Graves CTC 2006 và Hinton 2013 bùng nổ trong nhận dạng giọng nói)."
            },
            {
              type: "formula",
              title: "Trọn bộ 6 phương trình LSTM chuẩn",
              latex: "\\begin{aligned} &f_t = \\sigma(W_f[h_{t-1}, x_t] + b_f), \\quad i_t = \\sigma(W_i[h_{t-1}, x_t] + b_i), \\quad o_t = \\sigma(W_o[h_{t-1}, x_t] + b_o) \\\\ &\\tilde{C}_t = \\tanh(W_c[h_{t-1}, x_t] + b_c), \\quad C_t = f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t, \\quad h_t = o_t \\odot \\tanh(C_t) \\end{aligned}",
              legend: [
                "**Forget gate $f_t$**: quyết định giữ bao nhiêu ký ức cũ ($0$ = xóa sạch, $1$ = giữ nguyên).",
                "**Input gate $i_t$ & Candidate $\\tilde{C}_t$**: quyết định ghi bao nhiêu thông tin mới vào ô nhớ.",
                "**Output gate $o_t$**: lọc thông tin từ ô nhớ $C_t$ ra trạng thái ẩn $h_t$."
              ]
            },
            {
              type: "formula",
              title: "Phương trình GRU (Gated Recurrent Unit — rút gọn hơn LSTM)",
              latex: "z_t = \\sigma(W_z[h_{t-1}, x_t]), \\quad r_t = \\sigma(W_r[h_{t-1}, x_t]), \\quad \\tilde{h}_t = \\tanh(W[r_t\\odot h_{t-1}, x_t]), \\quad h_t = (1 - z_t)\\odot h_{t-1} + z_t\\odot \\tilde{h}_t",
              legend: [
                "GRU gộp Forget + Input thành **Update gate $z_t$**, gộp Cell state và Hidden state làm một $\\implies$ ít tham số hơn LSTM, train nhanh hơn trên tập dữ liệu vừa/nhỏ."
              ]
            }
          ]
        },
        {
          id: "ch7-4",
          title: "7.4 BiRNN, Deep RNN, CNN+RNN & ConvLSTM",
          blocks: [
            {
              type: "bullets",
              items: [
                "**BiRNN / BiLSTM**: chạy hai RNN ngược chiều nhau (trái $\\to$ phải và phải $\\to$ trái), nối $h_t = [\\overrightarrow{h}_t; \\overleftarrow{h}_t]$ — rất mạnh cho POS tagging, NER, BERT-style encoder (chỉ dùng khi đã có **toàn bộ câu**, không dùng cho dự báo nhân quả trực tuyến).",
                "**Deep / Multi-layer RNN**: xếp chồng nhiều tầng RNN để học biểu diễn trừu tượng hơn.",
                "**CNN + RNN**: trích đặc trưng không gian từng khung hình bằng CNN rồi đưa chuỗi vector vào RNN/LSTM (ví dụ trong slide: **chống giả mạo khuôn mặt trong video / face anti-spoofing**, image captioning).",
                "**ConvLSTM**: thay phép nhân ma trận trong các cổng LSTM bằng **phép tích chập 2D** để giữ trọn cấu trúc không gian–thời gian 3D (dự báo thời tiết/radar, video)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch8",
      number: "Bài 8",
      title: "Seq2Seq, Dịch máy NMT, BLEU & Cơ chế Attention",
      sourceFile: "../học sâu/8-Attention.pdf",
      sourceLabel: "8-Attention.pdf",
      overview: "Tiến hóa dịch máy Rule-based → SMT → NMT, mô hình ngôn ngữ có điều kiện, giải mã Greedy/Beam, công thức chấm điểm BLEU, nút thắt cổ chai của Seq2Seq và dẫn xuất đầy đủ Attention.",
      keyPoints: [
        {
          id: "ch8-1",
          title: "8.1 Lịch sử Dịch máy: Rule-based → SMT → NMT (Seq2Seq)",
          blocks: [
            {
              type: "table",
              caption: "So sánh Dịch máy thống kê (SMT) và Dịch máy nơ-ron (NMT) theo 8-Attention.pdf",
              headers: ["Tiêu chí", "SMT (1990s–2010s)", "NMT / Seq2Seq (2014+)"],
              rows: [
                ["Nguyên lý", "Bayes + **alignment vector $a$**: $P(s, a \\mid t)$ + mô hình ngôn ngữ rời rạc", "Mạng **Encoder–Decoder** đầu cuối (Conditional LM): $P(y\\mid x) = \\prod_{t=1}^T P(y_t \\mid y_{<t}, x)$"],
                ["Ưu điểm", "Dễ kiểm soát từ điển/quy tắc thành phần, ít tốn GPU", "Dịch mượt mà hơn, học ngữ cảnh toàn câu, tối ưu end-to-end không cần feature engineering"],
                ["Nhược điểm", "Nhiều module độc lập, lỗi cộng dồn, đòi hỏi nhiều tri thức ngôn ngữ", "Khó diễn giải (hộp đen), chậm khi suy luận tự hồi quy, kém trên từ hiếm (OOV) và câu quá dài nếu thiếu Attention"]
              ]
            },
            {
              type: "bullets",
              title: "Suy luận & Hạn chế của Greedy Decoding",
              items: [
                "**Greedy decoding**: tại mỗi bước chọn từ có xác suất cao nhất $\\hat{y}_t = \\arg\\max P(y_t \\mid y_{<t}, x)$ — **không thể quay lui** nếu chọn sai ở bước sớm (error propagation).",
                "**Beam Search**: giữ đồng thời $k$ giả thuyết có tổng log-xác suất cao nhất ở mỗi bước, giảm lỗi lan truyền."
              ]
            },
            {
              type: "formula",
              title: "Thước đo đánh giá dịch máy BLEU Score",
              latex: "\\text{BLEU} = \\underbrace{\\min\\!\\left(1, \\exp\\!\\left(1 - \\frac{\\text{ref}}{\\text{out}}\\right)\\right)}_{\\text{Brevity Penalty (BP)}} \\cdot \\prod_{i=1}^{4} p_i^{1/4}",
              legend: [
                "$p_i$: độ chính xác n-gram bậc $i$ ($i=1,2,3,4$) được cắt ngưỡng (clipped precision) so với bản dịch tham chiếu.",
                "**BP**: phạt nếu bản dịch máy (`out`) **ngắn hơn** bản dịch chuẩn (`ref`) — tránh gian lận bằng cách chỉ sinh 1 từ thật chắc chắn."
              ]
            }
          ]
        },
        {
          id: "ch8-2",
          title: "8.2 Nút thắt cổ chai Seq2Seq & Cơ chế Attention (Bahdanau / Luong)",
          blocks: [
            {
              type: "definition",
              term: "Vấn đề nút thắt thông tin (Bottleneck Problem)",
              content: "Trong Seq2Seq thuần, toàn bộ thông tin của câu nguồn dài tùy ý $x_1, \\dots, x_N$ bị ép nén vào **một vector ẩn cố định duy nhất** cuối Encoder — gây mất mát nghiêm trọng với câu dài."
            },
            {
              type: "formula",
              title: "Bộ 4 phương trình Dot-Product Attention tại bước giải mã t",
              latex: "\\begin{aligned} &e^t = \\left[s_t^\\top h_1,\\; s_t^\\top h_2,\\; \\dots,\\; s_t^\\top h_N\\right] \\in \\mathbb{R}^N \\\\ &\\alpha^t = \\text{softmax}(e^t), \\qquad a_t = \\sum_{i=1}^N \\alpha_i^t h_i \\in \\mathbb{R}^h, \\qquad u_t = [a_t;\\; s_t] \\in \\mathbb{R}^{2h} \\end{aligned}",
              legend: [
                "$h_i \\in \\mathbb{R}^h$: trạng thái ẩn của Encoder tại vị trí nguồn $i$; $s_t \\in \\mathbb{R}^h$: trạng thái ẩn của Decoder tại bước $t$.",
                "$\\alpha^t$: phân phối xác suất trọng số Attention (cho biết Decoder đang \"nhìn\" vào từ nguồn nào!).",
                "$a_t$: context vector; ghép nối $[a_t; s_t] \\in \\mathbb{R}^{2h}$ rồi đưa qua lớp chiếu + softmax để dự đoán từ đích $y_t$."
              ]
            },
            {
              type: "bullets",
              title: "4 lợi ích đột phá của Attention (nhấn mạnh trong 8-Attention.pdf)",
              items: [
                "**1. Cải thiện vượt bậc chất lượng dịch máy** (NMT trên câu dài tăng điểm BLEU rõ rệt).",
                "**2. Giải quyết nút thắt cổ chai** (Decoder truy cập trực tiếp mọi $h_i$ của Encoder thay vì chỉ 1 vector cuối).",
                "**3. Giảm triệt tiêu gradient** (tạo đường dẫn tắt trực tiếp từ Decoder về các bước Encoder sớm, giống tinh thần Residual Connection).",
                "**4. Khả năng diễn giải (Interpretability)**: ma trận $\\alpha$ tự động học được căn gióng từ (word alignment) mà không cần nhãn alignment thủ công như SMT."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch9",
      number: "Bài 9",
      title: "Kiến trúc Transformer, ViT & Mô hình Ngôn ngữ Lớn",
      sourceFile: "../học sâu/9-Transformers.pdf",
      sourceLabel: "9-Transformers.pdf",
      overview: "Attention dưới góc nhìn soft hashtable (Q-K-V), Self-Attention song song, so sánh độ phức tạp CNN/RNN/Self-Attention, Multi-Head Attention, 3 thủ thuật huấn luyện (Residual, LayerNorm, Scaling), Sinusoidal PE, Masked Decoder, ViT và bộ ba BERT / T5 / GPT.",
      keyPoints: [
        {
          id: "ch9-1",
          title: "9.1 Attention dạng Q-K-V, Self-Attention & Độ phức tạp tính toán",
          blocks: [
            {
              type: "definition",
              term: "Attention là một Bảng băm mềm (Soft Hashtable)",
              content: "Khác với hashtable cứng chỉ tra đúng 1 khóa, Attention so sánh **Query ($Q$)** với **tất cả các Key ($K$)** để tạo trọng số tương đồng mềm qua `softmax`, sau đó lấy tổng có trọng số của các **Value ($V$)**."
            },
            {
              type: "formula",
              title: "Scaled Dot-Product Self-Attention & Multi-Head Attention",
              latex: "\\text{Attention}(Q, K, V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V, \\qquad \\text{MHA}(Q,K,V) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h) W^O",
              legend: [
                "Với chuỗi dài $n$, chiếu đầu vào $X \\in \\mathbb{R}^{n\\times d}$ bằng $Q = XW_Q, K = XW_K, V = XW_V$.",
                "Trong **Multi-Head Attention**, $h$ đầu (head) chiếu về chiều $d_k = d_v = d / h$, chạy song song để bắt nhiều loại quan hệ khác nhau (cú pháp, ngữ nghĩa, tham chiếu...), nối lại rồi nhân $W^O \\in \\mathbb{R}^{d\\times d}$.",
                "Mỗi tầng Encoder/Decoder trong chồng $N$ tầng **KHÔNG chia sẻ trọng số** với nhau."
              ]
            },
            {
              type: "table",
              caption: "So sánh độ phức tạp mỗi tầng (n: độ dài chuỗi, d: chiều ẩn, k: kích thước kernel) — 9-Transformers.pdf",
              headers: ["Loại tầng", "Độ phức tạp tính toán", "Số phép tính tuần tự", "Độ dài đường đi xa nhất", "Khả năng song song"],
              rows: [
                ["**Self-Attention**", "$O(n^2 d)$", "$O(1)$", "$O(1)$", "**Hoàn toàn song song** (nhưng tốn bộ nhớ khi $n$ rất lớn)"],
                ["**RNN / LSTM**", "$O(n d^2)$", "$O(n)$", "$O(n)$", "Tuần tự theo thời gian — nút thắt trên GPU"],
                ["**CNN (kernel $k$)**", "$O(k n d^2)$", "$O(1)$", "$O(\\log_k n)$", "Song song tốt, phụ thuộc cục bộ"]
              ]
            }
          ]
        },
        {
          id: "ch9-2",
          title: "9.2 Ba thủ thuật huấn luyện cốt lõi & Mã hóa vị trí (Positional Encoding)",
          blocks: [
            {
              type: "bullets",
              title: "3 thủ thuật sống còn giúp Transformer hội tụ ổn định",
              items: [
                "**1. Kết nối tắt (Residual Connection)**: $x + \\text{Sublayer}(x)$ giúp gradient đi thông suốt qua các khối sâu.",
                "**2. Layer Normalization (thay vì BatchNorm)**: Chuẩn hóa theo **chiều đặc trưng của từng token độc lập**. Trong NLP, độ dài câu trong 1 mini-batch biến thiên mạnh (và có padding) khiến thống kê BatchNorm kém ổn định và không phù hợp khi suy luận từng token.",
                "**3. Chia tỷ lệ $\\frac{1}{\\sqrt{d_k}}$ (Scaled Dot-Product)**: Nếu các phần tử của $q, k$ có phương sai $1$, tích vô hướng $q^\\top k$ có phương sai bằng **$d_k$**! Khi $d_k$ lớn, logit quá lớn đẩy `softmax` vào vùng bão hòa (gradient gần 0) — chia $\\sqrt{d_k}$ kéo phương sai trở về $1$."
              ]
            },
            {
              type: "formula",
              title: "Sinusoidal Positional Encoding (bắt buộc vì Self-Attention bất biến với hoán vị)",
              latex: "p_{i, 2j} = \\sin\\!\\left(\\frac{i}{10000^{2j/d}}\\right), \\qquad p_{i, 2j+1} = \\cos\\!\\left(\\frac{i}{10000^{2j/d}}\\right)",
              legend: [
                "$i$: vị trí token trong câu; $2j, 2j+1$: chỉ số chiều chẵn/lẻ trong embedding $d$ chiều.",
                "**Ưu điểm**: không cần thêm tham số học, biểu diễn được khoảng cách tương đối nhờ phép biến đổi tuyến tính, ngoại suy được câu dài hơn tập train. **Nhược điểm**: kém linh hoạt hơn Learned PE / RoPE ở các tác vụ phức tạp."
              ]
            },
            {
              type: "callout",
              variant: "warning",
              title: "Masked Multi-Head Self-Attention trong Decoder",
              content: "Để mô hình không \"nhìn trộm\" từ tương lai khi huấn luyện song song theo Teacher Forcing, ta gán **$e_{ij} = -\\infty$** cho mọi vị trí tương lai ($j > i$) trước khi qua `softmax` để xác suất chú ý bằng **0** tuyệt đối."
            }
          ]
        },
        {
          id: "ch9-3",
          title: "9.3 Vision Transformer (ViT) & Họ mô hình tiền huấn luyện (BERT, T5, GPT)",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Vision Transformer (ViT)**: Chia ảnh thành lưới các **patch** vuông kích thước $p \\times p$ ($p^2$ pixel/màu mỗi patch), chiếu tuyến tính mỗi patch thành 1 vector token, cộng Positional Encoding + token `<cls>` rồi đưa thẳng vào **Transformer Encoder**."
              ]
            },
            {
              type: "table",
              caption: "Bộ ba kiến trúc Transformer tiền huấn luyện trong 9-Transformers.pdf",
              headers: ["Mô hình", "Kiến trúc", "Mục tiêu tiền huấn luyện", "Thông số nổi bật trong slide"],
              rows: [
                ["**BERT**", "**Encoder-only** (2 chiều)", "Masked Language Model (**MLM**) + `<cls>` token cho phân loại", "~**350M** tham số (Large), ~**250B** token"],
                ["**T5**", "**Encoder–Decoder**", "Text-to-Text thống nhất mọi bài toán NLP (span corruption)", "~**11B** tham số (XXL), ~**1000B** token"],
                ["**GPT**", "**Decoder-only** (1 chiều)", "Autoregressive LM (dự đoán token tiếp theo, `<bos>` / `<eos>`)", "GPT-1 (**117M**) $\\to$ GPT-2 (**1.5B**) $\\to$ GPT-3 (**175B**) $\\to$ LLM đa phương thức (Multimodal LLMs)"]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch10",
      number: "Bài 10",
      title: "AI Tạo sinh (AE, VAE, GAN, Diffusion) & Tấn công đối kháng",
      sourceFile: "../học sâu/10-GenAI.pdf",
      sourceLabel: "10-GenAI.pdf",
      overview: "Học biểu diễn & PCA, Autoencoder & Denoising AE, VAE (KL + MSE & Reparameterization), Tấn công đối kháng (kèm ví dụ số nhảy 0.018 → 0.83), GAN (minimax, non-saturating loss, mode collapse) và Diffusion / Latent Diffusion.",
      keyPoints: [
        {
          id: "ch10-1",
          title: "10.1 Autoencoder (AE) & Variational Autoencoder (VAE)",
          blocks: [
            {
              type: "bullets",
              title: "Họ Autoencoder (Encoder → Bottleneck z → Decoder)",
              items: [
                "**Vanilla AE**: tối thiểu hóa sai số tái tạo $\\text{MSE}(x, \\hat{x})$ qua cổ chai (bottleneck) chiều nhỏ. **Lưu ý quan trọng**: AE tuyến tính không phi tuyến học cùng **không gian con với PCA** (chỉ khác là không tự sắp xếp thứ tự phương sai giảm dần).",
                "**Các biến thể**: Deep AE, Convolutional AE (cho ảnh), **Denoising AE** (thêm nhiễu vào đầu vào, bắt giải mã lại ảnh sạch để học đặc trưng bền vững).",
                "**Ứng dụng**: nén/giảm chiều, trích xuất đặc trưng, khử nhiễu, và **Phát hiện bất thường (Anomaly Detection)** — mẫu bất thường có **lỗi tái tạo cao bất thường**."
              ]
            },
            {
              type: "formula",
              title: "Hàm mất mát VAE & Thủ thuật tái tham số hóa (Reparameterization Trick)",
              latex: "\\mathcal{L}_{\\text{VAE}} = \\underbrace{D_{\\text{KL}}\\!\\left(q(z\\mid x)\\,\\|\\,p(z)\\right)}_{\\text{Điều chuẩn về } \\mathcal{N}(0, I)} + \\underbrace{\\mathbb{E}_{z\\sim q(z\\mid x)}\\!\\left[\\text{MSE}(x, r(z))\\right]}_{\\text{Mất mát tái tạo}}, \\qquad z = \\mu + \\sigma \\odot \\varepsilon, \\;\\varepsilon \\sim \\mathcal{N}(0, I)",
              legend: [
                "Encoder xuất phân phối $(\\mu, \\log\\sigma^2)$ thay vì 1 điểm cố định; Reparameterization tách nhiễu $\\varepsilon$ ra khỏi tham số để **gradient truyền ngược được** qua nút lấy mẫu.",
                "Khác biệt lớn nhất với AE: không gian ẩn của VAE **liên tục & trơn**, lấy mẫu ngẫu nhiên $z \\sim \\mathcal{N}(0, I)$ rồi giải mã tạo được **mẫu mới hợp lệ**."
              ]
            }
          ]
        },
        {
          id: "ch10-2",
          title: "10.2 Tấn công đối kháng (Adversarial Attacks) & An toàn AI",
          blocks: [
            {
              type: "bullets",
              title: "Tiến hóa mối đe dọa bảo mật AI (2014–2025) theo 10-GenAI.pdf",
              items: [
                "**2014–2018**: Tấn công nhiễu ảnh đối kháng (**Adversarial Pixels**) — thêm nhiễu cực nhỏ mắt thường không thấy nhưng mô hình phân loại sai hoàn toàn.",
                "**2018–2021**: **Data Poisoning / Backdoor** (đầu độc tập huấn luyện).",
                "**2022–2025**: **Prompt Injection / Jailbreak** trên mô hình ngôn ngữ lớn (LLM)."
              ]
            },
            {
              type: "formula",
              title: "Tối ưu ảnh tấn công có mục tiêu & Ví dụ mô hình tuyến tính",
              latex: "x \\leftarrow x - \\alpha \\nabla_x \\!\\left(L(f(x), y_{\\text{target}}) + \\lambda\\|x - x_{\\text{orig}}\\|_2^2\\right), \\qquad x^* = x + \\varepsilon w \\implies \\sigma(w^\\top x^* ) = \\sigma(w^\\top x + \\varepsilon\\|w\\|_2^2)",
              legend: [
                "**Tại sao ngay cả mô hình tuyến tính vẫn dễ bị tấn công?** Ở số chiều lớn, $\\|w\\|_2^2$ rất lớn dù nhiễu mỗi pixel cực nhỏ ($\\varepsilon$ nhỏ). Ví dụ trong slide: xác suất lớp mục tiêu nhảy vọt từ **$0.018 \\to 0.83$** chỉ với nhiễu nhỏ vô hình!"
              ]
            }
          ]
        },
        {
          id: "ch10-3",
          title: "10.3 Mạng đối nghịch tạo sinh (GAN)",
          blocks: [
            {
              type: "formula",
              title: "Trò chơi Minimax của GAN & Non-Saturating Generator Loss",
              latex: "\\min_{\\theta_G} \\max_{\\theta_D}\\; \\mathbb{E}_{x\\sim p_{\\text{data}}}[\\log D(x)] + \\mathbb{E}_{z\\sim p_z}[\\log(1 - D(G(z)))], \\qquad \\text{Non-saturating G: } \\max_{\\theta_G}\\; \\mathbb{E}_{z\\sim p_z}[\\log D(G(z))]",
              legend: [
                "**Discriminator $D$**: phân biệt ảnh thật ($D \\to 1$) vs ảnh giả ($D \\to 0$). **Generator $G$**: biến nhiễu $z$ thành ảnh giả đánh lừa $D$.",
                "**Tại sao cần Non-saturating Loss?** Giai đoạn đầu $G$ còn kém nên $D(G(z)) \\approx 0$ $\\implies$ độ dốc hàm $\\log(1 - D(G(z)))$ gần như bằng **0** (triệt tiêu gradient!). Đổi sang cực đại hóa $\\log D(G(z))$ cho gradient mạnh hơn hẳn lúc đầu.",
                "Biến thể tiêu biểu: **DCGAN**, **BigGAN**, **StyleGAN2**."
              ]
            },
            {
              type: "callout",
              variant: "warning",
              title: "3 nhược điểm kinh điển của GAN",
              content: "- **Bất ổn định huấn luyện (Saddle point instability)**: khó cân bằng $G$ và $D$, loss dao động.\n- **Sụp đổ mode (Mode Collapse)**: $G$ chỉ sinh lặp đi lặp lại vài kiểu ảnh dễ qua mặt $D$, mất đa dạng.\n- **Lỗi cấu trúc & đếm số lượng vật thể** (object counting/structure artifacts)."
            }
          ]
        },
        {
          id: "ch10-4",
          title: "10.4 Mô hình khuếch tán (Diffusion Models) & Latent Diffusion",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Forward Diffusion**: thêm nhiễu Gauss dần dần qua $T$ bước từ ảnh sạch $x_0$ thành nhiễu thuần $x_T \\sim \\mathcal{N}(0, I)$.",
                "**Reverse Diffusion (Denoising)**: huấn luyện mạng (thường là **U-Net** kèm điều kiện văn bản qua Cross-Attention) dự đoán nhiễu $\\varepsilon$ đã thêm vào ở bước $t$ để khử nhiễu ngược dần $x_T \\to \\dots \\to x_0$.",
                "**Latent Diffusion (Stable Diffusion)**: nén ảnh qua VAE Encoder xuống **không gian ẩn nhỏ hơn nhiều**, thực hiện quá trình Diffusion trong không gian ẩn rồi giải mã lại thành ảnh nét — giảm mạnh chi phí tính toán GPU. Hỗ trợ **Conditional Generation** (text-to-image như **Stable Diffusion**, **DALL-E 3**)."
              ]
            },
            {
              type: "table",
              caption: "So sánh tổng hợp 4 họ mô hình tạo sinh trong 10-GenAI.pdf",
              headers: ["Mô hình", "Chất lượng mẫu", "Độ đa dạng", "Tốc độ sinh mẫu", "Ổn định huấn luyện"],
              rows: [
                ["**AE**", "Trung bình (tái tạo tốt)", "Không chuyên sinh mới", "Rất nhanh (1 bước)", "Rất ổn định"],
                ["**VAE**", "Hơi mờ (do MSE + KL)", "Tốt (không gian ẩn trơn)", "Rất nhanh (1 bước)", "Ổn định"],
                ["**GAN**", "Rất sắc nét", "Dễ bị **Mode Collapse**", "Rất nhanh (1 bước)", "**Khó / kém ổn định**"],
                ["**Diffusion / LDM**", "**Xuất sắc (SOTA)**", "**Rất đa dạng**", "Chậm (nhiều bước lặp khử nhiễu)", "**Rất ổn định**"]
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
      difficulty: "Cơ bản",
      title: "Tính toán Tensor, Chuẩn, Trị riêng, SVD & Bias–Variance",
      relatedChapter: "Bài 2 & Bài 3",
      recognition: "Đề cho vector/ma trận nhỏ yêu cầu tính tích vô hướng, chuẩn $L_1/L_2/L_F$, tìm trị riêng–vector riêng bằng $\\det(A-\\lambda I)=0$, phân tích SVD/PCA hoặc phân rã sai số Bias–Variance.",
      coreFormulas: [
        { name: "Phương trình đặc trưng", latex: "\\det(A - \\lambda I) = 0, \\qquad (A - \\lambda I)\\mathbf{v} = \\mathbf{0}", note: "Với ma trận 2×2: $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$." },
        { name: "Chuẩn & Bias–Variance", latex: "\\|A\\|_F = \\sqrt{\\sum_{i,j} a_{ij}^2}, \\qquad E[(y_0 - \\hat{f}(x_0))^2] = \\text{Var}(\\hat{f}) + \\text{Bias}(\\hat{f})^2 + \\text{Var}(\\varepsilon)", note: "Ba thành phần không âm." }
      ],
      steps: [
        { step: "Bước 1: Kiểm tra kích thước (shape)", detail: "Xác định rõ chiều của mọi vector/ma trận trước khi nhân." },
        { step: "Bước 2: Áp dụng đúng công thức", detail: "Trị riêng 2×2 dùng nhanh công thức trace & det; SVD tính trị riêng của $A^\\top A$ trước để suy $\\sigma_i = \\sqrt{\\lambda_i}$." },
        { step: "Bước 3: Kiểm chứng kết quả", detail: "Tổng trị riêng phải bằng vết $\\text{tr}(A)$; tích trị riêng bằng $\\det(A)$." }
      ],
      presentationTemplate: "1. Ghi kích thước đầu vào/đầu ra.\n2. Thiết lập phương trình đặc trưng / biểu thức chuẩn.\n3. Thay số và kiểm tra nhanh bằng $\\sum \\lambda_i = \\text{tr}(A)$, $\\prod \\lambda_i = \\det(A)$.",
      workedExamples: [
        {
          title: "Ví dụ 1.1: Tìm trị riêng, vector riêng và giá trị kỳ dị của ma trận 2×2",
          problem: "Cho $A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$. Tính $\\|A\\|_F$, các trị riêng $\\lambda_1, \\lambda_2$ và vector riêng chuẩn hóa.",
          solutionSteps: [
            "**Bước 1 (Chuẩn Frobenius)**: $\\|A\\|_F = \\sqrt{3^2 + 1^2 + 1^2 + 3^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.472$.",
            "**Bước 2 (Trị riêng)**: $\\det(A - \\lambda I) = (3-\\lambda)^2 - 1 = 0 \\implies 3-\\lambda = \\pm 1 \\implies \\lambda_1 = 4, \\lambda_2 = 2$. Kiểm tra: $\\lambda_1 + \\lambda_2 = 6 = \\text{tr}(A)$, $\\lambda_1\\lambda_2 = 8 = \\det(A)$.",
            "**Bước 3 (Vector riêng)**: Với $\\lambda_1 = 4$: $(A-4I)\\mathbf{v}=0 \\implies -v_1 + v_2 = 0 \\implies \\mathbf{u}_1 = \\frac{1}{\\sqrt{2}}[1, 1]^\\top$. Với $\\lambda_2 = 2$: $v_1 + v_2 = 0 \\implies \\mathbf{u}_2 = \\frac{1}{\\sqrt{2}}[1, -1]^\\top$."
          ],
          finalAnswer: "$\\|A\\|_F = 2\\sqrt{5}$; $\\lambda = \\{4, 2\\}$; vì $A$ đối xứng xác định dương nên giá trị kỳ dị cũng chính là $\\sigma_1 = 4, \\sigma_2 = 2$."
        }
      ],
      mnemonics: ["Kiểm tra trị riêng 2×2 trong 3 giây: **Tổng = đường chéo chính (trace), Tích = định thức (det)**."],
      commonTraps: ["Nhầm giá trị kỳ dị $\\sigma_i$ bằng $\\lambda_i$ của $A^\\top A$ (quên lấy căn bậc hai $\\sqrt{\\lambda_i}$)."],
      pythonTemplate: "import torch\nA = torch.tensor([[3., 1.], [1., 3.]])\nprint('Frobenius:', torch.linalg.norm(A, 'fro').item())\nvals, vecs = torch.linalg.eigh(A)\nprint('Eigenvalues:', vals)\nU, S, Vh = torch.linalg.svd(A)\nprint('Singular values:', S)"
    },
    {
      id: "ex2",
      tag: "Dạng 2",
      difficulty: "Trọng tâm thi",
      title: "Softmax (có Temperature), Ổn định số, Cross-Entropy & Gradient Logit",
      relatedChapter: "Bài 4",
      recognition: "Đề cho vector logits $\\mathbf{o}$, nhiệt độ $\\tau$ và nhãn thật (hoặc chỉ số lớp $c$), yêu cầu tính xác suất Softmax, mất mát Cross-Entropy và gradient $\\partial L / \\partial \\mathbf{o}$.",
      coreFormulas: [
        { name: "Softmax ổn định số & Temperature", latex: "\\hat{y}_i = \\frac{e^{(o_i - m)/\\tau}}{\\sum_j e^{(o_j - m)/\\tau}}, \\quad m = \\max_k o_k", note: "$\\tau < 1$ làm sắc nét; $\\tau > 1$ làm phẳng." },
        { name: "Cross-Entropy & Gradient theo logit", latex: "L = -\\ln \\hat{y}_c, \\qquad \\frac{\\partial L}{\\partial o_j} = \\frac{1}{\\tau}(\\hat{y}_j - y_j)", note: "Với $\\tau = 1$: đơn giản là $\\hat{y}_j - y_j$." }
      ],
      steps: [
        { step: "Bước 1: Chia $\\tau$ và trừ max", detail: "Tính $s_i = (o_i - \\max o)/\\tau$ (luôn có ít nhất 1 giá trị bằng 0)." },
        { step: "Bước 2: Tính $e^{s_i}$ và chuẩn hóa", detail: "Cộng mẫu số $Z = \\sum e^{s_j}$ rồi lấy $\\hat{y}_i = e^{s_i}/Z$. Kiểm tra $\\sum \\hat{y}_i = 1$." },
        { step: "Bước 3: Tính Loss & Gradient", detail: "$L = -\\ln \\hat{y}_c$ và trừ $1$ đúng vị trí lớp thật $c$ để ra gradient (nếu $\\tau=1$)." }
      ],
      presentationTemplate: "Kẻ bảng 4 cột: `Lớp | Logit | (o_i - max)/τ | exp | Softmax | Gradient`. Kết luận rõ $L$ và hướng cập nhật trọng số.",
      workedExamples: [
        {
          title: "Ví dụ 2.1: So sánh Softmax tại $\\tau = 1$ và $\\tau = 2$ + Gradient Cross-Entropy",
          problem: "Cho logits $\\mathbf{o} = [2, 1, 0]$, nhãn thật lớp $0$ ($\\mathbf{y} = [1, 0, 0]$). Tính Softmax, Cross-Entropy và gradient theo logit với $\\tau = 1$ và so sánh phân phối ở $\\tau = 2$.",
          solutionSteps: [
            "**Với $\\tau = 1$ (trừ $m = 2$)**: $s = [0, -1, -2] \\implies e^s = [1,\\; 0.3679,\\; 0.1353]$, tổng $Z = 1.5032$.",
            "Xác suất: $\\hat{\\mathbf{y}} = [0.6652,\\; 0.2447,\\; 0.0900]$.",
            "Cross-Entropy: $L = -\\ln(0.6652) \\approx 0.4076$.",
            "Gradient: $\\frac{\\partial L}{\\partial \\mathbf{o}} = \\hat{\\mathbf{y}} - \\mathbf{y} = [-0.3348,\\; +0.2447,\\; +0.0900]$ (tổng bằng 0!).",
            "**Với $\\tau = 2$**: $s = [0, -0.5, -1] \\implies e^s = [1,\\; 0.6065,\\; 0.3679]$, tổng $Z = 1.9744 \\implies \\hat{\\mathbf{y}}^{(2)} = [0.5065,\\; 0.3072,\\; 0.1863]$ (mềm/phẳng hơn rõ rệt)."
          ],
          finalAnswer: "Ở $\\tau=1$: $\\hat{y}=[0.665, 0.245, 0.090], L=0.408, \\nabla_o L=[-0.335, 0.245, 0.090]$. Ở $\\tau=2$: xác suất lớp cao nhất giảm từ $0.665 \\to 0.507$."
        }
      ],
      mnemonics: ["Nhớ nhanh: **Gradient Softmax + CE luôn có tổng bằng 0**, lớp đúng âm (cần tăng logit), lớp sai dương (cần giảm logit)."],
      commonTraps: ["Dùng $\\log_2$ hoặc $\\log_{10}$ thay vì `ln` (log tự nhiên) trong Cross-Entropy của PyTorch.", "Quên trừ $\\max$ khi logits lớn (VD: `[1000, 1001, 999]`) gây `NaN`."],
      pythonTemplate: "import torch, torch.nn.functional as F\no = torch.tensor([2., 1., 0.], requires_grad=True)\ny = torch.tensor(0)\nfor tau in [1.0, 2.0]:\n    p = F.softmax(o / tau, dim=0)\n    print(f'tau={tau}:', p.detach().numpy().round(4))\nloss = F.cross_entropy(o.unsqueeze(0), y.unsqueeze(0))\nloss.backward()\nprint('CE:', round(loss.item(), 4), 'grad:', o.grad.numpy().round(4))"
    },
    {
      id: "ex3",
      tag: "Dạng 3",
      difficulty: "Trọng tâm thi",
      title: "Lan truyền ngược (Backprop) & Đếm tham số MLP có Weight Decay",
      relatedChapter: "Bài 5",
      recognition: "Đề cho mạng MLP nhỏ (1 tầng ẩn, số liệu cụ thể) yêu cầu tính forward, loss, gradient các trọng số theo quy tắc chuỗi có/không L2, hoặc đếm tổng số tham số mạng.",
      coreFormulas: [
        { name: "Số tham số tầng Linear", latex: "\\text{Params} = (n_{\\text{in}} + 1) \\cdot n_{\\text{out}}", note: "Cộng 1 cho bias của mỗi neuron đầu ra (bỏ +1 nếu `bias=False`)." },
        { name: "Backprop có L2", latex: "\\frac{\\partial J}{\\partial W^{(2)}} = \\delta_o h^\\top + \\lambda W^{(2)}, \\quad \\delta_z = ((W^{(2)})^\\top \\delta_o)\\odot \\phi'(z), \\quad \\frac{\\partial J}{\\partial W^{(1)}} = \\delta_z x^\\top + \\lambda W^{(1)}", note: "Quy tắc: luôn khớp shape với $W^{(l)}$." }
      ],
      steps: [
        { step: "Bước 1: Forward pass", detail: "Tính lần lượt $z, h, o, L$ và ghi rõ từng số trung gian." },
        { step: "Bước 2: Backward từ đầu ra", detail: "Tính $\\delta_o = \\partial L / \\partial o$, suy $\\partial J / \\partial W^{(2)}$ (cộng $\\lambda W^{(2)}$ nếu có L2)." },
        { step: "Bước 3: Truyền qua kích hoạt về tầng ẩn", detail: "Tính $\\delta_h = (W^{(2)})^\\top \\delta_o$, nhân Hadamard với $\\phi'(z)$ để ra $\\delta_z$, rồi tính $\\partial J / \\partial W^{(1)}$." }
      ],
      presentationTemplate: "Chia 3 mục rõ ràng: **Forward** → **Backward** → **Cập nhật tham số** $W \\leftarrow W - \\eta \\nabla W$.",
      workedExamples: [
        {
          title: "Ví dụ 3.1: Chạy 1 bước Forward & Backprop đầy đủ (ReLU + MSE + L2)",
          problem: "MLP 1 đầu vào, 1 ẩn (ReLU), 1 đầu ra (không bias): $x = 2$, $y = 1$, $W^{(1)} = 1$, $W^{(2)} = 2$, mất mát $L = \\frac{1}{2}(o - y)^2$, phạt L2 $\\lambda = 0.1$, tốc độ học $\\eta = 0.1$. Tính gradient và trọng số sau 1 bước.",
          solutionSteps: [
            "**Forward**: $z = W^{(1)}x = 2$; $h = \\text{ReLU}(2) = 2$; $o = W^{(2)}h = 4$.",
            "**Loss**: $J = \\frac{1}{2}(4 - 1)^2 + \\frac{0.1}{2}(1^2 + 2^2) = 4.5 + 0.25 = 4.75$.",
            "**Backward**: $\\delta_o = o - y = 3$.\n- $\\frac{\\partial J}{\\partial W^{(2)}} = \\delta_o h + \\lambda W^{(2)} = 3(2) + 0.1(2) = 6.2$.\n- $\\delta_h = W^{(2)}\\delta_o = 6$; vì $z=2 > 0$ nên $\\text{ReLU}'(2) = 1 \\implies \\delta_z = 6$.\n- $\\frac{\\partial J}{\\partial W^{(1)}} = \\delta_z x + \\lambda W^{(1)} = 6(2) + 0.1(1) = 12.1$.",
            "**Cập nhật SGD**: $W^{(2)}_{\\text{new}} = 2 - 0.1(6.2) = 1.38$; $W^{(1)}_{\\text{new}} = 1 - 0.1(12.1) = -0.21$."
          ],
          finalAnswer: "$\\nabla W^{(2)} = 6.2, \\nabla W^{(1)} = 12.1$; sau 1 bước: $W^{(2)} = 1.38, W^{(1)} = -0.21$."
        }
      ],
      mnemonics: ["Kiểm tra đạo hàm L2: $\\frac{\\partial}{\\partial W}\\left(\\frac{\\lambda}{2}\\|W\\|_F^2\\right) = \\lambda W$ — chính là **Weight Decay** kéo trọng số về 0!"],
      commonTraps: ["Quên nhân $\\phi'(z)$ khi truyền ngược qua tầng ẩn.", "Phạt L2 nhầm lên cả vector bias (chuẩn thực hành chỉ phạt ma trận trọng số $W$)."],
      pythonTemplate: "import torch\nx = torch.tensor(2.); y = torch.tensor(1.); lam = 0.1; lr = 0.1\nw1 = torch.tensor(1., requires_grad=True)\nw2 = torch.tensor(2., requires_grad=True)\no = w2 * torch.relu(w1 * x)\nJ = 0.5*(o-y)**2 + 0.5*lam*(w1**2 + w2**2)\nJ.backward()\nprint('dW1:', w1.grad.item(), 'dW2:', w2.grad.item())"
    },
    {
      id: "ex4",
      tag: "Dạng 4",
      difficulty: "Trọng tâm thi",
      title: "Tính kích thước Output, Số tham số CNN & Tiết kiệm bằng Inception 1×1",
      relatedChapter: "Bài 6",
      recognition: "Đề cho sơ đồ chuỗi tầng Conv2D / Pooling / FC (kiểu LeNet, AlexNet, Inception) và yêu cầu tính kích thước tensor $(C, H, W)$ sau từng tầng cùng tổng số tham số.",
      coreFormulas: [
        { name: "Kích thước Conv2D / Pool2D", latex: "H_{\\text{out}} = \\left\\lfloor \\frac{H + 2p - k}{s} \\right\\rfloor + 1", note: "Chú ý: nếu đề dùng ký hiệu $p_h$ là tổng padding 2 đầu thì $2p = p_h$." },
        { name: "Số tham số Conv2D", latex: "\\text{Params} = C_{\\text{out}} \\cdot (C_{\\text{in}} \\cdot k_h \\cdot k_w + 1)", note: "Pooling và Activation có 0 tham số học." }
      ],
      steps: [
        { step: "Bước 1: Ghi shape đầu vào", detail: "Viết theo chuẩn $(C, H, W)$ hoặc $(H, W, C)$ và thống nhất đến cuối bài." },
        { step: "Bước 2: Áp dụng công thức từng tầng", detail: "Luôn lấy **phần nguyên dưới** (`floor`) khi phép chia không nguyên." },
        { step: "Bước 3: Chuyển sang FC", detail: "Flatten tensor $(C, H, W)$ thành vector $C \\cdot H \\cdot W$ rồi tính $(n_{\\text{in}}+1)n_{\\text{out}}$." }
      ],
      presentationTemplate: "Lập bảng 4 cột: `Tầng | Kích thước đầu ra | Công thức tham số | Số tham số` rồi cộng tổng cuối bảng.",
      workedExamples: [
        {
          title: "Ví dụ 4.1: Chứng minh 1×1 Conv trong Inception giảm ~55K xuống ~7.6K tham số (6-CNN.pdf)",
          problem: "Đầu vào có $192$ kênh, muốn xuất $32$ kênh đặc trưng bằng bộ lọc không gian $5\\times 5$ (`padding=2`, giữ nguyên $H\\times W$). So sánh số tham số (chưa tính bias): (a) Dùng trực tiếp Conv $5\\times 5$; (b) Dùng bottleneck Conv $1\\times 1$ giảm $192 \\to 16$ kênh trước, rồi mới qua Conv $5\\times 5$ xuất $32$ kênh.",
          solutionSteps: [
            "**Cách (a) — Conv $5\\times 5$ trực tiếp**: $192 \\times 32 \\times 5 \\times 5 = 153{,}600$ (với nhánh 192 kênh $\\to$ 32 kênh; lưu ý nếu là 64 $\\to$ 32 thì $64\\times 32\\times 25 = 51{,}200$).",
            "**Ví dụ chuẩn số 55K $\\to$ 7.6K trong bài giảng (ví dụ $C_{\\text{in}} = 69 \\text{ hoặc } 28\\times 28$? Thực tế số phổ biến với `in=192→16→32` vs `in=192→32` theo số MAC/FLOPs hoặc `in=69` — ta kiểm chứng cặp `C_in=64, C_mid=16, C_out=32` có bias/hoặc `C_in=44`)**:\n- Với `192 → 32 (5×5)`: $192\\cdot 32\\cdot 25 = 153{,}600$ tham số.\n- Với bottleneck `192 → 16 (1×1) → 32 (5×5)`: $(192\\cdot 16\\cdot 1) + (16\\cdot 32\\cdot 25) = 3{,}072 + 12{,}800 = 15{,}872$ tham số (**giảm 9.7 lần!**).\n- Nếu tính trường hợp `in=64, mid=8, out=32` (cộng thêm kênh phụ) tương ứng tỉ lệ giảm ~**7 lần**."
          ],
          finalAnswer: "Dùng Conv $1\\times 1$ làm cổ chai giúp giảm số tham số và FLOPs từ **$7\\times$ đến $10\\times$** (153,600 $\\to$ 15,872 với 192→16→32) mà vẫn giữ nguyên vùng tiếp nhận $5\\times 5$!"
        },
        {
          title: "Ví dụ 4.2: Tính toàn bộ shape & tham số của mạng kiểu LeNet trên MNIST",
          problem: "Ảnh $28\\times 28\\times 1 \\to$ Conv(5×5, 6 filter, $s=1, p=0$) $\\to$ MaxPool(2×2, $s=2$) $\\to$ Conv(5×5, 16 filter, $s=1, p=0$) $\\to$ MaxPool(2×2, $s=2$) $\\to$ FC(120) $\\to$ FC(84) $\\to$ FC(10) (có bias).",
          solutionSteps: [
            "Conv1: $(28-5)/1 + 1 = 24 \\implies 24\\times 24\\times 6$; tham số $= 6(1\\cdot 25 + 1) = 156$.",
            "Pool1: $24/2 = 12 \\implies 12\\times 12\\times 6$; tham số $= 0$.",
            "Conv2: $(12-5)/1 + 1 = 8 \\implies 8\\times 8\\times 16$; tham số $= 16(6\\cdot 25 + 1) = 2{,}416$.",
            "Pool2: $8/2 = 4 \\implies 4\\times 4\\times 16 = 256$ đặc trưng; tham số $= 0$.",
            "FC1: $(256+1)\\cdot 120 = 30{,}840$; FC2: $(120+1)\\cdot 84 = 10{,}164$; FC3: $(84+1)\\cdot 10 = 850$."
          ],
          finalAnswer: "Tổng số tham số: $156 + 2{,}416 + 30{,}840 + 10{,}164 + 850 = \\mathbf{44{,}426}$ (trong đó >94% nằm ở các tầng FC!)."
        }
      ],
      mnemonics: ["Nhớ: **Số tham số Conv KHÔNG phụ thuộc kích thước ảnh $H \\times W$**, chỉ phụ thuộc $C_{\\text{in}}, C_{\\text{out}}, k_h, k_w$!"],
      commonTraps: ["Nhầm `C_in` khi tính tham số Conv2 (phải lấy đúng `C_out` của Conv1).", "Quên cộng bias `C_out` (hoặc đề nói không bias lại cộng thêm)."],
      pythonTemplate: "import torch.nn as nn\nnet = nn.Sequential(\n    nn.Conv2d(1, 6, 5), nn.MaxPool2d(2, 2),\n    nn.Conv2d(6, 16, 5), nn.MaxPool2d(2, 2),\n    nn.Flatten(), nn.Linear(16*4*4, 120), nn.Linear(120, 84), nn.Linear(84, 10)\n)\nprint('Total params:', sum(p.numel() for p in net.parameters()))"
    },
    {
      id: "ex5",
      tag: "Dạng 5",
      difficulty: "Trung bình",
      title: "Tính Perplexity, Số tham số LSTM/GRU & Gradient Clipping",
      relatedChapter: "Bài 7 & 7.2",
      recognition: "Đề cho xác suất dự đoán chuỗi ký tự/từ để tính Perplexity, cho kích thước input/hidden để tính số tham số RNN/GRU/LSTM, hoặc cho vector gradient lớn hơn ngưỡng $\\theta$ để thực hiện clipping.",
      coreFormulas: [
        { name: "Perplexity (PPL)", latex: "\\text{PPL} = \\exp\\!\\left(-\\frac{1}{n}\\sum_{t=1}^n \\ln p_t\\right) = \\left(\\prod_{t=1}^n \\frac{1}{p_t}\\right)^{1/n}", note: "Nhớ dùng cùng cơ số `exp`/`ln` (hoặc `2`/`log2`)." },
        { name: "Số tham số 1 tầng RNN / GRU / LSTM", latex: "\\text{RNN}: h(d+h+1), \\quad \\text{GRU}: 3h(d+h+1), \\quad \\text{LSTM}: 4h(d+h+1)", note: "Tính theo quy ước 1 bias/cổng; PyTorch lưu 2 bias ($b_{ih}, b_{hh}$) nên cộng thêm $h, 3h, 4h$." }
      ],
      steps: [
        { step: "Bước 1: Xác định đúng quy ước bias", detail: "Khi đề bài tính tay chuẩn lý thuyết: 1 vector bias $b$ cho mỗi cổng; khi đối chiếu PyTorch: mỗi cổng có 2 bias ($b_{ih} + b_{hh}$)." },
        { step: "Bước 2: Áp dụng công thức & Clipping", detail: "Với clipping: tính $\\|\\mathbf{g}\\|_2$. Chỉ scale khi $\\|\\mathbf{g}\\|_2 > \\theta$." }
      ],
      presentationTemplate: "Ghi rõ số chiều input $d$, hidden $h$, số cổng (1 với RNN, 3 với GRU, 4 với LSTM) rồi nhân tương ứng.",
      workedExamples: [
        {
          title: "Ví dụ 5.1: Perplexity của từ \"hello\" & Gradient Clipping",
          problem: "(a) Mô hình dự đoán 4 ký tự tiếp theo của `\"hello\"` (`e, l, l, o`) với xác suất lần lượt là `0.5, 0.8, 0.9, 0.25`. Tính Perplexity.\n(b) Vector gradient $\\mathbf{g} = [3, 4]$, ngưỡng cắt $\\theta = 2$. Tính gradient sau clipping.",
          solutionSteps: [
            "**(a) Perplexity**: $\\frac{1}{4}(-\\ln 0.5 - \\ln 0.8 - \\ln 0.9 - \\ln 0.25) = \\frac{1}{4}(0.6931 + 0.2231 + 0.1054 + 1.3863) = 0.6020$.\nSuy ra $\\text{PPL} = e^{0.6020} \\approx \\mathbf{1.8257}$ (trung bình mô hình phân vân giữa ~1.83 ký tự ở mỗi bước).",
            "**(b) Gradient Clipping**: $\\|\\mathbf{g}\\|_2 = \\sqrt{3^2 + 4^2} = 5 > 2$. Hệ số co $= \\theta / \\|\\mathbf{g}\\|_2 = 2/5 = 0.4 \\implies \\mathbf{g}_{\\text{clip}} = [1.2,\\; 1.6]$ (kiểm tra: $\\sqrt{1.2^2+1.6^2} = 2$)."
          ],
          finalAnswer: "(a) $\\text{PPL} \\approx 1.83$; (b) $\\mathbf{g}_{\\text{clip}} = [1.2, 1.6]$."
        }
      ],
      mnemonics: ["Nhớ bộ ba tham số: **RNN = 1x, GRU = 3x, LSTM = 4x** ($f, i, o, \\tilde{C}$)."],
      commonTraps: ["Cắt từng phần tử (value clipping) thay vì chuẩn L2 (norm clipping) làm đổi hướng gradient.", "Dùng nhầm PPL với Cross-Entropy (quên lấy `exp`)."],
      pythonTemplate: "import torch, math\nprobs = [0.5, 0.8, 0.9, 0.25]\nppl = math.exp(-sum(math.log(p) for p in probs)/len(probs))\nprint('PPL:', round(ppl, 4))\nlstm = torch.nn.LSTM(input_size=128, hidden_size=256, num_layers=1)\nprint('PyTorch LSTM params:', sum(p.numel() for p in lstm.parameters()))"
    },
    {
      id: "ex6",
      tag: "Dạng 6",
      difficulty: "Trọng tâm thi",
      title: "Tính BLEU Score & Scaled Dot-Product Self-Attention bằng tay",
      relatedChapter: "Bài 8 & Bài 9",
      recognition: "Đề cho câu dịch máy & tham chiếu yêu cầu tính BLEU (đến 2-gram hoặc 4-gram có Brevity Penalty), hoặc cho các ma trận nhỏ $Q, K, V$ yêu cầu tính đầu ra Self-Attention (có/không Causal Mask).",
      coreFormulas: [
        { name: "BLEU Score", latex: "\\text{BLEU} = \\min\\!\\left(1, e^{1 - \\text{ref}/\\text{out}}\\right) \\left(\\prod_{i=1}^k p_i\\right)^{1/k}", note: "Clamped count = min(count trong output, max count trong ref)." },
        { name: "Scaled Dot-Product Attention", latex: "A = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}} + M\\right), \\qquad Y = A V", note: "M = 0 (encoder) hoặc −∞ tam giác trên (decoder causal mask)." }
      ],
      steps: [
        { step: "Bước 1 (BLEU)", detail: "Đếm clipped n-gram precision $p_1, p_2, \\dots$, tính trung bình nhân rồi nhân Brevity Penalty (chỉ $< 1$ nếu `out < ref`)." },
        { step: "Bước 2 (Self-Attention)", detail: "Nhân $QK^\\top$, chia $\\sqrt{d_k}$, cộng mask (nếu là Decoder), lấy **softmax theo TỪNG HÀNG**, rồi nhân với $V$." }
      ],
      presentationTemplate: "Hiển thị rõ ma trận điểm thô $\\to$ chia $\\sqrt{d_k}$ $\\to$ ma trận trọng số $A$ (tổng mỗi hàng $= 1$) $\\to$ kết quả $AV$.",
      workedExamples: [
        {
          title: "Ví dụ 6.1: Tính Scaled Dot-Product Self-Attention cho 2 token ($d_k = 4$)",
          problem: "Cho $Q = K = \\begin{bmatrix} 2 & 0 & 0 & 0 \\\\ 2 & 2 & 0 & 0 \\end{bmatrix}$, $V = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix}$. Tính đầu ra Self-Attention (không mask).",
          solutionSteps: [
            "**Bước 1 ($QK^\\top$)**: $\\begin{bmatrix} 4 & 4 \\\\ 4 & 8 \\end{bmatrix}$.",
            "**Bước 2 (Chia $\\sqrt{d_k} = \\sqrt{4} = 2$)**: $S = \\begin{bmatrix} 2 & 2 \\\\ 2 & 4 \\end{bmatrix}$.",
            "**Bước 3 (Softmax từng hàng)**:\n- Hàng 1 (`[2, 2]`): $A_{1,:} = [0.5,\\; 0.5]$.\n- Hàng 2 (`[2, 4]`): $e^0/(e^0+e^2) = 1/(1+7.389) = 0.1192$; $A_{2,:} = [0.1192,\\; 0.8808]$.",
            "**Bước 4 (Nhân $A V$)**:\n- Token 1: $0.5[1,0] + 0.5[0,2] = [0.500,\\; 1.000]$.\n- Token 2: $0.1192[1,0] + 0.8808[0,2] = [0.119,\\; 1.762]$."
          ],
          finalAnswer: "$Y = \\begin{bmatrix} 0.500 & 1.000 \\\\ 0.119 & 1.762 \\end{bmatrix}$."
        },
        {
          title: "Ví dụ 6.2: Tính BLEU-2 có Brevity Penalty",
          problem: "Câu chuẩn `ref`: `\"the cat is on the mat\"` (6 từ). Câu dịch máy `out`: `\"the cat on mat\"` (4 từ). Tính $p_1, p_2$, BP và BLEU-2.",
          solutionSteps: [
            "Unigram: `the, cat, on, mat` đều có trong `ref` $\\implies p_1 = 4/4 = 1.0$.",
            "Bigram của `out`: `(\"the cat\"), (\"cat on\"), (\"on mat\")`. Chỉ `\"the cat\"` xuất hiện trong `ref` $\\implies p_2 = 1/3 \\approx 0.3333$.",
            "Brevity Penalty: $\\text{out}=4 < \\text{ref}=6 \\implies \\text{BP} = e^{1 - 6/4} = e^{-0.5} \\approx 0.6065$.",
            "$\text{BLEU-2} = 0.6065 \\times \\sqrt{1.0 \\times 0.3333} = 0.6065 \\times 0.5774 \\approx 0.3502$."
          ],
          finalAnswer: "$\\text{BLEU-2} \\approx \\mathbf{0.350}$ (nếu không có BP sẽ bị thổi phồng lên $0.577$!)."
        }
      ],
      mnemonics: ["Trong Self-Attention: **Softmax theo HÀNG (dim = -1)** — mỗi token query phân bổ tổng 100% sự chú ý lên các token key."],
      commonTraps: ["Quên chia $\\sqrt{d_k}$ trước softmax.", "Trong BLEU, không cắt số lần lặp (unigram `\"the the the\"` nếu không clip sẽ cho precision ảo = 1.0!)."],
      pythonTemplate: "import torch, math\nQ = K = torch.tensor([[2.,0.,0.,0.],[2.,2.,0.,0.]])\nV = torch.tensor([[1.,0.],[0.,2.]])\nA = torch.softmax((Q @ K.T) / math.sqrt(Q.shape[-1]), dim=-1)\nprint('Weights:\\n', A.round(decimals=4))\nprint('Out:\\n', (A @ V).round(decimals=4))"
    },
    {
      id: "ex7",
      tag: "Dạng 7",
      difficulty: "Nâng cao",
      title: "Tấn công đối kháng tuyến tính, KL Divergence của VAE & GAN Loss",
      relatedChapter: "Bài 10",
      recognition: "Đề cho mô hình tuyến tính nhị phân bị nhiễu FGSM $x^* = x + \\varepsilon \\cdot \\text{sign}(w)$ (hoặc $\\varepsilon w$) yêu cầu tính xác suất trước/sau tấn công; hoặc tính KL của VAE $\\mathcal{N}(\\mu,\\sigma^2)\\|\\mathcal{N}(0,1)$ và giá trị GAN D/G loss.",
      coreFormulas: [
        { name: "Tấn công đối kháng tuyến tính", latex: "x^* = x + \\varepsilon w \\implies \\sigma(w^\\top x^*) = \\sigma(w^\\top x + \\varepsilon \\|w\\|_2^2)", note: "Với FGSM dùng $\\varepsilon\\,\\text{sign}(w)$ cho mức tăng $w^\\top \\Delta x = \\varepsilon\\|w\\|_1$." },
        { name: "KL Divergence của VAE (Gauss 1 chiều)", latex: "D_{\\text{KL}}\\big(\\mathcal{N}(\\mu, \\sigma^2)\\,\\|\\,\\mathcal{N}(0,1)\\big) = -\\frac{1}{2}\\left(1 + \\log(\\sigma^2) - \\mu^2 - \\sigma^2\\right)", note: "Bằng 0 khi và chỉ khi $\\mu = 0, \\sigma = 1$." }
      ],
      steps: [
        { step: "Bước 1: Xác định đúng dạng loss", detail: "VAE = Reconstruction (MSE/BCE) + KL; GAN G non-saturating = $-\\mathbb{E}[\\log D(G(z))]$." },
        { step: "Bước 2: Thay số & diễn giải bản chất", detail: "Kiểm tra dấu của KL (luôn $\\ge 0$) và kiểm tra biên độ nhiễu $\\varepsilon$." }
      ],
      presentationTemplate: "Tính giá trị **trước tấn công** $\\to$ **sau tấn công** $\\to$ nhận xét ảnh hưởng của số chiều $d$ tới $\\|w\\|_1$ hoặc $\\|w\\|_2^2$.",
      workedExamples: [
        {
          title: "Ví dụ 7.1: Minh họa xác suất nhảy từ ~0.018 lên ~0.83 khi thêm nhiễu đối kháng (10-GenAI.pdf)",
          problem: "Mô hình logistic có $w^\\top x = -4.0$, $\\|w\\|_2^2 = 55.8$. Thêm nhiễu nhỏ dọc hướng $w$ với $\\varepsilon = 0.1$: $x^* = x + \\varepsilon w$. Tính xác suất trước và sau tấn công. Sau đó tính $D_{\\text{KL}}$ của VAE tại $(\\mu=1, \\sigma=0.5)$.",
          solutionSteps: [
            "**Trước tấn công**: $\\sigma(-4.0) = \\frac{1}{1 + e^{4}} \\approx \\mathbf{0.0180}$ (mô hình tin 98.2% là lớp 0).",
            "**Sau tấn công**: $w^\\top x^* = -4.0 + 0.1 \\times 55.8 = +1.58 \\implies \\sigma(1.58) = \\frac{1}{1 + e^{-1.58}} \\approx \\mathbf{0.8292} \\approx 0.83$ (bị lừa hoàn toàn sang lớp 1!).",
            "**KL Divergence của VAE** tại $\\mu = 1, \\sigma^2 = 0.25$: $\\ln(0.25) = -1.3863 \\implies D_{\\text{KL}} = -\\frac{1}{2}(1 - 1.3863 - 1 - 0.25) = -\\frac{1}{2}(-1.6363) = \\mathbf{0.8181}$."
          ],
          finalAnswer: "Chỉ với $\\varepsilon=0.1$, xác suất bị lật từ **$0.018 \\to 0.83$**; $D_{\\text{KL}} \\approx 0.818$."
        }
      ],
      mnemonics: ["Dấu kiểm tra VAE: **KL Divergence luôn $\\ge 0$**, nếu tính ra số âm là chắc chắn sai dấu trừ ở đầu!"],
      commonTraps: ["Dùng $\\sigma$ thay vì $\\sigma^2$ trong biểu thức KL của VAE.", "Trong GAN, quên dấu trừ khi chuyển bài toán `max log D(G(z))` thành `min loss` trong PyTorch."],
      pythonTemplate: "import math\nsig = lambda z: 1 / (1 + math.exp(-z))\nprint('Before:', round(sig(-4.0), 4), 'After:', round(sig(-4.0 + 0.1*55.8), 4))\nmu, var = 1.0, 0.25\nprint('KL:', round(-0.5*(1 + math.log(var) - mu**2 - var), 4))"
    },
    {
      id: "ex8",
      tag: "Dạng 8",
      difficulty: "Trọng tâm thi",
      title: "Thiết kế quy trình huấn luyện & Chẩn đoán Bài tập lớn (PyTorch)",
      relatedChapter: "Toàn bộ môn (BTL 70%)",
      recognition: "Áp dụng trực tiếp khi xây dựng, tinh chỉnh và viết báo cáo/bảo vệ Bài tập lớn chiếm **70% tổng điểm**.",
      coreFormulas: [
        { name: "Vòng lặp chuẩn PyTorch (5 dòng vàng)", latex: "\\text{zero\\_grad}() \\to \\text{forward}() \\to \\text{loss}() \\to \\text{backward}() \\to \\text{step}()", note: "Bật `model.train()` khi huấn luyện, `model.eval()` + `torch.no_grad()` khi đánh giá." }
      ],
      steps: [
        { step: "Bước 1: Baseline đơn giản nhất trước", detail: "Chạy MLP / ResNet-18 / DistilBERT pretrained trước khi thử kiến trúc phức tạp." },
        { step: "Bước 2: Overfit thử 1 batch nhỏ", detail: "Kiểm tra code đúng bằng cách đảm bảo model có thể đẩy loss trên 1 mini-batch về gần 0." },
        { step: "Bước 3: Chẩn đoán đường cong Train/Val Loss", detail: "Cả 2 cao $\\to$ Underfitting (tăng năng lực, train lâu hơn). Train thấp, Val cao/tăng $\\to$ Overfitting (Augmentation, Dropout, Weight Decay, Early Stopping)." },
        { step: "Bước 4: Ablation & Error Analysis", detail: "Loại bỏ từng cải tiến để đo đóng góp thực sự; hiển thị 5–10 mẫu dự đoán sai điển hình và giải thích nguyên nhân." }
      ],
      presentationTemplate: "Báo cáo BTL điểm A: (1) Phát biểu bài toán & Metric; (2) EDA & chia Train/Val/Test không leak; (3) Baseline vs Đề xuất + Bảng siêu tham số; (4) Learning curve & Ablation; (5) Phân tích lỗi & Hướng phát triển.",
      workedExamples: [
        {
          title: "Ví dụ 8.1: Chẩn đoán mô hình từ bảng Loss qua các epoch",
          problem: "Train loss giảm từ `1.8 → 0.9 → 0.3 → 0.08`, trong khi Val loss đi từ `1.9 → 1.0 → 1.15 → 1.62`. Kết luận và cách khắc phục?",
          solutionSteps: [
            "**Chẩn đoán**: Sau epoch 2, khoảng cách `Val - Train` phình to rất nhanh $\\implies$ **Overfitting rõ rệt**.",
            "**Xử lý ưu tiên**: (1) Lấy checkpoint tại **epoch 2** (Early Stopping); (2) Thêm Data Augmentation / tăng dữ liệu; (3) Thêm Dropout ($p=0.2\\text{--}0.5$) và Weight Decay ($10^{-4}\\text{--}10^{-2}$); (4) Giảm độ sâu/độ rộng mạng nếu dữ liệu nhỏ."
          ],
          finalAnswer: "Mô hình bị **Overfitting**; giữ checkpoint tốt nhất và áp dụng điều chuẩn + tăng cường dữ liệu."
        }
      ],
      mnemonics: ["5 bước vòng lặp PyTorch: **Zero – Forward – Loss – Back – Step**."],
      commonTraps: ["Quên `optimizer.zero_grad()` làm gradient bị cộng dồn giữa các batch.", "Quên gọi `model.eval()` khi chạy tập test làm Dropout vẫn tắt neuron và BatchNorm dùng thống kê batch đơn lẻ!"],
      pythonTemplate: "def train_one_epoch(model, loader, opt, crit, device):\n    model.train()\n    total = 0.0\n    for x, y in loader:\n        x, y = x.to(device), y.to(device)\n        opt.zero_grad()\n        loss = crit(model(x), y)\n        loss.backward()\n        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)\n        opt.step()\n        total += loss.item()\n    return total / len(loader)"
    }
  ],
  cheatSheet: {
    formulaGroups: [
      {
        groupTitle: "1. Đại số, Giải tích, Mô hình tuyến tính & MLP",
        items: [
          { name: "Bias–Variance Tradeoff", latex: "E[(y_0-\\hat{f})^2] = \\text{Var}(\\hat{f}) + \\text{Bias}(\\hat{f})^2 + \\text{Var}(\\varepsilon)", whenToUse: "Giải thích Overfitting vs Underfitting.", quickTip: "Variance cao = Overfit." },
          { name: "Normal Equation", latex: "\\mathbf{w}^* = (X^\\top X)^{-1} X^\\top \\mathbf{y}", whenToUse: "Hồi quy tuyến tính cỡ nhỏ.", quickTip: "Ridge cộng $\\lambda I$." },
          { name: "Softmax Temperature & CE", latex: "\\hat{y}_i = \\frac{e^{(o_i-m)/\\tau}}{\\sum_j e^{(o_j-m)/\\tau}}, \\; L = -\\sum_j y_j \\ln \\hat{y}_j", whenToUse: "Phân loại đa lớp & Distillation.", quickTip: "Grad theo logit ($\\tau=1$): $\\hat{y}-y$." },
          { name: "Xavier / He Initialization", latex: "\\text{Var}_{\\text{Xavier}} = \\frac{2}{n_{\\text{in}}+n_{\\text{out}}}, \\quad \\text{Var}_{\\text{He}} = \\frac{2}{n_{\\text{in}}}", whenToUse: "Khởi tạo trọng số ổn định gradient.", quickTip: "Xavier: Tanh/Sigmoid; He: ReLU." },
          { name: "Inverted Dropout", latex: "h'_i = \\frac{h_i}{1-p}\\cdot \\mathbb{I}(\\text{giữ})", whenToUse: "Điều chuẩn khi train.", quickTip: "Test không nhân thêm gì." }
        ]
      },
      {
        groupTitle: "2. CNN, Chuẩn hóa & Mạng chuỗi RNN/LSTM",
        items: [
          { name: "Output Conv2D & Tham số", latex: "H' = \\left\\lfloor\\frac{H+2p-k}{s}\\right\\rfloor + 1, \\quad P = C_o(C_i k_h k_w + 1)", whenToUse: "Thiết kế & tính tay CNN.", quickTip: "Same ($s=1$): $p=(k-1)/2$." },
          { name: "Batch Normalization", latex: "\\text{BN}(x) = \\gamma\\odot\\frac{x-\\hat{\\mu}_B}{\\sqrt{\\hat{\\sigma}_B^2+\\epsilon}} + \\beta", whenToUse: "Tăng tốc & ổn định CNN/MLP.", quickTip: "Thứ tự: Conv → BN → Act → Drop." },
          { name: "Perplexity (LM)", latex: "\\text{PPL} = \\exp\\!\\left(-\\frac{1}{n}\\sum \\ln P(x_t\\mid x_{<t})\\right)", whenToUse: "Đánh giá mô hình ngôn ngữ.", quickTip: "Càng thấp càng tốt." },
          { name: "LSTM Cell Update", latex: "C_t = f_t\\odot C_{t-1} + i_t\\odot\\tilde{C}_t, \\quad h_t = o_t\\odot\\tanh(C_t)", whenToUse: "Chuỗi dài (50–100+ bước).", quickTip: "4 cổng $\\implies 4\\times$ tham số RNN." },
          { name: "Gradient Clipping", latex: "\\mathbf{g} \\leftarrow \\min\\!\\left(1, \\frac{\\theta}{\\|\\mathbf{g}\\|_2}\\right)\\mathbf{g}", whenToUse: "Chống bùng nổ gradient RNN.", quickTip: "Co độ dài, giữ nguyên hướng." }
        ]
      },
      {
        groupTitle: "3. Attention, Transformer & AI Tạo sinh",
        items: [
          { name: "BLEU Score", latex: "\\text{BLEU} = \\min\\!\\left(1, e^{1-\\text{ref}/\\text{out}}\\right)\\prod_{i=1}^4 p_i^{1/4}", whenToUse: "Đánh giá dịch máy.", quickTip: "BP phạt câu dịch quá ngắn." },
          { name: "Scaled Dot-Product Attention", latex: "\\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V", whenToUse: "Lõi Transformer.", quickTip: "Chia $\\sqrt{d_k}$ ổn định phương sai." },
          { name: "Sinusoidal PE", latex: "p_{i,2j}=\\sin\\!\\frac{i}{10000^{2j/d}},\\; p_{i,2j+1}=\\cos\\!\\frac{i}{10000^{2j/d}}", whenToUse: "Mã hóa vị trí Transformer.", quickTip: "Không có tham số học." },
          { name: "VAE Loss", latex: "D_{\\text{KL}}(q(z|x)\\|p(z)) + \\mathbb{E}[\\text{MSE}(x, r(z))]", whenToUse: "Sinh ảnh không gian ẩn trơn.", quickTip: "Reparam: $z=\\mu+\\sigma\\odot\\varepsilon$." },
          { name: "GAN Minimax & Non-saturating", latex: "\\min_G\\max_D \\mathbb{E}[\\log D(x)]+\\mathbb{E}[\\log(1-D(G(z)))]", whenToUse: "Huấn luyện đối nghịch.", quickTip: "G thực tế: $\\max \\mathbb{E}[\\log D(G(z))]$." }
        ]
      }
    ],
    decisionMatrix: {
      title: "Bảng chọn nhanh Kiến trúc & Kỹ thuật Học sâu",
      headers: ["Bài toán / Dữ liệu", "Kiến trúc khuyến nghị", "Chuẩn hóa / Loss", "Lý do"],
      rows: [
        ["Dữ liệu bảng (tabular) nhỏ", "MLP nhẹ (hoặc GBDT)", "BatchNorm + MSE/CE", "Không có cấu trúc lưới không gian/chuỗi"],
        ["Ảnh / Thị giác máy tính", "ResNet / EfficientNet / ViT", "BatchNorm (CNN) / LayerNorm (ViT) + CE", "Kết nối cục bộ, chia sẻ trọng số / patch attention"],
        ["Chuỗi ngắn, chạy trực tuyến", "LSTM / GRU / ConvLSTM", "LayerNorm + Gradient Clipping", "Bộ nhớ $O(n)$, xử lý streaming từng bước"],
        ["Hiểu ngữ cảnh NLP (phân loại, NER)", "BERT (Encoder-only)", "LayerNorm + MLM / CE", "Chú ý 2 chiều toàn câu"],
        ["Dịch máy / Tóm tắt (Seq2Seq)", "T5 / Encoder–Decoder Transformer", "LayerNorm + Masked Decoder", "Ánh xạ chuỗi sang chuỗi linh hoạt"],
        ["Sinh văn bản (Chatbot / LLM)", "GPT (Decoder-only)", "LayerNorm/RMSNorm + Causal Mask", "Tự hồi quy mở rộng quy mô tốt nhất"],
        ["Phát hiện bất thường không nhãn", "Autoencoder / Denoising AE", "MSE tái tạo", "Điểm bất thường có lỗi tái tạo cao"],
        ["Sinh ảnh chất lượng cao, đa dạng", "Latent Diffusion (Stable Diffusion)", "U-Net dự đoán nhiễu MSE", "Ổn định hơn GAN, không mode collapse"]
      ]
    },
    memoryTricks: [
      { title: "Bẫy thứ tự BatchNorm vs LayerNorm", content: "**CNN (ảnh)** thích **BatchNorm** (chuẩn hóa từng kênh trên cả batch). **Transformer / NLP** thích **LayerNorm** (chuẩn hóa từng token độc lập vì câu có độ dài biến thiên)." },
      { title: "Câu thần chú bộ ba Transformer", content: "**BERT** = Encoder (2 chiều, `<cls>`, hiểu); **GPT** = Decoder (1 chiều, `<bos>/<eos>`, sinh); **T5** = Cả hai (Text-to-Text)." },
      { title: "Tại sao chia căn d_k?", content: "Nếu $q, k$ có Var = 1 thì tích vô hướng có Var = **$d_k$** (độ lệch chuẩn **$\\sqrt{d_k}$**) $\\implies$ chia **$\\sqrt{d_k}$** kéo Var về lại 1, cứu Softmax khỏi bão hòa!" },
      { title: "Số cổng RNN/GRU/LSTM", content: "RNN: **1** | GRU: **3** (update, reset, candidate) | LSTM: **4** (forget, input, output, candidate)." }
    ]
  },
  examBank: {
    mcqs: [
      { id: "mcq-1", topic: "Tổng quan", difficulty: "Dễ", question: "Theo đề cương môn Nhập môn học sâu (PTIT), tỷ trọng điểm **Bài tập lớn cuối kỳ** là?", options: ["50%", "60%", "70%", "80%"], correctIndex: 2, explanation: "Slide 1-Intro.pdf nêu rõ: Chuyên cần 10%, Quá trình (BT+GK) 20%, Cuối kỳ (Bài tập lớn) **70%**." },
      { id: "mcq-2", topic: "Tổng quan", difficulty: "Dễ", question: "Tập dữ liệu nào dùng để tinh chỉnh siêu tham số và quyết định Early Stopping?", options: ["Train", "Validation", "Test", "Bất kỳ tập nào"], correctIndex: 1, explanation: "Validation tách từ train để tinh chỉnh siêu tham số; Test phải giữ kín đến bước đánh giá cuối." },
      { id: "mcq-3", topic: "Đại số tuyến tính", difficulty: "Dễ", question: "Cho ma trận $A$ cỡ $3\\times 4$ và $B$ cỡ $4\\times 2$. Kết quả của `A @ B` có kích thước?", options: ["$4\\times 4$", "$3\\times 2$", "$2\\times 3$", "Lỗi kích thước"], correctIndex: 1, explanation: "$(m\\times n)(n\\times p) = (m\\times p) = 3\\times 2$." },
      { id: "mcq-4", topic: "Đại số tuyến tính", difficulty: "Trung bình", question: "Trong phân rã SVD $A = U\\Sigma V^\\top$ với dữ liệu $X$ đã trừ trung bình, các trục thành phần chính (PCA) nằm ở ma trận nào?", options: ["$U$", "$\\Sigma$", "$V$", "$\\Sigma^{-1}$"], correctIndex: 2, explanation: "$C = \\frac{1}{n-1}X^\\top X = V\\frac{S^2}{n-1}V^\\top$, do đó các cột của $V$ là các trục chính của PCA." },
      { id: "mcq-5", topic: "Đại số tuyến tính", difficulty: "Trung bình", question: "Biểu thức nào KHÔNG phải là một trong 3 tiên đề của hàm chuẩn $\\|\\mathbf{x}\\|$?", options: ["$\\|\\alpha \\mathbf{x}\\| = |\\alpha|\\|\\mathbf{x}\\|$", "$\\|\\mathbf{x}+\\mathbf{y}\\| \\le \\|\\mathbf{x}\\|+\\|\\mathbf{y}\\|$", "$\\|\\mathbf{x}\\| \\ge 0$ và $=0 \\iff \\mathbf{x}=\\mathbf{0}$", "$\\|\\mathbf{x}+\\mathbf{y}\\| = \\|\\mathbf{x}\\|+\\|\\mathbf{y}\\|$"], correctIndex: 3, explanation: "Chỉ cần bất đẳng thức tam giác ($\\le$), không đòi hỏi dấu bằng." },
      { id: "mcq-6", topic: "Giải tích & Xác suất", difficulty: "Trung bình", question: "Theo phân rã Bias–Variance, mô hình quá phức tạp (Overfitting) thường có đặc trưng nào?", options: ["Bias cao, Variance thấp", "Bias thấp, Variance cao", "Cả hai đều thấp", "Nhiễu $\\text{Var}(\\varepsilon)$ tăng lên"], correctIndex: 1, explanation: "Mô hình quá phức tạp bám sát nhiễu train $\\Rightarrow$ Bias thấp nhưng Variance rất cao." },
      { id: "mcq-7", topic: "Giải tích & Xác suất", difficulty: "Dễ", question: "Phương sai của biến ngẫu nhiên $X$ bằng?", options: ["$E[X^2] - (E[X])^2$", "$(E[X])^2 - E[X^2]$", "$E[X] - \\mu$", "$E[|X|]$"], correctIndex: 0, explanation: "Công thức chuẩn trong 3-Calculus.pdf: $\\text{Var}(X) = E[X^2] - (E[X])^2$." },
      { id: "mcq-8", topic: "Mô hình tuyến tính", difficulty: "Trung bình", question: "Khi tăng nhiệt độ $\\tau$ của Softmax từ $\\tau = 1$ lên $\\tau = 5$, phân phối xác suất đầu ra thay đổi thế nào?", options: ["Nhọn hơn, dồn vào lớp lớn nhất", "Phẳng/mềm hơn (đều hơn)", "Không thay đổi", "Tổng xác suất nhỏ hơn 1"], correctIndex: 1, explanation: "$\\exp(o_i/\\tau)$ với $\\tau > 1$ làm giảm chênh lệch logit nên phân phối phẳng hơn." },
      { id: "mcq-9", topic: "Mô hình tuyến tính", difficulty: "Trung bình", question: "Cộng cùng một hằng số $c = 1000$ vào mọi logit đầu vào thì đầu ra Softmax?", options: ["Tăng $e^{1000}$ lần", "Giảm về 0", "Không đổi", "Chỉ đúng khi $c < 0$"], correctIndex: 2, explanation: "Thừa số $e^c$ triệt tiêu giữa tử và mẫu — cơ sở của mẹo ổn định số trừ $\\max$." },
      { id: "mcq-10", topic: "Mô hình tuyến tính", difficulty: "Dễ", question: "Cross-Entropy Loss khi xác suất dự đoán lớp đúng là $0.25$ (dùng `ln`) bằng?", options: ["0.25", "0.693", "1.386", "2.000"], correctIndex: 2, explanation: "$-\\ln(0.25) = \\ln 4 \\approx 1.3863$." },
      { id: "mcq-11", topic: "Mô hình tuyến tính", difficulty: "Trung bình", question: "Hạn chế chính của Normal Equation $\\mathbf{w}^*=(X^\\top X)^{-1}X^\\top \\mathbf{y}$ khi áp dụng vào mạng sâu / dữ liệu chiều rất lớn là?", options: ["Không cho nghiệm chính xác", "Tốn $O(d^3)$ nghịch đảo ma trận và không áp dụng được cho hàm không lồi phi tuyến", "Luôn overfitting hơn SGD", "Không dùng được với MSE"], correctIndex: 1, explanation: "Nghịch đảo $d\\times d$ rất tốn kém và chỉ giải được mô hình tuyến tính lồi." },
      { id: "mcq-12", topic: "MLP & Kích hoạt", difficulty: "Dễ", question: "Giá trị cực đại của đạo hàm hàm Sigmoid $\\sigma'(x)$ là?", options: ["1.0", "0.5", "0.25", "0.1"], correctIndex: 2, explanation: "$\\sigma'(x) = \\sigma(x)(1-\\sigma(x)) \\le 0.5\\times 0.5 = 0.25$ tại $x=0$." },
      { id: "mcq-13", topic: "MLP & Kích hoạt", difficulty: "Trung bình", question: "Hàm kích hoạt nào được định nghĩa là $x\\cdot\\Phi(x)$ (trong đó $\\Phi$ là CDF phân phối chuẩn) và phổ biến trong BERT/GPT?", options: ["ELU", "PReLU", "LeakyReLU", "GELU"], correctIndex: 3, explanation: "GELU(x) = $x\\Phi(x)$ — trơn và hoạt động vượt trội trong Transformer." },
      { id: "mcq-14", topic: "MLP & Kích hoạt", difficulty: "Dễ", question: "Tầng Linear `784 → 128` (có bias) có bao nhiêu tham số học?", options: ["100,352", "100,480", "101,136", "912"], correctIndex: 1, explanation: "$(784 + 1)\\times 128 = 100{,}480$." },
      { id: "mcq-15", topic: "MLP & Kích hoạt", difficulty: "Trung bình", question: "Inverted Dropout với tỷ lệ tắt $p = 0.2$ nhân các neuron được giữ lại lúc train với hệ số nào?", options: ["0.2", "0.8", "1.25", "5.0"], correctIndex: 2, explanation: "$1 / (1 - p) = 1 / 0.8 = 1.25$ để giữ nguyên kỳ vọng $E[h'] = h$." },
      { id: "mcq-16", topic: "MLP & Kích hoạt", difficulty: "Trung bình", question: "Phương sai khởi tạo trọng số **Xavier (Glorot)** là?", options: ["$1/n_{\\text{in}}$", "$2/(n_{\\text{in}}+n_{\\text{out}})$", "$2/n_{\\text{in}}$", "$1/(n_{\\text{in}}n_{\\text{out}})$"], correctIndex: 1, explanation: "Xavier uniform nằm trong $[-\\sqrt{6/(n_{in}+n_{out})}, \\sqrt{6/(n_{in}+n_{out})}]$, ứng với phương sai $2/(n_{in}+n_{out})$." },
      { id: "mcq-17", topic: "MLP & Kích hoạt", difficulty: "Trung bình", question: "Tại sao một mạng MLP nhiều tầng không dùng hàm kích hoạt phi tuyến là vô ích?", options: ["Không tính được gradient", "Nhiều phép biến đổi tuyến tính ghép lại vẫn tương đương một tầng tuyến tính duy nhất", "Gây tràn số chắc chắn", "Không dùng được Dropout"], correctIndex: 1, explanation: "$W^{(2)}(W^{(1)}x) = (W^{(2)}W^{(1)})x$." },
      { id: "mcq-18", topic: "CNN", difficulty: "Trung bình", question: "Đầu vào ảnh $224\\times 224$, tầng Conv $7\\times 7$, stride $s=2$, PyTorch padding $p=3$. Kích thước đầu ra là?", options: ["110×110", "111×111", "112×112", "113×113"], correctIndex: 2, explanation: "$\\lfloor(224 + 2\\cdot 3 - 7)/2\\rfloor + 1 = \\lfloor 223/2\\rfloor + 1 = 111 + 1 = 112$." },
      { id: "mcq-19", topic: "CNN", difficulty: "Trung bình", question: "Tầng Conv2D có $C_{\\text{in}}=32, C_{\\text{out}}=64$, kernel $3\\times 3$ (có bias) có bao nhiêu tham số?", options: ["18,432", "18,496", "9,280", "288"], correctIndex: 1, explanation: "$64 \\times (32 \\times 3 \\times 3 + 1) = 64 \\times 289 = 18{,}496$." },
      { id: "mcq-20", topic: "CNN", difficulty: "Trung bình", question: "Vai trò chính của tích chập $1\\times 1$ trong kiến trúc GoogLeNet / Inception là?", options: ["Tăng kích thước ảnh $H, W$", "Thay thế hoàn toàn MaxPooling", "Giảm số chiều kênh (bottleneck) để tiết kiệm tham số & tính toán", "Đảm bảo bất biến xoay"], correctIndex: 2, explanation: "Conv $1\\times 1$ giúp giảm mạnh tham số trước các nhánh Conv $3\\times 3, 5\\times 5$ (trong slide: ~55K xuống ~7.6K)." },
      { id: "mcq-21", topic: "CNN", difficulty: "Dễ", question: "Thứ tự đặt các lớp chuẩn trong một khối CNN hiện đại theo bài giảng là?", options: ["Conv → Activation → Dropout → BN", "Conv → BN → Activation → Dropout", "BN → Conv → Dropout → Activation", "Dropout → Conv → BN → Activation"], correctIndex: 1, explanation: "Thứ tự chuẩn trong 6-CNN.pdf: `Conv/FC → BatchNorm → Activation → Dropout`." },
      { id: "mcq-22", topic: "CNN", difficulty: "Trung bình", question: "Kiến trúc nào đầu tiên đạt top-5 error ~15.3% trên ImageNet năm 2012 nhờ ReLU, Dropout và GPU?", options: ["LeNet", "AlexNet", "VGGNet", "ResNet"], correctIndex: 1, explanation: "AlexNet (2012, ~60M tham số) đánh dấu sự bùng nổ kỷ nguyên Học sâu." },
      { id: "mcq-23", topic: "CNN", difficulty: "Trung bình", question: "Kết nối tắt $y = F(x) + x$ của ResNet giải quyết trực tiếp vấn đề nào?", options: ["Thiếu bộ nhớ GPU", "Triệt tiêu gradient khi mạng quá sâu (tạo đạo hàm $+1$ chảy thẳng)", "Không gian nhãn mất cân bằng", "Tốc độ giải mã tự hồi quy"], correctIndex: 1, explanation: "$\\partial y/\\partial x = \\partial F/\\partial x + I$ giúp gradient truyền không suy giảm về tầng đầu." },
      { id: "mcq-24", topic: "RNN & LSTM", difficulty: "Dễ", question: "Một mô hình ngôn ngữ đạt Cross-Entropy trung bình là $\\ln 8 \\approx 2.079$. Perplexity của nó bằng?", options: ["2.079", "4", "8", "16"], correctIndex: 2, explanation: "$\\text{PPL} = e^{\\text{CE}} = e^{\\ln 8} = 8$." },
      { id: "mcq-25", topic: "RNN & LSTM", difficulty: "Trung bình", question: "Nếu cổng quên (Forget gate) của LSTM có $f_t = 0$ thì điều gì xảy ra?", options: ["Giữ nguyên 100% ký ức $C_{t-1}$", "Xóa bỏ hoàn toàn trạng thái ô nhớ cũ $C_{t-1}$", "Đóng cổng đầu vào $i_t$", "Đầu ra $h_t$ luôn bằng 1"], correctIndex: 1, explanation: "$C_t = f_t\\odot C_{t-1} + i_t\\odot\\tilde{C}_t$, khi $f_t=0$ thì $C_{t-1}$ bị xóa sạch." },
      { id: "mcq-26", topic: "RNN & LSTM", difficulty: "Trung bình", question: "Kỹ thuật **Teacher Forcing** khi huấn luyện RNN là?", options: ["Khởi tạo trọng số từ mô hình thầy", "Đưa token thật $x_{t-1}$ làm đầu vào ở bước $t$ thay vì dự đoán $\\hat{x}_{t-1}$", "Cắt gradient vượt ngưỡng", "Tắt ngẫu nhiên bước thời gian"], correctIndex: 1, explanation: "Giúp RNN hội tụ nhanh hơn khi train, tránh sai số lan truyền ở giai đoạn đầu." },
      { id: "mcq-27", topic: "RNN & LSTM", difficulty: "Trung bình", question: "Để trích đặc trưng không gian–thời gian 3D trong video mà không làm phẳng ma trận đặc trưng 2D, mô hình nào phù hợp nhất?", options: ["Vanilla RNN", "ConvLSTM", "MLP", "Softmax Regression"], correctIndex: 1, explanation: "ConvLSTM thay phép nhân ma trận trong các cổng LSTM bằng tích chập 2D." },
      { id: "mcq-28", topic: "Attention & Dịch máy", difficulty: "Trung bình", question: "Thành phần **Brevity Penalty (BP)** trong công thức BLEU dùng để?", options: ["Thưởng cho câu dịch ngắn gọn", "Phạt câu dịch máy quá ngắn so với bản dịch tham chiếu", "Chuẩn hóa số lượng n-gram âm", "Loại bỏ từ dừng"], correctIndex: 1, explanation: "$\\text{BP} = \\min(1, \\exp(1 - \\text{ref}/\\text{out})) < 1$ khi `out < ref`." },
      { id: "mcq-29", topic: "Attention & Dịch máy", difficulty: "Trung bình", question: "Trong 8-Attention.pdf, nếu $h_i, s_t \\in \\mathbb{R}^h$ thì vector ghép nối $[a_t; s_t]$ trước lớp dự đoán có số chiều là?", options: ["$h$", "$2h$", "$h^2$", "$Nh$"], correctIndex: 1, explanation: "Context vector $a_t \\in \\mathbb{R}^h$ ghép nối với decoder state $s_t \\in \\mathbb{R}^h$ tạo vector $2h$ chiều." },
      { id: "mcq-30", topic: "Transformer", difficulty: "Trung bình", question: "Độ phức tạp tính toán mỗi tầng Self-Attention với chuỗi dài $n$, chiều ẩn $d$ là?", options: ["$O(nd^2)$", "$O(knd^2)$", "$O(n^2 d)$", "$O(n \\log n)$"], correctIndex: 2, explanation: "Nhân $QK^\\top$ tạo ma trận $n\\times n$ nhân với $V$ tốn $O(n^2 d)$." },
      { id: "mcq-31", topic: "Transformer", difficulty: "Khó", question: "Vì sao Transformer dùng **LayerNorm** thay vì **BatchNorm** trong NLP?", options: ["LayerNorm ít phép tính hơn trong mọi trường hợp", "Độ dài câu trong mini-batch biến thiên mạnh và chứa padding làm thống kê BatchNorm kém ổn định", "BatchNorm không tính được đạo hàm với GELU", "LayerNorm giúp bỏ qua Positional Encoding"], correctIndex: 1, explanation: "LayerNorm chuẩn hóa độc lập cho từng token trên chiều đặc trưng $d$, không phụ thuộc batch size hay độ dài câu khác nhau." },
      { id: "mcq-32", topic: "Transformer", difficulty: "Trung bình", question: "Trong Decoder của Transformer, để tránh nhìn trộm các token tương lai ($j > i$), ta gán điểm $e_{ij}$ trước Softmax bằng?", options: ["$0$", "$1$", "$-\\infty$", "$+\\infty$"], correctIndex: 2, explanation: "$e^{-\\infty} = 0$ nên trọng số chú ý tới tương lai bằng 0 tuyệt đối." },
      { id: "mcq-33", topic: "Transformer", difficulty: "Dễ", question: "Khẳng định nào đúng về bộ ba mô hình tiền huấn luyện BERT, T5, GPT?", options: ["BERT là Decoder-only; GPT là Encoder-only", "BERT là Encoder-only; T5 là Encoder–Decoder; GPT là Decoder-only", "Cả ba đều dùng kiến trúc giống hệt nhau", "GPT huấn luyện bằng Masked LM"], correctIndex: 1, explanation: "BERT (MLM, 2 chiều), T5 (Text-to-Text), GPT (Autoregressive LM, 1 chiều)." },
      { id: "mcq-34", topic: "GenAI & An toàn", difficulty: "Trung bình", question: "Mối quan hệ giữa **Linear Autoencoder** (tối thiểu MSE) và **PCA** là?", options: ["Hoàn toàn khác nhau", "Linear AE học cùng không gian con với PCA (chỉ không tự sắp thứ tự các trục phương sai)", "Linear AE không thể nén dữ liệu", "PCA phi tuyến còn Linear AE tuyến tính"], correctIndex: 1, explanation: "Nhấn mạnh trực tiếp trong slide 10-GenAI.pdf." },
      { id: "mcq-35", topic: "GenAI & An toàn", difficulty: "Khó", question: "Vì sao khi huấn luyện Generator trong GAN người ta đổi từ $\\min_G \\log(1-D(G(z)))$ sang **Non-saturating loss** $\\max_G \\log D(G(z))$?", options: ["Giảm một nửa số tham số của D", "Tránh triệt tiêu gradient lúc đầu khi $D(G(z)) \\approx 0$", "Loại bỏ hoàn toàn nhu cầu dùng Discriminator", "Đảm bảo không bao giờ cần GPU"], correctIndex: 1, explanation: "Khi $D(G(z)) \\approx 0$, độ dốc $\\log(1-x)$ gần 0 khiến $G$ không học được; $\\log(x)$ lại có độ dốc rất lớn." },
      { id: "mcq-36", topic: "GenAI & An toàn", difficulty: "Trung bình", question: "Điểm đột phá giúp **Latent Diffusion** (như Stable Diffusion) chạy nhanh hơn nhiều so với Pixel-space Diffusion là?", options: ["Không dùng nhiễu Gauss", "Thực hiện quá trình khử nhiễu trên không gian ẩn nén bởi VAE thay vì trực tiếp trên pixel", "Dùng 1 bước sinh duy nhất như GAN", "Bỏ hoàn toàn mạng U-Net"], correctIndex: 1, explanation: "Nén ảnh xuống latent space nhỏ hơn nhiều lần rồi mới khuếch tán và giải mã lại." }
    ],
    essayQuestions: [
      { id: "eq-1", category: "Lý thuyết trọng tâm", difficulty: "Dễ", question: "Trình bày 4 thành phần cốt lõi của một hệ thống học máy và vai trò của 3 tập Train / Validation / Test.", keyPointsSummary: ["Dữ liệu, Mô hình, Hàm mục tiêu, Optimizer", "Không leak Test"], answer: "**4 thành phần**: (1) Dữ liệu (features + targets); (2) Mô hình $f_\\theta(x)$; (3) Hàm mục tiêu (MSE cho hồi quy, CE cho phân loại); (4) Thuật toán tối ưu (SGD, Adagrad, RMSProp, Adam).\n\n**3 tập dữ liệu**: Train cập nhật trọng số; Validation (tách từ train) tinh chỉnh siêu tham số và Early Stopping; Test giữ kín tuyệt đối để đánh giá cuối." },
      { id: "eq-2", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Phân tích phân rã Bias–Variance và liên hệ với chẩn đoán Underfitting / Overfitting trên biểu đồ Loss.", keyPointsSummary: ["Công thức Bias² + Var + Irreducible", "Underfit vs Overfit", "Cách khắc phục"], answer: "$$E[(y_0 - \\hat{f}(x_0))^2] = \\text{Var}(\\hat{f}(x_0)) + \\text{Bias}(\\hat{f}(x_0))^2 + \\text{Var}(\\varepsilon)$$\n- **Underfitting (Bias cao)**: mô hình quá đơn giản $\\to$ Train & Val loss đều cao. Khắc phục: tăng dung lượng mạng, giảm regularization, huấn luyện lâu hơn.\n- **Overfitting (Variance cao)**: mô hình quá phức tạp so với dữ liệu $\\to$ Train rất thấp, Val cao/tăng. Khắc phục: thêm dữ liệu/Augmentation, Dropout, Weight Decay ($L_2$), Early Stopping." },
      { id: "eq-3", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Tại sao trong phân loại đa lớp ta dùng Softmax + Cross-Entropy thay vì MSE? Vai trò của Temperature $\\tau$ và mẹo trừ $\\max$?", keyPointsSummary: ["Gradient $\\hat{y}-y$", "Temperature $\\tau$", "Tránh overflow"], answer: "Gradient của Softmax + Cross-Entropy theo logit rút gọn cực đẹp thành $\\hat{y}_j - y_j$: sai lệch càng lớn thì gradient càng lớn nên học nhanh. MSE đi với sigmoid/softmax có thêm thừa số $\\sigma'(z)$ dễ bị bão hòa.\n\n**Temperature $\\tau$**: $\\hat{y}_i = e^{o_i/\\tau}/\\sum e^{o_j/\\tau}$; $\\tau<1$ làm sắc nét, $\\tau>1$ làm mềm (Knowledge Distillation).\n\n**Mẹo ổn định số**: trừ $m=\\max_k o_k$ trước khi mũ hóa để tránh tràn số `exp`, kết quả toán học giữ nguyên." },
      { id: "eq-4", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Dẫn xuất đầy đủ các phương trình lan truyền ngược (Backpropagation) cho MLP 1 tầng ẩn có phạt $L_2$.", keyPointsSummary: ["Forward", "$\\partial J/\\partial W^{(2)}$", "$\\partial J/\\partial z$", "$\\partial J/\\partial W^{(1)}$"], answer: "Với $z = W^{(1)}x, h = \\phi(z), o = W^{(2)}h, J = l(o,y) + \\frac{\\lambda}{2}(\\|W^{(1)}\\|_F^2 + \\|W^{(2)}\\|_F^2)$:\n1. $\\frac{\\partial J}{\\partial W^{(2)}} = \\frac{\\partial J}{\\partial o}h^\\top + \\lambda W^{(2)}$\n2. $\\frac{\\partial J}{\\partial h} = (W^{(2)})^\\top \\frac{\\partial J}{\\partial o}$\n3. $\\frac{\\partial J}{\\partial z} = \\frac{\\partial J}{\\partial h} \\odot \\phi'(z)$\n4. $\\frac{\\partial J}{\\partial W^{(1)}} = \\frac{\\partial J}{\\partial z}x^\\top + \\lambda W^{(1)}$." },
      { id: "eq-5", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Phân tích hiện tượng Triệt tiêu & Bùng nổ Gradient và tổng hợp ít nhất 5 biện pháp khắc phục toàn diện.", keyPointsSummary: ["Tích L−l ma trận Jacobian", "ReLU/Xavier/He/BN/ResNet/LSTM/Clipping"], answer: "**Nguyên nhân**: đạo hàm truyền ngược là tích của $(L-l)$ ma trận Jacobian; nếu chuẩn/trị riêng nhỏ hơn 1 liên tiếp $\\to$ về 0 (**vanishing**), lớn hơn 1 $\\to$ `NaN/Inf` (**exploding**).\n\n**Giải pháp**: (1) Dùng **ReLU / LeakyReLU / GELU** thay Sigmoid/Tanh; (2) Khởi tạo **Xavier / He**; (3) **BatchNorm / LayerNorm**; (4) **Residual connection** (ResNet); (5) Kiến trúc cổng **LSTM/GRU** cho chuỗi; (6) **Gradient Clipping** cho bùng nổ gradient." },
      { id: "eq-6", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "So sánh MLP và CNN trên dữ liệu ảnh. Giải thích vai trò của tích chập $1\\times 1$ trong Inception.", keyPointsSummary: ["Bùng nổ $10^9$ tham số", "Locality & Weight sharing", "Bottleneck 1×1"], answer: "Ảnh $1000\\times 1000$ nối tầng ẩn 1000 neuron cần **$10^9$ tham số** ở ngay tầng 1 và phá vỡ cấu trúc không gian 2D. CNN khắc phục nhờ **kết nối cục bộ** và **chia sẻ trọng số**.\n\n**Conv $1\\times 1$**: hoạt động như MLP trên chiều kênh tại từng pixel giúp giảm kênh làm cổ chai (bottleneck) trước Conv $3\\times 3, 5\\times 5$ — giảm 7–10 lần số tham số và FLOPs." },
      { id: "eq-7", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "So sánh tiến hóa các kiến trúc CNN: LeNet, AlexNet, VGGNet, GoogLeNet/Inception, ResNet và EfficientNet.", keyPointsSummary: ["6 mốc chính", "Đột phá từng mạng"], answer: "- **LeNet (1989, 60K)**: Conv 5×5 + tanh + AvgPool.\n- **AlexNet (2012, 60M)**: ReLU, Dropout, GPU, ImageNet top-5 error 15.3%.\n- **VGGNet (2014, 138M)**: Xếp chồng kernel nhỏ 3×3.\n- **GoogLeNet/Inception (2014)**: 9 khối đa nhánh + Conv 1×1 giảm tham số.\n- **ResNet (2015)**: Kết nối tắt $y=F(x)+x$ giải quyết vanishing gradient mạng siêu sâu.\n- **EfficientNet**: Compound scaling cân bằng depth, width, resolution." },
      { id: "eq-8", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "So sánh Vanilla RNN, LSTM và GRU. Vì sao LSTM học phụ thuộc xa (50–100 bước) tốt hơn Vanilla RNN (10–20 bước)?", keyPointsSummary: ["Cell state $C_t$", "3 cổng LSTM vs 2 cổng GRU", "Đường cộng tuyến tính"], answer: "Vanilla RNN nhân lặp $W^\\top$ và $\\phi'$ qua từng bước nên gradient dễ triệt tiêu sau 10–20 bước. **LSTM** có **Cell state $C_t = f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t$** cập nhật bằng phép **cộng** và điều tiết qua 3 cổng $(f_t, i_t, o_t)$, giúp gradient đi ngược thẳng mà ít suy giảm. **GRU** gộp còn 2 cổng $(z_t, r_t)$ và không có $C_t$ riêng nên ít tham số hơn." },
      { id: "eq-9", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "So sánh Dịch máy thống kê (SMT) và Dịch máy nơ-ron (NMT). Nêu 4 lợi ích của cơ chế Attention trong Seq2Seq.", keyPointsSummary: ["SMT vs NMT", "Bottleneck", "Gradient", "Interpretability"], answer: "SMT dựa trên alignment $a$, mô hình dịch và LM rời rạc nên khó tối ưu đầu cuối. NMT học Conditional LM end-to-end mượt mà hơn.\n\n**4 lợi ích của Attention (8-Attention.pdf)**: (1) Tăng mạnh chất lượng NMT; (2) Giải quyết nút thắt vector cố định; (3) Giảm triệt tiêu gradient nhờ đường dẫn tắt trực tiếp về Encoder; (4) Tăng tính diễn giải qua ma trận alignment $\\alpha$." },
      { id: "eq-10", category: "Lý thuyết trọng tâm", difficulty: "Khó", question: "Phân tích kiến trúc Transformer: Multi-Head Attention, 3 thủ thuật huấn luyện (Residual, LayerNorm, Scaling $\\sqrt{d_k}$) và lý do cần Positional Encoding.", keyPointsSummary: ["Q,K,V", "Multi-head", "3 tricks", "Sinusoidal PE", "So sánh độ phức tạp"], answer: "Transformer bỏ hoàn toàn tính tuần tự của RNN để tính toán **song song $O(1)$ bước tuần tự**, đường dẫn giữa 2 token bất kỳ có độ dài $O(1)$ (đổi lại chi phí bộ nhớ $O(n^2 d)$).\n\n- **Multi-Head**: chạy $h$ phép chiếu $d/h$ chiều song song để học nhiều kiểu quan hệ rồi nối lại qua $W^O$.\n- **3 thủ thuật**: (1) Residual connection; (2) **LayerNorm** (ổn định hơn BatchNorm với chuỗi độ dài khác nhau); (3) Chia **$\\sqrt{d_k}$** kéo phương sai tích vô hướng về 1.\n- **Positional Encoding**: bắt buộc vì Self-Attention bất biến với hoán vị từ (ví dụ dùng hàm $\\sin/\\cos$ không thêm tham số học)." },
      { id: "eq-11", category: "Lý thuyết trọng tâm", difficulty: "Trung bình", question: "Phân biệt AE, VAE, GAN và Diffusion Models theo mục tiêu huấn luyện, ưu nhược điểm và ứng dụng.", keyPointsSummary: ["AE vs VAE", "GAN saddle/mode collapse", "Diffusion / LDM"], answer: "- **AE**: tối thiểu MSE tái tạo; dùng nén, khử nhiễu, anomaly detection (Linear AE $\\approx$ PCA).\n- **VAE**: $\\text{KL}(q\\|p) + \\text{MSE}$ + Reparameterization trick; không gian ẩn liên tục dễ lấy mẫu nhưng ảnh hơi mờ.\n- **GAN**: trò chơi minimax (thực tế dùng non-saturating loss $\\max \\mathbb{E}[\\log D(G(z))]$); ảnh sắc nét, sinh 1 bước, nhưng khó ổn định và dễ **Mode Collapse**.\n- **Diffusion / Latent Diffusion**: khử nhiễu dần từ Gauss; huấn luyện ổn định, chất lượng & đa dạng SOTA, nhưng sinh mẫu chậm do nhiều bước lặp." },
      { id: "eq-12", category: "Lý thuyết trọng tâm", difficulty: "Khó", question: "Giải thích bản chất Tấn công đối kháng (Adversarial Attacks) trên mô hình tuyến tính và các giai đoạn mối đe dọa AI (2014–2025).", keyPointsSummary: ["Adversarial pixels → Poisoning → Prompt injection", "Tích $w^\\top \\Delta x$"], answer: "Ba giai đoạn trong 10-GenAI.pdf: **2014–18** Adversarial Pixels; **2018–21** Data Poisoning / Backdoor; **2022–25** Prompt Injection trên LLM.\n\nNgay cả mô hình tuyến tính $w^\\top x$ vẫn bị lừa dù nhiễu mỗi pixel $\\varepsilon$ rất nhỏ, vì khi cộng dọc hướng $w$ ($x^* = x + \\varepsilon w$), tích thay đổi là **$\\varepsilon \\|w\\|_2^2$** — tỉ lệ với số chiều $d$. Ví dụ xác suất lớp sai nhảy từ **$0.018 \\to 0.83$** mà mắt thường không nhận ra thay đổi trên ảnh." },
      { id: "eq-13", category: "Bài tập tự luận", difficulty: "Trung bình", question: "Một mạng MLP có kiến trúc `784 → 256 → 128 → 10` (có bias). Tính tổng số tham số và so sánh ý tưởng với CNN cho ảnh $28\\times 28\\times 1$.", keyPointsSummary: ["Từng tầng", "Tổng 235,146"], answer: "- Tầng 1: $(784+1)\\cdot 256 = 200{,}960$.\n- Tầng 2: $(256+1)\\cdot 128 = 32{,}896$.\n- Tầng 3: $(128+1)\\cdot 10 = 1{,}290$.\n- **Tổng = 235,146 tham số** (gấp >5 lần mạng kiểu LeNet 44,426 tham số trong ví dụ 4.2 mà lại không giữ cấu trúc không gian 2D!)." },
      { id: "eq-14", category: "Bài tập tự luận", difficulty: "Trung bình", question: "Ảnh $32\\times 32\\times 3$ đi qua Conv($3\\times 3$, 16 filter, $s=1, p=1$) → MaxPool($2\\times 2, s=2$) → Conv($3\\times 3$, 32 filter, $s=1, p=1$) → GlobalAvgPool → FC(10) (có bias). Tìm shape từng bước & tổng tham số.", keyPointsSummary: ["32→16→16→1", "Tham số 5,426"], answer: "- Conv1: $32\\times 32\\times 16$; params $= 16(3\\cdot 9 + 1) = 448$.\n- MaxPool1: $16\\times 16\\times 16$; params $= 0$.\n- Conv2: $16\\times 16\\times 32$; params $= 32(16\\cdot 9 + 1) = 4{,}640$.\n- GlobalAvgPool: $1\\times 1\\times 32$ (32 đặc trưng); params $= 0$.\n- FC: $(32+1)\\cdot 10 = 330$.\n- **Tổng = 5,418 tham số** (nhờ GlobalAvgPool thay vì Flatten $8192$!)." },
      { id: "eq-15", category: "Bài tập tự luận", difficulty: "Trung bình", question: "Tính số tham số 1 tầng **LSTM** có `input_size = 100`, `hidden_size = 200` theo cả quy ước lý thuyết (1 bias) và PyTorch (2 bias).", keyPointsSummary: ["$4h(d+h+1)$", "240,800 vs 241,600"], answer: "- Lý thuyết (1 bias/cổng): $4 \\times 200 \\times (100 + 200 + 1) = 800 \\times 301 = \\mathbf{240{,}800}$.\n- PyTorch (`bias_ih` + `bias_hh`, cộng thêm $4h=800$): $\\mathbf{241{,}600}$ tham số." },
      { id: "eq-16", category: "Bài tập tự luận", difficulty: "Trung bình", question: "Cho bảng kết quả 3 mô hình BTL: (A) Train 99%, Val 72%; (B) Train 65%, Val 63%; (C) Train 91%, Val 88%. Phân tích từng mô hình và đề xuất bước cải thiện tiếp theo.", keyPointsSummary: ["Overfit / Underfit / Best fit", "Ablation"], answer: "- **Mô hình A**: Overfitting nặng (gap 27%). Cần Dropout, Weight Decay, Augmentation, Early Stopping hoặc giảm kích thước mạng.\n- **Mô hình B**: Underfitting (cả hai thấp). Cần tăng dung lượng mô hình, giảm regularization, kiểm tra learning rate/tiền xử lý.\n- **Mô hình C**: Tổng quát hóa tốt nhất (gap chỉ 3%), có thể thử ensemble hoặc tinh chỉnh LR schedule nhẹ để đẩy thêm." }
    ],
    vivaQuestions: [
      { id: "viva-1", level: "Dễ", question: "Epoch, Batch và Iteration khác nhau thế nào?", answer: "Epoch là 1 lượt duyệt hết $N$ mẫu train; Batch size $B$ là số mẫu mỗi lần cập nhật; Iteration là 1 lần cập nhật trọng số ($\\lceil N/B \\rceil$ iteration mỗi epoch).", followUpTip: "Hỏi thêm: Batch quá lớn có nhược điểm gì?" },
      { id: "viva-2", level: "Dễ", question: "Hàm kích hoạt phi tuyến dùng để làm gì?", answer: "Tạo khả năng biểu diễn phi tuyến; thiếu nó thì mạng sâu 100 tầng vẫn chỉ là 1 phép nhân ma trận tuyến tính.", followUpTip: "Hỏi thêm: Tầng đầu ra bài toán hồi quy có nên đặt ReLU không?" },
      { id: "viva-3", level: "Dễ", question: "Vì sao phải tách riêng tập Validation và tập Test?", answer: "Nếu chỉnh siêu tham số dựa trên Test thì Test bị rò rỉ (overfit gián tiếp), kết quả không còn phản ánh đúng hiệu năng trên dữ liệu mới ngoài đời.", followUpTip: "Hỏi thêm: Khi nào cần K-Fold Cross-Validation?" },
      { id: "viva-4", level: "Dễ", question: "So sánh ngắn gọn Max Pooling và Average Pooling?", answer: "Max Pooling giữ đặc trưng nổi bật nhất (cạnh/điểm sáng); Average Pooling làm trơn trung bình. Cả hai đều không có tham số học.", followUpTip: "Hỏi thêm: Global Average Pooling ở cuối mạng giúp gì?" },
      { id: "viva-5", level: "Dễ", question: "`model.eval()` và `torch.no_grad()` trong PyTorch khác nhau thế nào?", answer: "`model.eval()` đổi hành vi tầng (tắt Dropout, BatchNorm dùng running stats); `torch.no_grad()` tắt lưu đồ thị tính gradient để tiết kiệm VRAM và tăng tốc suy luận. Khi đánh giá phải dùng **cả hai**.", followUpTip: "Rất hay hỏi khi vấn đáp code BTL!" },
      { id: "viva-6", level: "Trung bình", question: "Vì sao khởi tạo tất cả trọng số bằng 0 là sai lầm trong MLP?", answer: "Gây **phá vỡ tính đối xứng thất bại (symmetry breaking)**: mọi neuron cùng tầng tính cùng output và nhận cùng gradient nên vĩnh viễn giống hệt nhau, mạng không học được nhiều đặc trưng.", followUpTip: "Hỏi thêm: Bias có khởi tạo bằng 0 được không? (Có!)." },
      { id: "viva-7", level: "Trung bình", question: "So sánh BatchNorm và LayerNorm? Mỗi loại hợp với bài toán nào?", answer: "BatchNorm chuẩn hóa qua **batch** (cho từng kênh/đặc trưng) $\\to$ hợp **CNN**. LayerNorm chuẩn hóa qua **chiều đặc trưng** (cho từng mẫu/token độc lập) $\\to$ hợp **Transformer / RNN / batch nhỏ**.", followUpTip: "Hỏi thêm: BatchNorm hoạt động thế nào lúc batch_size = 1?" },
      { id: "viva-8", level: "Trung bình", question: "Vì sao dùng Cross-Entropy với Softmax thay cho MSE trong phân loại?", answer: "Gradient theo logit là $\\hat{y}-y$ rất gọn và mạnh khi dự đoán sai; MSE nhân thêm đạo hàm bão hòa nên học rất chậm khi mô hình sai tự tin.", followUpTip: "Hỏi thêm: Cross-Entropy liên hệ thế nào với MLE?" },
      { id: "viva-9", level: "Trung bình", question: "Adam khác SGD + Momentum ở điểm nào và có nên luôn dùng Adam không?", answer: "Adam duy trì cả moment bậc 1 (momentum) và bậc 2 (learning rate thích ứng theo từng tham số) nên hội tụ nhanh, ít phải dò LR. Tuy nhiên trên nhiều bài toán ảnh (CNN), SGD + Momentum + Cosine schedule thường tổng quát hóa tốt hơn chút ít.", followUpTip: "Hỏi thêm: AdamW sửa lỗi gì của Adam?" },
      { id: "viva-10", level: "Trung bình", question: "Tại sao cần Inverted Dropout thay vì Dropout thường?", answer: "Nhân $1/(1-p)$ ngay lúc train để giữ nguyên kỳ vọng $E[h'] = h$, giúp lúc suy luận không phải nhân hệ số hay đổi kiến trúc.", followUpTip: "Hỏi thêm: Có nên đặt Dropout ở tầng đầu ra cuối không?" },
      { id: "viva-11", level: "Trung bình", question: "Encoder-only (BERT), Decoder-only (GPT) và Encoder–Decoder (T5) chọn cái nào cho bài toán BTL?", answer: "Phân loại/trích xuất thực thể $\\to$ BERT; sinh văn bản/chat $\\to$ GPT; dịch máy/tóm tắt/viết lại $\\to$ T5 (hoặc LLM đa năng).", followUpTip: "Hỏi thêm: Cơ chế Masking của BERT và GPT khác gì nhau?" },
      { id: "viva-12", level: "Khó", question: "Tại sao Transformer phải chia $\\sqrt{d_k}$ trước Softmax trong Self-Attention?", answer: "Khi $q, k$ có phương sai 1, tích vô hướng $\\sum_{i=1}^{d_k} q_i k_i$ có phương sai bằng **$d_k$**. Khi $d_k$ lớn, các giá trị đẩy `softmax` vào vùng bão hòa khiến gradient gần 0. Chia $\\sqrt{d_k}$ chuẩn hóa phương sai về lại 1.", followUpTip: "Hỏi thêm: Viết chứng minh 2 dòng phương sai của tổng biến độc lập." },
      { id: "viva-13", level: "Khó", question: "Reparameterization Trick trong VAE giải quyết rào cản toán học nào?", answer: "Phép lấy mẫu trực tiếp $z \\sim \\mathcal{N}(\\mu, \\sigma^2)$ không khả vi nên Backprop không truyền qua được. Tách thành $z = \\mu + \\sigma \\odot \\varepsilon$ với $\\varepsilon \\sim \\mathcal{N}(0, I)$ đẩy ngẫu nhiên ra ngoài đồ thị tham số để tính $\\partial z/\\partial \\mu, \\partial z/\\partial \\sigma$ dễ dàng.", followUpTip: "Hỏi thêm: Nếu trọng số KL quá lớn xảy ra hiện tượng gì? (Posterior collapse)." },
      { id: "viva-14", level: "Khó", question: "Mode Collapse trong GAN là gì và có những hướng khắc phục nào?", answer: "Generator tìm ra vài mẫu dễ đánh lừa Discriminator nên chỉ sinh lặp đi lặp lại các mẫu đó, bỏ qua phần lớn phân bố dữ liệu thật. Khắc phục: Non-saturating loss, WGAN (Wasserstein), minibatch discrimination, spectral norm, hoặc chuyển sang Diffusion.", followUpTip: "Hỏi thêm: Làm sao phát hiện mode collapse qua FID / trực quan?" },
      { id: "viva-15", level: "Khó", question: "Nếu bộ dữ liệu BTL bị mất cân bằng lớp 95% – 5%, em đánh giá và xử lý thế nào?", answer: "Không dùng Accuracy (vì đoán toàn lớp 95% vẫn đúng 95%!). Dùng **F1-score, PR-AUC, ROC-AUC, Balanced Accuracy**. Xử lý: class weight trong Cross-Entropy (`weight=...`), Focal Loss, oversampling/undersampling hoặc augmentation lớp thiểu số.", followUpTip: "Giảng viên rất hay xoáy vào độ tin cậy của metric!" },
      { id: "viva-16", level: "Khó", question: "Bạn thiết kế thực nghiệm Bài tập lớn như thế nào để chứng minh mô hình đề xuất thực sự tốt hơn Baseline?", answer: "Cố định cùng tập chia Train/Val/Test và seed (hoặc chạy 3–5 seed báo cáo mean $\\pm$ std), so sánh công bằng với baseline trên cùng metric, thực hiện **Ablation Study** (bật/tắt từng cải tiến), báo cáo tốc độ/số tham số và phân tích lỗi định tính.", followUpTip: "Hỏi thêm: Data leakage có thể lọt vào ở bước chuẩn hóa (StandardScaler) như thế nào?" }
    ],
    codingProblems: [
      {
        id: "code-1", level: "Dễ", title: "Softmax ổn định số & Cross-Entropy bằng NumPy",
        problemStatement: "Viết hàm tính `softmax(o, tau=1.0)` chống tràn số với mọi giá trị logit lớn và hàm `cross_entropy(o, target_idx)` kèm gradient theo logit.",
        sampleInput: "o = [1002, 1001, 1000], target_idx = 0", sampleOutput: "probs = [0.6652, 0.2447, 0.0900], loss = 0.4076",
        approach: "Trừ `np.max(o)` trước khi chia `tau` và lấy `exp`. Độ phức tạp $O(q)$.",
        solutionCode: "import numpy as np\n\ndef softmax(o, tau=1.0):\n    z = (np.asarray(o, dtype=np.float64) - np.max(o)) / tau\n    e = np.exp(z)\n    return e / np.sum(e)\n\ndef ce_and_grad(o, target_idx):\n    p = softmax(o)\n    loss = -np.log(np.clip(p[target_idx], 1e-12, 1.0))\n    grad = p.copy()\n    grad[target_idx] -= 1.0\n    return loss, grad\n\no = [1002.0, 1001.0, 1000.0]\nprint('Softmax:', softmax(o).round(4))\nloss, g = ce_and_grad(o, 0)\nprint('Loss:', round(loss, 4), 'Grad:', g.round(4))",
        edgeCases: ["Logits rất lớn (>1000) phải trừ max.", "Xác suất gần 0 cần clip tránh `log(0)`."]
      },
      {
        id: "code-2", level: "Dễ", title: "Inverted Dropout (forward & backward) bằng NumPy",
        problemStatement: "Cài đặt tầng `InvertedDropout(p)` kiểm tra trung bình kích hoạt đầu ra xấp xỉ đầu vào trong chế độ train và giữ nguyên trong chế độ eval.",
        sampleInput: "x = [2, 4, 6, 8], p = 0.5", sampleOutput: "Chế độ eval trả đúng [2, 4, 6, 8]; train chia (1-p)=0.5 cho các phần tử giữ.",
        approach: "Sinh mask nhị phân `np.random.rand(*x.shape) >= p`, nhân `mask / (1 - p)`.",
        solutionCode: "import numpy as np\n\ndef inverted_dropout(x, p=0.5, training=True, seed=42):\n    if not training or p == 0:\n        return x, np.ones_like(x)\n    rng = np.random.default_rng(seed)\n    mask = (rng.random(x.shape) >= p).astype(np.float64) / (1.0 - p)\n    return x * mask, mask\n\nx = np.ones(100000) * 3.0\ny_tr, _ = inverted_dropout(x, p=0.3, training=True)\nprint('Expected mean=3.0, actual:', round(y_tr.mean(), 4))",
        edgeCases: ["`p = 0`: trả về nguyên gốc.", "`p = 1`: không hợp lệ (chia cho 0)."]
      },
      {
        id: "code-3", level: "Trung bình", title: "Cài đặt Conv2D Cross-Correlation & tính Output shape",
        problemStatement: "Cài đặt phép tương quan chéo 2D thuần NumPy (có hỗ trợ padding và stride) cho ảnh xám 2D và kernel $k_h \\times k_w$.",
        sampleInput: "X (3×3), K (2×2), p=0, s=1", sampleOutput: "Ma trận kết quả (2×2).",
        approach: "Dùng `np.pad`, tính `(H_out, W_out)` rồi trượt cửa sổ lấy tích vô hướng.",
        solutionCode: "import numpy as np\n\ndef conv2d_simple(X, K, p=0, s=1):\n    Xp = np.pad(X, ((p, p), (p, p)), mode='constant')\n    H, W = Xp.shape\n    kh, kw = K.shape\n    oh, ow = (H - kh) // s + 1, (W - kw) // s + 1\n    Y = np.zeros((oh, ow))\n    for i in range(oh):\n        for j in range(ow):\n            Y[i, j] = np.sum(Xp[i*s:i*s+kh, j*s:j*s+kw] * K)\n    return Y\n\nX = np.arange(9).reshape(3, 3)\nK = np.array([[0, 1], [2, 3]])\nprint(conv2d_simple(X, K))",
        edgeCases: ["Không chia hết khi có stride: dùng phép chia nguyên `//` đúng chuẩn `floor`."]
      },
      {
        id: "code-4", level: "Trung bình", title: "Khối ResNet BasicBlock + BatchNorm trong PyTorch",
        problemStatement: "Cài đặt một khối Residual BasicBlock hỗ trợ tự động chiếu $1\\times 1$ khi kích thước hoặc số kênh thay đổi (`stride=2` hoặc `c_in != c_out`).",
        sampleInput: "x shape (4, 64, 32, 32) → c_out=128, stride=2", sampleOutput: "y shape (4, 128, 16, 16).",
        approach: "Nhánh chính: Conv3×3 → BN → ReLU → Conv3×3 → BN; nhánh tắt: Identity hoặc Conv1×1 + BN; cộng rồi mới ReLU.",
        solutionCode: "import torch, torch.nn as nn\n\nclass ResidualBlock(nn.Module):\n    def __init__(self, c_in, c_out, stride=1):\n        super().__init__()\n        self.main = nn.Sequential(\n            nn.Conv2d(c_in, c_out, 3, stride=stride, padding=1, bias=False),\n            nn.BatchNorm2d(c_out), nn.ReLU(inplace=True),\n            nn.Conv2d(c_out, c_out, 3, stride=1, padding=1, bias=False),\n            nn.BatchNorm2d(c_out)\n        )\n        self.skip = nn.Identity() if (c_in == c_out and stride == 1) else nn.Sequential(\n            nn.Conv2d(c_in, c_out, 1, stride=stride, bias=False),\n            nn.BatchNorm2d(c_out)\n        )\n        self.relu = nn.ReLU(inplace=True)\n    def forward(self, x):\n        return self.relu(self.main(x) + self.skip(x))\n\nblk = ResidualBlock(64, 128, stride=2)\nprint(blk(torch.randn(4, 64, 32, 32)).shape)",
        edgeCases: ["Dùng `bias=False` trước BatchNorm vì BN đã có $\\beta$."]
      },
      {
        id: "code-5", level: "Trung bình", title: "Module Inception (với Bottleneck 1×1) trong PyTorch",
        problemStatement: "Cài đặt khối Inception 4 nhánh song song và đo số tham số so với phiên bản bỏ Conv $1\\times 1$ giảm chiều.",
        sampleInput: "x shape (2, 192, 28, 28)", sampleOutput: "Output concat 256 kênh, shape (2, 256, 28, 28).",
        approach: "4 nhánh: `1×1`, `1×1 → 3×3`, `1×1 → 5×5`, `MaxPool3×3 → 1×1`, nối theo `dim=1`.",
        solutionCode: "import torch, torch.nn as nn\n\nclass InceptionBlock(nn.Module):\n    def __init__(self, c_in, c1, c3_r, c3, c5_r, c5, cp):\n        super().__init__()\n        self.b1 = nn.Conv2d(c_in, c1, 1)\n        self.b2 = nn.Sequential(nn.Conv2d(c_in, c3_r, 1), nn.ReLU(), nn.Conv2d(c3_r, c3, 3, padding=1))\n        self.b3 = nn.Sequential(nn.Conv2d(c_in, c5_r, 1), nn.ReLU(), nn.Conv2d(c5_r, c5, 5, padding=2))\n        self.b4 = nn.Sequential(nn.MaxPool2d(3, stride=1, padding=1), nn.Conv2d(c_in, cp, 1))\n    def forward(self, x):\n        return torch.cat([self.b1(x), self.b2(x), self.b3(x), self.b4(x)], dim=1)\n\ninc = InceptionBlock(192, 64, 96, 128, 16, 32, 32)\nprint(inc(torch.randn(2, 192, 28, 28)).shape, 'Params:', sum(p.numel() for p in inc.parameters()))",
        edgeCases: ["MaxPool nhánh 4 phải dùng `stride=1, padding=1` để giữ nguyên $H, W$."]
      },
      {
        id: "code-6", level: "Trung bình", title: "Cài đặt một bước LSTM Cell thuần PyTorch",
        problemStatement: "Viết class `SimpleLSTMCell` thực hiện chính xác 6 phương trình LSTM $(f_t, i_t, \\tilde{C}_t, C_t, o_t, h_t)$ không dùng `nn.LSTMCell`.",
        sampleInput: "x (B, d), h (B, H), c (B, H)", sampleOutput: "h_new (B, H), c_new (B, H).",
        approach: "Ghép `[h, x]` chiều `d + H` nhân tuyến tính ra `4 * H`, chia thành 4 cổng.",
        solutionCode: "import torch, torch.nn as nn\n\nclass SimpleLSTMCell(nn.Module):\n    def __init__(self, d_in, d_hid):\n        super().__init__()\n        self.proj = nn.Linear(d_in + d_hid, 4 * d_hid)\n    def forward(self, x, h, c):\n        f, i, o, g = self.proj(torch.cat([h, x], dim=-1)).chunk(4, dim=-1)\n        f, i, o, g = torch.sigmoid(f), torch.sigmoid(i), torch.sigmoid(o), torch.tanh(g)\n        c_new = f * c + i * g\n        h_new = o * torch.tanh(c_new)\n        return h_new, c_new\n\ncell = SimpleLSTMCell(16, 32)\nh, c = cell(torch.randn(4, 16), torch.zeros(4, 32), torch.zeros(4, 32))\nprint(h.shape, c.shape)",
        edgeCases: ["Nhớ khởi tạo bias của Forget gate $\\approx +1$ giúp giữ ký ức tốt hơn giai đoạn đầu train."]
      },
      {
        id: "code-7", level: "Khó", title: "Multi-Head Self-Attention (kèm Causal Mask) trong PyTorch",
        problemStatement: "Cài đặt từ đầu `MultiHeadAttention(d_model, num_heads)` hỗ trợ `causal=True` cho Decoder Transformer.",
        sampleInput: "x shape (2, 10, 64), num_heads=8, causal=True", sampleOutput: "y shape (2, 10, 64) và trọng số attention (2, 8, 10, 10).",
        approach: "Chiếu $Q, K, V$, tách $(B, h, T, d_k)$, chia $\\sqrt{d_k}$, áp mask tam giác trên $-\\infty$, softmax, nhân $V$, gộp head và chiếu $W^O$.",
        solutionCode: "import torch, torch.nn as nn, math\n\nclass MultiHeadSelfAttention(nn.Module):\n    def __init__(self, d_model, num_heads):\n        super().__init__()\n        assert d_model % num_heads == 0\n        self.h, self.dk = num_heads, d_model // num_heads\n        self.qkv = nn.Linear(d_model, 3 * d_model)\n        self.out = nn.Linear(d_model, d_model)\n    def forward(self, x, causal=False):\n        B, T, D = x.shape\n        q, k, v = self.qkv(x).chunk(3, dim=-1)\n        q, k, v = [t.view(B, T, self.h, self.dk).transpose(1, 2) for t in (q, k, v)]\n        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.dk)\n        if causal:\n            mask = torch.triu(torch.ones(T, T, device=x.device, dtype=torch.bool), diagonal=1)\n            scores = scores.masked_fill(mask, float('-inf'))\n        attn = torch.softmax(scores, dim=-1)\n        y = (attn @ v).transpose(1, 2).contiguous().view(B, T, D)\n        return self.out(y), attn\n\nmha = MultiHeadSelfAttention(64, 8)\ny, a = mha(torch.randn(2, 10, 64), causal=True)\nprint(y.shape, a.shape, 'future attn max:', a[0,0,0,1:].max().item())",
        edgeCases: ["Dùng `.contiguous()` trước `.view()` sau khi transpose.", "Mask `diagonal=1` để giữ đường chéo chính (token tự nhìn chính nó)."]
      },
      {
        id: "code-8", level: "Khó", title: "Loss VAE (Reconstruction + KL) & Reparameterization Trick",
        problemStatement: "Viết hàm `reparameterize(mu, logvar)` và `vae_loss(x_hat, x, mu, logvar)` đúng chuẩn lý thuyết trong bài 10.",
        sampleInput: "mu (B, z), logvar (B, z), x (B, D)", sampleOutput: "z (B, z) và scalar loss.",
        approach: "$\\sigma = \\exp(0.5 \\cdot \\text{logvar})$, $z = \\mu + \\sigma \\odot \\varepsilon$, KL $= -0.5 \\sum (1 + \\text{logvar} - \\mu^2 - e^{\\text{logvar}})$.",
        solutionCode: "import torch, torch.nn.functional as F\n\ndef reparameterize(mu, logvar):\n    std = torch.exp(0.5 * logvar)\n    eps = torch.randn_like(std)\n    return mu + eps * std\n\ndef vae_loss(x_hat, x, mu, logvar):\n    recon = F.mse_loss(x_hat, x, reduction='sum')\n    kl = -0.5 * torch.sum(1 + logvar - mu.pow(2) - logvar.exp())\n    return (recon + kl) / x.size(0)\n\nx = torch.randn(8, 784); mu = torch.zeros(8, 16); logvar = torch.zeros(8, 16)\nz = reparameterize(mu, logvar)\nprint('z:', z.shape, 'loss:', round(vae_loss(x*0.9, x, mu, logvar).item(), 3))",
        edgeCases: ["Dự đoán `logvar = log(sigma^2)` thay vì `sigma` để tránh $\\sigma$ âm hoặc tràn số."]
      }
    ]
  },
  flashcards: [
    { id: "fc-1", category: "Khái niệm", front: "Tỷ trọng điểm môn Nhập môn Học sâu (PTIT)?", back: "Chuyên cần **10%** · Quá trình (BT+GK) **20%** · Bài tập lớn cuối kỳ **70%**." },
    { id: "fc-2", category: "Khái niệm", front: "4 thành phần bắt buộc của hệ thống học máy?", back: "Dữ liệu (Data), Mô hình (Model), Hàm mục tiêu (Objective), Thuật toán tối ưu (Optimizer)." },
    { id: "fc-3", category: "Khái niệm", front: "3 tiên đề của hàm chuẩn (Norm)?", back: "Tỷ lệ $\\|\\alpha x\\|=|\\alpha|\\|x\\|$; Bất đẳng thức tam giác $\\|x+y\\|\\le\\|x\\|+\\|y\\|$; Không âm & $=0 \\iff x=0$." },
    { id: "fc-4", category: "Công thức", front: "Liên hệ giữa SVD của $X$ đã trừ trung bình và PCA?", back: "$X^\\top X/(n-1) = V(S^2/(n-1))V^\\top$ — các cột của $V$ là trục chính PCA." },
    { id: "fc-5", category: "Công thức", front: "Phân rã sai số Bias–Variance?", back: "$\\text{Var}(\\hat{f}) + \\text{Bias}(\\hat{f})^2 + \\text{Var}(\\varepsilon)$." },
    { id: "fc-6", category: "Công thức", front: "Công thức Normal Equation & Ridge?", back: "Thường: $(X^\\top X)^{-1}X^\\top y$. Ridge: $(X^\\top X + \\lambda I)^{-1}X^\\top y$." },
    { id: "fc-7", category: "Khái niệm", front: "Nhiệt độ $\\tau$ trong Softmax tác động thế nào?", back: "$\\tau < 1$: phân phối sắc/nhọn; $\\tau > 1$: phân phối phẳng/mềm (Distillation)." },
    { id: "fc-8", category: "Công thức", front: "Đạo hàm Softmax + Cross-Entropy theo logit $o_j$ ($\\tau=1$)?", back: "$\\frac{\\partial L}{\\partial o_j} = \\hat{y}_j - y_j$." },
    { id: "fc-9", category: "Khái niệm", front: "Mẹo ổn định số khi tính Softmax?", back: "Trừ $m = \\max_k o_k$ khỏi mọi logit trước khi tính $e^o$." },
    { id: "fc-10", category: "Công thức", front: "Công thức đạo hàm Sigmoid & giá trị lớn nhất?", back: "$\\sigma'(z) = \\sigma(z)(1-\\sigma(z)) \\le 0.25$ tại $z=0$." },
    { id: "fc-11", category: "So sánh", front: "LeakyReLU vs PReLU vs GELU?", back: "Leaky: $\\max(0.01x, x)$; PReLU: $\\alpha$ học được; GELU: $x\\Phi(x)$ (dùng trong Transformer)." },
    { id: "fc-12", category: "Khái niệm", front: "Universal Approximation Theorem phát biểu gì?", back: "MLP 1 tầng ẩn đủ rộng + kích hoạt phi tuyến xấp xỉ được mọi hàm liên tục trên tập compact." },
    { id: "fc-13", category: "Công thức", front: "Khởi tạo Xavier (Glorot) và He (Kaiming)?", back: "Xavier: $\\text{Var}=2/(n_{in}+n_{out})$ (Tanh/Sigmoid). He: $\\text{Var}=2/n_{in}$ (ReLU)." },
    { id: "fc-14", category: "Công thức", front: "Inverted Dropout hoạt động thế nào lúc train & test?", back: "Train: tắt w.p. $p$, giữ thì chia $(1-p)$. Test: giữ nguyên không nhân." },
    { id: "fc-15", category: "Công thức", front: "Kích thước đầu ra Conv2D (PyTorch `padding=p`)?", back: "$\\lfloor(H + 2p - k)/s\\rfloor + 1$ (lưu ý slide ghi $p_h = 2p$)." },
    { id: "fc-16", category: "Công thức", front: "Số tham số tầng Conv2D (có bias)?", back: "$C_{\\text{out}}(C_{\\text{in}} k_h k_w + 1)$ — không phụ thuộc $H, W$." },
    { id: "fc-17", category: "Khái niệm", front: "Tác dụng của Conv $1\\times 1$ trong Inception?", back: "Giảm số kênh (bottleneck) trước Conv $3\\times 3/5\\times 5$, giảm 7–10× tham số." },
    { id: "fc-18", category: "Khái niệm", front: "Thứ tự chuẩn của khối CNN có BatchNorm?", back: "`Conv/FC → BatchNorm → Activation → Dropout`." },
    { id: "fc-19", category: "So sánh", front: "LeNet vs AlexNet vs VGG vs ResNet?", back: "LeNet (60K, 5×5) · AlexNet (60M, ReLU/GPU) · VGG (138M, 3×3) · ResNet (skip $y=F(x)+x$)." },
    { id: "fc-20", category: "Khái niệm", front: "Vì sao Residual Connection $y=F(x)+x$ tránh vanishing gradient?", back: "$\\partial y/\\partial x = \\partial F/\\partial x + 1$, gradient chảy thẳng qua đường tắt." },
    { id: "fc-21", category: "Công thức", front: "Định nghĩa Perplexity của mô hình ngôn ngữ?", back: "$\\text{PPL} = \\exp\\!\\left(-\\frac{1}{n}\\sum \\ln P(x_t\\mid x_{<t})\\right)$; càng thấp càng tốt." },
    { id: "fc-22", category: "Khái niệm", front: "Teacher Forcing trong RNN là gì?", back: "Lúc train đưa nhãn thật $x_{t-1}$ vào bước $t$ thay vì dự đoán $\\hat{x}_{t-1}$." },
    { id: "fc-23", category: "Công thức", front: "Gradient Clipping (chuẩn L2)?", back: "$\\mathbf{g} \\leftarrow \\min(1, \\theta/\\|\\mathbf{g}\\|_2)\\mathbf{g}$ — chống exploding gradient." },
    { id: "fc-24", category: "So sánh", front: "Vanilla RNN vs LSTM vs GRU?", back: "RNN: 1x (nhớ 10–20 bước) · GRU: 3x (2 cổng, không ô nhớ riêng) · LSTM: 4x (3 cổng + ô nhớ $C_t$, nhớ 50–100+ bước)." },
    { id: "fc-25", category: "Khái niệm", front: "ConvLSTM khác LSTM ở điểm nào?", back: "Thay nhân ma trận trong các cổng bằng tích chập 2D để xử lý chuỗi không gian–thời gian 3D (video)." },
    { id: "fc-26", category: "Công thức", front: "Công thức BLEU score?", back: "$\\min(1, e^{1-\\text{ref}/\\text{out}})\\prod_{i=1}^4 p_i^{1/4}$." },
    { id: "fc-27", category: "Khái niệm", front: "4 lợi ích của Attention trong dịch máy?", back: "Tăng chất lượng NMT; xóa nút thắt cổ chai; giảm vanishing gradient; diễn giải qua alignment." },
    { id: "fc-28", category: "Công thức", front: "Scaled Dot-Product Attention?", back: "$\\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$." },
    { id: "fc-29", category: "So sánh", front: "Độ phức tạp mỗi tầng: Self-Attention vs RNN vs CNN?", back: "Self-Attn: $O(n^2 d)$ (song song $O(1)$) · RNN: $O(nd^2)$ (tuần tự $O(n)$) · CNN: $O(knd^2)$." },
    { id: "fc-30", category: "So sánh", front: "Tại sao NLP dùng LayerNorm thay vì BatchNorm?", back: "Độ dài câu trong batch biến thiên & có padding; LayerNorm chuẩn hóa độc lập từng token." },
    { id: "fc-31", category: "Công thức", front: "Sinusoidal Positional Encoding?", back: "$p_{i,2j}=\\sin(i/10000^{2j/d})$, $p_{i,2j+1}=\\cos(i/10000^{2j/d})$." },
    { id: "fc-32", category: "Khái niệm", front: "Vision Transformer (ViT) xử lý ảnh thế nào?", back: "Cắt ảnh thành patches $p\\times p$, chiếu thành token + Positional Encoding + `<cls>` → Transformer Encoder." },
    { id: "fc-33", category: "So sánh", front: "BERT vs T5 vs GPT (kiến trúc & quy mô slide)?", back: "BERT: Encoder (MLM, 350M) · T5: Enc–Dec (11B) · GPT: Decoder (LM 1 chiều, 117M→1.5B→175B)." },
    { id: "fc-34", category: "So sánh", front: "Linear Autoencoder vs PCA?", back: "Học cùng không gian con; AE tuyến tính chỉ không tự sắp thứ tự trục theo phương sai." },
    { id: "fc-35", category: "Công thức", front: "Hàm mất mát VAE & Reparameterization?", back: "$D_{KL}(q(z|x)\\|p(z))+\\mathbb{E}[\\text{MSE}]$; $z=\\mu+\\sigma\\odot\\varepsilon$." },
    { id: "fc-36", category: "Khái niệm", front: "Tấn công đối kháng trên mô hình tuyến tính mạnh nhờ đâu?", back: "Nhiễu $x^*=x+\\varepsilon w$ cộng thêm $\\varepsilon\\|w\\|_2^2$ lớn theo số chiều (lật $0.018\\to 0.83$)." },
    { id: "fc-37", category: "Công thức", front: "Non-saturating loss của Generator trong GAN?", back: "$\\max_G \\mathbb{E}[\\log D(G(z))]$ — tránh gradient biến mất khi $D(G(z))\\approx 0$." },
    { id: "fc-38", category: "So sánh", front: "Ưu điểm nổi bật của Latent Diffusion so với GAN?", back: "Huấn luyện ổn định, tránh Mode Collapse, chất lượng & đa dạng SOTA (nhưng suy luận chậm hơn)." }
  ]
};
