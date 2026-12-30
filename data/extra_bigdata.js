/* Bổ sung ngân hàng đề: Dữ liệu lớn (MMDS) */
(function () {
  var S = window.STUDY_SUBJECTS && window.STUDY_SUBJECTS.bigdata;
  if (!S) return;
  var b = S.examBank;
  function M(id, topic, d, q, o, c, e) { b.mcqs.push({ id: "xm-" + id, topic: topic, difficulty: d, question: q, options: o, correctIndex: c, explanation: e }); }

  M(1, "Tìm tương tự", "Dễ", "Độ tương đồng Jaccard của $\\{a,b,c\\}$ và $\\{b,c,d\\}$ là?", ["0.25", "0.5", "0.75", "0.667"], 1, "Giao có 2 phần tử, hợp có 4: $2/4=0.5$.");
  M(2, "Tìm tương tự", "Dễ", "Xác suất hai tập có cùng giá trị MinHash (với một hoán vị ngẫu nhiên) bằng?", ["Độ tương đồng cosine", "Độ tương đồng Jaccard", "Khoảng cách Hamming", "Khoảng cách Euclid"], 1, "Tính chất cốt lõi của MinHash: $P[h(A)=h(B)]=J(A,B)$.");
  M(3, "Tìm tương tự", "Dễ", "Chuỗi \"abcdef\" có bao nhiêu 3-shingle khác nhau?", ["3", "4", "5", "6"], 1, "Độ dài 6, $k=3$ cho $6-3+1=4$ shingle.");
  M(4, "LSH", "Trung bình", "LSH với $b=10$, $r=10$. Xác suất cặp có $s=0.5$ trở thành ứng viên xấp xỉ?", ["0.01", "0.5", "0.9", "0.0001"], 0, "$s^r=0.5^{10}\\approx0.000977$; $p=1-(1-0.000977)^{10}\\approx0.0097\\approx 1\\%$.");
  M(5, "LSH", "Trung bình", "Tăng số hàng $r$ trong mỗi band (giữ nguyên $b$) thì?", ["Ngưỡng dịch sang phải, ít dương tính giả hơn", "Ngưỡng dịch sang trái", "Không đổi", "Chữ ký dài ra"], 0, "Ngưỡng $\\approx(1/b)^{1/r}$ tăng khi $r$ tăng, nên bắt chặt hơn.");
  M(6, "Luồng dữ liệu", "Trung bình", "Bloom filter $n=1000$ bit, $m=100$ phần tử, $k=1$. Tỉ lệ dương tính giả xấp xỉ?", ["0.0952", "0.1", "0.01", "0.5"], 0, "$1-e^{-km/n}=1-e^{-0.1}\\approx0.0952$.");
  M(7, "Luồng dữ liệu", "Trung bình", "Flajolet-Martin: đuôi 0 dài nhất là $R=3$. Ước lượng số phần tử khác nhau?", ["3", "6", "8", "16"], 2, "$2^R=2^3=8$.");
  M(8, "Luồng dữ liệu", "Trung bình", "Luồng có a xuất hiện 3 lần, b 2 lần, c 1 lần. Moment bậc hai $F_2$?", ["6", "14", "9", "36"], 1, "$F_2=\\sum m_i^2=9+4+1=14$.");
  M(9, "Luồng dữ liệu", "Trung bình", "Trong DGIM, quy tắc về số lượng bucket mỗi kích thước là?", ["Đúng 1", "Tối đa 2", "Tối thiểu 2", "Tùy ý"], 1, "Kích thước bucket là lũy thừa của 2, mỗi kích thước có tối đa 2 bucket; nếu có 3 thì gộp hai bucket cũ nhất.");
  M(10, "Luồng dữ liệu", "Khó", "Sai số tương đối tối đa của DGIM?", ["10%", "25%", "50%", "100%"], 2, "Bucket cũ nhất chỉ được tính một nửa nên sai số tối đa 50%.");
  M(11, "PageRank", "Dễ", "Ma trận chuyển $M$ của PageRank có tính chất?", ["Hàng có tổng bằng 1", "Cột có tổng bằng 1 (nếu không có dead end)", "Đối xứng", "Đường chéo bằng 1"], 1, "$M_{ij}=1/\\deg(j)$ nếu $j\\to i$ nên mỗi cột có tổng bằng 1.");
  M(12, "PageRank", "Trung bình", "Với $\\beta=0.8$, xác suất nhảy ngẫu nhiên (teleport) là?", ["0.8", "0.2", "0.5", "1"], 1, "Xác suất teleport là $1-\\beta=0.2$.");
  M(13, "PageRank", "Khó", "Đồ thị $y\\to\\{y,a\\}$, $a\\to\\{y,m\\}$, $m\\to\\{a\\}$, $\\beta=1$. Phân bố dừng $(y,a,m)$ là?", ["(1/3,1/3,1/3)", "(2/5,2/5,1/5)", "(1/2,1/4,1/4)", "(2/5,1/5,2/5)"], 1, "Kiểm tra: $y=\\frac12y+\\frac12a$ → $y=a$; $m=\\frac12a$. Tổng bằng 1 cho $(2/5,2/5,1/5)$.");
  M(14, "HITS", "Trung bình", "Trong HITS, trang hub là trang?", ["Được nhiều trang trỏ tới", "Trỏ tới nhiều trang authority tốt", "Không có liên kết", "Có PageRank cao nhất"], 1, "Hub trỏ tới nhiều authority; authority được nhiều hub tốt trỏ tới.");
  M(15, "Luật kết hợp", "Dễ", "Có 100 giỏ hàng, ngưỡng support $s=10\\%$. Một tập phổ biến phải xuất hiện ít nhất?", ["5 giỏ", "10 giỏ", "20 giỏ", "100 giỏ"], 1, "$0.1\\times100=10$.");
  M(16, "Luật kết hợp", "Dễ", "supp(A∪B)=30, supp(A)=40. Confidence của $A\\to B$?", ["0.3", "0.75", "0.4", "1.33"], 1, "$30/40=0.75$.");
  M(17, "Luật kết hợp", "Trung bình", "conf(A→B)=0.75 và $P(B)=0.5$. Lift?", ["0.375", "1.5", "0.25", "1.25"], 1, "Lift $=0.75/0.5=1.5>1$: tương quan dương.");
  M(18, "Luật kết hợp", "Trung bình", "Tính chất đơn điệu (A-Priori) phát biểu rằng?", ["Tập con của tập phổ biến cũng phổ biến", "Tập cha của tập phổ biến cũng phổ biến", "Chỉ item đơn phổ biến", "Support giảm theo confidence"], 0, "Nếu $I$ phổ biến thì mọi tập con của nó phổ biến; ngược lại tập cha của tập không phổ biến cũng không phổ biến.");
  M(19, "Phân cụm", "Trung bình", "BFR lưu bao nhiêu số cho mỗi cụm trong không gian $d$ chiều?", ["$d$", "$2d$", "$2d+1$", "$d^2$"], 2, "$N$ (1 số), SUM ($d$ số), SUMSQ ($d$ số).");
  M(20, "Phân cụm", "Trung bình", "CURE khác K-Means ở điểm nào?", ["Dùng nhiều điểm đại diện cho mỗi cụm", "Chỉ dùng 1 tâm", "Cần biết trước tâm", "Chỉ cho cụm cầu"], 0, "CURE dùng tập điểm đại diện co về tâm nên bắt được cụm hình dạng bất kỳ.");
  M(21, "Phân cụm", "Khó", "Trong không gian nhiều chiều ('lời nguyền chiều'), khoảng cách giữa các cặp điểm ngẫu nhiên có xu hướng?", ["Rất khác nhau", "Gần như bằng nhau", "Bằng 0", "Tăng tuyến tính"], 1, "Khoảng cách tập trung quanh một giá trị nên khó phân biệt gần/xa.");
  M(22, "Quảng cáo", "Dễ", "Tỉ lệ cạnh tranh của thuật toán Greedy cho khớp hai phía trực tuyến?", ["1/2", "3/4", "$1-1/e$", "1"], 0, "Greedy đảm bảo ít nhất 1/2 so với tối ưu.");
  M(23, "Khuyến nghị", "Trung bình", "Phân rã UV của ma trận $5\\times5$ với $k=2$ có bao nhiêu tham số?", ["10", "20", "25", "50"], 1, "$U$: $5\\times2=10$, $V$: $2\\times5=10$, tổng 20.");
  M(24, "SVD", "Trung bình", "Giá trị suy biến 5, 3, 1. Giữ 2 giá trị lớn nhất, năng lượng giữ lại?", ["97.1%", "88.9%", "80%", "60%"], 0, "Tổng $25+9+1=35$; giữ $34/35\\approx97.1\\%$.");
  M(25, "Đồ thị", "Trung bình", "Đồ thị đường đi A–B–C. Độ trung gian (betweenness) của cạnh A–B?", ["1", "2", "3", "0"], 1, "Các cặp có đường đi ngắn nhất qua AB: (A,B) và (A,C), tổng 2.");
  M(26, "Đồ thị", "Trung bình", "Phân cụm phổ (spectral) dùng vector riêng nào của Laplacian $L=D-A$?", ["Lớn nhất", "Nhỏ nhất thứ hai (Fiedler)", "Nhỏ nhất", "Trung bình"], 1, "Vector Fiedler: dấu các thành phần cho cách chia hai cụm.");
  M(27, "MapReduce", "Dễ", "Combiner dùng được khi hàm reduce có tính chất?", ["Kết hợp và giao hoán", "Đơn điệu", "Khả nghịch", "Bất kỳ"], 0, "Combiner chạy cục bộ nên cần hàm kết hợp, giao hoán (cộng, max...) và giảm lưu lượng mạng.");
  M(28, "MapReduce", "Trung bình", "Nhân ma trận $A$ với vector $v$ bằng MapReduce: hàm Map phát ra?", ["$(i, a_{ij}v_j)$", "$(j, a_{ij})$", "$(i,j)$", "$(v_j, a_{ij})$"], 0, "Reduce cộng các giá trị cùng khóa $i$ để ra $x_i=\\sum_ja_{ij}v_j$.");
  M(29, "Khuyến nghị", "Trung bình", "Vấn đề khởi đầu lạnh (cold start) là gì?", ["Thiếu dữ liệu cho người dùng/mục mới", "Hệ thống chạy chậm", "Thiếu RAM", "Quá nhiều dữ liệu"], 0, "Người dùng hoặc item mới chưa có đánh giá nên khó khuyến nghị.");
  M(30, "Học máy", "Trung bình", "Perceptron cập nhật trọng số khi nào?", ["Luôn luôn", "Khi phân loại sai mẫu", "Khi phân loại đúng", "Mỗi epoch một lần"], 1, "Khi sai: $w\\leftarrow w+\\eta\\,y\\,x$.");

  function E(id, diff, q, pts, ans) { b.essayQuestions.push({ id: "xe-" + id, category: "Bài tập tự luận", difficulty: diff, question: q, keyPointsSummary: pts, answer: ans }); }
  function T(id, diff, q, pts, ans) { b.essayQuestions.push({ id: "xe-" + id, category: "Lý thuyết trọng tâm", difficulty: diff, question: q, keyPointsSummary: pts, answer: ans }); }

  T(1, "Trung bình", "Trình bày mô hình MapReduce và thiết kế Map/Reduce cho nhân ma trận-vector.", ["3 pha", "Map $(i,a_{ij}v_j)$", "Reduce cộng"], "**Mô hình**: Map biến đầu vào thành cặp (khóa, giá trị); hệ thống nhóm theo khóa (shuffle); Reduce gộp các giá trị cùng khóa.\n\n**Nhân ma trận–vector** $x=Av$: với mỗi phần tử $a_{ij}$ (giả sử $v$ nằm gọn trong bộ nhớ mỗi mapper), Map phát ra $(i,\\,a_{ij}v_j)$. Reduce nhận $(i,[\\dots])$ và cộng lại thành $x_i$.");
  T(2, "Trung bình", "Thiết kế MapReduce cho phép kết nối tự nhiên $R(A,B)\\bowtie S(B,C)$ và tính chi phí truyền thông.", ["Khóa là $B$", "Gắn nhãn nguồn", "Chi phí"], "Map: với $(a,b)\\in R$ phát $(b,(R,a))$; với $(b,c)\\in S$ phát $(b,(S,c))$. Reduce: với mỗi $b$, ghép mọi $a$ từ R với mọi $c$ từ S thành $(a,b,c)$.\n\nChi phí truyền thông (số cặp qua mạng) $=|R|+|S|$ cho đầu vào của Map; đầu ra Reduce phụ thuộc kích thước kết quả.");
  T(3, "Khó", "Giải thích thuật toán DGIM và chứng minh sai số tối đa 50%.", ["Bucket 2^k", "≤2 mỗi cỡ", "Nửa bucket cũ nhất"], "Chia cửa sổ thành các bucket có số bit 1 là lũy thừa của 2, mỗi bucket lưu thời điểm kết thúc. Quy tắc: bucket không chồng lấp, mỗi cỡ tối đa 2 bucket; khi bit 1 mới đến tạo bucket cỡ 1, nếu có 3 bucket cùng cỡ thì gộp hai cái cũ nhất thành bucket cỡ gấp đôi.\n\nTruy vấn: tổng cỡ các bucket trừ bucket cũ nhất, cộng thêm **một nửa** cỡ bucket cũ nhất. Vì bucket cũ nhất cỡ $2^k$ có thể chỉ chứa 1 đến $2^k$ bit 1 trong cửa sổ, còn tổng các bucket mới hơn $\\ge 2^k-1$ nên sai số $\\le 2^{k-1}$ chiếm tối đa ~50%. Bộ nhớ $O(\\log^2N)$.");
  T(4, "Trung bình", "Dẫn công thức tỉ lệ dương tính giả của Bloom filter.", ["Xác suất một bit bằng 0", "Xác suất bit =1", "Mũ $k$"], "Một hàm băm không đặt bit cụ thể: $1-1/n$. Sau $km$ lần băm: $(1-1/n)^{km}\\approx e^{-km/n}$ là xác suất bit vẫn bằng 0. Một phần tử không có trong tập bị báo nhầm khi cả $k$ bit đều bằng 1: $P_{FP}\\approx(1-e^{-km/n})^k$. Tối ưu $k=\\frac nm\\ln2$.");
  E(5, "Trung bình", "Cho đồ thị $y\\to\\{y,a\\}$, $a\\to\\{y,m\\}$, $m\\to\\{a\\}$. Chạy 2 vòng PageRank từ $r^{(0)}=(1/3,1/3,1/3)$ với $\\beta=1$.", ["Ma trận $M$", "$r^{(1)}$", "$r^{(2)}$"], "$M=\\begin{bmatrix}1/2&1/2&0\\\\1/2&0&1\\\\0&1/2&0\\end{bmatrix}$ (hàng/cột theo y,a,m).\n\n**Vòng 1**: $y=\\frac12\\cdot\\frac13+\\frac12\\cdot\\frac13=\\frac13$; $a=\\frac12\\cdot\\frac13+1\\cdot\\frac13=\\frac12$; $m=\\frac12\\cdot\\frac13=\\frac16$. $r^{(1)}=(1/3,1/2,1/6)$.\n\n**Vòng 2**: $y=\\frac16+\\frac14=\\frac5{12}$; $a=\\frac16+\\frac16=\\frac13$; $m=\\frac14$. $r^{(2)}=(5/12,1/3,1/4)$. Hội tụ về $(2/5,2/5,1/5)$.");
  E(6, "Trung bình", "Giỏ hàng: {1,2,3},{1,2},{1,3},{2,3},{1,2,3},{1}. Ngưỡng support 3. Tìm các tập phổ biến bằng A-Priori.", ["L1", "C2", "L2", "C3"], "**Đếm item**: 1:5, 2:4, 3:4 → $L_1=\\{1,2,3\\}$.\n\n**$C_2$**: {1,2},{1,3},{2,3}. Đếm: {1,2}: giỏ 1,2,5 = 3; {1,3}: giỏ 1,3,5 = 3; {2,3}: giỏ 1,4,5 = 3 → $L_2$ gồm cả ba.\n\n**$C_3=\\{\\{1,2,3\\}\\}$**: xuất hiện 2 lần (giỏ 1 và 5) < 3 → không phổ biến.\n\nKết quả: {1},{2},{3},{1,2},{1,3},{2,3}.");
  E(7, "Trung bình", "Với 6 giỏ trên, tính support, confidence và lift của luật {1}→{2}.", ["Support", "Confidence", "Lift"], "supp({1,2})=3/6=0.5; supp({1})=5/6; supp({2})=4/6.\nconf $=3/5=0.6$. lift $=0.6/(4/6)=0.9$ < 1 → tương quan hơi âm.");
  E(8, "Khó", "Mô tả thuật toán Girvan-Newman và tính độ trung gian cạnh trên đồ thị 4 nút A,B,C,D với các cạnh A-B, B-C, C-D, B-D.", ["BFS", "Đường đi ngắn nhất", "Cộng dồn theo cặp"], "**Thuật toán**: với mỗi nút gốc chạy BFS, đếm số đường đi ngắn nhất, chia 'lượng' từ lá về gốc theo tỉ lệ số đường, cộng betweenness từng cạnh; chia đôi tổng cuối vì mỗi cặp được tính hai lần; loại cạnh có betweenness lớn nhất rồi lặp để tách cộng đồng.\n\n**Ví dụ** (đếm theo cặp nút, mỗi cặp có đường đi ngắn nhất duy nhất): A-B mang các cặp (A,B),(A,C),(A,D) nên **3**; B-C mang (B,C),(A,C) nên **2**; B-D mang (B,D),(A,D) nên **2**; C-D mang (C,D) nên **1**. Cạnh A-B có betweenness lớn nhất nên bị loại đầu tiên.");
  E(9, "Trung bình", "K-Means: điểm 1, 2, 3, 10, 11, 12; $k=2$; tâm khởi tạo 1 và 12. Chạy đến hội tụ.", ["Gán điểm", "Tâm mới", "Hội tụ"], "**Vòng 1**: 1, 2, 3 gần tâm 1 hơn (ví dụ $|3-1|=2<|3-12|=9$); 10, 11, 12 gần tâm 12 (ví dụ $|10-12|=2<|10-1|=9$). Cụm 1 = {1,2,3}, cụm 2 = {10,11,12}.\n\n**Tâm mới**: $c_1=(1+2+3)/3=2$, $c_2=(10+11+12)/3=11$.\n\n**Vòng 2**: 3 cách tâm 2 là 1, cách tâm 11 là 8; 10 cách tâm 11 là 1, cách tâm 2 là 8. Phân cụm không đổi nên **hội tụ**: tâm 2 và 11.");
  E(10, "Dễ", "So sánh PCY, Multistage và Multihash.", ["Số lượt đọc", "Số bảng băm"], "**PCY**: 2 lượt, 1 bảng băm ở lượt 1, bitmap lọc cặp ở lượt 2. **Multistage**: thêm lượt giữa dùng bảng băm thứ hai (3 lượt) chỉ băm cặp đã qua bitmap 1. **Multihash**: nhiều bảng băm song song trong lượt 1 (2 lượt), cặp phải phổ biến ở mọi bảng.");
  T(11, "Trung bình", "So sánh BFR và CURE trong phân cụm dữ liệu lớn. Nêu rõ 3 tập DS, CS, RS và bộ 3 thống kê của BFR.", ["Giả thiết hình cầu/elip trục song song", "DS/CS/RS", "N, SUM, SUMSQ", "CURE nhiều điểm đại diện"], "**BFR**: giả định các cụm tuân theo phân phối chuẩn độc lập theo từng trục (hình elip song song trục tọa độ). Duy trì 3 tập: **DS** (Discard Set — đã tóm tắt vào cụm), **CS** (Compressed Set — cụm nhỏ tạm), **RS** (Retained Set — điểm ngoại lai). Mỗi cụm chỉ lưu **$2d+1$ số**: $N$, vector `SUM` và vector `SUMSQ` để tính tâm $\\mu_i = \\text{SUM}_i/N$ và phương sai $\\sigma_i^2 = \\text{SUMSQ}_i/N - \\mu_i^2$. Gán điểm vào cụm nếu khoảng cách Mahalanobis chuẩn hóa $< 2\\sqrt{d}$.\n\n**CURE**: không giả định cụm tròn/elip; đại diện mỗi cụm bằng nhiều điểm phân tán rồi co về tâm một tỷ lệ (thường 20%), nên bắt được cụm hình dạng bất kỳ và bền hơn với nhiễu.");
  T(12, "Khó", "Phân tích bài toán khớp đồ thị hai phía trực tuyến (Online AdWords). So sánh thuật toán Greedy và BALANCE (cả trường hợp 2 người mua và tổng quát).", ["Online vs Offline", "CR Greedy = 1/2", "BALANCE = 3/4 và 1-1/e"], "Trong Online Bipartite Matching / AdWords, truy vấn đến lần lượt và quyết định gán ngay không thể hoàn tác. **Tỉ lệ cạnh tranh (Competitive Ratio)** đo $\\min |M_{\\text{alg}}|/|M_{\\text{opt}}|$.\n\n- **Greedy**: gán cho bất kỳ nhà quảng cáo nào còn ngân sách đã thầu từ khóa $\\Rightarrow \\text{CR} = 1/2$.\n- **BALANCE**: luôn ưu tiên nhà quảng cáo còn **ngân sách lớn nhất** (trường hợp tổng quát xét tỷ lệ chưa dùng $1-e^{-f}$ theo $\\Psi(f)$). Với 2 nhà quảng cáo cùng ngân sách đạt **$\\text{CR} = 3/4$**; tổng quát với $n$ nhà quảng cáo đạt **$1 - 1/e \\approx 0.632$** — là cận tối ưu cho thuật toán tất định.");

  function V(id, lv, q, a, f) { b.vivaQuestions.push({ id: "xv-" + id, level: lv, question: q, answer: a, followUpTip: f }); }
  V(1, "Dễ", "Dữ liệu lớn khác dữ liệu thường ở điểm nào?", "Không vừa bộ nhớ một máy, cần thuật toán gần đúng, một lượt và phân tán.", "Hỏi: 3V gồm những gì?");
  V(2, "Dễ", "Shingle là gì?", "Chuỗi con liên tiếp độ dài $k$ của tài liệu; tài liệu được biểu diễn bằng tập shingle.", "Hỏi: chọn $k$ thế nào?");
  V(3, "Dễ", "Bloom filter có ưu và nhược gì?", "Rất tiết kiệm bộ nhớ, tra cứu $O(k)$; có thể báo nhầm có mặt (dương tính giả), không xóa được.", "Hỏi: counting Bloom filter?");
  V(4, "Dễ", "Dead end là gì?", "Trang không có liên kết ra, làm rò rỉ PageRank.", "Hỏi: cách xử lý?");
  V(5, "Trung bình", "Vì sao MinHash dùng nhiều hàm băm?", "Một hàm cho một mẫu ước lượng Jaccard; trung bình trên nhiều hàm làm giảm phương sai.", "Hỏi: cần bao nhiêu hàm cho sai số 5%?");
  V(6, "Trung bình", "Tại sao cần chọn $b$ và $r$ cẩn thận trong LSH?", "$b,r$ quyết định đường cong chữ S: ngưỡng $(1/b)^{1/r}$, cân bằng dương tính giả và âm tính giả.", "Hỏi: $br=100$ chọn gì cho ngưỡng 0.5?");
  V(7, "Trung bình", "Vì sao taxation giải quyết spider trap?", "Với xác suất $1-\\beta$ người lướt nhảy ngẫu nhiên nên không bị kẹt trong nhóm.", "Hỏi: giá trị $\\beta$ lớn có hệ quả gì?");
  V(8, "Trung bình", "A-Priori giảm công việc nhờ đâu?", "Tính đơn điệu cho phép cắt tỉa ứng viên: chỉ đếm tập có mọi tập con phổ biến.", "Hỏi: bước tắc nghẽn bộ nhớ nằm ở đâu?");
  V(9, "Khó", "Thuật toán SON chia sẻ ý tưởng gì?", "Chia dữ liệu thành các phần, tìm tập phổ biến cục bộ với ngưỡng thấp, rồi lượt 2 đếm lại; đảm bảo không bỏ sót.", "Hỏi: chuyển sang MapReduce thế nào?");
  V(10, "Khó", "Vì sao Greedy chỉ đạt 1/2 còn BALANCE đạt $1-1/e$?", "Greedy có thể phân bổ sai làm lãng phí ngân sách; BALANCE cân bằng ngân sách còn lại nên tránh được trường hợp xấu.", "Hỏi: ví dụ xấu cho Greedy?");

  b.codingProblems.push({
    id: "xc-1", level: "Trung bình", title: "MinHash và Jaccard ước lượng",
    problemStatement: "Cho hai tập số nguyên, tạo chữ ký MinHash với $h$ hàm băm dạng $(ax+b)\\bmod p$ và ước lượng Jaccard.",
    sampleInput: "A={1,2,3}  B={2,3,4}", sampleOutput: "Ước lượng gần 0.5.",
    approach: "Chữ ký là min giá trị băm. Ước lượng = tỉ lệ vị trí chữ ký trùng. Độ phức tạp $O(h(|A|+|B|))$.",
    solutionCode: "import random\n\ndef signature(s, hs, p=10007):\n    return [min((a * x + b) % p for x in s) for a, b in hs]\n\nrandom.seed(1)\nhs = [(random.randint(1, 10006), random.randint(0, 10006)) for _ in range(200)]\nA, B = {1, 2, 3}, {2, 3, 4}\nsa, sb = signature(A, hs), signature(B, hs)\nprint(sum(x == y for x, y in zip(sa, sb)) / len(hs))",
    edgeCases: ["Dùng seed cố định để tái lập.", "Tập rỗng cần xử lý riêng."]
  });
  b.codingProblems.push({
    id: "xc-2", level: "Trung bình", title: "Bloom Filter kèm k tối ưu & đo tỉ lệ False Positive thực nghiệm",
    problemStatement: "Cài đặt Bloom Filter kích thước $n$ bit, chèn $m$ khóa, tính $k_{\\text{opt}} = \\text{round}((n/m)\\ln 2)$ và đo xác suất dương tính giả lý thuyết vs thực nghiệm.",
    sampleInput: "n = 10000, m = 1000", sampleOutput: "k_opt = 7, lý thuyết FP ≈ 0.0082.",
    approach: "Dùng double hashing $(h_1(x) + i\\cdot h_2(x)) \\bmod n$ để sinh $k$ vị trí bit độc lập.",
    solutionCode: "import math, hashlib\n\nclass BloomFilter:\n    def __init__(self, n, k):\n        self.n, self.k = n, k\n        self.bits = bytearray(n)\n    def _hashes(self, x):\n        b = str(x).encode()\n        h1 = int(hashlib.md5(b).hexdigest(), 16)\n        h2 = int(hashlib.sha1(b).hexdigest(), 16) | 1\n        return [(h1 + i * h2) % self.n for i in range(self.k)]\n    def add(self, x):\n        for pos in self._hashes(x): self.bits[pos] = 1\n    def __contains__(self, x):\n        return all(self.bits[pos] for pos in self._hashes(x))\n\nn, m = 10000, 1000\nk = max(1, round((n / m) * math.log(2)))\nbf = BloomFilter(n, k)\nfor i in range(m): bf.add(f'in-{i}')\nfp = sum(f'out-{i}' in bf for i in range(5000)) / 5000\ntheo = (1 - math.exp(-k * m / n)) ** k\nprint(f'k={k}, theory={theo:.4f}, empirical={fp:.4f}')",
    edgeCases: ["Không có False Negative: mọi phần tử đã thêm đều phải trả True.", "Không hỗ trợ thao tác xóa trực tiếp."]
  });
  b.codingProblems.push({
    id: "xc-3", level: "Khó", title: "Mô phỏng cửa sổ trượt DGIM đếm bit 1",
    problemStatement: "Cài đặt cấu trúc DGIM trên cửa sổ $N$ bit hỗ trợ `update(bit, t)` (chỉ giữ tối đa 2 bucket mỗi kích thước lũy thừa của 2) và `query(k, t_now)`.",
    sampleInput: "Luồng bit nhị phân dài 50, N = 24, k = 10", sampleOutput: "Ước lượng nằm trong sai số ≤ 50% so với số bit 1 thật.",
    approach: "Lưu danh sách bucket `(size, timestamp)` từ cũ sang mới; mỗi khi xuất hiện 3 bucket cùng kích thước thì gộp 2 bucket cũ nhất giữ timestamp của cái mới hơn.",
    solutionCode: "class DGIM:\n    def __init__(self, N):\n        self.N = N\n        self.buckets = []  # [(size, ts)] cũ -> mới\n    def update(self, bit, t):\n        self.buckets = [b for b in self.buckets if t - b[1] < self.N]\n        if bit == 1:\n            self.buckets.append((1, t))\n            i = len(self.buckets) - 1\n            while i >= 2 and self.buckets[i][0] == self.buckets[i-1][0] == self.buckets[i-2][0]:\n                merged = (self.buckets[i-2][0] * 2, self.buckets[i-1][1])\n                self.buckets[i-2:i] = [merged]\n                i -= 1\n    def query(self, k, t_now):\n        hit = [b for b in self.buckets if b[1] >= t_now - k + 1]\n        if not hit: return 0\n        return sum(b[0] for b in hit[1:]) + hit[0][0] / 2\n\nstream = [1,0,1,1,0,1,1,1,0,1,1,0,0,1,1,1,1,0,1,0]\nd = DGIM(N=16)\nfor t, b in enumerate(stream): d.update(b, t)\nprint('DGIM est last 10:', d.query(10, len(stream)-1), 'exact:', sum(stream[-10:]))",
    edgeCases: ["Truy vấn khi không có bucket nào trong cửa sổ trả 0.", "Luôn xóa bucket hết hạn trước khi thêm bucket mới."]
  });

  var F = [
    ["Công thức", "Jaccard?", "$J(A,B)=|A\\cap B|/|A\\cup B|$."],
    ["Khái niệm", "Tính chất cốt lõi của MinHash?", "$P[h(A)=h(B)]=J(A,B)$."],
    ["Khái niệm", "Ý tưởng của LSH banding?", "Chia chữ ký thành $b$ band $r$ hàng; hai tài liệu là ứng viên nếu trùng ít nhất một band."],
    ["Công thức", "Ngưỡng xấp xỉ của LSH?", "$t\\approx(1/b)^{1/r}$."],
    ["Khái niệm", "Combiner dùng khi nào?", "Hàm reduce kết hợp và giao hoán; giảm dữ liệu qua mạng."],
    ["Khái niệm", "Dead end vs spider trap?", "Dead end làm rò rỉ xác suất; spider trap hút hết xác suất; cả hai xử lý bằng taxation/teleport."],
    ["Thuật toán", "HITS gồm gì?", "Hub và authority, $h=\\lambda La$, $a=\\mu L^\\top h$."],
    ["Thuật toán", "Quy tắc DGIM?", "Bucket cỡ $2^k$, tối đa 2 mỗi cỡ; ước lượng = tổng trừ nửa bucket cũ nhất."],
    ["Công thức", "Lift?", "$\\text{conf}(A\\to B)/P(B)$; >1 tương quan dương."],
    ["So sánh", "SON vs Toivonen?", "SON: chia khối, 2 lượt, chắc chắn đủ. Toivonen: lấy mẫu + negative border, có thể phải làm lại."],
    ["Khái niệm", "BFR giả định gì?", "Cụm có dạng chuẩn, các chiều độc lập, trục song song trục tọa độ."],
    ["Khái niệm", "Cold start?", "Người dùng/item mới chưa có đánh giá."],
    ["Công thức", "Laplacian đồ thị?", "$L=D-A$."],
    ["Thuật toán", "SimRank là gì?", "Hai nút tương tự nếu được trỏ tới bởi các nút tương tự."],
    ["Công thức", "RMSE của UV-decomposition?", "$\\sqrt{\\text{trung bình bình phương sai số trên các ô đã biết}}$."]
  ];
  F.forEach(function (c, i) { S.flashcards.push({ id: "xf-" + (i + 1), category: c[0], front: c[1], back: c[2] }); });
})();
