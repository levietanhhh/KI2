window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["ir"] = {
  "id": "ir",
  "code": "INT14158",
  "name": "Truy xuất thông tin",
  "shortName": "Truy xuất TT",
  "englishName": "Information Retrieval",
  "instructor": "ThS. Phạm Đức Cường (cuongpd@ptit.edu.vn) — PTIT",
  "accent": "#e11d48",
  "accentSoft": "rgba(225, 29, 72, 0.10)",
  "icon": "search",
  "folderPath": "../Truy xuất thông tin",
  "description": "Thiết kế và lập trình hệ thống tìm kiếm văn bản quy mô lớn: chỉ mục đảo & vị trí, xây dựng chỉ mục ngoài bộ nhớ/phân tán/động (BSBI, SPIMI, MapReduce, Logarithmic Merge), nén chỉ mục (Gamma, Variable Byte, Simple-9), truy vấn wildcard & sửa lỗi chính tả Noisy Channel, mô hình không gian vector TF-IDF/Cosine, đánh giá MAP/NDCG/MRR và cải thiện kết quả Rocchio/Query Expansion.",
  "sourceFiles": [
    { "label": "Giới thiệu môn học (Introduction.pdf)", "path": "../Truy xuất thông tin/Introduction.pdf", "type": "pdf" },
    { "label": "Chương I: Khái niệm cơ bản (Chapter_I.pdf)", "path": "../Truy xuất thông tin/Chapter_I.pdf", "type": "pdf" },
    { "label": "Chương II: Xây dựng chỉ mục đảo cơ bản (Chapter_II.pdf)", "path": "../Truy xuất thông tin/Chapter_II.pdf", "type": "pdf" },
    { "label": "Chương III: Nén chỉ mục (Chapter_III.pdf)", "path": "../Truy xuất thông tin/Chapter_III.pdf", "type": "pdf" },
    { "label": "Chương IV: Truy vấn ký tự đại diện & Sửa lỗi chính tả (Chapter_IV.pdf)", "path": "../Truy xuất thông tin/Chapter_IV.pdf", "type": "pdf" },
    { "label": "Chương V: Chấm điểm, trọng số thuật ngữ & VSM (Chapter_V.pdf)", "path": "../Truy xuất thông tin/Chapter_V.pdf", "type": "pdf" },
    { "label": "Chương VI: Đánh giá (Chapter_VI.pdf)", "path": "../Truy xuất thông tin/Chapter_VI.pdf", "type": "pdf" },
    { "label": "Chương VII: Cải thiện kết quả (Chapter_VII.pdf)", "path": "../Truy xuất thông tin/Chapter_VII.pdf", "type": "pdf" }
  ],
  "examProfile": {
    "assessmentBreakdown": [
      {
        "component": "Điểm chuyên cần",
        "weight": "10%",
        "note": "Cá nhân. Mặc định 9 điểm; nghỉ học -1đ; đi muộn hoặc gây ảnh hưởng -0.5đ; phát biểu +1đ/lần. Nếu điểm chuyên cần > 10 sẽ được chia tỉ lệ tương ứng và cộng vào các đầu điểm khác."
      },
      {
        "component": "Kiểm tra giữa kỳ",
        "weight": "10%",
        "note": "Cá nhân. Hình thức thi: CODE. Thời gian thi: tuần trước khi báo cáo Dự án nhóm."
      },
      {
        "component": "Dự án nhóm",
        "weight": "10%",
        "note": "Nhóm 1–3 sinh viên. Bắt buộc chuẩn bị: Slide trình bày + Báo cáo (có phân chia nhiệm vụ) + Sản phẩm Demo. Đánh giá theo: kỹ năng trình bày, độ phức tạp sản phẩm, kết quả đạt được. Mỗi thành viên PHẢI làm ít nhất 1 chức năng sử dụng kỹ thuật IR."
      },
      {
        "component": "Kiểm tra cuối kỳ",
        "weight": "70%",
        "note": "Cá nhân. Hình thức thi: CODE trực tiếp trên hệ thống chấm tự động https://aichallenge.ptit.edu.vn/."
      }
    ],
    "finalExamFormat": "Thi lập trình (Code) cá nhân trên hệ thống chấm tự động — chiếm 70% điểm tổng kết (Kiểm tra giữa kỳ 10% cũng thi Code)",
    "duration": "Theo lịch thi phòng máy của Học viện (chú ý thông báo trên nhóm lớp & lớp trưởng)",
    "examPlatform": "https://aichallenge.ptit.edu.vn/",
    "structure": "Lập tài khoản trên https://aichallenge.ptit.edu.vn/ với tên đăng nhập là mã sinh viên viết thường. Đề thi Code (chiếm tổng cộng 80% điểm: 10% giữa kỳ + 70% cuối kỳ) kiểm tra trực tiếp khả năng cài đặt chuẩn xác các thuật toán cốt lõi trong 7 chương: Chỉ mục đảo & Giao/Gộp Boolean/Positional, BSBI/SPIMI/Logarithmic Merge, Nén Gamma & Variable Byte, Permuterm/k-gram & Damerau-Levenshtein/Noisy Channel, TF-IDF (lnc.ltc) & Cosine Top-K, Các độ đo đánh giá (P/R/F1/P@K/AP/MAP/MRR/DCG/NDCG), và Rocchio/Query Expansion.",
    "keyRules": [
      "Tài khoản thi trên https://aichallenge.ptit.edu.vn/ BẮT BUỘC đặt tên đăng nhập là mã sinh viên viết thường.",
      "KHÔNG gian lận, copy bài nhau: vi phạm nhận 0 điểm cho TẤT CẢ các bài liên quan.",
      "KHÔNG xin điểm, KHÔNG nộp bài trễ deadline, KHÔNG phát tán đề kiểm tra cho lớp khác: vi phạm bị CHIA ĐÔI TẤT CẢ các đầu điểm thành phần!",
      "Dự án nhóm (1–3 SV): mỗi thành viên bắt buộc phụ trách tối thiểu 1 chức năng có áp dụng kỹ thuật Truy xuất thông tin (và ghi rõ phân công trong báo cáo).",
      "Phát biểu tích cực trên lớp là nguồn cộng điểm cực lời (+1đ chuyên cần/lần, phần vượt 10đ được quy đổi cộng sang các đầu điểm khác)."
    ],
    "studyStrategy": [
      "Ưu tiên số 1 (80% tổng điểm là thi Code): Luyện gõ thành thạo không cần thư viện ngoài (chỉ dùng Python 3 chuẩn: sys, math, heapq, collections, re) cho toàn bộ 10 dạng bài thuật toán cốt lõi.",
      "Tránh bẫy WA trên Judge: Kiểm tra kỹ cơ số log (log10 cho TF-IDF, log2 cho Gamma/DCG), quy ước MSB=1 ở byte cuối cho Variable Byte, làm tròn dấu phẩy động (:.4f / :.6f), chia cho 0 khi vector chuẩn 0 hoặc truy vấn rỗng, và quy tắc tie-breaking (thường sort điểm giảm dần, docID tăng dần).",
      "Tránh bẫy TLE trên tập test lớn: Dùng giao 2 con trỏ O(x+y) thay vì lồng vòng lặp O(x*y), dùng TAAT + heapq.nlargest thay vì sort toàn bộ N tài liệu, tối ưu thứ tự AND từ postings ngắn nhất trước.",
      "Bảo vệ Dự án nhóm ăn điểm tối đa: Chuẩn bị kỹ pipeline kiến trúc, tập truy vấn benchmark tự gán nhãn để báo cáo số liệu MAP/NDCG/MRR định lượng thay vì chỉ demo cảm tính."
    ]
  },
  "theoryChapters": [
    {
      "id": "ch1",
      "number": "Chương I",
      "title": "Khái niệm cơ bản",
      "sourceFile": "../Truy xuất thông tin/Chapter_I.pdf",
      "sourceLabel": "Chapter_I.pdf",
      "overview": "Xây dựng nền tảng của Truy xuất thông tin (IR): mô hình tìm kiếm cổ điển, ma trận hiện diện, cấu trúc Chỉ mục ngược (Inverted Index), thuật toán giao Boolean O(x+y), tối ưu hóa thứ tự truy vấn và xử lý truy vấn cụm từ/độ gần bằng Biword & Chỉ mục vị trí (Positional Index).",
      "keyPoints": [
        {
          "id": "ch1-1",
          "title": "1.1 Tổng quan IR & Mô hình tìm kiếm cổ điển",
          "blocks": [
            {
              "type": "definition",
              "term": "Truy xuất thông tin (Information Retrieval — IR)",
              "content": "Là việc tìm kiếm các **tài liệu phi cấu trúc** (thường là văn bản) thỏa mãn một **nhu cầu thông tin (information need)** từ các **bộ sưu tập lớn** (collection) lưu trữ trên máy tính. Ví dụ: tìm kiếm Web, tìm kiếm Email, tìm kiếm trên máy cá nhân, cơ sở tri thức doanh nghiệp, tìm kiếm pháp lý (WestLaw)."
            },
            {
              "type": "diagram",
              "title": "Mô hình tìm kiếm cổ điển (Classic Search Model)",
              "content": "[User Task: Đuổi chuột nhân đạo]\n       |\n       v\n[Info Need: Thông tin bẫy chuột không giết]\n       |  (dễ phát sinh Misconception / Misformulation)\n       v\n[Query: 'how trap mice alive'] ---> [Search Engine] <--- [Collection (tĩnh)]\n                                           |\n                                           v\n                                       [Results] ---> [Query Refinement (vòng lặp)]"
            },
            {
              "type": "bullets",
              "title": "Hai thước đo cơ bản của kết quả truy xuất",
              "items": [
                "**Độ chính xác (Precision)**: Tỷ lệ các tài liệu được truy xuất thực sự liên quan đến nhu cầu thông tin của người dùng.",
                "**Độ bao phủ (Recall)**: Tỷ lệ các tài liệu liên quan có trong toàn bộ bộ sưu tập đã được truy xuất ra.",
                "**Dữ liệu phi cấu trúc vs có cấu trúc**: Từ giữa thập niên 90 đến nay, thể tích dữ liệu phi cấu trúc (văn bản, web, email) tăng vượt trội so với dữ liệu có cấu trúc (CSDL quan hệ), tạo nên thị trường khổng lồ cho các công cụ tìm kiếm."
              ]
            }
          ]
        },
        {
          "id": "ch1-2",
          "title": "1.2 Ma trận hiện diện & Chỉ mục ngược (Inverted Index)",
          "blocks": [
            {
              "type": "text",
              "content": "Quét tuyến tính (như lệnh `grep`) trên bộ sưu tập lớn là **không khả thi** vì: chậm với dữ liệu lớn, khó xử lý phép `NOT`, không hỗ trợ truy vấn độ gần (như `Romans` gần `countrymen`), và không hỗ trợ xếp hạng."
            },
            {
              "type": "bullets",
              "title": "Tại sao Ma trận hiện diện (Term-Document Incidence Matrix) thất bại ở quy mô lớn?",
              "items": [
                "Mỗi thuật ngữ là một vector nhị phân `0/1` độ dài $N$; truy vấn `Brutus AND Caesar AND NOT Calpurnia` thực hiện bằng phép **bitwise AND** (`110100 AND 110111 AND 101111 = 100100`).",
                "**Bài toán thực tế**: Với $N = 10^6$ tài liệu (mỗi tài liệu 1.000 từ, ~6 bytes/từ = 6GB) và $M = 500\\text{K}$ thuật ngữ phân biệt, ma trận có $5 \\times 10^{11}$ ô (nửa nghìn tỷ bit), nhưng **cực kỳ thưa (sparse)** — tối đa $10^9$ số `1` (99.8% là số `0`).",
                "**Giải pháp**: Chỉ ghi lại các vị trí mang giá trị `1` $\\Rightarrow$ **Chỉ mục ngược (Inverted Index)**."
              ]
            },
            {
              "type": "definition",
              "term": "Chỉ mục ngược (Inverted Index)",
              "content": "Gồm hai thành phần: (1) **Từ điển (Dictionary / Lexicon)** lưu danh sách thuật ngữ đã sắp xếp kèm **tần suất tài liệu (`docFreq`)** và con trỏ; (2) **Danh sách Postings (Postings List)** ứng với mỗi thuật ngữ $t$, lưu danh sách các `docID` chứa $t$ được **sắp xếp tăng dần theo `docID`**. Trên đĩa thường lưu postings liên tục; trong RAM dùng mảng động hoặc danh sách liên kết."
            },
            {
              "type": "diagram",
              "title": "Quy trình 4 bước xây dựng Chỉ mục ngược",
              "content": "Documents --> [1. Tokenizer] --> Token stream\n          --> [2. Linguistic Modules: Normalization, Stemming, Stop words]\n          --> [3. Tạo cặp (term, docID) & Sắp xếp theo (term, docID)]\n          --> [4. Gộp cặp trùng (term, docID), tách Dictionary + docFreq & Postings]"
            },
            {
              "type": "bullets",
              "title": "4 bước xử lý ngôn ngữ ban đầu",
              "items": [
                "**Tokenization (Tách từ)**: Cắt chuỗi ký tự thành token (xử lý `John's`, `state-of-the-art`).",
                "**Normalization (Chuẩn hóa)**: Đưa văn bản & truy vấn về cùng dạng (`U.S.A.` và `USA`).",
                "**Stemming (Rút gọn từ)**: Đưa các biến thể về cùng gốc từ (`authorize`, `authorization`).",
                "**Stop words (Từ dừng)**: Có thể loại bỏ từ xuất hiện quá dày (`the`, `a`, `to`, `of`) — hoặc giữ lại khi cần tìm cụm từ."
              ]
            }
          ]
        },
        {
          "id": "ch1-3",
          "title": "1.3 Mô hình Boolean, Thuật toán Giao O(x+y) & Tối ưu truy vấn",
          "blocks": [
            {
              "type": "definition",
              "term": "Mô hình truy xuất Boolean (Exact Match)",
              "content": "Truy vấn là biểu thức logic dùng `AND`, `OR`, `NOT`. Mỗi tài liệu là tập hợp các từ; kết quả là **khớp chính xác** (thỏa mãn hoặc không, không xếp hạng). Phổ biến suốt 3 thập kỷ trong tìm kiếm pháp lý (**WestLaw** dùng toán tử `/k`, `/S`, `/p`, và lưu ý dấu cách trong WestLaw là `OR`!), Email, thư viện, macOS Spotlight."
            },
            {
              "type": "code",
              "language": "python",
              "title": "Thuật toán INTERSECT(p1, p2) — Hai con trỏ tuyến tính O(x + y)",
              "code": "def intersect(p1, p2):\n    answer = []\n    i, j = 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            answer.append(p1[i])\n            i += 1\n            j += 1\n        elif p1[i] < p2[j]:\n            i += 1\n        else:\n            j += 1\n    return answer"
            },
            {
              "type": "callout",
              "variant": "exam",
              "title": "Tối ưu thứ tự thực thi truy vấn Boolean (Lý do lưu docFreq trong Từ điển!)",
              "content": "1) **Truy vấn hội $t_1 \\text{ AND } t_2 \\text{ AND } \\dots \\text{ AND } t_n$**: Sắp xếp các thuật ngữ theo **`df` tăng dần** (xử lý 2 postings ngắn nhất trước để kích thước tập trung gian nhỏ nhất).\n2) **Truy vấn tổng quát dạng hội của các phép tuyển** $(A \\text{ OR } B) \\text{ AND } (C \\text{ OR } D)$: Ước lượng kích thước mỗi cụm `OR` bằng **tổng `df`** của các thuật ngữ trong cụm đó (cận trên), rồi thực thi `AND` theo **thứ tự tăng dần của tổng ước lượng**."
            },
            {
              "type": "table",
              "caption": "So sánh Xử lý Tuần tự vs Tối ưu theo kích thước ước lượng (Slide 33)",
              "headers": ["Tiêu chí", "Tuần tự (theo thứ tự viết)", "Tối ưu (theo kích thước ước lượng)"],
              "rows": [
                ["Kích thước tập trung gian", "Lớn", "Nhỏ"],
                ["Số phép so sánh", "Nhiều", "Ít"],
                ["Bộ nhớ", "Tốn", "Tiết kiệm"],
                ["Khả năng mở rộng", "Kém", "Tốt"]
              ]
            }
          ]
        },
        {
          "id": "ch1-4",
          "title": "1.4 Truy vấn Cụm từ & Độ gần: Biword vs Chỉ mục Vị trí (Positional Index)",
          "blocks": [
            {
              "type": "bullets",
              "title": "Giải pháp 1: Chỉ mục hai từ (Biword Index) & Biword mở rộng",
              "items": [
                "**Biword Index**: Lập chỉ mục mỗi cặp từ liên tiếp thành 1 thuật ngữ trong từ điển (VD: `Friends, Romans, Countrymen` $\\rightarrow$ `friends romans`, `romans countrymen`).",
                "**Cụm dài hơn 2 từ**: Tách thành phép `AND` các biword (VD: `stanford university palo alto` $\\rightarrow$ `stanford university AND university palo AND palo alto`) $\\Rightarrow$ **có thể sinh Dương tính giả (False Positives)** vì không đảm bảo các biword nằm liền kề nhau.",
                "**Biword mở rộng (Extended Biword)**: Gán nhãn từ loại POS (`N` = Danh từ, `X` = Mạo từ/giới từ), lập chỉ mục mẫu `NX*N` (VD: `catcher in the rye` $\\rightarrow$ `N X X N` $\\rightarrow$ lưu `catcher rye`).",
                "**Hạn chế**: Từ điển phình to rất lớn, vẫn có dương tính giả, không hỗ trợ truy vấn độ gần `/k`."
              ]
            },
            {
              "type": "definition",
              "term": "Giải pháp 2 (Chuẩn công nghiệp): Chỉ mục vị trí (Positional Index)",
              "content": "Mỗi mục trong postings list lưu thêm danh sách vị trí xuất hiện của thuật ngữ trong từng tài liệu: `<term, df; doc1: pos1, pos2, ...; doc2: pos1, ...>`. Hỗ trợ chính xác cả **truy vấn cụm từ** (liền kề đúng thứ tự, hiệu vị trí $= 1$) và **truy vấn độ gần** `w1 /k w2` (khoảng cách vị trí $\\le k$ ở cả hai phía)."
            },
            {
              "type": "code",
              "language": "python",
              "title": "Thuật toán POSITIONALINTERSECT(p1, p2, k) — Cửa sổ trượt (Slide 44)",
              "code": "def positional_intersect(p1, p2, k):\n    # p1, p2: list of (docID, [pos1, pos2, ...]) da sap xep tang dan\n    answer = []\n    i, j = 0, 0\n    while i < len(p1) and j < len(p2):\n        d1, pos1 = p1[i]\n        d2, pos2 = p2[j]\n        if d1 == d2:\n            l = []\n            pp1, pp2 = 0, 0\n            while pp1 < len(pos1):\n                while pp2 < len(pos2):\n                    if abs(pos1[pp1] - pos2[pp2]) <= k:\n                        l.append(pos2[pp2])\n                    elif pos2[pp2] > pos1[pp1]:\n                        break\n                    pp2 += 1\n                while l and abs(l[0] - pos1[pp1]) > k:\n                    l.pop(0)\n                for ps in l:\n                    answer.append((d1, pos1[pp1], ps))\n                pp1 += 1\n            i += 1\n            j += 1\n        elif d1 < d2:\n            i += 1\n        else:\n            j += 1\n    return answer"
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Kinh nghiệm về kích thước & Lược đồ kết hợp (Hybrid — Williams et al., 2004)",
              "content": "- **Kích thước chỉ mục vị trí**: Gấp **2–4 lần** chỉ mục thường, chiếm **35–50%** dung lượng văn bản gốc (đối với ngôn ngữ giống tiếng Anh). Kích thước tăng theo độ dài trung bình tài liệu (VD: thuật ngữ tần suất 0.1% cần 1 positional entry trong tài liệu 1.000 từ, nhưng cần 100 entry trong tài liệu 100.000 từ).\n- **Lược đồ kết hợp (Biword + Positional)**: Lưu riêng các cụm từ phổ biến/đắt đỏ (như `Michael Jackson`, `The Who`) dưới dạng biword/phrase index. Kết quả thực nghiệm: thời gian truy vấn giảm còn **1/4** trong khi chỉ tốn thêm **26%** dung lượng lưu trữ so với chỉ mục vị trí thuần."
            }
          ]
        }
      ]
    },
    {
      "id": "ch2",
      "number": "Chương II",
      "title": "Xây dựng chỉ mục đảo cơ bản",
      "sourceFile": "../Truy xuất thông tin/Chapter_II.pdf",
      "sourceLabel": "Chapter_II.pdf",
      "overview": "Mở rộng quy mô lập chỉ mục vượt giới hạn RAM: thống kê bộ dữ liệu Reuters RCV1, ràng buộc phần cứng đĩa/RAM, thuật toán sắp xếp ngoài BSBI, thuật toán một lần trong bộ nhớ SPIMI, lập chỉ mục phân tán MapReduce, lập chỉ mục động với Logarithmic Merge và kiến trúc thời gian thực Earlybird của X (Twitter).",
      "keyPoints": [
        {
          "id": "ch2-1",
          "title": "2.1 Tập Reuters RCV1 & Ràng buộc phần cứng",
          "blocks": [
            {
              "type": "table",
              "caption": "Thống kê tập tin tức Reuters RCV1 (8/1996 – 8/1997) dùng xuyên suốt môn học",
              "headers": ["Ký hiệu", "Thống kê", "Giá trị (xấp xỉ)"],
              "rows": [
                ["$N$", "Số lượng tài liệu", "800.000"],
                ["$L$", "Số token trung bình / tài liệu", "200"],
                ["$M$", "Số thuật ngữ phân biệt (word types)", "400.000"],
                ["—", "Số byte trung bình / token (có dấu cách & dấu câu)", "6 bytes"],
                ["—", "Số byte trung bình / token (không dấu cách & dấu câu)", "4,5 bytes"],
                ["—", "Số byte trung bình / thuật ngữ (word type)", "7,5 bytes"],
                ["$T$", "Số lượng non-positional postings", "100.000.000"]
              ]
            },
            {
              "type": "callout",
              "variant": "tip",
              "title": "Câu hỏi kinh điển trên slide: Vì sao 4,5 byte/token khác 7,5 byte/type?",
              "content": "Các từ ngắn (như `a`, `of`, `in`, `the`, `to`) xuất hiện với tần suất cực cao nên kéo trung bình độ dài theo **token** xuống thấp (~4,5 ký tự). Ngược lại, các từ hiếm/thuật ngữ chuyên ngành dài hơn rất nhiều nhưng mỗi từ chỉ tính 1 lần trong từ điển (**type**), đẩy trung bình lên ~7,5–8 ký tự."
            },
            {
              "type": "table",
              "caption": "Các giả định phần cứng cốt lõi (Slide 10)",
              "headers": ["Ký hiệu", "Thông số phần cứng", "Giá trị"],
              "rows": [
                ["$s$", "Thời gian tìm kiếm trung bình trên đĩa (average seek time)", "$5\\text{ ms} = 5 \\times 10^{-3}\\text{ s}$"],
                ["$b$", "Thời gian truyền cho mỗi byte (transfer time / byte)", "$0{,}02\\ \\mu\\text{s} = 2 \\times 10^{-8}\\text{ s}$"],
                ["—", "Tốc độ xung nhịp CPU", "$10^9\\text{ s}^{-1}$"],
                ["$p$", "Thời gian 1 phép toán mức thấp (compare & swap)", "$0{,}01\\ \\mu\\text{s} = 10^{-8}\\text{ s}$"],
                ["—", "Kích thước khối I/O đĩa (block-based)", "8 KB – 256 KB"]
              ]
            },
            {
              "type": "text",
              "content": "**Kết luận phần cứng**: Đọc 1 khối liên tục lớn nhanh hơn rất nhiều so với nhiều lần seek nhỏ (lúc đầu đọc di chuyển không có dữ liệu nào truyền). Do đó, không thể dùng đĩa như RAM để sắp xếp $T = 100\\text{M}$ cặp `(termID, docID)` 8 byte mà bắt buộc dùng **thuật toán sắp xếp ngoài (External Sorting)**."
            }
          ]
        },
        {
          "id": "ch2-2",
          "title": "2.2 BSBI vs SPIMI & Multi-way Merge",
          "blocks": [
            {
              "type": "table",
              "caption": "So sánh trực diện BSBI và SPIMI",
              "headers": ["Tiêu chí", "BSBI (Blocked Sort-Based Indexing)", "SPIMI (Single-Pass In-Memory Indexing)"],
              "rows": [
                ["Ánh xạ `term -> termID`", "BẮT BUỘC giữ từ điển ánh xạ toàn cục trong RAM xuyên suốt các khối", "**KHÔNG cần** `termID`: dùng trực tiếp chuỗi `term` và tạo **từ điển riêng (hash table)** cho từng khối"],
                ["Cơ chế xây dựng khối", "Thu thập cặp 8-byte `(termID, docID)` $\\rightarrow$ **Sắp xếp trong RAM** ($O(N\\log N)$) $\\rightarrow$ ghi ra đĩa", "**KHÔNG sắp xếp cặp token**: nối thẳng `docID` vào postings list động (nhân đôi kích thước khi đầy); cuối khối mới sắp xếp các `term` trong từ điển"],
                ["Độ phức tạp tạo khối", "$O(T \\log T)$ (tốn chi phí sort cặp token)", "**Tuyến tính $O(T)$** trong khối (nhanh hơn & tiết kiệm RAM hơn)"],
                ["Bước gộp các khối", "Multi-way merge (mở đồng thời các file khối + read/write buffer + **Priority Queue / Min-Heap**)", "Multi-way merge tương tự BSBI (gộp các file khối theo thứ tự từ điển của `term`)"]
              ]
            },
            {
              "type": "code",
              "language": "python",
              "title": "Mô phỏng BSBI vs SPIMI-Invert (Slide 13 & Slide 19)",
              "code": "# SPIMI-Invert cho 1 khoi trong bo nho:\ndef spimi_invert(token_stream, max_tokens_per_block):\n    dictionary = {}  # hash map: term -> list of docIDs\n    count = 0\n    for term, doc_id in token_stream:\n        if term not in dictionary:\n            dictionary[term] = []\n        postings = dictionary[term]\n        # Tranh trung lap docID lien tiep (docID den theo thu tu tang dan)\n        if not postings or postings[-1] != doc_id:\n            postings.append(doc_id)\n        count += 1\n        if count >= max_tokens_per_block:\n            break\n    sorted_terms = sorted(dictionary.keys())\n    return [(t, dictionary[t]) for t in sorted_terms]"
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Gộp nhị phân vs Multi-way Merge",
              "content": "Với 10 khối (mỗi khối 10 triệu bản ghi), gộp nhị phân cần $\\lceil \\log_2 10 \\rceil = 4$ tầng đọc/ghi đĩa. **Multi-way Merge** hiệu quả hơn: mở tất cả file khối cùng lúc, duy trì read buffer cho từng file + write buffer cho đầu ra, dùng **Priority Queue (Min-Heap)** chọn `termID`/`term` nhỏ nhất để gộp postings trong **1 lượt duy nhất**."
            }
          ]
        },
        {
          "id": "ch2-3",
          "title": "2.3 Lập chỉ mục phân tán bằng MapReduce",
          "blocks": [
            {
              "type": "bullets",
              "title": "Bài toán độ tin cậy ở quy mô trung tâm dữ liệu",
              "items": [
                "Google/Bing/Baidu dùng hàng triệu máy phổ thông (ước tính Google ~2,5 triệu server — Gartner 2016) thay vì máy chuyên dụng đắt tiền.",
                "Nếu 1.000 node không chịu lỗi, mỗi node uptime 99,9% $\\Rightarrow$ uptime toàn hệ thống $= 0{,}999^{1000} \\approx 37\\%$ (**63% thời gian có ít nhất 1 node chết**!). Với 1 triệu server, trung bình 1.000 server hỏng mỗi phút."
              ]
            },
            {
              "type": "diagram",
              "title": "Luồng dữ liệu MapReduce xây dựng chỉ mục đảo (Slide 27)",
              "content": "Input Splits --> [Map: Parsers] --> Segment files (j phân vùng: a-f, g-p, q-z)\n                      ^                                         |\n                      | (Master phân công & chịu lỗi)           v\n                      +--------------------------> [Reduce: Inverters] --> Postings (a-f, g-p, q-z)"
            },
            {
              "type": "bullets",
              "title": "Phác đồ MapReduce & Phân vùng chỉ mục",
              "items": [
                "**Map (Parsers)**: `tập tài liệu (split) -> list(term, docID)`, ghi ra $j$ segment files phân theo khoảng chữ cái đầu (VD `a-f`, `g-p`, `q-z`).",
                "**Reduce (Inverters)**: `(term, list(docID)) -> postings list` đã sắp xếp (và tổng hợp tần suất `d1:2, d2:1`).",
                "**Phân vùng theo thuật ngữ (Term-partitioned)** vs **Phân vùng theo tài liệu (Document-partitioned)**: MapReduce sinh ra chỉ mục phân vùng theo term; nhưng hầu hết công cụ tìm kiếm thực tế chuyển sang **phân vùng theo tài liệu** (mỗi máy giữ chỉ mục của một tập con tài liệu) để **cân bằng tải tốt hơn** và xử lý truy vấn song song dễ hơn.",
                "**Xử lý bài tập postings quá lớn (Slide 31)**: Nếu đĩa mỗi máy chỉ 100 GB nhưng postings của từ `the` nặng 200 GB $\\Rightarrow$ **chia nhỏ (shard)** khóa theo cặp `(term, hash(docID) % k)` hoặc phân vùng theo **dải `docID`** (document-partitioned MapReduce) rồi gộp ở mức truy vấn."
              ]
            }
          ]
        },
        {
          "id": "ch2-4",
          "title": "2.4 Lập chỉ mục động, Gộp theo Logarit & Earlybird (X/Twitter)",
          "blocks": [
            {
              "type": "bullets",
              "title": "Cách tiếp cận 1: Chỉ mục chính (Main) + Chỉ mục phụ (Auxiliary)",
              "items": [
                "Tài liệu mới đưa vào **Auxiliary Index** nhỏ trong RAM; tài liệu bị xóa được đánh dấu trong **Invalidation bit-vector** (lọc bỏ khi trả kết quả).",
                "Truy vấn phải tìm trên **cả 2 chỉ mục** và gộp kết quả (chi phí truy vấn $O(1)$ chỉ mục).",
                "**Nhược điểm chí mạng**: Khi Auxiliary đầy (kích thước $n$), phải merge vào Main Index (lưu 1 file lớn duy nhất) $\\Rightarrow$ sau $T$ postings có $T/n$ lần merge, độ phức tạp xây dựng lên tới **$O(T^2 / n)$**."
              ]
            },
            {
              "type": "definition",
              "term": "Cách tiếp cận 2: Gộp theo Logarit (Logarithmic Merge)",
              "content": "Duy trì chỉ mục trong RAM $Z_0$ (tối đa $n$) và dãy chỉ mục trên đĩa $I_0, I_1, I_2, \\dots$ với kích thước gấp đôi liên tiếp ($n, 2n, 4n, 8n, \\dots$). Khi $Z_0$ đầy, nếu chưa có $I_0$ thì ghi thành $I_0$; nếu đã có $I_0$ thì gộp $Z_0$ với $I_0$ thành $Z_1$ rồi tiếp tục dồn lên như **phép cộng nhị phân có nhớ**."
            },
            {
              "type": "formula",
              "title": "Độ phức tạp Logarithmic Merge vs Main+Auxiliary",
              "latex": "\\text{Main+Aux: Xây dựng } O\\!\\left(\\frac{T^2}{n}\\right),\\; \\text{Truy vấn } O(1) \\quad\\Big|\\quad \\text{LogMerge: Xây dựng } O\\!\\left(T \\log\\frac{T}{n}\\right),\\; \\text{Truy vấn } O\\!\\left(\\log\\frac{T}{n}\\right)",
              "legend": [
                "$T$: tổng số postings đã nạp vào hệ thống",
                "$n$: kích thước ngưỡng của chỉ mục trong bộ nhớ $Z_0$",
                "Mỗi posting chỉ bị merge tối đa $O(\\log(T/n))$ lần, nhưng khi tìm kiếm phải hợp kết quả từ tối đa $O(\\log(T/n))$ chỉ mục."
              ]
            },
            {
              "type": "callout",
              "variant": "note",
              "title": "Case Study: Earlybird — Tìm kiếm thời gian thực tại X (Twitter)",
              "content": "- **Yêu cầu**: Độ trễ thấp, thông lượng cao, nạp dữ liệu tức thì, đọc/ghi đồng thời, **tín hiệu thời gian chiếm ưu thế**.\n- **Tổ chức**: Chia thành nhiều **index segments**, mỗi segment chứa tối đa $2^{23}$ tweet. Mỗi posting là 1 word **32-bit** = **24 bit `tweetID`** + **8 bit vị trí trong tweet**.\n- **Cơ chế đọc/ghi**: Tại một thời điểm chỉ có **1 segment cho phép ghi** (nằm hoàn toàn trong RAM, append trực tiếp cuối postings list, duyệt **ngược** để ưu tiên tweet mới). Các segment cũ chuyển sang chế độ **chỉ đọc (read-only)** được tối ưu hóa theo thứ tự thời gian ngược."
            }
          ]
        }
      ]
    },
    {
      "id": "ch3",
      "number": "Chương III",
      "title": "Nén chỉ mục",
      "sourceFile": "../Truy xuất thông tin/Chapter_III.pdf",
      "sourceLabel": "Chapter_III.pdf",
      "overview": "Giảm kích thước chỉ mục đảo xuống ~4% bộ sưu tập (~10–15% văn bản thuần) để giữ Từ điển và nhiều Postings trong RAM: quy luật thống kê Heaps & Zipf, nén Từ điển (String, Blocking, Front-coding) và nén Postings (Gap encoding, Unary, Elias Gamma, Variable Byte, Group VarInt, Simple-9).",
      "keyPoints": [
        {
          "id": "ch3-1",
          "title": "3.1 Lý do nén, Mất thông tin vs Không mất thông tin & Ảnh hưởng tiền xử lý",
          "blocks": [
            {
              "type": "bullets",
              "title": "Tại sao nén giúp hệ thống IR NHANH HƠN?",
              "items": [
                "Tiết kiệm dung lượng đĩa và giữ **toàn bộ Từ điển** (cùng một phần lớn postings) trong bộ nhớ chính (RAM).",
                "**Tăng tốc truyền đĩa $\\rightarrow$ RAM**: Tổ hợp `[đọc dữ liệu nén từ đĩa + giải nén bằng CPU]` thường **nhanh hơn** `[đọc dữ liệu chưa nén từ đĩa]` do CPU nhanh hơn I/O đĩa hàng nghìn lần.",
                "**Nén không mất thông tin (Lossless)** là chủ đạo trong IR; các bước tiền xử lý (bỏ số, case folding, bỏ stop words, stemming) được coi là **nén mất thông tin (Lossy)**."
              ]
            },
            {
              "type": "table",
              "caption": "Ảnh hưởng của tiền xử lý trên tập RCV1 (Slide 6 — Cực hay hỏi lý thuyết!)",
              "headers": ["Bước tiền xử lý", "Dictionary (K)", "Δ% Dict", "Non-pos Postings (K)", "Δ% Non-pos", "Positional Postings (K)", "Δ% Pos"],
              "rows": [
                ["Unfiltered", "484", "—", "109.971", "—", "197.879", "—"],
                ["No numbers", "474", "-2%", "100.680", "-8%", "179.158", "-9%"],
                ["Case folding", "392", "-17%", "96.969", "-3%", "179.158", "**0%**"],
                ["30 stopwords", "391", "**-0%**", "83.390", "-14%", "121.858", "-31%"],
                ["150 stopwords", "391", "**-0%**", "67.002", "-30%", "94.517", "-47%"],
                ["Stemming", "322", "-17%", "63.812", "-4%", "94.517", "**0%**"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam",
              "title": "Giải thích các ô Δ = 0% (Câu hỏi trực tiếp trên Slide 6)",
              "content": "1) **Case folding & Stemming làm giảm mạnh Dictionary (-17%), nhưng Δ Positional Postings = 0%**: Vì khi gộp `Apple`/`apple` hay `cat`/`cats` thành 1 term, **mỗi lần xuất hiện trong văn bản vẫn giữ nguyên 1 vị trí riêng biệt** nên tổng số positional entries không hề giảm!\n2) **Loại bỏ 30/150 stopwords làm Δ Dictionary ≈ 0%, nhưng giảm tới -31% / -47% Positional Postings**: Vì 150 từ chỉ là hạt muối trong 392.000 từ của từ điển (~0.04%), nhưng chúng lại chiếm gần một nửa tổng số token trong toàn bộ văn bản (theo định luật Zipf)!"
            }
          ]
        },
        {
          "id": "ch3-2",
          "title": "3.2 Quy luật thống kê: Định luật Heaps & Định luật Zipf",
          "blocks": [
            {
              "type": "formula",
              "title": "Định luật Heaps (Heaps' Law — Tăng trưởng kích thước từ vựng)",
              "latex": "M = k T^{b} \\iff \\log_{10} M = b \\log_{10} T + \\log_{10} k",
              "legend": [
                "$M$: kích thước từ vựng (số term phân biệt) khi đã quét $T$ token.",
                "Trên RCV1: $\\log_{10} M = 0{,}49 \\log_{10} T + 1{,}64 \\Rightarrow k = 10^{1{,}64} \\approx 44,\\; b = 0{,}49$.",
                "Ý nghĩa: Kích thước từ vựng **không có cận trên** — tiếp tục tăng theo hàm mũ khi bộ sưu tập lớn dần (đặc biệt với lỗi chính tả và Unicode)."
              ]
            },
            {
              "type": "formula",
              "title": "Định luật Zipf (Zipf's Law — Phân phối tần suất thuật ngữ)",
              "latex": "\\text{cf}_i \\propto \\frac{1}{i} \\iff \\text{cf}_i = \\frac{K}{i} \\iff \\log \\text{cf}_i = \\log K - \\log i",
              "legend": [
                "$\\text{cf}_i$: collection frequency (số lần xuất hiện trong toàn bộ sưu tập) của thuật ngữ phổ biến thứ $i$.",
                "Hệ quả: Nếu từ phổ biến nhất (`the`) xuất hiện $\\text{cf}_1$ lần thì từ thứ 2 (`of`) xuất hiện $\\approx \\text{cf}_1/2$, từ thứ 3 (`and`) xuất hiện $\\approx \\text{cf}_1/3$. Trên hệ trục log-log là một đường thẳng có hệ số góc $-1$."
              ]
            }
          ]
        },
        {
          "id": "ch3-3",
          "title": "3.3 Nén Từ điển (String, Blocking & Front-coding)",
          "blocks": [
            {
              "type": "table",
              "caption": "Tiến hóa nén Từ điển trên Reuters RCV1 (M = 400.000 terms)",
              "headers": ["Kỹ thuật", "Cơ chế lưu trữ", "Dung lượng (RCV1)", "Đánh đổi"],
              "rows": [
                ["Mảng độ rộng cố định (Ngây thơ)", "20B term + 4B freq + 4B postings ptr = **28B/term**", "**11,2 MB**", "Lãng phí byte với từ ngắn, vẫn tràn với từ > 20 ký tự"],
                ["Từ điển dạng chuỗi (Dictionary-as-a-string)", "Nối tất cả term thành 1 chuỗi dài (~8B/term = 3,2MB) + 3B term ptr ($\\lceil \\log_2 3{,}2\\text{M} \\rceil = 22\\text{ bit}$) + 4B freq + 4B postings ptr = **19B/term**", "**7,6 MB**", "Tiết kiệm 60% phần lưu chuỗi (11B thay vì 20B/term)"],
                ["Phân khối (Blocking, $k=4$)", "Chỉ lưu **1 con trỏ 3B cho mỗi khối $k$ từ** + thêm **1B độ dài** trước mỗi từ trong chuỗi. Mỗi khối 4 từ tốn $3+4=7\\text{B}$ thay vì $3\\times 4=12\\text{B}$ (tiết kiệm 5B/khối = 0,5MB)", "**7,1 MB**", "Tìm nhị phân đến khối rồi duyệt tuyến tính trong khối: số so sánh trung bình tăng nhẹ từ **2,6 $\\rightarrow$ 3,0** ($k=4$)"],
                ["Phân khối + Mã hóa tiền tố (Front-coding)", "Các từ đã sắp xếp chung tiền tố dài: lưu tiền tố chung 1 lần ở đầu khối, $k-1$ từ sau chỉ lưu phần hậu tố khác biệt (VD: `8automat*a1->e2->ic3->ion`)", "**5,9 MB**", "Tối ưu nhất cho từ điển trong RAM"]
              ]
            }
          ]
        },
        {
          "id": "ch3-4",
          "title": "3.4 Nén Postings: Gap, Unary, Gamma, Variable Byte, Group VarInt & Simple-9",
          "blocks": [
            {
              "type": "bullets",
              "title": "Ý tưởng gốc: Mã hóa khoảng cách (Gap Encoding)",
              "items": [
                "Postings list sắp xếp tăng dần theo `docID` $\\Rightarrow$ lưu **khoảng cách (gap)** $g_1 = d_1,\\; g_i = d_i - d_{i-1}$ thay vì `docID` tuyệt đối (VD: `33, 47, 154, 159, 202` $\\rightarrow$ `33, 14, 107, 5, 43`).",
                "**Hai thế lực đối nghịch**: Từ hiếm (`arachnocentric`) có gap lớn (~20 bit); từ phổ biến (`the`) có gap rất nhỏ (thường = 1, chỉ cần ~1 bit). Mục tiêu: mã hóa gap $G$ tốn xấp xỉ $\\log_2 G$ bit bằng **mã độ dài biến đổi (variable-length code)** có tính **giải mã tiền tố duy nhất (uniquely prefix-decodable)**."
              ]
            },
            {
              "type": "formula",
              "title": "Mã Unary & Mã Elias Gamma",
              "latex": "\\text{Unary}(n) = \\underbrace{11\\dots 1}_{n}\\,0 \\qquad\\Big|\\qquad \\text{Gamma}(G) = \\text{Unary}(\\lfloor \\log_2 G \\rfloor) \\;\\Vert\\; \\text{offset}(G),\\quad \\text{Độ dài} = 2\\lfloor \\log_2 G \\rfloor + 1 \\text{ bit}",
              "legend": [
                "`offset(G)`: biểu diễn nhị phân của $G$ nhưng **bỏ bit `1` đầu tiên (MSB)** (độ dài $\\lfloor \\log_2 G \\rfloor$ bit).",
                "`length`: mã hóa Unary độ dài của `offset` (tốn $\\lfloor \\log_2 G \\rfloor + 1$ bit).",
                "Ví dụ $G = 13 = (1101)_2 \\Rightarrow \\text{offset} = 101$ (dài 3), $\\text{length} = \\text{Unary}(3) = 1110 \\Rightarrow \\text{Gamma}(13) = 1110101$ (7 bit). Mọi mã Gamma đều có **số bit lẻ**, không tham số, trong phạm vi 2x tối ưu lý tưởng, nhưng chậm trên CPU do thao tác lệch ranh giới byte/word."
              ]
            },
            {
              "type": "definition",
              "term": "Mã Variable Byte (VB) — Chuẩn căn chỉnh theo byte của IIR (Slide 37–38)",
              "content": "Mỗi byte gồm **1 bit cao nhất (MSB) làm bit tiếp tục `c`** và **7 bit thấp chứa dữ liệu** (chia liên tiếp $G$ theo cơ số 128). **QUY ƯỚC QUAN TRỌNG CỦA MÔN HỌC**: Byte **cuối cùng** của một số đặt **`c = 1`** (cộng `128` hay `| 0x80`); tất cả các byte đứng trước đặt **`c = 0`**. Nhờ đó chuỗi byte có tính giải mã tiền tố duy nhất. Ví dụ: `824` $= 6\\times 128 + 56 \\rightarrow$ `00000110 10111000`; `5` $\\rightarrow$ `10000101`."
            },
            {
              "type": "table",
              "caption": "Tổng kết các phương pháp nén Postings trên RCV1 (Slide 39 & 43)",
              "headers": ["Phương pháp", "Kích thước RCV1", "Tốc độ giải mã", "Cơ chế & Đặc điểm nổi bật"],
              "rows": [
                ["Số nguyên 32-bit", "400 MB", "Rất nhanh", "Lãng phí bộ nhớ (20-bit chưa nén vẫn tốn 250 MB)"],
                ["Mã Elias Gamma", "**101 MB**", "Chậm", "Nén tốt nhất (cấp bit), luôn số bit lẻ, nhưng vượt ranh giới byte/word nên CPU giải mã chậm"],
                ["Mã Variable Byte (VB)", "116 MB", "Nhanh", "Căn chỉnh 8-bit, dễ cài đặt, rất phổ biến; gap nhỏ như 5 vẫn tốn nguyên 1 byte"],
                ["Group VarInt (Google)", "~115 MB", "**Cực nhanh**", "Nén nhóm **4 số nguyên** trong **5–17 byte**: byte đầu chứa 4 trường 2-bit $(L_1, L_2, L_3, L_4) \\in \\{1,2,3,4\\}$ chỉ số byte của 4 số; giải mã qua bảng tra cứu, giảm rẽ nhánh CPU, nhanh gấp 2x VB"],
                ["Simple-9 / Simple-16", "~110 MB", "Rất nhanh", "Đóng gói tối đa số nguyên vào 1 word **32-bit**: **4 bit layout** (9 cách chia 28 bit: `28x1`, `14x2`, `9x3`, `7x4`, `5x5`, `4x7`, `3x9`, `2x14`, `1x28`) + **28 bit dữ liệu**. Simple-16 thêm các cấu hình không đồng nhất"]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "ch4",
      "number": "Chương IV",
      "title": "Truy vấn ký tự đại diện và sửa lỗi chính tả",
      "sourceFile": "../Truy xuất thông tin/Chapter_IV.pdf",
      "sourceLabel": "Chapter_IV.pdf",
      "overview": "Xử lý truy vấn không khớp chính xác ở mức từ vựng: hỗ trợ ký tự đại diện `*` bằng B-tree, Permuterm Index và Character k-gram Index; phát hiện và sửa lỗi chính tả Non-word & Real-word bằng khoảng cách Damerau–Levenshtein, Mô hình kênh nhiễu (Noisy Channel), Ma trận nhầm lẫn và Mô hình ngôn ngữ Bigram có nội suy.",
      "keyPoints": [
        {
          "id": "ch4-1",
          "title": "4.1 Truy vấn Ký tự đại diện (*): B-tree, Permuterm & k-gram Index",
          "blocks": [
            {
              "type": "bullets",
              "title": "B-tree thường & B-tree đảo ngược",
              "items": [
                "**Trailing wildcard (`mon*`)**: Dùng B-tree tra khoảng `mon <= w < moo`.",
                "**Leading wildcard (`*mon`)**: Duy trì thêm 1 B-tree lưu các thuật ngữ **viết ngược**, tra khoảng `nom <= w < non`.",
                "**Wildcard ở giữa (`co*tion`)**: Tra `co*` ở B-tree xuôi $\\cap$ `*tion` ở B-tree ngược $\\rightarrow$ tốn kém phép giao $\\Rightarrow$ sinh ra **Permuterm Index**."
              ]
            },
            {
              "type": "definition",
              "term": "Permuterm Index (Chỉ mục hoán vị vòng)",
              "content": "Thêm ký hiệu đánh dấu ranh giới từ `$` vào cuối mỗi từ trong từ điển, tạo **mọi phép xoay vòng** rồi đưa vào B-tree (VD: `hello` $\\rightarrow$ `hello$`, `ello$h`, `llo$he`, `lo$hel`, `o$hell`, `$hello`). Kích thước từ điển tăng khoảng **4 lần**, nhưng biến mọi truy vấn 1 dấu `*` thành tra cứu tiền tố!"
            },
            {
              "type": "table",
              "caption": "Bảng quy tắc tra cứu trong Permuterm Index (Slide 7 — BẮT BUỘC THUỘC!)",
              "headers": ["Dạng truy vấn", "Chuỗi tra cứu (đưa `*` về cuối)", "Ví dụ"],
              "rows": [
                ["`X`", "Tra `X$`", "`hello` $\\rightarrow$ `hello$`"],
                ["`X*`", "Tra `$X*`", "`hel*` $\\rightarrow$ `$hel*`"],
                ["`*X`", "Tra `X$*`", "`*llo` $\\rightarrow$ `llo$*`"],
                ["`*X*`", "Tra `X*`", "`*ell*` $\\rightarrow$ `ell*`"],
                ["`X*Y`", "Tra `Y$X*`", "`h*lo` $\\rightarrow$ `lo$h*`"],
                ["`X*Y*Z` (nhiều `*`)", "Tra `Z$X*` (tức `X*Z`) rồi **lọc hậu kỳ** chứa `Y`", "`h*a*o` $\\rightarrow$ tra `o$h*`, lọc bỏ `hello`, giữ `halo`"]
              ]
            },
            {
              "type": "bullets",
              "title": "Chỉ mục Character k-gram (Bigram Index)",
              "items": [
                "Liệt kê mọi $k$-gram ký tự có biên `$` (VD: `month` $\\rightarrow$ `$m, mo, on, nt, th, h$`) và xây chỉ mục ngược thứ hai: `k-gram -> danh sách terms`.",
                "Chuyển wildcard thành phép `AND` các k-gram (VD: `mon*` $\\rightarrow$ `$m AND mo AND on`).",
                "**Bắt buộc hậu lọc (Post-filtering)**: Vì `moon` cũng chứa `$m, mo, on` nên phải kiểm tra lại bằng mẫu wildcard ban đầu trước khi tra postings tài liệu. **Ưu điểm**: nhanh và tiết kiệm bộ nhớ hơn Permuterm Index."
              ]
            }
          ]
        },
        {
          "id": "ch4-2",
          "title": "4.2 Phân loại lỗi chính tả & Khoảng cách Damerau–Levenshtein",
          "blocks": [
            {
              "type": "bullets",
              "title": "Non-word vs Real-word Errors",
              "items": [
                "**Tỷ lệ lỗi**: ~1–20% tùy ứng dụng (tới **26%** trên truy vấn Web — Wang et al., 2003).",
                "**Lỗi không phải từ hợp lệ (Non-word)**: Từ không có trong từ điển (VD: `graffe -> giraffe`). Thường sửa độc lập ngữ cảnh (hoặc kết hợp ngữ cảnh).",
                "**Lỗi từ hợp lệ (Real-word)**: Chiếm **25–40%** tổng số lỗi (Kukich, 1992), gồm lỗi đánh máy (`three -> there`, `form -> from`) và lỗi đồng âm (`piece -> peace`, `your -> you're`). **BẮT BUỘC phụ thuộc ngữ cảnh**."
              ]
            },
            {
              "type": "definition",
              "term": "Khoảng cách chỉnh sửa Damerau–Levenshtein",
              "content": "Số phép chỉnh sửa tối thiểu biến đổi chuỗi này thành chuỗi kia với **4 thao tác**: (1) **Insertion** (thêm 1 ký tự), (2) **Deletion** (xóa 1 ký tự), (3) **Substitution** (thay thế 1 ký tự), (4) **Transposition** (hoán đổi 2 ký tự liền kề). Thống kê: **80% lỗi** có khoảng cách $= 1$, gần như toàn bộ có khoảng cách $\\le 2$."
            },
            {
              "type": "bullets",
              "title": "5 cách sinh ứng viên & Mô hình 2 giai đoạn của IR",
              "items": [
                "5 cách sinh ứng viên: (1) Duyệt từ điển tính edit distance; (2) Sinh tất cả chuỗi cách $\\le k$ rồi giao với từ điển; (3) Dùng **character k-gram index** tìm từ chia sẻ nhiều k-gram nhất; (4) Levenshtein Finite State Transducer; (5) Bảng ánh xạ tính trước.",
                "**Mô hình 2 giai đoạn lặp lại xuyên suốt IR**: (1) Sinh tập ứng viên đủ tốt (Candidate Generation) $\\rightarrow$ (2) Chấm điểm xếp hạng chọn Top-K (Re-ranking)."
              ]
            }
          ]
        },
        {
          "id": "ch4-3",
          "title": "4.3 Mô hình Kênh nhiễu (Noisy Channel) & Ma trận nhầm lẫn",
          "blocks": [
            {
              "type": "formula",
              "title": "Quy tắc Bayes trong Mô hình Noisy Channel",
              "latex": "\\hat{w} = \\arg\\max_{w \\in V} P(w \\mid x) = \\arg\\max_{w \\in V} \\frac{P(x \\mid w) P(w)}{P(x)} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)",
              "legend": [
                "$x$: từ gõ sai quan sát được; $w$: từ đúng ứng viên trong từ vựng $V$.",
                "$P(w) = C(w)/T$: xác suất tiên nghiệm (Language Model — Unigram).",
                "$P(x \\mid w)$: xác suất kênh nhiễu (Channel / Error Model) — xác suất từ đúng $w$ bị gõ nhầm thành $x$."
              ]
            },
            {
              "type": "formula",
              "title": "4 công thức tính xác suất kênh nhiễu từ Ma trận nhầm lẫn (Slide 37)",
              "latex": "P(x \\mid w) = \\begin{cases} \\dfrac{\\text{del}[w_{i-1}, w_i]}{\\text{count}[w_{i-1} w_i]}, & \\text{if deletion (gõ } w_{i-1}w_i \\text{ thành } w_{i-1}\\text{)} \\\\[8pt] \\dfrac{\\text{ins}[w_{i-1}, x_i]}{\\text{count}[w_{i-1}]}, & \\text{if insertion (gõ } w_{i-1} \\text{ thành } w_{i-1}x_i\\text{)} \\\\[8pt] \\dfrac{\\text{sub}[x_i, w_i]}{\\text{count}[w_i]}, & \\text{if substitution (gõ } w_i \\text{ thành } x_i\\text{)} \\\\[8pt] \\dfrac{\\text{trans}[w_i, w_{i+1}]}{\\text{count}[w_i w_{i+1}]}, & \\text{if transposition (gõ } w_i w_{i+1} \\text{ thành } w_{i+1} w_i\\text{)} \\end{cases}",
              "legend": [
                "Chú ý: Insertion và Deletion được điều kiện hóa theo **ký tự đứng ngay trước** $w_{i-1}$.",
                "**Add-1 Smoothing** (tránh xác suất 0 khi cặp lỗi chưa từng xuất hiện trong confusion matrix, VD `q -> a`): $P_{\\text{sub}}(x \\mid w) = \\dfrac{\\text{sub}[x, w] + 1}{\\text{count}[w] + |A|}$ với $|A|$ là kích thước bảng chữ cái."
              ]
            }
          ]
        },
        {
          "id": "ch4-4",
          "title": "4.4 Sửa lỗi Real-word phụ thuộc ngữ cảnh (Bigram LM & Nội suy)",
          "blocks": [
            {
              "type": "formula",
              "title": "Mô hình ngôn ngữ Bigram, Nội suy tuyến tính & Log-probability",
              "latex": "P(w_1 \\dots w_n) = P(w_1) \\prod_{k=2}^{n} P(w_k \\mid w_{k-1}), \\qquad P_{\\text{li}}(w_k \\mid w_{k-1}) = \\lambda P_{\\text{uni}}(w_k) + (1 - \\lambda) \\frac{C(w_{k-1}, w_k)}{C(w_{k-1})}",
              "legend": [
                "Dùng **log-probability** $\\log P(w_1\\dots w_n) = \\log P(w_1) + \\sum_{k=2}^n \\log P(w_k \\mid w_{k-1})$ để tránh tràn số dưới (underflow).",
                "Với từ đầu truy vấn dùng ước lượng Unigram (không điều kiện hóa theo ký hiệu đầu câu `<s>` vì truy vấn có thể xuất hiện ở bất kỳ đâu trong tài liệu)."
              ]
            },
            {
              "type": "bullets",
              "title": "Chi tiết cài đặt Real-word & Noisy Channel hiện đại",
              "items": [
                "**Giả định đơn giản hóa**: Mỗi câu chứa tối đa 1 lỗi; tập ứng viên của mỗi từ $x_i$ **bao gồm cả chính nó $x_i$**, các từ edit distance $= 1$ và từ đồng âm.",
                "**Xác suất không có lỗi $P(w \\mid w)$**: Phụ thuộc tỷ lệ lỗi của ứng dụng — `0.90` (1 lỗi/10 từ), `0.95` (1 lỗi/20 từ), `0.99` (1 lỗi/100 từ). Ví dụ `thew` của Peter Norvig: dù $P(\\text{thew}|\\text{thew}) = 0{,}95$ rất cao, `the` vẫn thắng vì $P(\\text{the}) = 0{,}02$ lớn gấp hàng trăm nghìn lần $P(\\text{thew}) = 9 \\times 10^{-8}$!",
                "**Mô hình Noisy Channel hiện đại có trọng số**: $\\hat{w} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)^{\\lambda}$ (học $\\lambda$ trên tập dev để cân bằng thang đo giữa hai mô hình). Cải tiến thêm: lỗi nhiều ký tự `ent -> ant`, `ph -> f` (Brill & Moore 2000), phát âm (Toutanova & Moore 2002), bàn phím thiết bị."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "ch5",
      "number": "Chương V",
      "title": "Chấm điểm, trọng số thuật ngữ và mô hình không gian vector",
      "sourceFile": "../Truy xuất thông tin/Chapter_V.pdf",
      "sourceLabel": "Chapter_V.pdf",
      "overview": "Chuyển từ khớp chính xác Boolean sang Truy xuất có xếp hạng (Ranked Retrieval): hệ số Jaccard, mô hình Bag of Words, trọng số Log-TF, IDF, TF-IDF, Mô hình không gian vector (VSM), độ tương tự Cosine chuẩn hóa L2, thuật toán CosineScore(q) (TAAT/DAAT + Heap) và chuẩn SMART Notation lnc.ltc.",
      "keyPoints": [
        {
          "id": "ch5-1",
          "title": "5.1 Truy xuất có xếp hạng, Hệ số Jaccard & Bag of Words",
          "blocks": [
            {
              "type": "bullets",
              "title": "Vấn đề 'Feast or Famine' của Boolean & Giải pháp Ranked Retrieval",
              "items": [
                "**Feast or Famine**: Truy vấn Boolean quá dễ trả về hàng trăm nghìn kết quả (`AND` ngắn / `OR`) hoặc **0 kết quả** (`AND` dài). Người dùng phổ thông không biết viết biểu thức Boolean.",
                "**Ranked Retrieval + Free-text Query**: Gán điểm số (score) đo độ khớp giữa truy vấn ngôn ngữ tự nhiên và tài liệu, chỉ hiển thị **Top-K** (thường $K=10$) kết quả tốt nhất."
              ]
            },
            {
              "type": "formula",
              "title": "Cách tiếp cận 1: Hệ số Jaccard",
              "latex": "\\text{jaccard}(A, B) = \\frac{|A \\cap B|}{|A \\cup B|} \\in [0, 1]",
              "legend": [
                "**3 nhược điểm lớn của Jaccard**: (1) Bỏ qua tần suất thuật ngữ (`tf`); (2) Không phân biệt từ hiếm vs từ phổ biến (`idf`); (3) Chuẩn hóa độ dài tài liệu quá thô (chia theo $|A \\cup B|$ làm bất lợi cho tài liệu dài)."
              ]
            },
            {
              "type": "definition",
              "term": "Mô hình Bag of Words (Túi từ)",
              "content": "Biểu diễn tài liệu thành vector đếm tần suất trong $\\mathbb{N}^{|V|}$ — **bỏ qua thứ tự từ**. Hai câu `John is quicker than Mary` và `Mary is quicker than John` có vector giống hệt nhau (là một bước lùi về mặt trật tự so với Chỉ mục vị trí, nhưng cực kỳ mạnh cho xếp hạng)."
            }
          ]
        },
        {
          "id": "ch5-2",
          "title": "5.2 Trọng số Log-TF, IDF & TF-IDF",
          "blocks": [
            {
              "type": "formula",
              "title": "Trọng số tần suất dạng Log (Log-frequency Weighting)",
              "latex": "w_{t,d} = \\begin{cases} 1 + \\log_{10} \\text{tf}_{t,d}, & \\text{nếu } \\text{tf}_{t,d} > 0 \\\\ 0, & \\text{ngược lại} \\end{cases}",
              "legend": [
                "Trực giác: Tài liệu chứa 10 lần từ khóa liên quan hơn chứa 1 lần, nhưng **không liên quan gấp 10 lần** (`tf: 0->0, 1->1, 2->1.301, 10->2, 1000->4`)."
              ]
            },
            {
              "type": "formula",
              "title": "Nghịch đảo tần suất tài liệu (IDF) & Trọng số TF-IDF",
              "latex": "\\text{idf}_t = \\log_{10}\\!\\left(\\frac{N}{\\text{df}_t}\\right), \\qquad \\text{tf-idf}_{t,d} = \\bigl(1 + \\log_{10} \\text{tf}_{t,d}\\bigr) \\times \\log_{10}\\!\\left(\\frac{N}{\\text{df}_t}\\right)",
              "legend": [
                "$\\text{df}_t$: số lượng tài liệu chứa $t$ (dùng `df` thay vì `cf` — VD `insurance` có `cf=10440, df=3997` mang nhiều thông tin phân biệt hơn `try` có `cf=10422, df=8760`!).",
                "**Lưu ý quan trọng (Slide 21)**: `idf` **KHÔNG ảnh hưởng đến thứ tự xếp hạng đối với truy vấn 1 từ** (vì chỉ là hằng số nhân chung cho mọi tài liệu); `idf` chỉ tạo khác biệt với truy vấn từ **2 từ trở lên**!",
                "Dấu `-` trong `tf-idf` là dấu gạch nối, **KHÔNG phải phép trừ**."
              ]
            }
          ]
        },
        {
          "id": "ch5-3",
          "title": "5.3 Mô hình Không gian Vector (VSM) & Độ tương tự Cosine",
          "blocks": [
            {
              "type": "bullets",
              "title": "Tại sao dùng Góc (Cosine) thay vì Khoảng cách Euclid?",
              "items": [
                "**Thí nghiệm nối tài liệu**: Lấy tài liệu $d$ và ghép nối chính nó thành $d' = d + d$. Về ngữ nghĩa $d$ và $d'$ giống hệt nhau, nhưng khoảng cách Euclid giữa $d$ và $d'$ lại rất lớn vì độ dài vector tăng gấp đôi!",
                "**Góc giữa $d$ và $d'$ bằng $0^\\circ$** $\\Rightarrow \\cos(0^\\circ) = 1$ (tương đồng tuyệt đối). Do $\\cos(\\theta)$ giảm đơn điệu trên $[0^\\circ, 180^\\circ]$, xếp hạng theo góc tăng dần tương đương xếp hạng theo **Cosine giảm dần**."
              ]
            },
            {
              "type": "formula",
              "title": "Chuẩn hóa độ dài L2 & Độ tương tự Cosine",
              "latex": "\\cos(\\vec{q}, \\vec{d}) = \\frac{\\vec{q} \\cdot \\vec{d}}{\\|\\vec{q}\\|_2 \\,\\|\\vec{d}\\|_2} = \\frac{\\sum_{i=1}^{|V|} q_i d_i}{\\sqrt{\\sum_{i=1}^{|V|} q_i^2}\\,\\sqrt{\\sum_{i=1}^{|V|} d_i^2}} = \\hat{q} \\cdot \\hat{d}",
              "legend": [
                "Sau khi chuẩn hóa độ dài $L_2$ (biến thành vector đơn vị trên mặt siêu cầu đơn vị), độ tương tự Cosine chỉ còn là **tích vô hướng (dot product)** đơn giản!",
                "Nếu các trọng số đều không âm (như TF-IDF), $\\cos(\\vec{q}, \\vec{d}) \\in [0, 1]$."
              ]
            }
          ]
        },
        {
          "id": "ch5-4",
          "title": "5.4 Thuật toán CosineScore(q) & Ký hiệu SMART Notation (lnc.ltc)",
          "blocks": [
            {
              "type": "code",
              "language": "python",
              "title": "Thuật toán CosineScore(q) — TAAT (Term-At-A-Time) + Heap Top-K (Slide 38)",
              "code": "import heapq\n\ndef cosine_score(query_weights, postings, doc_lengths, k=10):\n    # query_weights: dict {term: w_tq}, postings: dict {term: [(doc_id, w_td), ...]}\n    scores = {}\n    for term, w_tq in query_weights.items():\n        for doc_id, w_td in postings.get(term, []):\n            scores[doc_id] = scores.get(doc_id, 0.0) + w_td * w_tq\n    for doc_id in scores:\n        if doc_lengths[doc_id] > 0:\n            scores[doc_id] /= doc_lengths[doc_id]\n    # Lay Top-K nhanh bang heap O(M log K), hoa diem uu tien docID nho hon\n    return heapq.nsmallest(k, scores.items(), key=lambda x: (-x[1], x[0]))"
            },
            {
              "type": "bullets",
              "title": "Lưu ý kỹ thuật cài đặt CosineScore (Slide 39)",
              "items": [
                "**TAAT (Term-At-A-Time)**: Duyệt lần lượt từng term của truy vấn và cộng dồn vào mảng `Scores[d]` (tốn RAM lưu bộ tích lũy `Scores`). **DAAT (Document-At-A-Time)**: Duyệt đồng thời các postings list theo từng `docID` tăng dần, tính xong điểm 1 tài liệu rồi đẩy ngay vào Min-Heap kích thước $K$ (tiết kiệm RAM).",
                "**Tối ưu lưu trữ postings**: Không nên lưu số thực `w_{t,d}` trong từng posting (tốn chỗ & khó nén); chỉ cần lưu số nguyên `tf_{t,d}` trong posting và `idf_t` ở đầu postings list."
              ]
            },
            {
              "type": "table",
              "caption": "Bảng biến thể trọng số TF-IDF — SMART Notation `ddd.qqq` (Slide 40)",
              "headers": ["Ký hiệu", "Term Frequency (TF)", "Document Frequency (DF)", "Normalization"],
              "rows": [
                ["`n`", "natural: $\\text{tf}_{t,d}$", "no: $1$", "none: $1$"],
                ["`l`", "**logarithm**: $1 + \\log_{10}(\\text{tf}_{t,d})$", "—", "—"],
                ["`t`", "—", "**idf**: $\\log_{10}(N / \\text{df}_t)$", "—"],
                ["`c`", "—", "—", "**cosine**: $1 / \\sqrt{w_1^2 + \\dots + w_M^2}$"],
                ["`a` / `p` / `u`", "augmented: $0{,}5 + \\frac{0{,}5\\,\\text{tf}_{t,d}}{\\max_t \\text{tf}_{t,d}}$", "prob idf: $\\max\\{0, \\log\\frac{N-\\text{df}_t}{\\text{df}_t}\\}$", "pivoted unique: $1/u$"],
                ["`b` / `L`", "`b` (boolean: 1/0), `L` (log ave: $\\frac{1+\\log\\text{tf}_{t,d}}{1+\\log\\text{ave}(\\text{tf})}$)", "—", "`b` (byte size): $1/\\text{CharLength}^\\alpha\\ (\\alpha<1)$"]
              ]
            },
            {
              "type": "callout",
              "variant": "exam",
              "title": "Lược đồ chuẩn kinh điển: `lnc.ltc`",
              "content": "- **Tài liệu (`lnc`)**: `l` (log TF: $1 + \\log_{10} tf_{t,d}$), `n` (**KHÔNG nhân IDF** để tránh phải cập nhật toàn bộ chỉ mục khi có tài liệu mới làm thay đổi $df_t$!), `c` (chuẩn hóa Cosine $L_2$).\n- **Truy vấn (`ltc`)**: `l` (log TF), `t` (nhân IDF $\\log_{10}(N/df_t)$), `c` (chuẩn hóa Cosine $L_2$)."
            }
          ]
        }
      ]
    },
    {
      "id": "ch6",
      "number": "Chương VI",
      "title": "Đánh giá",
      "sourceFile": "../Truy xuất thông tin/Chapter_VI.pdf",
      "sourceLabel": "Chapter_VI.pdf",
      "overview": "Đo lường chất lượng hệ thống IR một cách khoa học: mô hình thí nghiệm Cranfield, các độ đo không xếp hạng (Precision, Recall, F1), độ đo xếp hạng nhị phân (P@K, R-Precision, AP, MAP, MRR), độ đo đa cấp (CG, DCG, IDCG, NDCG) và đánh giá dựa trên hành vi người dùng (Position Bias, Pairwise Preferences, Interleaved Ranking, A/B Testing).",
      "keyPoints": [
        {
          "id": "ch6-1",
          "title": "6.1 Mô hình Cranfield & Bộ dữ liệu kiểm thử chuẩn",
          "blocks": [
            {
              "type": "bullets",
              "title": "3 thành phần bắt buộc của mô hình Cranfield (Cyril Cleverdon)",
              "items": [
                "1) **Tập tài liệu chuẩn (Benchmark Document Collection)** (VD: Cranfield 1.400 docs, Reuters 21.578 docs, **TREC** ~740.000 docs, GOV, ClueWeb hàng trăm triệu trang).",
                "2) **Tập truy vấn chuẩn (Benchmark Suite of Queries)** đại diện nhu cầu thực tế (lấy từ query log nếu có, không bốc từ ngẫu nhiên trong tài liệu).",
                "3) **Đánh giá độ liên quan (Relevance Judgments)**: Nhị phân (`0/1`) hoặc đa cấp (`0, 1, 2, 3...`)."
              ]
            },
            {
              "type": "callout",
              "variant": "warning",
              "title": "Nguyên tắc vàng về Độ liên quan (Slide 13)",
              "content": "Độ liên quan được đánh giá theo **NHU CẦU THÔNG TIN (Information Need)** của người dùng, **KHÔNG phải chỉ dựa vào từ khóa truy vấn**! (VD: Nhu cầu là 'Đáy hồ bơi bị đen cần làm sạch', truy vấn là `pool cleaner` $\\rightarrow$ tài liệu chỉ nhắc từ `pool cleaner` nhưng nói về nghề nghiệp thì KHÔNG liên quan!). Ngoài ra, đánh giá thủ công ở quy mô lớn (5M sản phẩm $\\times$ 50K truy vấn) là bất khả thi về chi phí (~300 triệu USD); crowdsourcing rẻ hơn nhưng độ biến thiên (nhiễu) cao."
            }
          ]
        },
        {
          "id": "ch6-2",
          "title": "6.2 Thước đo không xếp hạng: Precision, Recall & F1-Score",
          "blocks": [
            {
              "type": "table",
              "caption": "Bảng nhầm lẫn đánh giá truy xuất nhị phân",
              "headers": ["", "Liên quan (Relevant)", "Không liên quan (Nonrelevant)"],
              "rows": [
                ["**Được truy hồi (Retrieved)**", "`tp` (True Positive)", "`fp` (False Positive)"],
                ["**Không truy hồi (Not Retrieved)**", "`fn` (False Negative)", "`tn` (True Negative)"]
              ]
            },
            {
              "type": "formula",
              "title": "Công thức Precision, Recall & F1-Score (Slide 14–15)",
              "latex": "P = \\frac{tp}{tp + fp}, \\qquad R = \\frac{tp}{tp + fn}, \\qquad F_1 = \\frac{2}{\\frac{1}{P} + \\frac{1}{R}} = \\frac{2 P R}{P + R}",
              "legend": [
                "$P$ và $R$ thường đánh đổi (tỉ lệ nghịch): trả về toàn bộ bộ sưu tập đạt $R = 100\\%$ nhưng $P \\approx 0$.",
                "$F_1$ là **trung bình điều hòa (harmonic mean)** — luôn gần giá trị nhỏ hơn trong $P$ và $R$, phạt nặng hệ thống thiên lệch một chiều."
              ]
            }
          ]
        },
        {
          "id": "ch6-3",
          "title": "6.3 Thước đo xếp hạng: P@K, R-Precision, AP/MAP, MRR & DCG/NDCG",
          "blocks": [
            {
              "type": "formula",
              "title": "Precision@K, Average Precision (AP), MAP & MRR",
              "latex": "\\text{AP}(q) = \\frac{1}{|R_q|} \\sum_{k=1}^{n} P@k \\cdot \\mathbb{I}(\\text{doc}_k \\in R_q), \\qquad \\text{MAP} = \\frac{1}{|Q|} \\sum_{q \\in Q} \\text{AP}(q), \\qquad \\text{MRR} = \\frac{1}{|Q|} \\sum_{q \\in Q} \\frac{1}{K_q}",
              "legend": [
                "$|R_q|$: **TỔNG số tài liệu liên quan của truy vấn $q$ trong TOÀN BỘ bộ sưu tập** (QUAN TRỌNG: nếu 1 tài liệu liên quan không được truy xuất thì đóng góp `0` vào tử số, mẫu số VẪN là $|R_q|$!).",
                "**R-Precision**: Precision tại vị trí $R = |R_q|$ (số tài liệu liên quan trong top-$R$ chia cho $R$).",
                "**MAP**: Trung bình kiểu **macro** (mỗi truy vấn trọng số như nhau), giả định người dùng muốn tìm **nhiều** tài liệu liên quan.",
                "**MRR**: Dùng khi chỉ cần **1 kết quả đúng duy nhất** (known-item search, truy vấn điều hướng, hỏi đáp sự thật); $K_q$ là hạng của tài liệu liên quan **đầu tiên**."
              ]
            },
            {
              "type": "formula",
              "title": "DCG (Cả 2 công thức trên Slide 29) & NDCG",
              "latex": "\\text{DCG}_p^{\\text{(chuẩn)}} = rel_1 + \\sum_{i=2}^{p} \\frac{rel_i}{\\log_2 i}, \\qquad \\text{DCG}_p^{\\text{(web)}} = \\sum_{i=1}^{p} \\frac{2^{rel_i} - 1}{\\log_2(1 + i)}, \\qquad \\text{NDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p}",
              "legend": [
                "Dùng cho **độ liên quan đa cấp** (VD thang `0, 1, 2, 3`). Công thức Web ($2^{rel_i}-1$) nhấn mạnh mạnh hơn vào các tài liệu có độ liên quan rất cao.",
                "$\\text{IDCG}_p$: DCG của **xếp hạng lý tưởng (Ideal)** (sắp xếp các tài liệu theo $rel_i$ **giảm dần**). Giúp so sánh công bằng giữa các truy vấn có số lượng kết quả liên quan khác nhau, luôn nằm trong $[0, 1]$."
              ]
            }
          ]
        },
        {
          "id": "ch6-4",
          "title": "6.4 Đánh giá bằng Hành vi người dùng: Position Bias, Interleaving & A/B Testing",
          "blocks": [
            {
              "type": "bullets",
              "title": "Click log mang thông tin nhưng bị thiên lệch vị trí (Position Bias)",
              "items": [
                "**Position Bias (Thiên lệch vị trí)**: Các vị trí càng cao càng được mắt người dùng chú ý và click nhiều hơn — **kể cả khi đảo ngược thứ tự kết quả**! Vì vậy tỷ lệ click tuyệt đối không đáng tin cậy.",
                "**Ưu tiên theo cặp (Pairwise Preferences — Slide 42)**: Nếu người dùng **bỏ qua kết quả 2 nhưng click vào kết quả 3**, ta có bằng chứng tương đối khá tin cậy rằng **Kết quả 3 > Kết quả 2** (nhưng không kết luận được Kết quả 1 > Kết quả 3!).",
                "**Cảnh báo rò rỉ dữ liệu**: Không bao giờ vừa huấn luyện (train) vừa kiểm thử (test) trên cùng lịch sử click sinh ra bởi một thuật toán xếp hạng."
              ]
            },
            {
              "type": "bullets",
              "title": "Xếp hạng xen kẽ (Interleaved Ranking) & A/B Testing",
              "items": [
                "**Xếp hạng xen kẽ (Interleaving — Slide 44–48)**: Để so sánh Ranking A vs Ranking B, trộn xen kẽ kết quả từ A và B (**chọn ngẫu nhiên A hoặc B đứng đầu** để triệt tiêu position bias), **loại bỏ kết quả trùng lặp**, hiển thị cho người dùng và đếm lượt click về phía A hay B. Nếu kết quả ở cả A và B được click thì cộng điểm cho cả hai.",
                "**A/B Testing**: Trên hệ thống lớn đang chạy, chuyển một tỷ lệ nhỏ lưu lượng (VD `0.1%`) sang phiên bản mới (thử nghiệm xen kẽ hoặc toàn trang) để đo lường 1 cải tiến đơn lẻ.",
                "**Hạn chế của click log**: Dữ liệu nhiễu, khó diễn giải, dễ bị spam click, và truy vấn đuôi dài (long-tail) không đủ dữ liệu hành vi."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "ch7",
      "number": "Chương VII",
      "title": "Cải thiện kết quả",
      "sourceFile": "../Truy xuất thông tin/Chapter_VII.pdf",
      "sourceLabel": "Chapter_VII.pdf",
      "overview": "Các kỹ thuật nâng cao Recall và chất lượng kết quả tìm kiếm: phương pháp cục bộ (Phản hồi liên quan — Thuật toán Rocchio 1971, Phản hồi liên quan giả định PRF, đánh giá bằng tập dư thừa) và phương pháp toàn cục (Mở rộng truy vấn bằng từ điển đồng nghĩa thủ công/tự động qua ma trận cùng xuất hiện C = A A^T, và phản hồi gián tiếp).",
      "keyPoints": [
        {
          "id": "ch7-1",
          "title": "7.1 Phản hồi liên quan (Relevance Feedback) & Thuật toán Rocchio",
          "blocks": [
            {
              "type": "definition",
              "term": "Phản hồi liên quan (Relevance Feedback — Phương pháp cục bộ)",
              "content": "Khác với **truy xuất đặc định (ad hoc retrieval)** chỉ tìm 1 lần, Relevance Feedback yêu cầu người dùng đánh dấu một số tài liệu trong kết quả ban đầu là **liên quan ($D_r$)** hoặc **không liên quan ($D_{nr}$)**, rồi hệ thống tự động cập nhật vector truy vấn và tìm kiếm lại."
            },
            {
              "type": "formula",
              "title": "Trọng tâm (Centroid), Truy vấn tối ưu lý thuyết & Thuật toán Rocchio 1971 (SMART)",
              "latex": "\\vec{\\mu}(C) = \\frac{1}{|C|} \\sum_{\\vec{d} \\in C} \\vec{d}, \\qquad \\vec{q}_m = \\alpha \\vec{q}_0 + \\frac{\\beta}{|D_r|} \\sum_{\\vec{d}_j \\in D_r} \\vec{d}_j - \\frac{\\gamma}{|D_{nr}|} \\sum_{\\vec{d}_j \\in D_{nr}} \\vec{d}_j",
              "legend": [
                "**Ý nghĩa hình học**: Dịch chuyển vector truy vấn mới $\\vec{q}_m$ **lại gần trọng tâm các tài liệu liên quan** ($D_r$) và **ra xa trọng tâm các tài liệu không liên quan** ($D_{nr}$).",
                "**Cắt trọng số âm (Clipping)**: Mọi thành phần mang giá trị âm trong $\\vec{q}_m$ đều được **đặt về `0`**!",
                "**Chọn hệ số thực tế**: Phản hồi tích cực hữu ích hơn tiêu cực $\\Rightarrow$ luôn đặt **$\\gamma < \\beta$** (kinh điển: $\\alpha = 1,\\; \\beta = 0{,}75,\\; \\gamma = 0{,}25$), thậm chí chỉ dùng phản hồi tích cực ($\\gamma = 0$). Nếu có nhiều tài liệu được đánh giá thì tăng tỷ lệ $\\beta, \\gamma$ so với $\\alpha$."
              ]
            }
          ]
        },
        {
          "id": "ch7-2",
          "title": "7.2 Giả định A1/A2, Đánh giá đúng (Residual Collection) & Phản hồi giả định (PRF)",
          "blocks": [
            {
              "type": "bullets",
              "title": "Hai giả định ngầm của Rocchio & Khi nào thất bại?",
              "items": [
                "**Giả định A1**: Người dùng có đủ kiến thức để đặt truy vấn ban đầu. *Vi phạm*: sai chính tả (`Brittany Speers`), truy xuất xuyên ngôn ngữ (`hígado`), lệch từ vựng (`Cosmonaut` vs `Astronaut`).",
                "**Giả định A2**: Các tài liệu liên quan cụm lại quanh một nguyên mẫu phân biệt với tài liệu không liên quan. *Vi phạm*: đa nguyên mẫu không chồng chéo từ vựng (`Burma` / `Myanmar`, hoặc 'các ngôi sao nhạc Pop từng làm ở Burger King').",
                "**Nghịch lý không gian cao chiều (>10.000 chiều)**: Hai truy vấn `cholera` và `john snow` nằm rất xa nhau nhưng cùng gần tài liệu `John Snow and Cholera` (trực giác 2D/3D không còn đúng!).",
                "**Vấn đề hiệu năng**: Truy vấn sau Rocchio rất dài $\\Rightarrow$ giải pháp: chỉ giữ lại **top 20 thuật ngữ** nổi bật nhất."
              ]
            },
            {
              "type": "callout",
              "variant": "warning",
              "title": "Cấm 'gian lận' khi đánh giá Relevance Feedback! (Slide 31–32)",
              "content": "Nếu đánh giá $\\vec{q}_m$ trên toàn bộ tập tài liệu (bao gồm cả các tài liệu $D_r$ đã dùng để cập nhật truy vấn) thì độ chính xác tăng vọt một cách giả tạo! **Cách đánh giá đúng**: (1) Dùng **Bộ sưu tập dư thừa (Residual Collection)** — loại bỏ mọi tài liệu đã được người dùng đánh giá ở vòng 1; hoặc (2) Tốt nhất: lấy phản hồi từ **tập tài liệu 1**, đánh giá $\\vec{q}_m$ trên **tập tài liệu 2 độc lập**. Kinh nghiệm: 1 vòng phản hồi rất hiệu quả, vòng 2 trở đi hiệu quả biên thấp."
            },
            {
              "type": "definition",
              "term": "Phản hồi liên quan giả định (Pseudo-Relevance / Blind Feedback — PRF)",
              "content": "Tự động hóa bước thủ công: chạy truy vấn $\\vec{q}_0$, **giả định $k$ tài liệu đứng đầu là liên quan ($D_r$)**, rồi chạy Rocchio (thường với $\\gamma = 0$) để mở rộng truy vấn và tìm lại. Hoạt động tốt theo trung bình nhưng có thể gây **sai lầm nghiêm trọng** nếu top-$k$ ban đầu lệch chủ đề; lặp nhiều vòng dễ gây **trôi dạt truy vấn (Query Drift)**."
            }
          ]
        },
        {
          "id": "ch7-3",
          "title": "7.3 Mở rộng truy vấn (Query Expansion) & Phản hồi gián tiếp",
          "blocks": [
            {
              "type": "table",
              "caption": "Phân biệt Phản hồi liên quan (Cục bộ) vs Mở rộng truy vấn (Toàn cục)",
              "headers": ["Đặc điểm", "Phản hồi liên quan (Relevance Feedback)", "Mở rộng truy vấn (Query Expansion)"],
              "rows": [
                ["Phạm vi phân tích", "**Cục bộ (động)**: trên tập kết quả trả về cho truy vấn đó", "**Toàn cục (tĩnh)**: trên toàn bộ sưu tập hoặc từ điển đồng nghĩa"],
                ["Tương tác người dùng", "Đánh dấu **tài liệu** liên quan / không liên quan", "Chọn/gợi ý **từ hoặc cụm từ** đồng nghĩa, liên quan"],
                ["Tác động chính", "Tăng cả Recall và Precision (mạnh nhất về Recall)", "Thường **tăng Recall**, nhưng **dễ giảm mạnh Precision** do từ đa nghĩa (VD: `interest rate` $\\rightarrow$ `interest rate fascinate evaluate`)"]
              ]
            },
            {
              "type": "formula",
              "title": "Tự động tạo từ điển đồng nghĩa bằng Ma trận cùng xuất hiện (Slide 43)",
              "latex": "C = A A^{T}, \\qquad C_{i,j} = \\sum_{d=1}^{N} A_{i,d}\\, A_{j,d}",
              "legend": [
                "$A \\in \\mathbb{R}^{M \\times N}$ là ma trận thuật ngữ–tài liệu (mỗi ô $w_{i,d}$ là trọng số đã chuẩn hóa của term $t_i$ trong tài liệu $d$).",
                "$C \\in \\mathbb{R}^{M \\times M}$: phần tử $C_{i,j}$ đo mức độ cùng xuất hiện (độ tương đồng) giữa thuật ngữ $t_i$ và $t_j$. Với mỗi $t_i$, chọn các $t_j$ có giá trị $C_{i,j}$ lớn nhất để mở rộng truy vấn.",
                "**Hai định nghĩa tương đồng từ (Slide 42)**: (1) Cùng xuất hiện với các từ tương đồng (ổn định hơn); (2) Cùng quan hệ ngữ pháp với các từ khác (chính xác hơn). **Nhược điểm**: đa nghĩa tạo dương tính giả (`Apple computer -> Apple red fruit computer`).",
                "**Phản hồi liên quan gián tiếp (DirectHit)**: Khai phá luồng click (clickstream mining) để ưu tiên trang web được click nhiều trên phạm vi toàn cục; ngày nay được tích hợp vào Learning to Rank."
              ]
            }
          ]
        }
      ]
    }
  ],
  "exerciseGuides": [
    {
      "id": "ex1",
      "tag": "Dạng 1",
      "difficulty": "Cơ bản",
      "title": "Chỉ mục ngược, Phép toán Boolean O(x+y) & Tối ưu thứ tự truy vấn",
      "relatedChapter": "Chương I",
      "recognition": "Đề cho tập tài liệu văn bản hoặc danh sách postings đã sắp xếp tăng dần theo `docID` kèm `df`, yêu cầu: (a) xây dựng Inverted Index; (b) thực hiện truy vấn `AND`, `OR`, `AND NOT` với độ phức tạp tuyến tính $O(x+y)$; hoặc (c) đề xuất thứ tự thực thi tối ưu cho biểu thức Boolean.",
      "coreFormulas": [
        {
          "name": "Độ phức tạp giao/hợp/hiệu 2 postings list",
          "latex": "T_{\\text{merge}}(p_1, p_2) = O(|p_1| + |p_2|) = O(x + y)",
          "note": "Yêu cầu cả hai postings list đã sắp xếp tăng dần theo docID"
        },
        {
          "name": "Cận trên ước lượng kích thước cụm OR",
          "latex": "\\widehat{|A \\cup B|} = \\text{df}(A) + \\text{df}(B)",
          "note": "Thực hiện phép AND theo thứ tự tăng dần của kích thước ước lượng"
        }
      ],
      "steps": [
        { "step": "Bước 1: Tiền xử lý & Xây chỉ mục", "detail": "Tách từ, đưa về chữ thường (case folding), loại trùng `(term, docID)`, sắp xếp từ điển theo alphabet và mỗi postings list tăng dần theo `docID`, lưu kèm `df = len(postings)`." },
        { "step": "Bước 2: Chọn thứ tự thực thi tối ưu", "detail": "Với dãy `AND` nhiều thuật ngữ: sắp tăng dần theo `df`. Với `(A OR B) AND (C OR D)`: tính tổng ước lượng `df(A)+df(B)`, sắp xếp cụm tăng dần rồi hợp từng cụm trước khi giao dần từ nhỏ đến lớn." },
        { "step": "Bước 3: Chạy thuật toán 2 con trỏ", "detail": "Đặt `i = 0, j = 0`. Với `AND`: bằng nhau mới lấy; với `OR`: lấy phần tử nhỏ hơn (bằng nhau lấy 1 lần) rồi nối phần dư; với `A AND NOT B`: chỉ lấy `p1[i]` khi `p1[i] < p2[j]` (và nối phần dư của `p1`)." },
        { "step": "Bước 4: Trả kết quả & xử lý biên", "detail": "Nếu 1 thuật ngữ trong phép `AND` không có trong từ điển, trả về danh sách rỗng ngay lập tức (`[]`)." }
      ],
      "presentationTemplate": "1. Xác định rõ cấu trúc Dictionary (`term -> df, postings`).\n2. Nêu công thức ước lượng kích thước & thứ tự thực thi tối ưu (tránh tính mù từ trái sang phải).\n3. Dùng đúng mẫu 2 con trỏ `while i < len(p1) and j < len(p2)` (tuyệt đối không dùng vòng lặp lồng nhau $O(xy)$).\n4. Kiểm tra biên: truy vấn chứa từ OOV (không có trong từ điển), postings rỗng, kết quả rỗng in `NONE` hoặc `-1` theo yêu cầu Judge.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu (Bài tập Chương I — Slide 32): Tối ưu truy vấn `(tangerine OR trees) AND (marmalade OR skies) AND (kaleidoscope OR eyes)`",
          "problem": "Cho bảng tần suất tài liệu (`df`): `eyes: 213.312`, `kaleidoscope: 87.009`, `marmalade: 107.913`, `skies: 271.658`, `tangerine: 46.653`, `trees: 316.812`. Hãy đề xuất thứ tự xử lý truy vấn tối ưu và cho biết hai thuật ngữ nào nên được xử lý trước?",
          "solutionSteps": [
            "**Bước 1 (Ước lượng kích thước từng cụm OR bằng tổng `df`)**:\n- `tangerine OR trees`: $46.653 + 316.812 = 363.465$\n- `marmalade OR skies`: $107.913 + 271.658 = 379.571$\n- `kaleidoscope OR eyes`: $87.009 + 213.312 = 300.321$",
            "**Bước 2 (Sắp xếp các cụm theo kích thước ước lượng tăng dần)**:\n$300.321 < 363.465 < 379.571$.",
            "**Bước 3 (Kết luận thứ tự thực thi)**: Thực hiện `(kaleidoscope OR eyes)` trước tiên (tập nhỏ nhất), sau đó giao (`AND`) với `(tangerine OR trees)`, cuối cùng giao với `(marmalade OR skies)`."
          ],
          "finalAnswer": "Hai thuật ngữ xử lý trước là **`kaleidoscope` và `eyes`** (tổng ước lượng nhỏ nhất = 300.321). Thứ tự đầy đủ: `((kaleidoscope OR eyes) AND (tangerine OR trees)) AND (marmalade OR skies)`."
        }
      ],
      "mnemonics": [
        "**AND ngắn trước, OR nhỏ trước**: Luôn thu hẹp tập trung gian nhỏ nhất ngay từ bước đầu!",
        "**A AND NOT B**: `p1[i] < p2[j]` thì **CHỐT `p1[i]`** và tăng `i`; bằng nhau thì **BỎ QUA** và tăng cả hai; `p1[i] > p2[j]` chỉ tăng `j`."
      ],
      "commonTraps": [
        "Quên nối phần tử còn dư của `p1` sau vòng `while` trong phép `A AND NOT B` và `A OR B`!",
        "Dùng `set(p1) & set(p2)` rồi quên `sorted(...)` lại kết quả theo `docID` tăng dần, hoặc mất điểm thuật toán $O(x+y)$ khi đề yêu cầu cài đặt merge trực tiếp trên mảng đã sắp xếp.",
        "Xử lý `A OR NOT B`: cần tập vũ trụ tất cả `docID` ($1 \\dots N$), không thể chỉ duyệt $O(|A|+|B|)$ mà tốn $O(N)$!"
      ],
      "pythonTemplate": "from collections import defaultdict\nimport re\n\ndef build_inverted_index(docs):\n    # docs: dict {doc_id: text}\n    index = defaultdict(list)\n    for doc_id in sorted(docs.keys()):\n        tokens = set(re.findall(r'[a-z0-9]+', docs[doc_id].lower()))\n        for t in tokens:\n            index[t].append(doc_id)\n    return dict(index)\n\ndef intersect(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            res.append(p1[i]); i += 1; j += 1\n        elif p1[i] < p2[j]:\n            i += 1\n        else:\n            j += 1\n    return res\n\ndef union(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            res.append(p1[i]); i += 1; j += 1\n        elif p1[i] < p2[j]:\n            res.append(p1[i]); i += 1\n        else:\n            res.append(p2[j]); j += 1\n    res.extend(p1[i:]); res.extend(p2[j:])\n    return res\n\ndef and_not(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            i += 1; j += 1\n        elif p1[i] < p2[j]:\n            res.append(p1[i]); i += 1\n        else:\n            j += 1\n    res.extend(p1[i:])\n    return res\n\ndef intersect_many(terms, index):\n    # Toi uu thu tu AND theo df tang dan\n    lists = [index.get(t, []) for t in terms]\n    lists.sort(key=len)\n    if not lists or not lists[0]:\n        return []\n    res = lists[0]\n    for nxt in lists[1:]:\n        res = intersect(res, nxt)\n        if not res:\n            break\n    return res"
    },
    {
      "id": "ex2",
      "tag": "Dạng 2",
      "difficulty": "Trung bình",
      "title": "Truy vấn Cụm từ & Độ gần trên Chỉ mục vị trí (PositionalIntersect)",
      "relatedChapter": "Chương I",
      "recognition": "Đề cung cấp chỉ mục vị trí dạng `term: doc1: <pos1, pos2>; ...` hoặc tập văn bản, yêu cầu tìm tài liệu khớp **cụm từ chính xác** (`\"fools rush in\"`) hoặc **truy vấn độ gần** `word1 /k word2` (nằm trong phạm vi $k$ từ ở cả hai phía, $k=1$ là đứng liền kề).",
      "coreFormulas": [
        {
          "name": "Điều kiện cụm từ liên tiếp (Phrase Query)",
          "latex": "\\text{pos}(w_{r+1}) - \\text{pos}(w_r) = 1 \\quad \\forall r = 1, \\dots, m-1",
          "note": "Đúng thứ tự, liền kề nhau hoàn toàn"
        },
        {
          "name": "Điều kiện độ gần hai phía (Proximity /k)",
          "latex": "\\bigl|\\text{pos}(w_1) - \\text{pos}(w_2)\\bigr| \\le k",
          "note": "k nguyên dương; k = 1 nghĩa là đứng ngay cạnh nhau (bên trái hoặc bên phải)"
        }
      ],
      "steps": [
        { "step": "Bước 1: Giao theo docID", "detail": "Chỉ xét các tài liệu chứa **tất cả** các thuật ngữ trong cụm từ hoặc cặp độ gần (dùng 2 con trỏ duyệt `docID` tăng dần)." },
        { "step": "Bước 2A: Với truy vấn cụm từ `w1 w2 ... wm`", "detail": "Trong từng `docID` chung, duy trì tập vị trí kết thúc hợp lệ `valid = pos(w1)`. Với mỗi từ kế tiếp `w_r`, giữ lại các `p` trong `pos(w_r)` sao cho `p - 1` nằm trong `valid` (bằng 2 con trỏ hoặc `set` lookup $O(1)$)." },
        { "step": "Bước 2B: Với truy vấn độ gần `w1 /k w2`", "detail": "Chạy cửa sổ trượt `PositionalIntersect(p1, p2, k)` (Slide 44): với mỗi `pos1[pp1]`, mở rộng `pp2` thêm mọi `pos2[pp2]` thỏa `|pos1 - pos2| <= k` vào hàng đợi `l`, dừng khi `pos2 > pos1 + k`, rồi loại khỏi đầu `l` các phần tử có `|l[0] - pos1| > k`." },
        { "step": "Bước 3: Lưu ý quy ước đánh số vị trí", "detail": "Kiểm tra đề dùng vị trí bắt đầu từ `0` hay `1` (trong slide IIR là 1-indexed). Hiệu khoảng cách `|p1 - p2|` không phụ thuộc việc 0-indexed hay 1-indexed!" }
      ],
      "presentationTemplate": "1. Liệt kê tập `docID` giao nhau của các thuật ngữ liên quan.\n2. Với mỗi `docID` chung, chỉ rõ từng cặp/chuỗi vị trí thỏa điều kiện (hoặc chứng minh không tồn tại chuỗi tăng đúng +1).\n3. Đối với bài hỏi 'các giá trị $k$ cho tập tài liệu khác nhau': tính khoảng cách nhỏ nhất $d_{\\min}(doc) = \\min |p_1 - p_2|$ của từng tài liệu chung rồi chia khoảng theo các mốc $d_{\\min}$ tăng dần.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu 1 (Bài tập Chương I — Slide 49): `\"fools rush in\"` và `\"fools rush in\" AND \"angels fear to tread\"`",
          "problem": "Từ chỉ mục vị trí trên Slide 49:\n- `fools`: `2:<1,17,74,222>; 4:<8,78,108,458>; 7:<3,13,23,193>`\n- `rush`: `2:<2,66,194,321,702>; 4:<9,69,149,429,569>; 7:<4,14,404>`\n- `in`: `2:<3,37,76,444,851>; 4:<10,20,110,470,500>; 7:<5,15,25,195>`\n- `angels`: `2:<36,174,252,651>; 4:<12,22,102,432>; 7:<17>`\n- `fear`: `2:<87,704,722,901>; 4:<13,43,113,433>; 7:<18,328,528>`\n- `to`: `2:<47,86,234,999>; 4:<14,24,774,944>; 7:<199,319,599,709>`\n- `tread`: `2:<57,94,333>; 4:<15,35,155>; 7:<20,320>`\nTìm tài liệu khớp hai truy vấn.",
          "solutionSteps": [
            "**Kiểm tra `\"fools rush in\"`**:\n- Doc 2: `1 -> 2 -> 3` (khớp!)\n- Doc 4: `8 -> 9 -> 10` (khớp!)\n- Doc 7: `3 -> 4 -> 5` và `13 -> 14 -> 15` (khớp!)\n$\\Rightarrow$ Tập khớp `\"fools rush in\"` = `{2, 4, 7}`.",
            "**Kiểm tra `\"angels fear to tread\"`** trên `{2, 4, 7}`:\n- Doc 2: không có `pos(fear) = pos(angels) + 1` $\\Rightarrow$ loại.\n- Doc 4: `12 (angels) -> 13 (fear) -> 14 (to) -> 15 (tread)` $\\Rightarrow$ **KHỚP!**\n- Doc 7: `17 (angels) -> 18 (fear)`, nhưng `to` chỉ có `199, 319, ...` (thiếu vị trí `19`, dù `tread` có `20` — bẫy rất tinh vi!) $\\Rightarrow$ loại."
          ],
          "finalAnswer": "- `\"fools rush in\"`: **Doc 2, 4, 7**\n- `\"fools rush in\" AND \"angels fear to tread\"`: **chỉ có Doc 4**."
        },
        {
          "title": "Ví dụ mẫu 2 (Bài tập Chương I — Slide 50): `Gates /k Microsoft`",
          "problem": "`Gates: 1:<3>; 2:<6>; 3:<2,17>; 4:<1>` và `Microsoft: 1:<1>; 2:<1,21>; 3:<3>; 5:<16,22,51>`. Tìm kết quả `Gates /2 Microsoft` và phân vùng mọi giá trị $k$ cho tập kết quả khác nhau.",
          "solutionSteps": [
            "**Bước 1 (Giao `docID`)**: Các tài liệu chứa cả hai từ là `{1, 2, 3}`.",
            "**Bước 2 (Tính khoảng cách nhỏ nhất từng tài liệu)**:\n- Doc 1: $|3 - 1| = 2$\n- Doc 2: $\\min(|6 - 1|, |6 - 21|) = \\min(5, 15) = 5$\n- Doc 3: $\\min(|2 - 3|, |17 - 3|) = \\min(1, 14) = 1$",
            "**Bước 3 (Phân khoảng theo $k$)**:\n- Với $k = 2$: chọn các tài liệu có $d_{\\min} \\le 2 \\Rightarrow$ `{1, 3}`.\n- Các khoảng giá trị $k$: $k = 1 \\rightarrow \\{3\\}$; $k \\in \\{2, 3, 4\\} \\rightarrow \\{1, 3\\}$; $k \\ge 5 \\rightarrow \\{1, 2, 3\\}$."
          ],
          "finalAnswer": "`Gates /2 Microsoft` = **`{1, 3}`**. Các miền $k$ khác nhau: **$k=1 \\Rightarrow \\{3\\}$; $2 \\le k \\le 4 \\Rightarrow \\{1, 3\\}$; $k \\ge 5 \\Rightarrow \\{1, 2, 3\\}$**."
        }
      ],
      "mnemonics": [
        "**Cụm từ = chênh đúng `+1` có hướng** (`p2 - p1 == 1`); **Độ gần `/k` = chênh `<= k` hai chiều** (`abs(p1 - p2) <= k`).",
        "Trong `PositionalIntersect`, dùng `collections.deque` thay vì `list.pop(0)` để đạt đúng thời gian tuyến tính $O(|pos_1| + |pos_2|)$!"
      ],
      "commonTraps": [
        "Nhầm `pos2 - pos1 <= k` (chỉ 1 chiều) thay vì `abs(pos1 - pos2) <= k` (cả 2 phía) cho toán tử `/k`!",
        "Trong câu `w1 /k w2` với `w1 == w2` (cùng 1 từ), cần tránh ghép một vị trí với chính nó (`pos1 != pos2`).",
        "Bỏ sót trường hợp một từ xuất hiện nhiều lần trong cùng tài liệu (VD Doc 7 có `17, 18` nhưng thiếu `19`!)."
      ],
      "pythonTemplate": "from collections import defaultdict, deque\nimport re\n\ndef build_positional_index(docs):\n    # index[term][doc_id] = [pos1, pos2, ...] (1-indexed)\n    index = defaultdict(lambda: defaultdict(list))\n    for doc_id in sorted(docs.keys()):\n        tokens = re.findall(r'[a-z0-9]+', docs[doc_id].lower())\n        for pos, tok in enumerate(tokens, start=1):\n            index[tok][doc_id].append(pos)\n    return {t: dict(d) for t, d in index.items()}\n\ndef phrase_search(phrase_terms, pos_index):\n    if not phrase_terms or any(t not in pos_index for t in phrase_terms):\n        return []\n    common_docs = set(pos_index[phrase_terms[0]].keys())\n    for t in phrase_terms[1:]:\n        common_docs &= set(pos_index[t].keys())\n    matched = []\n    for d in sorted(common_docs):\n        valid_pos = set(pos_index[phrase_terms[0]][d])\n        for t in phrase_terms[1:]:\n            valid_pos = {p for p in pos_index[t][d] if (p - 1) in valid_pos}\n            if not valid_pos:\n                break\n        if valid_pos:\n            matched.append(d)\n    return matched\n\ndef positional_intersect(post1, post2, k):\n    # post1, post2: sorted list of (doc_id, [pos...])\n    ans = []\n    i = j = 0\n    while i < len(post1) and j < len(post2):\n        d1, pos1 = post1[i]\n        d2, pos2 = post2[j]\n        if d1 == d2:\n            window = deque()\n            p2 = 0\n            for p1_val in pos1:\n                while p2 < len(pos2):\n                    if abs(p1_val - pos2[p2]) <= k:\n                        window.append(pos2[p2])\n                    elif pos2[p2] > p1_val:\n                        break\n                    p2 += 1\n                while window and abs(window[0] - p1_val) > k:\n                    window.popleft()\n                for ps in window:\n                    ans.append((d1, p1_val, ps))\n            i += 1; j += 1\n        elif d1 < d2:\n            i += 1\n        else:\n            j += 1\n    return ans"
    },
    {
      "id": "ex3",
      "tag": "Dạng 3",
      "difficulty": "Trung bình",
      "title": "Xây dựng Chỉ mục quy mô lớn: SPIMI, Multi-way Merge & Logarithmic Merge",
      "relatedChapter": "Chương II",
      "recognition": "Đề yêu cầu mô phỏng từng bước **SPIMI-Invert** chia khối theo giới hạn bộ nhớ, gộp nhiều khối đã sắp xếp (**Multi-way Merge**), hoặc lập bảng trạng thái các chỉ mục $I_0, I_1, I_2, \\dots$ của thuật toán **Gộp theo Logarit (Logarithmic Merge)** tại từng mốc $T$ token.",
      "coreFormulas": [
        {
          "name": "Kích thước các chỉ mục trên đĩa trong Logarithmic Merge",
          "latex": "|Z_0| \\le n, \\qquad |I_i| = 2^i \\cdot n \\quad (i = 0, 1, 2, \\dots)",
          "note": "Trạng thái (I_k ... I_1 I_0) hoạt động đúng như bộ đếm nhị phân!"
        },
        {
          "name": "Độ phức tạp Logarithmic Merge vs Main+Auxiliary",
          "latex": "\\text{Build: } O\\!\\left(T \\log\\frac{T}{n}\\right), \\qquad \\text{Query: } O\\!\\left(\\log\\frac{T}{n}\\right)",
          "note": "So với Main+Aux: Build O(T^2/n), Query O(1)"
        }
      ],
      "steps": [
        { "step": "Bước 1: SPIMI theo từng khối", "detail": "Đọc luồng `(term, docID)`, đưa trực tiếp vào hash table `dict[term].append(docID)` không sắp xếp. Khi đầy ngưỡng khối, sắp xếp các khóa `term` và ghi khối ra." },
        { "step": "Bước 2: Multi-way Merge bằng Min-Heap", "detail": "Đẩy phần tử đầu `(term, block_id, idx)` của mọi khối vào Min-Heap. Mỗi lần `heappop` lấy `term` nhỏ nhất, gom toàn bộ các khối có cùng `term`, hợp (sorted union) danh sách `docID` rồi đẩy phần tử kế tiếp của các khối đó vào heap." },
        { "step": "Bước 3: Logarithmic Merge — Kiểm tra quy ước tràn `Z0`", "detail": "Chú ý sự khác biệt tinh tế trên Slide 40 vs Slide 42: nếu xả `Z0` ngay khi `|Z0| == n` (Slide 40) thì sau $k\\cdot n$ token, vector bit $(I_3 I_2 I_1 I_0)$ là biểu diễn nhị phân của **`k`**; còn nếu xả khi `|Z0| > n` (Slide 42 — `Z0` giữ đầy $n$ token đến khi token thứ $n+1$ tới) thì tại $T = k\\cdot n$, vector bit là biểu diễn nhị phân của **`k - 1`**!" }
      ],
      "presentationTemplate": "1. Nêu rõ kích thước ngưỡng `n` và điều kiện xả `Z0` (`|Z0| == n` hay `|Z0| > n`).\n2. Lập bảng theo từng mốc `T = k * n` với các cột `I3, I2, I1, I0` (ghi rõ phép cộng nhị phân tương ứng).\n3. Với Multi-way Merge, chỉ rõ độ phức tạp $O(P \\log B)$ với $B$ là số khối và $P$ là tổng số postings.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu (Bài tập Chương II — Slide 42): Mô phỏng Logarithmic Merge với `n = 2`, `1 <= T <= 30`",
          "problem": "Với $n = 2$, lập bảng thể hiện tại mỗi thời điểm $T = 2k$ ($1 \\le k \\le 15$) chỉ mục nào trong $I_0, I_1, I_2, I_3$ đang tồn tại trên đĩa. Biết 3 dòng đầu slide cho: `T=2 -> 0 0 0 0`, `T=4 -> 0 0 0 1`, `T=6 -> 0 0 1 0`.",
          "solutionSteps": [
            "**Nhận diện quy luật**: Vì tại $T=2$ ($k=1$) đĩa vẫn là `0 0 0 0`, chứng tỏ $Z_0$ chứa được tối đa $n=2$ token và chỉ xả ra đĩa khi token thứ 3 đến (`|Z0| > n`). Lúc $T = 2k$, có 2 token nằm trong $Z_0$ và $2(k-1)$ token nằm trên đĩa!",
            "**Chuyển sang nhị phân của $(k - 1)$**:\n- $T=2\\ (k=1): 0 = (0000)_2$\n- $T=4\\ (k=2): 1 = (0001)_2 \\Rightarrow I_0$\n- $T=6\\ (k=3): 2 = (0010)_2 \\Rightarrow I_1$\n- $T=8\\ (k=4): 3 = (0011)_2 \\Rightarrow I_1, I_0$\n- $T=10\\ (k=5): 4 = (0100)_2 \\Rightarrow I_2$\n- $T=16\\ (k=8): 7 = (0111)_2 \\Rightarrow I_2, I_1, I_0$\n- $T=18\\ (k=9): 8 = (1000)_2 \\Rightarrow I_3$\n- $T=30\\ (k=15): 14 = (1110)_2 \\Rightarrow I_3, I_2, I_1$"
          ],
          "finalAnswer": "Tại mọi mốc $T = 2k$ ($1 \\le k \\le 15$), trạng thái 4 bit `(I3, I2, I1, I0)` chính xác là **biểu diễn nhị phân 4-bit của `k - 1`** (từ `0000` ở $T=2$ đến `1110` ở $T=30$)."
        }
      ],
      "mnemonics": [
        "**BSBI = Sort trước rồi ghi** (cần global `termID`); **SPIMI = Hash thẳng không sort token** (chỉ sort `term` lúc ghi khối).",
        "**Logarithmic Merge = Bộ đếm nhị phân có nhớ!** $I_0 = 2^0 n$, $I_1 = 2^1 n$, $I_2 = 2^2 n$..."
      ],
      "commonTraps": [
        "Nhầm lẫn 2 quy ước xả `Z0`: Slide 40 viết `if |Z0| = n` cho ra `binary(T // n)`, còn bảng bài tập Slide 42 cho `T=2 -> 0000` tương ứng `binary((T - 1) // n)` — khi thi Code phải đọc cực kỹ đề yêu cầu điều kiện nào!",
        "Trong SPIMI quên khử trùng lặp `docID` khi một thuật ngữ xuất hiện nhiều lần trong cùng một tài liệu."
      ],
      "pythonTemplate": "import heapq\n\ndef spimi_build_blocks(token_stream, block_limit):\n    blocks = []\n    dictionary = {}\n    count = 0\n    for term, doc_id in token_stream:\n        if term not in dictionary:\n            dictionary[term] = []\n        if not dictionary[term] or dictionary[term][-1] != doc_id:\n            dictionary[term].append(doc_id)\n        count += 1\n        if count == block_limit:\n            blocks.append([(t, dictionary[t]) for t in sorted(dictionary)])\n            dictionary, count = {}, 0\n    if dictionary:\n        blocks.append([(t, dictionary[t]) for t in sorted(dictionary)])\n    return blocks\n\ndef multiway_merge(blocks):\n    # Moi block la list cac (term, [sorted doc_ids])\n    heap = []\n    for b_id, blk in enumerate(blocks):\n        if blk:\n            heapq.heappush(heap, (blk[0][0], b_id, 0))\n    merged = []\n    while heap:\n        term, b_id, idx = heapq.heappop(heap)\n        doc_set = set(blocks[b_id][idx][1])\n        if idx + 1 < len(blocks[b_id]):\n            heapq.heappush(heap, (blocks[b_id][idx + 1][0], b_id, idx + 1))\n        while heap and heap[0][0] == term:\n            _, b2, idx2 = heapq.heappop(heap)\n            doc_set.update(blocks[b2][idx2][1])\n            if idx2 + 1 < len(blocks[b2]):\n                heapq.heappush(heap, (blocks[b2][idx2 + 1][0], b2, idx2 + 1))\n        merged.append((term, sorted(doc_set)))\n    return merged\n\ndef simulate_log_merge(T_total, n, flush_on_exceed=False):\n    # flush_on_exceed=False -> flush khi |Z0| == n (Slide 40)\n    # flush_on_exceed=True  -> flush khi |Z0| > n (Slide 42)\n    disk = set()\n    z0 = 0\n    for _ in range(T_total):\n        z0 += 1\n        if (not flush_on_exceed and z0 == n) or (flush_on_exceed and z0 > n):\n            # neu flush_on_exceed: xa n token cu, giu lai 1 token moi trong z0\n            i = 0\n            while i in disk:\n                disk.remove(i)\n                i += 1\n            disk.add(i)\n            z0 = 1 if flush_on_exceed else 0\n    return sorted(disk)"
    },
    {
      "id": "ex4",
      "tag": "Dạng 4",
      "difficulty": "Cơ bản",
      "title": "Quy luật Heaps & Zipf và Tính dung lượng Nén Từ điển",
      "relatedChapter": "Chương III",
      "recognition": "Đề cho số token $T$ và số thuật ngữ phân biệt $M$ tại 2 mốc để dự báo từ vựng theo **Heaps' Law**, cho hạng $i$ và tần suất để tính theo **Zipf's Law**, hoặc cho $M$ thuật ngữ yêu cầu tính dung lượng Từ điển (Fixed-width, String, Blocking với $k=4, 8, 16$, Front-coding) và số lần so sánh tìm kiếm nhị phân.",
      "coreFormulas": [
        {
          "name": "Định luật Heaps (giải hệ 2 điểm)",
          "latex": "M = k T^b \\implies b = \\frac{\\log_{10}(M_2 / M_1)}{\\log_{10}(T_2 / T_1)}, \\qquad k = \\frac{M_1}{T_1^b}",
          "note": "Thường 0.4 <= b <= 0.6; k từ 30 đến 100"
        },
        {
          "name": "Định luật Zipf",
          "latex": "\\text{cf}_i = \\frac{K}{i} = \\frac{\\text{cf}_1}{i}",
          "note": "Quan hệ tuyến tính trên đồ thị log-log: log(cf_i) = log(K) - log(i)"
        },
        {
          "name": "Dung lượng Từ điển dạng chuỗi có Phân khối k (Slide 18–23)",
          "latex": "\\text{Bytes/term} = 4_{\\text{freq}} + 4_{\\text{postPtr}} + \\bar{L}_{\\text{term}} + \\frac{p_{\\text{term}}}{k} + 1_{\\text{len}}",
          "note": "Với RCV1: L_bar = 8B, p_term = 3B. Khi k=1 (không phân khối) không cần 1B lưu độ dài nên = 4+4+8+3 = 19B/term"
        }
      ],
      "steps": [
        { "step": "Bước 1 (Heaps)", "detail": "Lấy tỉ số $M_2/M_1 = (T_2/T_1)^b$, lấy logarit 2 vế tìm $b$, thay lại tìm $k$, cuối cùng tính $M_{\\text{new}} = k \\cdot T_{\\text{new}}^b$." },
        { "step": "Bước 2 (Blocking)", "detail": "Xác định số byte cố định mỗi term (`4B freq + 4B postings_ptr + 8B chuỗi = 16B`). Không phân khối tốn thêm `3B` con trỏ $\\Rightarrow 19\\text{B/term}$. Có phân khối kích thước $k$ tốn thêm `(3/k + 1) B/term`." },
        { "step": "Bước 3 (Chi phí tìm kiếm Blocking)", "detail": "Tìm nhị phân trên $M/k$ khối tốn $\\approx \\log_2(M/k)$ phép so sánh, cộng thêm duyệt tuyến tính trung bình $(k+1)/2$ (hoặc $\\approx k/2$) bước trong khối." }
      ],
      "presentationTemplate": "1. Ghi công thức tổng quát trước khi thay số.\n2. Giữ đầy đủ đơn vị (bytes vs MB, $1\\text{ MB} = 10^6\\text{ B}$ theo quy ước slide RCV1: $400.000 \\times 19 = 7{,}6\\text{ MB}$).\n3. Với bài so sánh `k = 4, 8, 16`, kẻ bảng 3 cột: `k`, `Dung lượng (MB)`, `Tiết kiệm so với 7.6 MB`.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu 1 (Bài tập Chương III — Slide 10): Dự báo từ vựng Web bằng Heaps' Law",
          "problem": "Một bộ sưu tập trang web có: $10.000$ token đầu tiên gồm $3.000$ term khác nhau; $1.000.000$ token đầu tiên gồm $30.000$ term khác nhau. Một công cụ tìm kiếm lập chỉ mục $2 \\times 10^{10}$ trang, trung bình $200$ token/trang. Dự đoán kích thước từ vựng $M$?",
          "solutionSteps": [
            "**Bước 1 (Tìm $b$)**: $\\dfrac{M_2}{M_1} = \\left(\\dfrac{T_2}{T_1}\\right)^b \\Rightarrow \\dfrac{30.000}{3.000} = \\left(\\dfrac{10^6}{10^4}\\right)^b \\Rightarrow 10 = 100^b = 10^{2b} \\Rightarrow b = 0{,}5$.",
            "**Bước 2 (Tìm $k$)**: $k = \\dfrac{M_1}{T_1^{0{,}5}} = \\dfrac{3.000}{\\sqrt{10.000}} = \\dfrac{3.000}{100} = 30$.",
            "**Bước 3 (Tính tổng $T$ và dự báo $M$)**:\n$T = 2 \\times 10^{10} \\times 200 = 4 \\times 10^{12}$ tokens.\n$M = 30 \\times (4 \\times 10^{12})^{0{,}5} = 30 \\times 2 \\times 10^6 = 60.000.000$ terms.",
            "**Lưu ý phụ (Slide 10)**: Nếu bao gồm lỗi chính tả (không tự sửa), số từ lạ tăng liên tục khiến tham số $b$ và $k$ lớn hơn $\\Rightarrow$ kích thước từ vựng $M$ tăng nhanh hơn hẳn!"
          ],
          "finalAnswer": "Kích thước từ vựng dự báo theo Heaps' Law là **$M = 60.000.000$ ($6 \\times 10^7$) thuật ngữ**."
        },
        {
          "title": "Ví dụ mẫu 2 (Bài tập Chương III — Slide 23): Tiết kiệm bộ nhớ Blocking với $k = 4, 8, 16$",
          "problem": "Trên RCV1 ($M = 400.000$ terms, dung lượng từ điển chuỗi gốc = $7{,}6$ MB với 19B/term gồm 4B freq + 4B postings ptr + 8B chuỗi + 3B term ptr). Tính dung lượng và mức tiết kiệm khi dùng Blocking với $k = 4, 8, 16$.",
          "solutionSteps": [
            "Với mỗi khối $k$ từ, ta tiết kiệm $(k-1)\\times 3$ byte con trỏ nhưng tốn thêm $k \\times 1$ byte lưu độ dài $\\Rightarrow$ mỗi term tốn $16 + 1 + 3/k = 17 + 3/k$ bytes.",
            "- **$k = 4$**: $17 + 0{,}75 = 17{,}75\\text{ B/term} \\Rightarrow 400.000 \\times 17{,}75 = \\mathbf{7{,}100\\text{ MB}}$ (tiết kiệm **0,500 MB**).",
            "- **$k = 8$**: $17 + 0{,}375 = 17{,}375\\text{ B/term} \\Rightarrow 400.000 \\times 17{,}375 = \\mathbf{6{,}950\\text{ MB}}$ (tiết kiệm **0,650 MB**).",
            "- **$k = 16$**: $17 + 0{,}1875 = 17{,}1875\\text{ B/term} \\Rightarrow 400.000 \\times 17{,}1875 = \\mathbf{6{,}875\\text{ MB}}$ (tiết kiệm **0,725 MB**)."
          ],
          "finalAnswer": "Dung lượng giảm dần từ 7,6 MB xuống **7,100 MB ($k=4$)**, **6,950 MB ($k=8$)** và **6,875 MB ($k=16$)** — tuy nhiên lợi ích biên giảm mạnh trong khi chi phí duyệt tuyến tính trong khối tăng tuyến tính theo $k/2$!"
        }
      ],
      "mnemonics": [
        "**Heaps = M (Vocab)** tăng theo $T^b$ ($b \\approx 0{,}5$, tức căn bậc hai); **Zipf = cf (Tần suất)** giảm theo $1/i$.",
        "Nhớ 4 mốc RCV1: **11,2 MB (Fixed) $\\rightarrow$ 7,6 MB (String) $\\rightarrow$ 7,1 MB (Blocking $k=4$) $\\rightarrow$ 5,9 MB (Front-coding)**."
      ],
      "commonTraps": [
        "Quên cộng thêm `1 byte/term` lưu độ dài chuỗi khi áp dụng Blocking!",
        "Dùng độ dài trung bình token (4,5 byte) thay vì độ dài trung bình word type (7,5–8 byte) khi tính kích thước Từ điển."
      ],
      "pythonTemplate": "import math\n\ndef heaps_fit_and_predict(T1, M1, T2, M2, T_target):\n    b = math.log10(M2 / M1) / math.log10(T2 / T1)\n    k = M1 / (T1 ** b)\n    M_pred = k * (T_target ** b)\n    return k, b, M_pred\n\ndef dictionary_size_mb(M, k_block=1, avg_term_bytes=8, freq_b=4, post_ptr_b=4, term_ptr_b=3):\n    if k_block == 1:\n        bytes_per_term = freq_b + post_ptr_b + avg_term_bytes + term_ptr_b\n    else:\n        bytes_per_term = freq_b + post_ptr_b + avg_term_bytes + (term_ptr_b / k_block) + 1\n    return (M * bytes_per_term) / 1e6"
    },
    {
      "id": "ex5",
      "tag": "Dạng 5",
      "difficulty": "Trọng tâm thi",
      "title": "Nén & Giải nén Postings: Gap Encoding, Elias Gamma & Variable Byte (VB)",
      "relatedChapter": "Chương III",
      "recognition": "Đề cho danh sách `docID` tăng dần yêu cầu nén bằng **Gap + Elias Gamma** hoặc **Gap + Variable Byte (VB)**, hoặc cho một chuỗi bit/byte đã nén yêu cầu giải mã khôi phục lại danh sách `docID` gốc (dạng bài cực kỳ phổ biến trong đề thi Code!).",
      "coreFormulas": [
        {
          "name": "Chuyển đổi docID <-> Gaps",
          "latex": "g_1 = d_1,\\quad g_i = d_i - d_{i-1} \\;(i \\ge 2) \\qquad\\Longleftrightarrow\\qquad d_i = \\sum_{j=1}^{i} g_j",
          "note": "Mọi gap g_i >= 1 (vì docID tăng nghiêm ngặt)"
        },
        {
          "name": "Mã hóa Elias Gamma cho số nguyên dương G",
          "latex": "\\text{Gamma}(G) = \\underbrace{1\\dots 1}_{L}\\,0\\,\\text{offset}, \\quad L = \\lfloor \\log_2 G \\rfloor, \\quad \\text{Tổng bit} = 2\\lfloor \\log_2 G \\rfloor + 1",
          "note": "offset là chuỗi nhị phân của G bỏ bit 1 đầu tiên; Gamma(1) = '0'"
        },
        {
          "name": "Mã hóa Variable Byte (VB) chuẩn IIR",
          "latex": "G = \\sum_{r=0}^{m-1} b_r \\cdot 128^r \\;(0 \\le b_r \\le 127), \\quad \\text{Byte cuối: } b_0 + 128 \\;(c=1), \\quad \\text{Các byte trước: } b_r \\;(c=0)",
          "note": "Chuỗi byte ghi theo thứ tự Big-Endian từ b_{m-1} xuống b_0"
        }
      ],
      "steps": [
        { "step": "Bước 1: Tính Gaps", "detail": "Chuyển dãy `docID` tăng dần `[d1, d2, d3, ...]` thành `[d1, d2-d1, d3-d2, ...]`." },
        { "step": "Bước 2A: Mã hóa / Giải mã Elias Gamma", "detail": "- **Mã hóa**: đổi $G$ sang nhị phân `bin(G)[2:]`, lấy `offset = b[1:]`, độ dài `L = len(offset)`, ghép `'1'*L + '0' + offset`.\n- **Giải mã**: đếm số bit `'1'` liên tiếp cho đến khi gặp bit `'0'` $\\rightarrow$ được `L`, đọc tiếp đúng `L` bit làm `offset`, khôi phục $G = \\text{int}('1' + \\text{offset}, 2)$." },
        { "step": "Bước 2B: Mã hóa / Giải mã Variable Byte (VB)", "detail": "- **Mã hóa**: lặp `bytes.insert(0, G % 128); G //= 128` cho tới khi `G == 0`; sau đó cộng `128` (`|= 0x80`) vào **byte cuối cùng**.\n- **Giải mã**: đặt `n = 0`, duyệt từng byte `b`: nếu `b < 128` thì `n = 128 * n + b`; nếu `b >= 128` thì `n = 128 * n + (b - 128)`, xuất `n` và đặt lại `n = 0`." },
        { "step": "Bước 3: Khôi phục docID", "detail": "Cộng dồn (prefix sum) các gap giải mã được để ra danh sách `docID` gốc." }
      ],
      "presentationTemplate": "1. Trình bày rõ 3 dòng: `docIDs -> gaps -> bitstring/bytes`.\n2. Với Gamma: tách dấu phẩy rõ phần `Unary(length)` và `offset` khi trình bày tay, rồi ghép liền không dấu phẩy ở đáp án cuối.\n3. Với VB: tách từng nhóm 8 bit và gạch chân bit MSB (`0` ở byte trước, `1` ở byte cuối cùng của mỗi số).",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu (Chương III — Slide 33 & Slide 38): Nén `[824, 829, 215406]` bằng VB và giải mã chuỗi Gamma `1110101010011000`",
          "problem": "(a) Mã hóa danh sách `docID = [824, 829, 215406]` bằng Gap + Variable Byte.\n(b) Giải mã chuỗi bit Gamma `1110101010011000` thành dãy gap và dãy `docID`.",
          "solutionSteps": [
            "**Câu (a) — Gap + Variable Byte**:\n- Gaps: `[824, 829 - 824, 215406 - 829] = [824, 5, 214577]`.\n- `824 = 6 * 128 + 56`: byte đầu `6 = 00000110`, byte cuối `56 + 128 = 184 = 10111000`.\n- `5 < 128`: byte cuối duy nhất `5 + 128 = 133 = 10000101`.\n- `214577 = 13 * 128^2 + 12 * 128 + 49`: các byte `13 (00001101)`, `12 (00001100)`, `49 + 128 = 177 (10110001)`.",
            "**Câu (b) — Giải mã Gamma `1110101010011000`**:\n- Số 1: `1110` (3 số 1 $\\Rightarrow L=3$) + `101` $\\Rightarrow (1101)_2 = 13$.\n- Số 2: `0` (0 số 1 $\\Rightarrow L=0$) + rỗng $\\Rightarrow (1)_2 = 1$.\n- Số 3: `10` ($L=1$) + `0` $\\Rightarrow (10)_2 = 2$.\n- Số 4: `110` ($L=2$) + `00` $\\Rightarrow (100)_2 = 4$.\n- Dãy gaps = `[13, 1, 2, 4]` $\\Rightarrow$ Cộng dồn `docIDs` = `[13, 14, 16, 20]`."
          ],
          "finalAnswer": "(a) VB = **`00000110 10111000 10000101 00001101 00001100 10110001`** (6 bytes).\n(b) Gaps = **`[13, 1, 2, 4]`** $\\Rightarrow$ docIDs = **`[13, 14, 16, 20]`**."
        }
      ],
      "mnemonics": [
        "**Gamma = Unary(số bit bỏ đi) + Phần đuôi bỏ bit 1 đầu** — tổng bit LUÔN LÀ SỐ LẺ ($2L+1$).",
        "**VB trong IIR = Bit 1 báo HẾT SỐ (stop bit ở byte cuối!)** — đừng nhầm với Protobuf Varint (bit 1 báo tiếp tục)!"
      ],
      "commonTraps": [
        "Quên chuyển `docID` sang **Gap** trước khi mã hóa (hoặc quên cộng dồn ngược lại thành `docID` khi giải mã)!",
        "Đảo ngược quy ước bit tiếp tục `c` của Variable Byte (trong slide IIR, `c = 1` ở byte CUỐI, `c = 0` ở các byte trước).",
        "Quên trường hợp biên `G = 1` trong Gamma (`Gamma(1) = '0'`) hoặc `G = 0` trong VB (nếu `docID` bắt đầu từ 0 thì VB vẫn phải xuất 1 byte `10000000`, nhưng Gamma chỉ định nghĩa cho số nguyên dương $G \\ge 1$!)."
      ],
      "pythonTemplate": "def docids_to_gaps(docids):\n    if not docids:\n        return []\n    return [docids[0]] + [docids[i] - docids[i - 1] for i in range(1, len(docids))]\n\ndef gaps_to_docids(gaps):\n    res, acc = [], 0\n    for g in gaps:\n        acc += g\n        res.append(acc)\n    return res\n\ndef gamma_encode_num(n):\n    # n >= 1\n    b = bin(n)[2:]\n    offset = b[1:]\n    return ('1' * len(offset)) + '0' + offset\n\ndef gamma_encode_list(docids):\n    return ''.join(gamma_encode_num(g) for g in docids_to_gaps(docids))\n\ndef gamma_decode_bits(bitstr):\n    gaps = []\n    i, L_total = 0, len(bitstr)\n    while i < L_total:\n        ones = 0\n        while i < L_total and bitstr[i] == '1':\n            ones += 1\n            i += 1\n        i += 1  # bo qua bit '0' ket thuc Unary\n        offset = bitstr[i:i + ones]\n        i += ones\n        gaps.append(int('1' + offset, 2))\n    return gaps_to_docids(gaps)\n\ndef vb_encode_num(n):\n    out = []\n    while True:\n        out.append(n % 128)\n        if n < 128:\n            break\n        n //= 128\n    out.reverse()\n    out[-1] |= 0x80  # dat c = 1 o byte cuoi cung\n    return out\n\ndef vb_encode_list(docids):\n    bs = []\n    for g in docids_to_gaps(docids):\n        bs.extend(vb_encode_num(g))\n    return bs\n\ndef vb_decode_bytes(byte_list):\n    gaps = []\n    n = 0\n    for b in byte_list:\n        if b < 128:\n            n = 128 * n + b\n        else:\n            n = 128 * n + (b - 128)\n            gaps.append(n)\n            n = 0\n    return gaps_to_docids(gaps)"
    },
    {
      "id": "ex6",
      "tag": "Dạng 6",
      "difficulty": "Trung bình",
      "title": "Truy vấn Wildcard (*) bằng Permuterm Index & Character k-gram Index",
      "relatedChapter": "Chương IV",
      "recognition": "Đề cho từ điển các thuật ngữ và truy vấn chứa một hoặc nhiều dấu `*` (`mon*`, `*llo`, `*ell*`, `h*lo`, `h*a*o`), yêu cầu xây dựng **Permuterm Index** hoặc **Bigram / k-gram Index**, xác định chuỗi tra cứu, liệt kê ứng viên và thực hiện bước **hậu lọc (post-filtering)**.",
      "coreFormulas": [
        {
          "name": "Phép xoay vòng Permuterm cho từ w",
          "latex": "\\text{Rotations}(w\\$) = \\bigl\\{ s[i:] + s[:i] \\mid s = w\\$,\\; 0 \\le i < |s| \\bigr\\}",
          "note": "Tra cứu wildcard bằng cách thêm `$` vào truy vấn rồi xoay đưa `*` ra cuối cùng"
        },
        {
          "name": "Tập k-gram biên của từ w",
          "latex": "\\text{kgrams}(w) = \\bigl\\{ (\\$w\\$)[i : i+k] \\mid 0 \\le i \\le |w| + 2 - k \\bigr\\}",
          "note": "VD k=2 (bigram) của 'month': $m, mo, on, nt, th, h$"
        }
      ],
      "steps": [
        { "step": "Bước 1A (Permuterm)", "detail": "Thêm `$` vào cuối truy vấn. Nếu có 1 dấu `*`, xoay vòng chuỗi để đưa `*` về cuối cùng, lấy phần tiền tố trước `*` để tra cứu (binary search / `bisect` trên danh sách phép xoay đã sắp xếp). Nếu có nhiều `*` (dạng `X*Y*Z`), tra tiền tố `Z$X` rồi hậu lọc khớp toàn bộ mẫu." },
        { "step": "Bước 1B (k-gram)", "detail": "Thêm `$` ở đầu và cuối truy vấn (`$q$`), tách thành các mảnh không chứa `*`. Với mỗi mảnh có độ dài $\\ge k$, rút trích mọi k-gram. Lấy giao (`AND`) danh sách thuật ngữ của tất cả các k-gram đó." },
        { "step": "Bước 2 (Hậu lọc — Post-filtering)", "detail": "BẮT BUỘC kiểm tra lại mỗi thuật ngữ ứng viên bằng mẫu wildcard gốc (chuyển `*` thành regex `.*` với `^...$`) để loại bỏ dương tính giả (VD `mon*` qua bigram `$m AND mo AND on` bị dính `moon`; `h*a*o` qua Permuterm `o$h*` bị dính `hello`)." }
      ],
      "presentationTemplate": "1. Chỉ rõ bộ phép xoay Permuterm (hoặc danh sách k-gram) tạo từ truy vấn.\n2. Liệt kê tập thuật ngữ ứng viên trước khi lọc.\n3. Áp dụng hậu lọc và xuất danh sách thuật ngữ cuối cùng (hoặc danh sách `docID` hợp của các thuật ngữ đó theo thứ tự tăng dần).",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu (Chương IV — Slide 7 & Slide 10): Xử lý `h*a*o` bằng Permuterm và `mon*` bằng Bigram",
          "problem": "(a) Từ điển gồm `{hello, halo, hero, help}`. Tra cứu `h*a*o` bằng Permuterm Index.\n(b) Từ điển gồm `{monk, moon, month, among}`. Tra cứu `mon*` bằng Bigram Index.",
          "solutionSteps": [
            "**Câu (a) — Permuterm cho `h*a*o`**:\n- Dạng `X*Y*Z` với `X=h, Y=a, Z=o` $\\Rightarrow$ tra `Z$X* = o$h*`.\n- Các phép xoay bắt đầu bằng `o$h`: `o$hell` (`hello`), `o$hal` (`halo`), `o$her` (`hero`).\n- Hậu lọc theo mẫu `^h.*a.*o$`: loại `hello` và `hero`, chỉ giữ **`halo`**.",
            "**Câu (b) — Bigram cho `mon*`**:\n- Thêm biên: `$mon*$` $\\rightarrow$ mảnh không chứa `*` có độ dài $\\ge 2$ là `$mon` $\\rightarrow$ bigrams: **`$m`**, **`mo`**, **`on`**.\n- Giao các tập thuật ngữ chứa `$m`, `mo`, `on`: `monk` (`$m, mo, on, nk, k$`), `moon` (`$m, mo, oo, on, n$`), `month` (`$m, mo, on, nt, th, h$`) $\\Rightarrow$ ứng viên = `{monk, moon, month}` (`among` thiếu `$m`).\n- Hậu lọc theo mẫu `^mon.*$`: loại dương tính giả `moon`, kết quả = **`{monk, month}`**."
          ],
          "finalAnswer": "(a) `h*a*o` $\\rightarrow$ **`[halo]`**.\n(b) `mon*` $\\rightarrow$ ứng viên `[monk, month, moon]` $\\rightarrow$ sau hậu lọc: **`[monk, month]`**."
        }
      ],
      "mnemonics": [
        "**Nhớ quy tắc Permuterm bằng 1 câu duy nhất**: Thêm `$` vào cuối truy vấn, rồi **xoay trái đưa `*` ra tận cùng bên phải**! (`h*lo$` $\\rightarrow$ `lo$h*`; `*ell*` $\\rightarrow$ bỏ 1 `*` thành `ell*`).",
        "**k-gram KHÔNG BAO GIỜ quên Post-filtering** (luôn nhớ cặp kinh điển `mon*` bị dính `moon`!)."
      ],
      "commonTraps": [
        "Quên hậu lọc (Post-filtering) cho `k-gram` hoặc cho `Permuterm` có $\\ge 2$ dấu `*` (`X*Y*Z`).",
        "Trường hợp truy vấn wildcard ngắn hơn $k$ (VD `*a*` với $k=2$): không sinh được bigram nào, phải fallback duyệt từ điển hoặc kiểm tra regex trực tiếp!",
        "Trong Permuterm quên trường hợp `*X*` (2 dấu `*` ở 2 đầu): chuỗi tra cứu là `X*` (KHÔNG chứa `$`!)."
      ],
      "pythonTemplate": "import bisect\nimport re\nfrom collections import defaultdict\n\nclass PermutermIndex:\n    def __init__(self, vocab):\n        entries = []\n        for w in vocab:\n            s = w + '$'\n            for i in range(len(s)):\n                entries.append((s[i:] + s[:i], w))\n        entries.sort()\n        self.rotations = [e[0] for e in entries]\n        self.terms = [e[1] for e in entries]\n\n    def _prefix_lookup(self, prefix):\n        lo = bisect.bisect_left(self.rotations, prefix)\n        res = set()\n        while lo < len(self.rotations) and self.rotations[lo].startswith(prefix):\n            res.add(self.terms[lo])\n            lo += 1\n        return res\n\n    def query(self, pattern):\n        regex = re.compile('^' + '.*'.join(re.escape(p) for p in pattern.split('*')) + '$')\n        stars = pattern.count('*')\n        if stars == 0:\n            cands = self._prefix_lookup(pattern + '$')\n        elif stars == 1:\n            left, right = pattern.split('*')\n            cands = self._prefix_lookup(right + '$' + left)\n        else:\n            parts = pattern.split('*')\n            if parts[0] == '' and parts[-1] == '' and len(parts) == 3:\n                cands = self._prefix_lookup(parts[1])\n            else:\n                cands = self._prefix_lookup(parts[-1] + '$' + parts[0])\n        return sorted(w for w in cands if regex.match(w))\n\nclass KGramIndex:\n    def __init__(self, vocab, k=2):\n        self.k = k\n        self.vocab = sorted(vocab)\n        self.index = defaultdict(set)\n        for w in vocab:\n            padded = '$' + w + '$'\n            for i in range(len(padded) - k + 1):\n                self.index[padded[i:i + k]].add(w)\n\n    def query(self, pattern):\n        regex = re.compile('^' + '.*'.join(re.escape(p) for p in pattern.split('*')) + '$')\n        padded = '$' + pattern + '$'\n        grams = []\n        for seg in padded.split('*'):\n            for i in range(len(seg) - self.k + 1):\n                grams.append(seg[i:i + self.k])\n        if not grams:\n            cands = set(self.vocab)\n        else:\n            sets = [self.index.get(g, set()) for g in grams]\n            sets.sort(key=len)\n            cands = set(sets[0])\n            for s in sets[1:]:\n                cands &= s\n        return sorted(w for w in cands if regex.match(w))"
    },
    {
      "id": "ex7",
      "tag": "Dạng 7",
      "difficulty": "Nâng cao",
      "title": "Sửa lỗi chính tả: Damerau–Levenshtein & Noisy Channel (Unigram + Bigram)",
      "relatedChapter": "Chương IV",
      "recognition": "Đề yêu cầu tính **khoảng cách chỉnh sửa Damerau–Levenshtein** (gồm cả phép hoán đổi 2 ký tự liền kề — transposition), xác định loại lỗi (`ins`, `del`, `sub`, `trans`), tính điểm **Noisy Channel** $P(x|w)P(w)$ (có thể kèm Add-1 smoothing), hoặc chọn câu sửa lỗi real-word bằng **Bigram LM + nội suy tuyến tính**.",
      "coreFormulas": [
        {
          "name": "Quy hoạch động Damerau–Levenshtein (OSA)",
          "latex": "dp[i][j] = \\min\\begin{cases} dp[i-1][j] + 1 & (\\text{deletion}) \\\\ dp[i][j-1] + 1 & (\\text{insertion}) \\\\ dp[i-1][j-1] + \\mathbb{I}(a_i \\neq b_j) & (\\text{substitution}) \\\\ dp[i-2][j-2] + 1 & \\text{nếu } i,j \\ge 2,\\; a_i = b_{j-1},\\; a_{i-1} = b_j \\;(\\text{transposition}) \\end{cases}",
          "note": "Độ phức tạp thời gian & bộ nhớ O(|a| * |b|)"
        },
        {
          "name": "Noisy Channel + Add-1 Smoothing + Bigram Nội suy",
          "latex": "\\hat{w} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)^{\\lambda}, \\qquad P_{\\text{li}}(w_k \\mid w_{k-1}) = \\lambda_1 P_{\\text{uni}}(w_k) + (1 - \\lambda_1) \\frac{C(w_{k-1}, w_k)}{C(w_{k-1})}",
          "note": "Tính trong không gian log: log P(x|w) + log P(w) để tránh underflow!"
        }
      ],
      "steps": [
        { "step": "Bước 1: Lập bảng DP Damerau–Levenshtein", "detail": "Khởi tạo `dp[i][0] = i`, `dp[0][j] = j`. Duyệt `i = 1..m`, `j = 1..n` tính min của 3 phép Levenshtein + kiểm tra điều kiện hoán đổi `a[i-1] == b[j-2]` và `a[i-2] == b[j-1]`." },
        { "step": "Bước 2: Sinh ứng viên hợp lệ", "detail": "Lọc các từ $w$ trong từ điển có `dist(x, w) <= k` (thường $k=1$ hoặc $2$; với real-word nhớ giữ cả $w = x$ với $d = 0$)." },
        { "step": "Bước 3: Chấm điểm Noisy Channel", "detail": "Với mỗi ứng viên $w$, tính $P(w) = C(w)/T$ (hoặc xác suất Bigram ngữ cảnh quanh vị trí lỗi $P(w | w_{\\text{prev}}) \\cdot P(w_{\\text{next}} | w)$) và nhân với $P(x|w)$ (nếu $w = x$ dùng $P(w|w)$). Chọn $\\arg\\max$." }
      ],
      "presentationTemplate": "1. Xác định rõ chiều biến đổi: từ **từ đúng $w$ $\\rightarrow$ từ sai $x$** để không đặt ngược tên lỗi `insertion` vs `deletion`!\n2. Khi `w` dài hơn `x` (VD `actress -> acress`): người gõ đã **xóa** chữ `t` $\\Rightarrow$ **`deletion`**. Khi `w` ngắn hơn `x` (VD `acres -> acress`): người gõ đã **thêm** chữ `s` $\\Rightarrow$ **`insertion`**.\n3. Trình bày bảng ứng viên gồm các cột: `Candidate w`, `Edit type`, `Edit distance`, `P(x|w)`, `P(w)`, `Score = P(x|w)*P(w)`.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu (Bài tập Chương IV — Slide 41 & Slide 49): Phân loại lỗi `acress` và chọn ngữ cảnh Bigram",
          "problem": "(a) Hoàn thành bảng loại lỗi & khoảng cách Damerau–Levenshtein cho từ gõ sai `acress` với 7 ứng viên: `actress`, `across`, `access`, `acres`, `caress`, `actresss`, `acerss`.\n(b) Với ngữ cảnh `...versatile acress whose...`, biết $P(\\text{actress}|\\text{versatile})=2{,}1\\times 10^{-5}$, $P(\\text{whose}|\\text{actress})=10^{-3}$, $P(\\text{across}|\\text{versatile})=2{,}1\\times 10^{-5}$, $P(\\text{whose}|\\text{across})=6\\times 10^{-6}$. So sánh xác suất ngữ cảnh.",
          "solutionSteps": [
            "**Câu (a) — Lưu ý chiều từ đúng `w` $\\rightarrow$ lỗi `acress`**:\n- `actress -> acress`: mất `t` $\\Rightarrow$ **deletion**, $d = 1$.\n- `across -> acress`: `o` thành `e` $\\Rightarrow$ **substitution**, $d = 1$.\n- `access -> acress`: `c` thành `r` $\\Rightarrow$ **substitution**, $d = 1$.\n- `acres -> acress`: dư `s` $\\Rightarrow$ **insertion**, $d = 1$.\n- `caress -> acress`: đảo `ca` thành `ac` $\\Rightarrow$ **transposition**, $d = 1$.\n- `actresss -> acress`: mất `t` và mất `s` (2 deletions) $\\Rightarrow$ $d = 2$.\n- `acerss -> acress`: đảo `er` thành `re` $\\Rightarrow$ **transposition**, $d = 1$.",
            "**Câu (b) — Xác suất Bigram ngữ cảnh**:\n- $P(\\text{versatile actress whose}) \\propto 0{,}000021 \\times 0{,}0010 = 210 \\times 10^{-10}$.\n- $P(\\text{versatile across whose}) \\propto 0{,}000021 \\times 0{,}000006 = 1{,}26 \\times 10^{-10}$ (Slide làm tròn $1 \\times 10^{-10}$).\n$\\Rightarrow$ `actress` áp đảo `across` hơn **160 lần** dù ở mức Unigram `across` từng thắng nhẹ ($2{,}8$ vs $2{,}7$)!"
          ],
          "finalAnswer": "(a) Tất cả đều có $d=1$ trừ `actresss` có $d=2$.\n(b) Nhờ mô hình Bigram ngữ cảnh, **`actress`** chiến thắng áp đảo **`across`**."
        }
      ],
      "mnemonics": [
        "**Chiều đặt tên lỗi luôn đi từ ĐÚNG `w` $\\rightarrow$ SAI `x`**: Người gõ làm RƠI chữ = `deletion` (`actress -> acress`); gõ THỪA chữ = `insertion` (`acres -> acress`)!",
        "**Unigram không phân biệt được Real-word/đồng ngữ** $\\rightarrow$ phải gọi **Bigram + Nội suy**!"
      ],
      "commonTraps": [
        "Đặt ngược `insertion` và `deletion` vì nhìn từ `x -> w` thay vì từ `w -> x`!",
        "Quên nhánh **Transposition** trong hàm DP (viết nhầm Levenshtein thường khiến `caress -> acress` ra `d = 2` thay vì `d = 1`!).",
        "Quên dùng `math.log` khi nhân xác suất câu dài dẫn đến tràn số dưới thành `0.0`."
      ],
      "pythonTemplate": "import math\n\ndef damerau_levenshtein(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1):\n        dp[i][0] = i\n    for j in range(n + 1):\n        dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            cost = 0 if a[i - 1] == b[j - 1] else 1\n            dp[i][j] = min(\n                dp[i - 1][j] + 1,\n                dp[i][j - 1] + 1,\n                dp[i - 1][j - 1] + cost\n            )\n            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:\n                dp[i][j] = min(dp[i][j], dp[i - 2][j - 2] + 1)\n    return dp[m][n]\n\ndef best_noisy_channel(x, vocab_counts, channel_probs, max_dist=1):\n    total = sum(vocab_counts.values())\n    best_w, best_score = None, -1.0\n    for w, cnt in vocab_counts.items():\n        if damerau_levenshtein(x, w) <= max_dist:\n            p_w = cnt / total\n            p_xw = channel_probs.get(w, 0.0)\n            score = p_xw * p_w\n            if score > best_score or (score == best_score and (best_w is None or w < best_w)):\n                best_score, best_w = score, w\n    return best_w, best_score\n\ndef bigram_interp_prob(prev_w, w, uni_counts, bi_counts, total_tokens, lam=0.2):\n    p_uni = uni_counts.get(w, 0) / total_tokens if total_tokens else 0.0\n    c_prev = uni_counts.get(prev_w, 0)\n    p_bi = (bi_counts.get((prev_w, w), 0) / c_prev) if c_prev > 0 else 0.0\n    return lam * p_uni + (1.0 - lam) * p_bi"
    },
    {
      "id": "ex8",
      "tag": "Dạng 8",
      "difficulty": "Trọng tâm thi",
      "title": "Xếp hạng Không gian Vector: Jaccard, TF-IDF & Cosine theo chuẩn SMART lnc.ltc",
      "relatedChapter": "Chương V",
      "recognition": "Đề cho tập $N$ tài liệu và truy vấn $q$, yêu cầu tính **Hệ số Jaccard**, điểm tổng **TF-IDF**, hoặc tính độ tương tự **Cosine** chuẩn SMART **`lnc.ltc`** (trả về Top-$K$ tài liệu có điểm cao nhất) — dạng bài **chắc chắn xuất hiện** trong thi Code cuối kỳ!",
      "coreFormulas": [
        {
          "name": "Hệ số Jaccard",
          "latex": "\\text{Jaccard}(q, d) = \\frac{|q \\cap d|}{|q \\cup d|}",
          "note": "Xem q và d là tập hợp các từ phân biệt (set)"
        },
        {
          "name": "Trọng số SMART `lnc` (cho Tài liệu d)",
          "latex": "w_{t,d}^{\\text{raw}} = 1 + \\log_{10}(\\text{tf}_{t,d}) \\;(\\text{nếu } \\text{tf}_{t,d} > 0), \\qquad \\hat{w}_{t,d} = \\frac{w_{t,d}^{\\text{raw}}}{\\sqrt{\\sum_{u \\in d} (w_{u,d}^{\\text{raw}})^2}}",
          "note": "Tài liệu KHÔNG nhân IDF (chữ 'n' ở vị trí 2)!"
        },
        {
          "name": "Trọng số SMART `ltc` (cho Truy vấn q) & Điểm Cosine",
          "latex": "w_{t,q}^{\\text{raw}} = \\bigl(1 + \\log_{10} \\text{tf}_{t,q}\\bigr) \\cdot \\log_{10}\\!\\left(\\frac{N}{\\text{df}_t}\\right), \\qquad \\cos(\\vec{q}, \\vec{d}) = \\sum_{t \\in q \\cap d} \\hat{w}_{t,q}\\, \\hat{w}_{t,d}",
          "note": "Chuẩn hóa L2 cả vector q và vector d; Cosine là tích vô hướng 2 vector đơn vị"
        }
      ],
      "steps": [
        { "step": "Bước 1: Đếm `tf` và `df`", "detail": "Tokenize và lowercase toàn bộ tài liệu & truy vấn. Với mỗi tài liệu $d$, đếm `tf[t, d]` và cập nhật `df[t] += 1` cho mỗi từ phân biệt xuất hiện trong $d$." },
        { "step": "Bước 2: Tính vector tài liệu (`lnc`) và độ dài `Length[d]`", "detail": "Với mỗi từ $t \\in d$: tính `wt_d = 1 + log10(tf)`. Tính `Length[d] = sqrt(sum(wt_d^2))` (nhớ cộng TẤT CẢ các từ trong tài liệu $d$, kể cả từ không có trong truy vấn!)." },
        { "step": "Bước 3: Tính vector truy vấn (`ltc`)", "detail": "Với mỗi từ $t \\in q$ có trong từ điển (`df[t] > 0`): tính `wt_q = (1 + log10(tf_q)) * log10(N / df[t])`. Tính `norm_q = sqrt(sum(wt_q^2))`, rồi chia để chuẩn hóa `w_q_hat = wt_q / norm_q`." },
        { "step": "Bước 4: Chấm điểm TAAT & Chọn Top-K", "detail": "Duyệt từng term $t \\in q$, cộng dồn `scores[d] += w_q_hat * (wt_d / Length[d])`. Dùng `heapq.nsmallest(K, scores.items(), key=lambda x: (-x[1], x[0]))` để lấy Top-K và phá hòa theo `docID` tăng dần." }
      ],
      "presentationTemplate": "Kẻ bảng tính `lnc.ltc` y hệt Slide 42 gồm các cột:\n- Bên Query (`ltc`): `tf-raw | tf-wt | df | idf | wt | n'lize`\n- Bên Document (`lnc`): `tf-raw | tf-wt | wt | n'lize`\n- Cột cuối: `Prod = q_norm * d_norm`, cộng tổng cột `Prod` ra đúng $\\cos(\\vec{q}, \\vec{d})$!",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu 1 (Chương V — Slide 9): Hệ số Jaccard cho `ides of march`",
          "problem": "Truy vấn `q = ides of march`. Tài liệu 1: `caesar died in march`. Tài liệu 2: `the long march`. Tính điểm Jaccard cho mỗi tài liệu.",
          "solutionSteps": [
            "$q = \\{\\text{ides}, \\text{of}, \\text{march}\\}$ (3 từ).",
            "$d_1 = \\{\\text{caesar}, \\text{died}, \\text{in}, \\text{march}\\}$: $|q \\cap d_1| = 1$ (`march`), $|q \\cup d_1| = 6 \\Rightarrow \\text{Jaccard}(q, d_1) = 1/6 \\approx 0{,}1667$.",
            "$d_2 = \\{\\text{the}, \\text{long}, \\text{march}\\}$: $|q \\cap d_2| = 1$ (`march`), $|q \\cup d_2| = 5 \\Rightarrow \\text{Jaccard}(q, d_2) = 1/5 = 0{,}2000$."
          ],
          "finalAnswer": "$\\text{Jaccard}(q, d_1) = 1/6 \\approx \\mathbf{0{,}1667}$; $\\text{Jaccard}(q, d_2) = 1/5 = \\mathbf{0{,}2000}$ ($d_2$ xếp trên $d_1$ chỉ vì ngắn hơn!)."
        },
        {
          "title": "Ví dụ mẫu 2 (Chương V — Slide 42): Tính trọn vẹn `lnc.ltc` cho `best car insurance`",
          "problem": "Tập $N = 10^6$ tài liệu. Truy vấn `q`: `best car insurance`. Tài liệu `d`: `car insurance auto insurance`. Biết `df`: `auto=5000 (idf=2.3)`, `best=50000 (idf=1.3)`, `car=10000 (idf=2.0)`, `insurance=1000 (idf=3.0)`. Tính $\\cos(\\vec{q}, \\vec{d})$ theo `lnc.ltc`.",
          "solutionSteps": [
            "**Vector Truy vấn (`ltc`)**:\n- `best`: $1 \\times 1{,}3 = 1{,}3$; `car`: $1 \\times 2{,}0 = 2{,}0$; `insurance`: $1 \\times 3{,}0 = 3{,}0$.\n- $\\|\\vec{q}\\|_2 = \\sqrt{1{,}3^2 + 2{,}0^2 + 3{,}0^2} = \\sqrt{14{,}69} \\approx 3{,}8328$.\n- Chuẩn hóa: `best`: $0{,}3392$, `car`: $0{,}5218$, `insurance`: $0{,}7827$.",
            "**Vector Tài liệu (`lnc` — KHÔNG nhân IDF)**:\n- `auto`: $1 + \\log_{10}(1) = 1$; `car`: $1$; `insurance`: $1 + \\log_{10}(2) \\approx 1{,}3010$.\n- $\\|\\vec{d}\\|_2 = \\sqrt{1^2 + 1^2 + 1{,}3010^2} = \\sqrt{3{,}6927} \\approx 1{,}9216$.\n- Chuẩn hóa: `auto`: $0{,}5204$, `car`: $0{,}5204$, `insurance`: $0{,}6770$.",
            "**Tích vô hướng Cosine**:\n$\\cos(\\vec{q}, \\vec{d}) = 0 \\cdot 0{,}5204 + 0{,}3392 \\cdot 0 + 0{,}5218 \\cdot 0{,}5204 + 0{,}7827 \\cdot 0{,}6770 = 0{,}2715 + 0{,}5299 = \\mathbf{0{,}8015}$ (Slide làm tròn 2 chữ số ra `0.80`)."
          ],
          "finalAnswer": "Độ tương tự Cosine chuẩn `lnc.ltc` = **`0.8015`** (xấp xỉ **`0.80`**)."
        }
      ],
      "mnemonics": [
        "**`lnc.ltc` = Đọc từ trái sang phải `Doc.Query`**: Tài liệu là `l-n-c` (**NO IDF!**), Truy vấn là `l-t-c` (**CÓ IDF!**). Cả hai đều dùng `log10` và chuẩn hóa Cosine!",
        "**Cơ số Log trong IR**: TF-IDF dùng **`math.log10`**; Gamma & DCG dùng **`math.log2`**!"
      ],
      "commonTraps": [
        "Quên tính từ `auto` (từ có trong tài liệu nhưng KHÔNG có trong truy vấn) khi tính chuẩn độ dài $\\|\\vec{d}\\|_2$ — lỗi sai phổ biến nhất làm sai toàn bộ kết quả!",
        "Dùng `math.log` (ln tự nhiên) thay vì `math.log10` cho `1 + log10(tf)` và `log10(N/df)`!",
        "Chia cho `0` khi mọi từ trong truy vấn đều có `df == N` (khiến `idf == 0` và `norm_q == 0`) hoặc truy vấn toàn từ OOV."
      ],
      "pythonTemplate": "import math\nimport heapq\nimport re\nfrom collections import Counter, defaultdict\n\ndef tokenize(text):\n    return re.findall(r'[a-z0-9]+', text.lower())\n\nclass VSM_LncLtc:\n    def __init__(self, docs):\n        # docs: dict {doc_id: text}\n        self.N = len(docs)\n        self.postings = defaultdict(list)  # term -> [(doc_id, w_td_raw)]\n        self.doc_lengths = {}\n        self.df = Counter()\n        for doc_id, text in docs.items():\n            counts = Counter(tokenize(text))\n            sq_sum = 0.0\n            for t, tf in counts.items():\n                self.df[t] += 1\n                w = 1.0 + math.log10(tf)\n                self.postings[t].append((doc_id, w))\n                sq_sum += w * w\n            self.doc_lengths[doc_id] = math.sqrt(sq_sum)\n\n    def search(self, query_text, top_k=10):\n        q_counts = Counter(tokenize(query_text))\n        q_weights = {}\n        q_sq = 0.0\n        for t, tf in q_counts.items():\n            if self.df[t] > 0:\n                w = (1.0 + math.log10(tf)) * math.log10(self.N / self.df[t])\n                if w != 0.0:\n                    q_weights[t] = w\n                    q_sq += w * w\n        q_norm = math.sqrt(q_sq)\n        if q_norm == 0.0:\n            return []\n        scores = defaultdict(float)\n        for t, w_q in q_weights.items():\n            w_q_hat = w_q / q_norm\n            for doc_id, w_d in self.postings[t]:\n                scores[doc_id] += w_q_hat * w_d\n        results = []\n        for doc_id, dot in scores.items():\n            if self.doc_lengths[doc_id] > 0:\n                results.append((doc_id, dot / self.doc_lengths[doc_id]))\n        return heapq.nsmallest(top_k, results, key=lambda x: (-x[1], x[0]))"
    },
    {
      "id": "ex9",
      "tag": "Dạng 9",
      "difficulty": "Trọng tâm thi",
      "title": "Đánh giá Hệ thống IR: P, R, F1, P@K, R-Prec, AP/MAP, MRR, DCG/NDCG & Interleaving",
      "relatedChapter": "Chương VI",
      "recognition": "Đề cho chuỗi kết quả xếp hạng dạng `R/N` hoặc `docID` kèm tập ground-truth (nhị phân hoặc đa cấp `0..3`), yêu cầu tính Precision, Recall, F1, P@K, R-Precision, AP, MAP, MRR, DCG/IDCG/NDCG (hoặc cận trên/cận dưới MAP khi chỉ đánh giá top-K), hoặc mô phỏng xếp hạng xen kẽ (Interleaved Ranking).",
      "coreFormulas": [
        {
          "name": "Precision, Recall, F1",
          "latex": "P = \\frac{tp}{tp+fp}, \\qquad R = \\frac{tp}{tp+fn}, \\qquad F_1 = \\frac{2PR}{P+R}",
          "note": "Nếu P + R = 0 thì F1 = 0"
        },
        {
          "name": "Average Precision (AP) & MRR",
          "latex": "\\text{AP} = \\frac{1}{|R_{\\text{total}}|} \\sum_{k:\\, \\text{doc}_k \\text{ relevant}} P@k, \\qquad \\text{RR} = \\frac{1}{k_{\\text{first relevant}}}",
          "note": "CỰC KỲ LƯU Ý: Mẫu số AP luôn là tổng số tài liệu liên quan |R_total| trong toàn bộ sưu tập (không phải số R tìm được trong top-K)!"
        },
        {
          "name": "DCG chuẩn, DCG Web & NDCG",
          "latex": "\\text{DCG}_p^{\\text{std}} = rel_1 + \\sum_{i=2}^{p} \\frac{rel_i}{\\log_2 i}, \\qquad \\text{DCG}_p^{\\text{web}} = \\sum_{i=1}^{p} \\frac{2^{rel_i}-1}{\\log_2(1+i)}, \\qquad \\text{NDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p}",
          "note": "Kiểm tra kỹ đề bài dùng công thức chuẩn (log2 i) hay công thức Web (2^rel - 1 / log2(1+i))"
        }
      ],
      "steps": [
        { "step": "Bước 1: Xác định loại độ liên quan", "detail": "Nhị phân (`R/N` hoặc `0/1`) $\\rightarrow$ dùng `P, R, F1, P@K, R-Prec, AP/MAP, MRR`. Đa cấp (`0, 1, 2, 3`) $\\rightarrow$ dùng `CG, DCG, IDCG, NDCG`." },
        { "step": "Bước 2: Tính chính xác AP & MAP", "detail": "Duyệt danh sách trả về từ vị trí $k = 1 \\dots n$: mỗi khi gặp tài liệu liên quan thứ `rel_seen`, cộng `rel_seen / k` vào tổng; cuối cùng chia cho **tổng số tài liệu liên quan thực sự `|R_total|`** (nếu có tài liệu liên quan nằm ngoài top-$n$, nó đóng góp 0 vào tử số!)." },
        { "step": "Bước 3: Tính DCG, IDCG, NDCG", "detail": "Sắp xếp danh sách mức độ liên quan giảm dần để được dãy lý tưởng `ideal`, cắt lấy top-$p$, tính `IDCG_p`. Nếu `IDCG_p == 0` thì `NDCG_p = 0.0`, ngược lại `DCG_p / IDCG_p`." }
      ],
      "presentationTemplate": "1. Liệt kê vị trí $k$ của từng tài liệu liên quan kèm giá trị $P@k$ tương ứng.\n2. Viết tường minh phân số trước khi đổi sang số thập phân (tránh lỗi làm tròn tích lũy).\n3. Với DCG/NDCG: lập bảng 4 dòng `i | rel_i | discount | rel_i/discount` cho cả Ranking thực tế và Ideal Ranking.",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu 1 (Bài tập Chương VI — Slide 24): So sánh MAP & R-Precision hai hệ thống",
          "problem": "Tổng có 4 tài liệu liên quan. Top-10 của 2 hệ thống:\n- Hệ thống 1: `R N R N N N N N R R`\n- Hệ thống 2: `N R N N R R R N N N`\nTính MAP (AP) và R-Precision của mỗi hệ thống.",
          "solutionSteps": [
            "**Hệ thống 1**: Vị trí `R` là `1, 3, 9, 10`.\n- $P@k$ tại các vị trí `R`: $1/1, 2/3, 3/9, 4/10$.\n- $\\text{AP}_1 = \\frac{1 + 2/3 + 1/3 + 0{,}4}{4} = \\frac{2{,}4}{4} = \\mathbf{0{,}6000}$.\n- **R-Precision** ($R=4$, xem 4 vị trí đầu `R N R N`): $2/4 = \\mathbf{0{,}5000}$.",
            "**Hệ thống 2**: Vị trí `R` là `2, 5, 6, 7`.\n- $P@k$ tại các vị trí `R`: $1/2, 2/5, 3/6, 4/7$.\n- $\\text{AP}_2 = \\frac{0{,}5 + 0{,}4 + 0{,}5 + 4/7}{4} = \\frac{1{,}9714}{4} \\approx \\mathbf{0{,}4929}$.\n- **R-Precision** ($R=4$, xem 4 vị trí đầu `N R N N`): $1/4 = \\mathbf{0{,}2500}$.",
            "**Nhận xét trực giác**: Hệ thống 1 thắng ở cả MAP lẫn R-Precision vì đưa được tài liệu liên quan lên **vị trí đầu tiên (rank 1)** — cho thấy muốn đạt MAP cao, các vị trí top đầu có trọng số ảnh hưởng cực lớn!"
          ],
          "finalAnswer": "Hệ thống 1 (**MAP = 0.6000, R-Prec = 0.50**) vượt trội Hệ thống 2 (**MAP = 0.4929, R-Prec = 0.25**); thứ hạng trên cả hai độ đo hoàn toàn khớp nhau."
        },
        {
          "title": "Ví dụ mẫu 2 (Bài tập Chương VI — Slide 33): Phân tích cận trên/dưới MAP trên Top-20",
          "problem": "Bộ sưu tập $N = 10.000$ tài liệu, tổng $8$ tài liệu liên quan. Top-20 kết quả: `R R N N N N N N R N R N N N R N N N N R` (6 `R` ở các vị trí `1, 2, 9, 11, 15, 20`). Tính P@20, F1@20, AP(top-20), MAP lớn nhất/nhỏ nhất có thể nếu trả về toàn bộ 10.000 tài liệu và sai số tuyệt đối lớn nhất.",
          "solutionSteps": [
            "**(a-b)** $P@20 = 6/20 = 0{,}30$; $R@20 = 6/8 = 0{,}75$; $F_1 = \\frac{2 \\times 0{,}30 \\times 0{,}75}{0{,}30 + 0{,}75} = \\frac{0{,}45}{1{,}05} \\approx \\mathbf{0{,}4286}$.",
            "**(c-d)** Recall 25% ứng với 2 tài liệu `R` đầu (vị trí 2) $\\Rightarrow P = 2/2 = 1{,}0$. Tại mọi mức recall $\\ge 33\\%$ (từ tài liệu `R` thứ 3 trở đi ở các vị trí `9, 11, 15, 20`): $P$ lần lượt là $3/9=0{,}333, 4/11=0{,}364, 5/15=0{,}333, 6/20=0{,}30 \\Rightarrow$ **Precision lớn nhất = $4/11 \\approx 0{,}3636$** (tại vị trí 11!).",
            "**(e) AP khi chỉ lấy top-20**:\n$S_6 = \\frac{1}{1} + \\frac{2}{2} + \\frac{3}{9} + \\frac{4}{11} + \\frac{5}{15} + \\frac{6}{20} = 3{,}330303$.\n$\\text{AP}_{(e)} = S_6 / 8 \\approx \\mathbf{0{,}4163}$.",
            "**(f-h) Cận trên / Cận dưới MAP**:\n- **MAP max** (2 tài liệu `R` còn lại nằm ngay ở hạng 21 và 22): $(S_6 + 7/21 + 8/22) / 8 \\approx \\mathbf{0{,}5034}$.\n- **MAP min** (2 tài liệu `R` còn lại nằm cuối bảng ở hạng 9999 và 10000): $(S_6 + 7/9999 + 8/10000) / 8 \\approx \\mathbf{0{,}4165}$.\n- **Sai số tuyệt đối lớn nhất** khi xấp xỉ bằng (e): $|0{,}5034 - 0{,}4163| \\approx \\mathbf{0{,}0871}$."
          ],
          "finalAnswer": "$P@20 = 0{,}30$; $F_1 = 0{,}4286$; $\\text{AP}_{(e)} = 0{,}4163$; $\\text{MAP}_{\\max} = 0{,}5034$; $\\text{MAP}_{\\min} = 0{,}4165$; Sai số max = **$0{,}0871$**."
        }
      ],
      "mnemonics": [
        "**AP chia cho TỔNG SỐ `R` TRONG TOÀN BỘ SƯU TẬP**, KHÔNG phải chia cho số `R` tìm thấy trong top-K!",
        "**DCG chuẩn**: `i = 1` KHÔNG chia log (vì $\\log_2 1 = 0$!), từ `i >= 2` chia cho $\\log_2 i$. **DCG Web**: chia cho $\\log_2(1 + i)$ ngay từ `i = 1` (nên `i=1` chia cho $\\log_2 2 = 1$)!"
      ],
      "commonTraps": [
        "Chia cho `log2(1)` gây lỗi `ZeroDivisionError` trong công thức DCG chuẩn!",
        "Quên rằng trong AP, mẫu số là `total_relevant`, còn trong R-Precision phải lấy đúng top `R = total_relevant`.",
        "Khi tính `IDCG@K` từ danh sách đầy đủ có nhiều hơn $K$ tài liệu: phải sắp xếp giảm dần **TOÀN BỘ tập ground-truth** rồi mới cắt top-$K$, không phải chỉ sắp xếp lại top-$K$ đã truy xuất!"
      ],
      "pythonTemplate": "import math\n\ndef eval_binary_ranking(ranked_ids, relevant_set, k=None):\n    total_rel = len(relevant_set)\n    if k is None:\n        k = len(ranked_ids)\n    top_k = ranked_ids[:k]\n    tp_k = sum(1 for d in top_k if d in relevant_set)\n    p_at_k = tp_k / k if k > 0 else 0.0\n    r_at_k = tp_k / total_rel if total_rel > 0 else 0.0\n    f1_k = (2 * p_at_k * r_at_k / (p_at_k + r_at_k)) if (p_at_k + r_at_k) > 0 else 0.0\n    # Average Precision & Reciprocal Rank tren toan danh sach ranked_ids\n    hits, ap_sum, rr = 0, 0.0, 0.0\n    for idx, d in enumerate(ranked_ids, start=1):\n        if d in relevant_set:\n            hits += 1\n            ap_sum += hits / idx\n            if rr == 0.0:\n                rr = 1.0 / idx\n    ap = ap_sum / total_rel if total_rel > 0 else 0.0\n    return {'P@K': p_at_k, 'R@K': r_at_k, 'F1@K': f1_k, 'AP': ap, 'RR': rr}\n\ndef dcg_standard(rels, k=None):\n    arr = rels[:k] if k is not None else rels\n    if not arr:\n        return 0.0\n    return arr[0] + sum(arr[i] / math.log2(i + 1) for i in range(1, len(arr)))\n\ndef dcg_web(rels, k=None):\n    arr = rels[:k] if k is not None else rels\n    return sum(((2 ** r) - 1) / math.log2(i + 2) for i, r in enumerate(arr))\n\ndef ndcg_score(ranked_rels, ideal_pool_rels, k=None, mode='std'):\n    fn = dcg_standard if mode == 'std' else dcg_web\n    ideal_sorted = sorted(ideal_pool_rels, reverse=True)\n    idcg = fn(ideal_sorted, k)\n    if idcg == 0.0:\n        return 0.0\n    return fn(ranked_rels, k) / idcg"
    },
    {
      "id": "ex10",
      "tag": "Dạng 10",
      "difficulty": "Nâng cao",
      "title": "Cải thiện kết quả: Thuật toán Rocchio (RF/PRF) & Mở rộng truy vấn C = A A^T",
      "relatedChapter": "Chương VII",
      "recognition": "Đề cho vector truy vấn gốc $\\vec{q}_0$, tập vector tài liệu liên quan $D_r$ và không liên quan $D_{nr}$ kèm hệ số $(\\alpha, \\beta, \\gamma)$ yêu cầu tính vector truy vấn mới $\\vec{q}_m$ theo **Rocchio 1971** (và xếp hạng lại); hoặc cho ma trận thuật ngữ–tài liệu $A$ yêu cầu tính ma trận cùng xuất hiện **$C = A A^T$** để tìm từ mở rộng gần nhất.",
      "coreFormulas": [
        {
          "name": "Thuật toán Rocchio 1971 (SMART) có cắt âm",
          "latex": "\\vec{q}_m = \\max\\!\\left(\\vec{0},\\; \\alpha \\vec{q}_0 + \\frac{\\beta}{|D_r|} \\sum_{\\vec{d}_j \\in D_r} \\vec{d}_j - \\frac{\\gamma}{|D_{nr}|} \\sum_{\\vec{d}_j \\in D_{nr}} \\vec{d}_j\\right)",
          "note": "Nếu D_r rỗng thì bỏ số hạng beta; nếu D_nr rỗng thì bỏ số hạng gamma; thành phần âm ĐẶT VỀ 0!"
        },
        {
          "name": "Ma trận cùng xuất hiện tạo Từ điển đồng nghĩa tự động",
          "latex": "C = A A^T, \\qquad C_{i,j} = \\sum_{d=1}^{N} w_{i,d}\\, w_{j,d}",
          "note": "Với mỗi thuật ngữ t_i, chọn các t_j (j != i) có C_{i,j} lớn nhất để mở rộng truy vấn"
        }
      ],
      "steps": [
        { "step": "Bước 1 (Rocchio): Tính 2 trọng tâm", "detail": "Tính trọng tâm tài liệu liên quan $\\vec{\\mu}_r = \\frac{1}{|D_r|}\\sum_{d \\in D_r} \\vec{d}$ và trọng tâm không liên quan $\\vec{\\mu}_{nr} = \\frac{1}{|D_{nr}|}\\sum_{d \\in D_{nr}} \\vec{d}$." },
        { "step": "Bước 2 (Rocchio): Cập nhật & Cắt âm", "detail": "Với từng chiều từ vựng $i$: tính $q_{m,i} = \\alpha q_{0,i} + \\beta \\mu_{r,i} - \\gamma \\mu_{nr,i}$. Nếu $q_{m,i} < 0$ thì gán $q_{m,i} = 0.0$." },
        { "step": "Bước 3 (Tùy chọn: Xếp hạng lại / PRF)", "detail": "Nếu là Pseudo-Relevance Feedback (PRF), lấy top-$k$ kết quả của $\\vec{q}_0$ làm $D_r$ (với $\\gamma = 0$). Sau khi có $\\vec{q}_m$, tính lại $\\cos(\\vec{q}_m, \\vec{d})$ để xếp hạng lại bộ sưu tập." },
        { "step": "Bước 4 (Query Expansion $C = AA^T$)", "detail": "Chuẩn hóa từng hàng/cột của $A$ (nếu đề yêu cầu), nhân $C = A A^T$, bỏ đường chéo chính ($j = i$), chọn top-$k$ thuật ngữ $t_j$ có $C_{i,j}$ lớn nhất." }
      ],
      "presentationTemplate": "1. Liệt kê rõ tọa độ $\\vec{q}_0$, trọng tâm $\\vec{\\mu}_r$, trọng tâm $\\vec{\\mu}_{nr}$.\n2. Tính từng tọa độ của $\\vec{q}_m$ trước khi cắt âm, sau đó chỉ rõ thành phần nào bị đặt về `0`.\n3. Khi đánh giá hiệu quả Rocchio, nhắc lại nguyên tắc dùng **Residual Collection** (loại bỏ các tài liệu đã đánh giá ở vòng 1).",
      "workedExamples": [
        {
          "title": "Ví dụ mẫu: Tính vector Rocchio 1971 có cắt trọng số âm",
          "problem": "Không gian 5 thuật ngữ `(space, satellite, nasa, climate, oil)`. Cho $\\vec{q}_0 = (1{,}0,\\; 1{,}0,\\; 0,\\; 0,\\; 0)$, tập liên quan $D_r = \\{d_1=(0{,}6, 0{,}8, 0{,}5, 0, 0),\\; d_2=(0{,}4, 0{,}6, 0{,}7, 0, 0)\\}$, tập không liên quan $D_{nr} = \\{d_3=(0, 0{,}2, 0, 0{,}9, 0{,}4)\\}$. Tham số kinh điển $\\alpha = 1{,}0,\\; \\beta = 0{,}75,\\; \\gamma = 0{,}25$. Tính $\\vec{q}_m$.",
          "solutionSteps": [
            "**Bước 1 (Tính 2 trọng tâm)**:\n- $\\vec{\\mu}_r = \\frac{d_1 + d_2}{2} = (0{,}5,\\; 0{,}7,\\; 0{,}6,\\; 0,\\; 0)$.\n- $\\vec{\\mu}_{nr} = d_3 = (0,\\; 0{,}2,\\; 0,\\; 0{,}9,\\; 0{,}4)$.",
            "**Bước 2 (Áp dụng công thức Rocchio trước khi cắt âm)**:\n- `space`: $1{,}0(1{,}0) + 0{,}75(0{,}5) - 0{,}25(0) = 1{,}375$\n- `satellite`: $1{,}0(1{,}0) + 0{,}75(0{,}7) - 0{,}25(0{,}2) = 1{,}0 + 0{,}525 - 0{,}05 = 1{,}475$\n- `nasa`: $0 + 0{,}75(0{,}6) - 0 = 0{,}450$ (từ mới tự động được mở rộng vào truy vấn!)\n- `climate`: $0 + 0 - 0{,}25(0{,}9) = -0{,}225 < 0 \\rightarrow \\mathbf{0{,}0}$\n- `oil`: $0 + 0 - 0{,}25(0{,}4) = -0{,}100 < 0 \\rightarrow \\mathbf{0{,}0}$"
          ],
          "finalAnswer": "Vector truy vấn sau Rocchio (đã cắt âm): **$\\vec{q}_m = (1{,}3750,\\; 1{,}4750,\\; 0{,}4500,\\; 0{,}0000,\\; 0{,}0000)$**."
        }
      ],
      "mnemonics": [
        "**Rocchio = Kéo về `D_r`, Đẩy xa `D_nr`, Cắt ÂM về 0!**",
        "**Luôn nhớ $\\gamma < \\beta$** (VD `1.0 / 0.75 / 0.25`) vì phản hồi tích cực giá trị hơn phản hồi tiêu cực."
      ],
      "commonTraps": [
        "QUÊN đặt các thành phần âm về `0` (Slide 21 nhấn mạnh rõ quy tắc này!).",
        "Chia cho `|D_r| = 0` hoặc `|D_nr| = 0` khi một trong hai tập phản hồi rỗng (ví dụ trong PRF có $D_{nr} = \\emptyset$).",
        "Trong ma trận $C = A A^T$, quên loại chính thuật ngữ đang xét ($j = i$, phần tử đường chéo luôn lớn nhất!) khỏi danh sách từ đồng nghĩa gợi ý."
      ],
      "pythonTemplate": "import math\n\ndef rocchio_update(q0, rel_vecs, nonrel_vecs, alpha=1.0, beta=0.75, gamma=0.25):\n    dim = len(q0)\n    qm = [alpha * v for v in q0]\n    if rel_vecs:\n        inv_r = beta / len(rel_vecs)\n        for d in rel_vecs:\n            for i in range(dim):\n                qm[i] += inv_r * d[i]\n    if nonrel_vecs:\n        inv_nr = gamma / len(nonrel_vecs)\n        for d in nonrel_vecs:\n            for i in range(dim):\n                qm[i] -= inv_nr * d[i]\n    return [max(0.0, v) for v in qm]\n\ndef cosine_sim(u, v):\n    dot = sum(a * b for a, b in zip(u, v))\n    nu = math.sqrt(sum(a * a for a in u))\n    nv = math.sqrt(sum(b * b for b in v))\n    return dot / (nu * nv) if (nu > 0 and nv > 0) else 0.0\n\ndef cooccurrence_expansion(A, terms, query_term, top_k=3):\n    # A: ma tran M x N (hang = term, cot = doc)\n    idx = terms.index(query_term)\n    M, N = len(A), len(A[0])\n    scores = []\n    for j in range(M):\n        if j == idx:\n            continue\n        c_ij = sum(A[idx][d] * A[j][d] for d in range(N))\n        scores.append((terms[j], c_ij))\n    scores.sort(key=lambda x: (-x[1], x[0]))\n    return scores[:top_k]"
    }
  ],
  "cheatSheet": {
    "formulaGroups": [
      {
        "groupTitle": "1. Chỉ mục đảo, Độ phức tạp & Lập chỉ mục quy mô lớn (Ch. I–II)",
        "items": [
          { "name": "Giao/Hợp Postings List", "latex": "O(x + y)", "whenToUse": "Hai postings list đã sắp xếp tăng dần theo docID", "quickTip": "AND nhiều từ: sort theo df tăng dần trước!" },
          { "name": "Truy vấn độ gần /k", "latex": "|\\text{pos}(w_1) - \\text{pos}(w_2)| \\le k", "whenToUse": "PositionalIntersect(p1, p2, k) trên Chỉ mục vị trí", "quickTip": "Cả 2 phía! Dùng deque làm cửa sổ trượt O(|p1|+|p2|)" },
          { "name": "Logarithmic Merge", "latex": "\\text{Build: } O\\!\\left(T\\log\\frac{T}{n}\\right),\\quad \\text{Query: } O\\!\\left(\\log\\frac{T}{n}\\right)", "whenToUse": "Lập chỉ mục động, so với Main+Aux O(T^2/n) và Query O(1)", "quickTip": "Trạng thái I0, I1, I2... y hệt bộ đếm nhị phân" },
          { "name": "Độ tin cậy cụm máy phân tán", "latex": "P_{\\text{all up}} = p^{m}", "whenToUse": "Tính uptime hệ thống m máy không chịu lỗi", "quickTip": "0.999^1000 ≈ 0.37 (63% thời gian có máy hỏng)" }
        ]
      },
      {
        "groupTitle": "2. Quy luật Thống kê & Nén Chỉ mục (Ch. III)",
        "items": [
          { "name": "Định luật Heaps", "latex": "M = k T^b", "whenToUse": "Dự báo kích thước từ vựng M theo số token T", "quickTip": "RCV1: k ≈ 44, b = 0.49 (~căn bậc hai)" },
          { "name": "Định luật Zipf", "latex": "\\text{cf}_i = \\frac{K}{i} \\iff \\log \\text{cf}_i = \\log K - \\log i", "whenToUse": "Quan hệ giữa hạng i và tần suất xuất hiện trong tập dữ liệu", "quickTip": "Từ thứ 2 xuất hiện bằng 1/2 từ thứ 1" },
          { "name": "Mã Elias Gamma", "latex": "\\text{Len}(\\text{Gamma}(G)) = 2\\lfloor \\log_2 G \\rfloor + 1 \\text{ bit}", "whenToUse": "Nén gap G >= 1 ở cấp độ bit (prefix-free)", "quickTip": "Unary(len(offset)) + offset; luôn có số bit LẺ" },
          { "name": "Mã Variable Byte (VB)", "latex": "G = \\sum b_r 128^r,\\quad c_{\\text{last}} = 1,\\; c_{\\text{other}} = 0", "whenToUse": "Nén gap căn chỉnh theo byte 8-bit chuẩn IIR", "quickTip": "MSB = 1 ở byte CUỐI CÙNG của mỗi số!" }
        ]
      },
      {
        "groupTitle": "3. Wildcard & Sửa lỗi chính tả Noisy Channel (Ch. IV)",
        "items": [
          { "name": "Tra cứu Permuterm", "latex": "X^*Y \\to Y\\text{\\$}X^*,\\quad {}^*X^* \\to X^*,\\quad X^*Y^*Z \\to Z\\text{\\$}X^* \\text{ + lọc}", "whenToUse": "Đưa dấu `*` về cuối chuỗi sau khi gắn `$` cuối từ", "quickTip": "Kích thước từ điển tăng ~4x; nhiều `*` phải hậu lọc" },
          { "name": "Noisy Channel (Bayes)", "latex": "\\hat{w} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)^{\\lambda}", "whenToUse": "Chọn ứng viên sửa lỗi chính tả tối ưu", "quickTip": "Cơ bản λ = 1; dùng log để tránh tràn số dưới" },
          { "name": "Add-1 Smoothing lỗi thay thế", "latex": "P_{\\text{sub}}(x \\mid w) = \\frac{\\text{sub}[x, w] + 1}{\\text{count}[w] + |A|}", "whenToUse": "Khi ô trong ma trận nhầm lẫn bằng 0", "quickTip": "|A| = kích thước bảng chữ cái (26 cho tiếng Anh)" },
          { "name": "Nội suy Bigram + Unigram", "latex": "P_{\\text{li}}(w_k \\mid w_{k-1}) = \\lambda P_{\\text{uni}}(w_k) + (1-\\lambda) \\frac{C(w_{k-1}, w_k)}{C(w_{k-1})}", "whenToUse": "Sửa lỗi real-word nhạy cảm ngữ cảnh", "quickTip": "Tránh xác suất 0 khi bigram chưa thấy trong corpus" }
        ]
      },
      {
        "groupTitle": "4. Chấm điểm, TF-IDF & Không gian Vector VSM (Ch. V)",
        "items": [
          { "name": "Hệ số Jaccard", "latex": "\\text{Jaccard}(A, B) = \\frac{|A \\cap B|}{|A \\cup B|}", "whenToUse": "Đo độ chồng lấp tập từ đơn giản (không xét tf/idf)", "quickTip": "Luôn trong [0, 1]; bất lợi cho tài liệu dài" },
          { "name": "Log-TF & IDF (cơ số 10)", "latex": "w^{\\text{tf}}_{t,d} = 1 + \\log_{10} \\text{tf}_{t,d}, \\qquad \\text{idf}_t = \\log_{10}\\!\\left(\\frac{N}{\\text{df}_t}\\right)", "whenToUse": "Tính trọng số TF-IDF chuẩn trong VSM", "quickTip": "IDF không ảnh hưởng xếp hạng truy vấn 1 từ!" },
          { "name": "Độ tương tự Cosine", "latex": "\\cos(\\vec{q}, \\vec{d}) = \\frac{\\vec{q} \\cdot \\vec{d}}{\\|\\vec{q}\\|_2 \\,\\|\\vec{d}\\|_2} = \\sum_{i=1}^{|V|} \\hat{q}_i \\hat{d}_i", "whenToUse": "Xếp hạng tài liệu bất biến độ dài (góc nhỏ -> điểm cao)", "quickTip": "lnc.ltc: Doc KHÔNG nhân IDF, Query CÓ nhân IDF" }
        ]
      },
      {
        "groupTitle": "5. Đánh giá Hệ thống IR (Ch. VI)",
        "items": [
          { "name": "Precision, Recall, F1", "latex": "P = \\frac{tp}{tp+fp},\\quad R = \\frac{tp}{tp+fn},\\quad F_1 = \\frac{2PR}{P+R}", "whenToUse": "Đánh giá tập kết quả không xếp hạng (nhị phân)", "quickTip": "F1 là trung bình điều hòa, luôn nghiêng về min(P, R)" },
          { "name": "AP, MAP & MRR", "latex": "\\text{AP} = \\frac{1}{|R_q|}\\sum_{k:\\,\\text{rel}} P@k,\\qquad \\text{MRR} = \\frac{1}{|Q|}\\sum_{q}\\frac{1}{K_q}", "whenToUse": "MAP cho tìm nhiều tài liệu; MRR cho tìm 1 kết quả đúng duy nhất", "quickTip": "Mẫu số AP luôn là TỔNG tài liệu liên quan |R_q|" },
          { "name": "DCG & NDCG", "latex": "\\text{DCG}_p = rel_1 + \\sum_{i=2}^{p}\\frac{rel_i}{\\log_2 i} \\;\\Big|\\; \\sum_{i=1}^{p}\\frac{2^{rel_i}-1}{\\log_2(1+i)},\\quad \\text{NDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p}", "whenToUse": "Đánh giá độ liên quan đa cấp (0, 1, 2, 3)", "quickTip": "IDCG tính trên toàn bộ ground-truth sort giảm dần rồi cắt top-p" }
        ]
      },
      {
        "groupTitle": "6. Phản hồi liên quan & Mở rộng truy vấn (Ch. VII)",
        "items": [
          { "name": "Thuật toán Rocchio 1971", "latex": "\\vec{q}_m = \\max\\!\\left(\\vec{0},\\; \\alpha\\vec{q}_0 + \\frac{\\beta}{|D_r|}\\sum_{d\\in D_r}\\vec{d} - \\frac{\\gamma}{|D_{nr}|}\\sum_{d\\in D_{nr}}\\vec{d}\\right)", "whenToUse": "Cập nhật vector truy vấn từ phản hồi người dùng / PRF", "quickTip": "Đặt trọng số âm về 0; thường α=1, β=0.75, γ=0.25 (γ < β)" },
          { "name": "Ma trận cùng xuất hiện", "latex": "C = A A^T", "whenToUse": "Tự động tạo từ điển đồng nghĩa toàn cục từ ma trận term-doc A", "quickTip": "Bỏ phần tử đường chéo chính C[i][i] khi chọn từ đồng nghĩa!" }
        ]
      }
    ],
    "decisionMatrix": {
      "title": "Bảng chọn nhanh Thuật toán, Cấu trúc dữ liệu & Thư viện chuẩn Python 3 khi thi Code",
      "headers": ["Bài toán / Tình huống trong đề", "Thuật toán / Cấu trúc chọn", "Độ phức tạp & Công cụ Python chuẩn"],
      "rows": [
        ["Truy vấn Boolean `AND`, `OR`, `AND NOT`", "Inverted Index + Merge 2 con trỏ + tối ưu thứ tự `df` tăng dần", "$O(x+y)$; `defaultdict(list)`, `sorted()`"],
        ["Truy vấn cụm từ `\"a b c\"` hoặc độ gần `a /k b`", "Positional Index + `PositionalIntersect` cửa sổ trượt", "$O(|p_1|+|p_2|)$; `collections.deque`"],
        ["Lập chỉ mục vượt RAM, không giữ từ điển toàn cục", "SPIMI-Invert + Multi-way Merge dùng Min-Heap", "Tạo khối $O(T)$, trộn $O(P\\log B)$; `heapq`"],
        ["Cập nhật chỉ mục động tránh chi phí $O(T^2/n)$", "Logarithmic Merge ($Z_0, I_0, I_1, \\dots$) + Invalidation bit-vector", "Build $O(T\\log(T/n))$, Query $O(\\log(T/n))$"],
        ["Nén postings siêu nhỏ vs giải mã nhanh", "Elias Gamma (nhỏ nhất, cấp bit) vs Variable Byte / Group VarInt / Simple-9 (nhanh)", "Bitwise `<<`, `>>`, `& 0x7f`, `| 0x80`, `bin()`"],
        ["Wildcard `*` ở giữa/hai đầu từ", "Permuterm Index (1 dấu `*` tra 1 lần) hoặc Character k-gram + Hậu lọc Regex", "`bisect.bisect_left()`, `re.compile()`"],
        ["Sửa lỗi chính tả (Non-word & Real-word)", "DP Damerau–Levenshtein + Noisy Channel + Bigram Interpolation (log-prob)", "DP $O(|a||b|)$; `math.log`, `Counter`"],
        ["Xếp hạng văn bản tự do bất biến độ dài", "VSM SMART `lnc.ltc` + `CosineScore(q)` (TAAT/DAAT + Top-K Heap)", "$O(\\sum df_t + N\\log K)$; `math.log10`, `heapq.nsmallest`"],
        ["Đánh giá tìm nhiều tài liệu vs 1 tài liệu vs đa cấp", "Nhị phân nhiều doc: **MAP**; 1 doc duy nhất: **MRR**; đa cấp: **NDCG**", "`math.log2`, lưu ý mẫu số AP là tổng $|R_q|$"],
        ["Đánh giá online tránh thiên lệch vị trí (Position Bias)", "Interleaved Ranking (ngẫu nhiên A/B đầu, khử trùng) hoặc A/B Testing", "Không dùng tỷ lệ click tuyệt đối; ưu tiên Pairwise"],
        ["Tăng Recall sau vòng tìm đầu tiên", "Rocchio 1971 (RF / PRF) hoặc Co-occurrence Query Expansion ($C = A A^T$)", "Đánh giá bằng Residual Collection; cắt tọa độ âm về 0"]
      ]
    },
    "memoryTricks": [
      { "title": "Bộ công cụ Python 3 chuẩn 'bất bại' trên aichallenge.ptit.edu.vn", "content": "Chỉ cần 6 module chuẩn (0 thư viện ngoài): `sys` (`sys.stdin.read().splitlines()` đọc nhanh), `re` (`re.findall(r'[a-z0-9]+', s.lower())`), `math` (`log10` cho TF-IDF, `log2` cho Gamma/DCG, `sqrt`), `collections` (`defaultdict`, `Counter`, `deque`), `heapq` (`nsmallest`/`heappush`/`heappop`), `bisect` (`bisect_left` cho Permuterm)." },
      { "title": "Quy tắc Phá hòa (Tie-breaking) chuẩn Judge", "content": "Khi đề yêu cầu xếp hạng điểm giảm dần, nếu điểm bằng nhau ưu tiên `docID` tăng dần (hoặc từ điển tăng dần): viết 1 dòng gọn đẹp `key=lambda x: (-x[1], x[0])` kết hợp `heapq.nsmallest(k, items, key=lambda x: (-x[1], x[0]))` (vừa tránh lỗi `nlargest` không đảo được chiều khóa phụ, vừa chạy $O(N \\log K)$!)." },
      { "title": "Phân biệt Cơ số Logarit trong 3 giây", "content": "**Log cơ số 10 (`math.log10`)**: TF-IDF (`1 + log10(tf)`, `log10(N/df)`) và đồ thị hồi quy Heaps/Zipf. **Log cơ số 2 (`math.log2`)**: Bit nén (`log2 G`, Gamma, số bit con trỏ từ điển) và chiết khấu thứ hạng (`DCG`: `log2(i)` / `log2(1+i)`)." },
      { "title": "Nhớ nhanh 2 quy ước ngược dễ mất điểm oan", "content": "1) **Variable Byte (IIR)**: Bit cao nhất `c = 1` nằm ở **BYTE CUỐI** (báo kết thúc số), `c = 0` ở các byte đầu.\n2) **Lỗi chính tả Insertion vs Deletion**: Luôn nhìn theo chiều **từ đúng $w \\rightarrow$ từ sai $x$** (`actress -> acress` là **deletion** vì người gõ đánh rơi chữ `t`)." },
      { "title": "Cẩn thận chia cho 0 & biên rỗng trên Judge", "content": "Luôn kiểm tra 5 biên sống còn: (1) Truy vấn rỗng hoặc 100% từ OOV $\\rightarrow$ `q_norm == 0`; (2) Mọi từ truy vấn đều xuất hiện ở mọi tài liệu (`df == N \\Rightarrow idf == 0`); (3) Tài liệu rỗng $\\rightarrow$ `doc_length == 0`; (4) `P + R == 0` khi tính F1; (5) `IDCG == 0` khi không có tài liệu nào liên quan." },
      { "title": "3 con số RCV1 nên thuộc nằm lòng cho câu hỏi lý thuyết/trắc nghiệm", "content": "**N = 800K docs, M = 400K terms, T = 100M postings**. Từ điển nén: **11.2 $\\rightarrow$ 7.6 $\\rightarrow$ 7.1 $\\rightarrow$ 5.9 MB**. Postings nén: **400 MB (32b) $\\rightarrow$ 250 MB (20b) $\\rightarrow$ 116 MB (VB) $\\rightarrow$ 101 MB (Gamma)**. Toàn bộ chỉ mục nén chỉ chiếm **~4%** tổng bộ sưu tập (~10–15% văn bản thuần)." },
      { "title": "Mẹo nhớ `lnc.ltc`", "content": "**Tài liệu (`lnc`) không có IDF** để khi thêm tài liệu mới vào kho không phải tính lại trọng số của hàng triệu tài liệu cũ; **Truy vấn (`ltc`) có IDF** để dìm các từ dừng/phổ biến và đẩy từ hiếm lên!" },
      { "title": "Mẹo phân biệt 4 độ đo xếp hạng", "content": "**P@K** (nhìn 1 lát cắt top-K, bỏ qua thứ tự bên trong top-K) $\\rightarrow$ **MAP** (nhị phân, quan tâm thứ tự MỌI tài liệu liên quan) $\\rightarrow$ **MRR** (nhị phân, chỉ quan tâm tài liệu liên quan ĐẦU TIÊN) $\\rightarrow$ **NDCG** (đa cấp 0/1/2/3, phạt theo log vị trí, chuẩn hóa theo Ideal)." }
    ]
  },
  "examBank": {
    "mcqs": [
      {
        "id": "mcq-1",
        "topic": "Chương I — Truy xuất Boolean & Tối ưu truy vấn",
        "difficulty": "Dễ",
        "question": "Tại sao trong Từ điển (Dictionary) của chỉ mục ngược thường lưu thêm tần suất tài liệu (`docFreq` / `df`) của mỗi thuật ngữ?",
        "options": [
          "A. Để sắp xếp các thuật ngữ trong từ điển theo thứ tự alphabet.",
          "B. Để tối ưu hóa thứ tự thực thi truy vấn Boolean (xử lý danh sách postings ngắn nhất trước) và hỗ trợ tính trọng số IDF sau này.",
          "C. Để thay thế hoàn toàn nhu cầu lưu trữ `docID` trong danh sách postings.",
          "D. Để tính khoảng cách giữa hai từ trong truy vấn cụm từ."
        ],
        "correctIndex": 1,
        "explanation": "Slide 31 Chương I chỉ rõ: lưu `docFreq` trong từ điển giúp bộ xử lý truy vấn sắp xếp các phép AND theo tần suất tăng dần nhằm giảm tối đa kích thước tập kết quả trung gian (và dùng để tính IDF ở Chương V)."
      },
      {
        "id": "mcq-2",
        "topic": "Chương I — Chỉ mục hai từ & Chỉ mục vị trí",
        "difficulty": "Trung bình",
        "question": "Phát biểu nào sau đây ĐÚNG về Chỉ mục hai từ (Biword Index) và Chỉ mục vị trí (Positional Index)?",
        "options": [
          "A. Chỉ mục hai từ xử lý chính xác tuyệt đối mọi truy vấn cụm từ dài hơn 2 từ mà không có dương tính giả.",
          "B. Chỉ mục hai từ hỗ trợ tốt truy vấn độ gần `word1 /k word2` với $k$ bất kỳ.",
          "C. Chỉ mục vị trí có kích thước lớn gấp khoảng 2–4 lần chỉ mục thường (chiếm ~35–50% dung lượng văn bản gốc) và xử lý chính xác cả truy vấn cụm từ lẫn truy vấn độ gần `/k`.",
          "D. Lược đồ kết hợp Biword + Positional làm chậm thời gian truy vấn đi 4 lần."
        ],
        "correctIndex": 2,
        "explanation": "Slide 37, 39, 43, 47, 48 Chương I: Biword có thể sinh dương tính giả cho cụm >2 từ và không hỗ trợ `/k`; Chỉ mục vị trí lớn gấp 2–4 lần chỉ mục thường (~35–50% văn bản gốc); lược đồ kết hợp giúp chạy nhanh gấp 4 lần (chỉ tốn 1/4 thời gian) với +26% bộ nhớ."
      },
      {
        "id": "mcq-3",
        "topic": "Chương I — Truy vấn độ gần",
        "difficulty": "Trung bình",
        "question": "Cho chỉ mục vị trí: `Gates: 1:<3>; 2:<6>; 3:<2,17>` và `Microsoft: 1:<1>; 2:<1,21>; 3:<3>`. Tập tài liệu thỏa mãn truy vấn `Gates /2 Microsoft` là:",
        "options": [
          "A. {3}",
          "B. {1, 3}",
          "C. {1, 2, 3}",
          "D. {1}"
        ],
        "correctIndex": 1,
        "explanation": "Khoảng cách tối thiểu |pos(Gates)-pos(Microsoft)|: Doc 1 là |3-1|=2 <= 2 (nhận), Doc 2 là min(|6-1|,|6-21|)=5 > 2 (loại), Doc 3 là |2-3|=1 <= 2 (nhận). Kết quả: {1, 3}."
      },
      {
        "id": "mcq-4",
        "topic": "Chương II — BSBI vs SPIMI",
        "difficulty": "Dễ",
        "question": "Điểm khác biệt cốt lõi giúp SPIMI (Single-Pass In-Memory Indexing) nhanh hơn và tiết kiệm bộ nhớ hơn BSBI khi xây dựng từng khối là gì?",
        "options": [
          "A. SPIMI không cần bước gộp (merge) các khối cuối cùng.",
          "B. SPIMI không cần giữ bảng ánh xạ toàn cục `term -> termID` giữa các khối và không sắp xếp các cặp token mà nối thẳng `docID` vào postings list trong hash table của từng khối.",
          "C. SPIMI dùng sắp xếp trực tiếp trên ổ đĩa cứng thay vì dùng RAM.",
          "D. SPIMI chỉ hoạt động trên bộ dữ liệu tĩnh kích thước dưới 100 MB."
        ],
        "correctIndex": 1,
        "explanation": "Slide 18 Chương II nêu 2 ý tưởng chính của SPIMI: (1) tạo từ điển riêng cho từng khối (không cần ánh xạ term-termID toàn cục), (2) không sắp xếp cặp token mà nối trực tiếp postings vào list ngay khi xuất hiện."
      },
      {
        "id": "mcq-5",
        "topic": "Chương II — Lập chỉ mục động",
        "difficulty": "Trung bình",
        "question": "Với tổng số $T$ postings và kích thước chỉ mục trong bộ nhớ $Z_0$ là $n$, độ phức tạp thời gian xây dựng chỉ mục và chi phí số chỉ mục cần duyệt khi truy vấn của thuật toán Gộp theo Logarit (Logarithmic Merge) lần lượt là:",
        "options": [
          "A. Xây dựng $O(T^2 / n)$, Truy vấn $O(1)$",
          "B. Xây dựng $O(T \\log(T/n))$, Truy vấn $O(1)$",
          "C. Xây dựng $O(T \\log(T/n))$, Truy vấn $O(\\log(T/n))$",
          "D. Xây dựng $O(T)$, Truy vấn $O(T/n)$"
        ],
        "correctIndex": 2,
        "explanation": "Slide 41 Chương II: Logarithmic Merge giảm chi phí xây dựng từ $O(T^2/n)$ xuống $O(T \\log(T/n))$ vì mỗi posting chỉ bị merge tối đa $O(\\log(T/n))$ lần, đổi lại mỗi truy vấn phải gộp kết quả trên $O(\\log(T/n))$ chỉ mục."
      },
      {
        "id": "mcq-6",
        "topic": "Chương II — MapReduce & Phân vùng",
        "difficulty": "Trung bình",
        "question": "Trong hệ thống tìm kiếm Web quy mô lớn, sau khi lập chỉ mục bằng MapReduce, tại sao đa số công cụ tìm kiếm lại tổ chức chỉ mục theo kiểu phân vùng theo tài liệu (document-partitioned) thay vì phân vùng theo thuật ngữ (term-partitioned)?",
        "options": [
          "A. Vì MapReduce chỉ tạo ra được chỉ mục phân vùng theo tài liệu.",
          "B. Vì phân vùng theo tài liệu giúp cân bằng tải tốt hơn (không bị nghẽn cổ chai ở máy chứa các từ siêu phổ biến) và xử lý truy vấn song song hiệu quả hơn.",
          "C. Vì phân vùng theo tài liệu không cần lưu từ điển.",
          "D. Vì phân vùng theo thuật ngữ không thể tìm kiếm truy vấn Boolean."
        ],
        "correctIndex": 1,
        "explanation": "Slide 32 Chương II: MapReduce tự nhiên sinh ra term-partitioned index, nhưng hầu hết công cụ tìm kiếm chuyển sang document-partitioned để cân bằng tải tốt hơn."
      },
      {
        "id": "mcq-7",
        "topic": "Chương III — Ảnh hưởng tiền xử lý",
        "difficulty": "Khó",
        "question": "Trên bảng thống kê ảnh hưởng tiền xử lý tập RCV1 (Chương III, Slide 6), tại sao bước `Case folding` và `Stemming` đều làm giảm khoảng 17% kích thước Từ điển nhưng mức thay đổi ($\\Delta\\%$) của `Positional postings` lại bằng **0%**?",
        "options": [
          "A. Vì chỉ mục vị trí không áp dụng bước Case folding và Stemming.",
          "B. Vì tổng số lần xuất hiện của các từ (số vị trí token) trong văn bản không thay đổi sau khi đưa về chữ thường hoặc rút gọn gốc từ.",
          "C. Vì Case folding và Stemming là nén không mất thông tin.",
          "D. Vì RCV1 vốn đã được viết thường toàn bộ trước khi thống kê."
        ],
        "correctIndex": 1,
        "explanation": "Trong chỉ mục vị trí, mỗi lần xuất hiện của từ tại một vị trí cụ thể đều cần 1 entry vị trí. Gộp `Cats`/`cat` làm giảm số lượng từ phân biệt (Dictionary) và gộp postings trong cùng 1 tài liệu (non-positional), nhưng tổng số vị trí xuất hiện trong văn bản giữ nguyên (0% giảm)."
      },
      {
        "id": "mcq-8",
        "topic": "Chương III — Định luật Heaps & Zipf",
        "difficulty": "Trung bình",
        "question": "Theo định luật Zipf ($\\text{cf}_i = K / i$), nếu từ phổ biến thứ nhất (`the`) xuất hiện $1.200.000$ lần trong bộ sưu tập thì tần suất ước lượng của từ phổ biến thứ 4 là bao nhiêu?",
        "options": [
          "A. 600.000",
          "B. 400.000",
          "C. 300.000",
          "D. 150.000"
        ],
        "correctIndex": 2,
        "explanation": "Theo Zipf's Law: $\\text{cf}_4 = \\text{cf}_1 / 4 = 1.200.000 / 4 = 300.000$."
      },
      {
        "id": "mcq-9",
        "topic": "Chương III — Mã Elias Gamma",
        "difficulty": "Trung bình",
        "question": "Mã Elias Gamma của khoảng cách $G = 24$ có chuỗi bit và độ dài lần lượt là:",
        "options": [
          "A. `111101000` (9 bit)",
          "B. `11101000` (8 bit)",
          "C. `1111011000` (10 bit)",
          "D. `1111101000` (10 bit)"
        ],
        "correctIndex": 0,
        "explanation": "$24 = (11000)_2 \\Rightarrow \\text{offset} = 1000$ (dài 4 bit), $\\text{Unary}(4) = 11110 \\Rightarrow \\text{Gamma}(24) = 111101000$, tổng $2\\lfloor\\log_2 24\\rfloor + 1 = 9$ bit (luôn là số lẻ!)."
      },
      {
        "id": "mcq-10",
        "topic": "Chương III — Mã Variable Byte (VB)",
        "difficulty": "Khó",
        "question": "Theo quy ước Variable Byte (VB) trong bài giảng (bit tiếp tục $c=1$ ở byte cuối cùng, $c=0$ ở các byte trước), chuỗi 2 byte `00000110 10111000` giải mã ra khoảng cách $G$ bằng bao nhiêu?",
        "options": [
          "A. 184",
          "B. 768",
          "C. 824",
          "D. 1648"
        ],
        "correctIndex": 2,
        "explanation": "Byte 1 (`c=0`): `0000110` = 6; Byte 2 (`c=1`): 7 bit thấp `0111000` = 56. Giá trị $G = 6 \\times 128 + 56 = 824$ (chính là ví dụ trên Slide 38 Chương III!)."
      },
      {
        "id": "mcq-11",
        "topic": "Chương IV — Permuterm Index",
        "difficulty": "Dễ",
        "question": "Trong Permuterm Index (sử dụng ký hiệu biên `$`), để trả lời truy vấn wildcard `h*lo`, ta cần tra cứu chuỗi tiền tố nào?",
        "options": [
          "A. `$h*lo`",
          "B. `lo$h*`",
          "C. `h$lo*`",
          "D. `ol$h*`"
        ],
        "correctIndex": 1,
        "explanation": "Theo bảng quy tắc Slide 7 Chương IV: `X*Y` $\\rightarrow$ tra cứu `Y$X*`. Với `X = h, Y = lo` ta tra cứu `lo$h*`."
      },
      {
        "id": "mcq-12",
        "topic": "Chương IV — Bigram Index & Post-filtering",
        "difficulty": "Trung bình",
        "question": "Khi dùng Character Bigram Index xử lý truy vấn `mon*` bằng phép giao `$m AND mo AND on`, tại sao BẮT BUỘC phải có bước hậu lọc (post-filtering)?",
        "options": [
          "A. Vì bigram không phân biệt chữ hoa và chữ thường.",
          "B. Vì có thể trả về các từ dương tính giả như `moon` (cũng chứa đủ `$m`, `mo`, `on` nhưng không bắt đầu bằng `mon`).",
          "C. Vì bigram bị thiếu mất các từ có chứa chuỗi `mon` ở đầu.",
          "D. Vì bigram không thể tìm kiếm trên từ điển tiếng Anh."
        ],
        "correctIndex": 1,
        "explanation": "Slide 10 Chương IV: `moon` có bigrams `$m, mo, oo, on, n$` nên thỏa `$m AND mo AND on` dù không khớp `mon*`. Do đó luôn phải hậu lọc theo mẫu wildcard gốc."
      },
      {
        "id": "mcq-13",
        "topic": "Chương IV — Damerau–Levenshtein & Noisy Channel",
        "difficulty": "Trung bình",
        "question": "Trong sửa lỗi chính tả, biến đổi từ đúng `caress` thành từ gõ sai `acress` thuộc loại lỗi gì và có khoảng cách Damerau–Levenshtein bằng bao nhiêu?",
        "options": [
          "A. Substitution, khoảng cách = 2",
          "B. Transposition (hoán đổi 2 ký tự liền kề `ca` $\\leftrightarrow$ `ac`), khoảng cách = 1",
          "C. Deletion + Insertion, khoảng cách = 2",
          "D. Insertion, khoảng cách = 1"
        ],
        "correctIndex": 1,
        "explanation": "Slide 24–25 Chương IV: Damerau–Levenshtein bổ sung thao tác Transposition với chi phí 1, nên `caress -> acress` có khoảng cách bằng 1 (trong khi Levenshtein thuần không có transposition sẽ cho 2)."
      },
      {
        "id": "mcq-14",
        "topic": "Chương IV — Sửa lỗi Real-word",
        "difficulty": "Khó",
        "question": "Trong ví dụ từ `thew` của Peter Norvig (Chương IV, Slide 55), dù `thew` là một từ tiếng Anh hợp lệ có xác suất kênh không lỗi $P(\\text{thew}|\\text{thew}) = 0{,}95$ (rất lớn so với $P(\\text{thew}|\\text{the}) = 7 \\times 10^{-6}$), tại sao mô hình Noisy Channel vẫn chọn sửa `thew` thành `the`?",
        "options": [
          "A. Vì `thew` không có trong từ điển.",
          "B. Vì xác suất tiên nghiệm $P(\\text{the}) = 0{,}02$ lớn hơn $P(\\text{thew}) = 9 \\times 10^{-8}$ hơn 200.000 lần, làm tích $P(x|w)P(w)$ của `the` ($144 \\times 10^{-9}$) vượt trội `thew` ($90 \\times 10^{-9}$).",
          "C. Vì khoảng cách chỉnh sửa giữa `thew` và `the` bằng 0.",
          "D. Vì mô hình Noisy Channel bỏ qua xác suất kênh $P(x|w)$."
        ],
        "correctIndex": 1,
        "explanation": "Slide 55 Chương IV: `the` có $10^9 \\cdot P(x|w)P(w) = 144 > 90$ của `thew`. Đây là minh họa kinh điển cho sức mạnh của xác suất tiên nghiệm (Language Model) trong Noisy Channel."
      },
      {
        "id": "mcq-15",
        "topic": "Chương V — IDF & Truy vấn một từ",
        "difficulty": "Dễ",
        "question": "Trọng số $\\text{idf}_t = \\log_{10}(N / \\text{df}_t)$ có ảnh hưởng như thế nào đến thứ tự xếp hạng tài liệu đối với một truy vấn **chỉ gồm đúng 1 từ** (ví dụ: `iPhone`)?",
        "options": [
          "A. Làm đảo ngược hoàn toàn thứ tự xếp hạng.",
          "B. KHÔNG ảnh hưởng đến thứ tự xếp hạng vì $\\text{idf}_t$ chỉ là một hằng số dương nhân chung cho mọi tài liệu chứa từ đó.",
          "C. Chỉ ảnh hưởng nếu $N > 1.000.000$.",
          "D. Làm điểm số mọi tài liệu bằng 0."
        ],
        "correctIndex": 1,
        "explanation": "Slide 21 Chương V khẳng định trực tiếp: `idf` KHÔNG ảnh hưởng đến thứ tự xếp hạng của truy vấn một từ; `idf` chỉ phát huy tác dụng phân biệt tầm quan trọng tương đối cho truy vấn có từ 2 từ trở lên."
      },
      {
        "id": "mcq-16",
        "topic": "Chương V — Mô hình Không gian Vector & SMART lnc.ltc",
        "difficulty": "Trung bình",
        "question": "Trong lược đồ trọng số SMART **`lnc.ltc`**, ký hiệu ba chữ cái đầu `lnc` áp dụng cho tài liệu có ý nghĩa chính xác là gì?",
        "options": [
          "A. Linear TF, Natural IDF, Cosine normalization",
          "B. Logarithmic TF ($1 + \\log_{10}\\text{tf}$), No IDF ($1$), Cosine length normalization ($L_2$)",
          "C. Logarithmic TF, IDF ($\\log_{10}(N/\\text{df})$), Cosine normalization",
          "D. Boolean TF, No IDF, No normalization"
        ],
        "correctIndex": 1,
        "explanation": "Slide 40–41 Chương V: `ddd.qqq` với `l` = logarithm TF, `n` = no IDF (1), `c` = cosine normalization; còn `ltc` cho truy vấn có `t` = idf."
      },
      {
        "id": "mcq-17",
        "topic": "Chương VI — Average Precision & MAP",
        "difficulty": "Trung bình",
        "question": "Một truy vấn có **tổng cộng 5 tài liệu liên quan** trong bộ sưu tập. Hệ thống trả về top-5 với kết quả `R N R N N` (chỉ tìm được 2 tài liệu liên quan ở hạng 1 và 3). Giá trị Average Precision (AP) của truy vấn này là:",
        "options": [
          "A. $(1/1 + 2/3) / 2 = 0{,}8333$",
          "B. $(1/1 + 2/3) / 5 = 0{,}3333$",
          "C. $2 / 5 = 0{,}4000$",
          "D. $(1/1 + 1/2 + 2/3 + 2/4 + 2/5) / 5 = 0{,}6133$"
        ],
        "correctIndex": 1,
        "explanation": "Slide 23 Chương VI: Nếu một tài liệu liên quan không bao giờ được truy xuất, precision đóng góp của nó bằng 0 nhưng MẪU SỐ vẫn là tổng số tài liệu liên quan (5): $\\text{AP} = (1/1 + 2/3 + 0 + 0 + 0) / 5 = 5/15 = 0{,}3333$."
      },
      {
        "id": "mcq-18",
        "topic": "Chương VI — MRR vs NDCG vs Position Bias",
        "difficulty": "Dễ",
        "question": "Khi đánh giá một công cụ tìm kiếm cho truy vấn điều hướng (navigational query — chỉ có 1 trang đích duy nhất đúng), thước đo phù hợp nhất trong số các thước đo sau là gì?",
        "options": [
          "A. Recall@1000",
          "B. Mean Reciprocal Rank (MRR)",
          "C. Hệ số Jaccard",
          "D. Định luật Heaps"
        ],
        "correctIndex": 1,
        "explanation": "Slide 34–35 Chương VI: MRR ($1/K$ với $K$ là hạng của kết quả đúng đầu tiên) sinh ra chuyên biệt cho known-item search, truy vấn điều hướng và hỏi đáp 1 sự thật."
      },
      {
        "id": "mcq-19",
        "topic": "Chương VII — Thuật toán Rocchio",
        "difficulty": "Trung bình",
        "question": "Trong thuật toán Rocchio 1971 ($\\vec{q}_m = \\alpha\\vec{q}_0 + \\frac{\\beta}{|D_r|}\\sum \\vec{d} - \\frac{\\gamma}{|D_{nr}|}\\sum \\vec{d}$), hai thực hành chuẩn trong cài đặt thực tế là gì?",
        "options": [
          "A. Đặt $\\gamma > \\beta$ và giữ nguyên mọi trọng số âm để đẩy mạnh tài liệu không liên quan.",
          "B. Đặt $\\gamma < \\beta$ (ví dụ $\\beta = 0{,}75, \\gamma = 0{,}25$ hoặc $\\gamma = 0$) vì phản hồi tích cực có giá trị hơn, và đặt mọi thành phần có trọng số âm về `0`.",
          "C. Luôn đặt $\\alpha = 0$ để bỏ qua hoàn toàn truy vấn ban đầu.",
          "D. Đánh giá hiệu quả Rocchio ngay trên toàn bộ tập tài liệu kể cả các tài liệu trong $D_r$."
        ],
        "correctIndex": 1,
        "explanation": "Slide 21 và 24 Chương VII: trọng số âm đặt về 0; phản hồi tích cực giá trị hơn nên luôn đặt $\\gamma < \\beta$ (thậm chí $\\gamma = 0$)."
      },
      {
        "id": "mcq-20",
        "topic": "Chương VII — Phản hồi liên quan giả định & Mở rộng truy vấn",
        "difficulty": "Khó",
        "question": "Rủi ro chính khi lặp nhiều vòng **Phản hồi liên quan giả định (Pseudo-Relevance Feedback — PRF)** và rủi ro chính khi **Mở rộng truy vấn bằng từ điển đồng nghĩa (Query Expansion)** lần lượt là gì?",
        "options": [
          "A. PRF gây trôi dạt truy vấn (Query Drift); Query Expansion có thể làm giảm mạnh Precision do hiện tượng từ đa nghĩa (polysemy).",
          "B. PRF làm giảm kích thước vector truy vấn về 0; Query Expansion làm giảm Recall.",
          "C. Cả hai đều không làm thay đổi thứ hạng kết quả.",
          "D. PRF yêu cầu người dùng đánh dấu thủ công ít nhất 20 tài liệu; Query Expansion chỉ dùng được cho truy vấn Boolean."
        ],
        "correctIndex": 0,
        "explanation": "Slide 36 & 41 Chương VII: Lặp nhiều vòng PRF dễ gây Query Drift (lệch hẳn khỏi ý định ban đầu nếu top-k đầu chứa tài liệu nhiễu); mở rộng đồng nghĩa giúp tăng Recall nhưng dễ làm tụt Precision do đa nghĩa (VD `interest rate -> fascinate evaluate`, `Apple computer -> red fruit`)."
      }
    ],
    "essayQuestions": [
      {
        "id": "eq-1",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Dễ",
        "question": "So sánh chi tiết Ma trận hiện diện (Term-Document Incidence Matrix), Chỉ mục ngược (Inverted Index), Chỉ mục hai từ (Biword Index) và Chỉ mục vị trí (Positional Index) về cấu trúc lưu trữ, kích thước và các loại truy vấn hỗ trợ.",
        "keyPointsSummary": [
          "Incidence Matrix: O(M*N) dày đặc -> bất khả thi ở quy mô lớn (500K x 1M = 500 tỷ ô, 99.8% số 0).",
          "Inverted Index: Dictionary + Postings list (chỉ lưu docID chứa term, sắp tăng dần) -> gọn nhẹ, hỗ trợ Boolean O(x+y), KHÔNG hỗ trợ cụm từ/độ gần.",
          "Biword Index: lập chỉ mục cặp 2 từ liền nhau -> nhanh cho cụm 2 từ nhưng phình từ điển, dương tính giả với cụm >=3 từ, không hỗ trợ /k.",
          "Positional Index: lưu thêm vị trí xuất hiện trong từng tài liệu -> gấp 2–4x chỉ mục thường (~35–50% text gốc), hỗ trợ chính xác cả cụm từ lẫn /k; kết hợp Biword cho cụm phổ biến (Hybrid) giảm 3/4 thời gian, chỉ tăng 26% bộ nhớ."
        ],
        "answer": "1. **Ma trận hiện diện**: Lưu bit 0/1 kích thước $M \\times N$. Với $M=500\\text{K}, N=1\\text{M}$, cần $5\\times 10^{11}$ bit dù ma trận cực thưa. Chỉ phù hợp tập siêu nhỏ.\n2. **Chỉ mục ngược chuẩn**: Chỉ lưu các `docID` xuất hiện (sắp xếp tăng dần) kèm `df` trong Dictionary. Xử lý truy vấn Boolean `AND/OR/AND NOT` tuyến tính $O(x+y)$ nhưng mất thông tin thứ tự từ.\n3. **Chỉ mục hai từ (Biword & Extended Biword `NX*N`)**: Lưu mỗi cặp từ liên tiếp thành 1 mục từ điển. Trả lời cụm 2 từ tức thì nhưng từ điển phình cực lớn, sinh **dương tính giả** với cụm $\\ge 3$ từ và **không hỗ trợ độ gần `/k`**.\n4. **Chỉ mục vị trí (Positional Index — chuẩn công nghiệp)**: Lưu `<docID: pos1, pos2, ...>`. Kích thước gấp **2–4 lần** chỉ mục thường (~35–50% văn bản gốc), xử lý chính xác cả truy vấn cụm từ lẫn độ gần `/k` bằng `PositionalIntersect`. Thực tế kết hợp **lược đồ hỗn hợp (Hybrid)** với các cụm siêu phổ biến (`Michael Jackson`, `The Who`) giúp giảm thời gian chạy còn **1/4** với chi phí thêm chỉ **26%** dung lượng."
      },
      {
        "id": "eq-2",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Trung bình",
        "question": "Phân tích và so sánh 3 cơ chế lập chỉ mục quy mô lớn/động: BSBI, SPIMI và Logarithmic Merge (so với Main + Auxiliary Index). Khi nào dùng từng cơ chế?",
        "keyPointsSummary": [
          "BSBI: thu thập cặp (termID, docID) theo khối, sort trong RAM O(T log T), ghi đĩa, multi-way merge; nhược điểm: cần global term->termID trong RAM.",
          "SPIMI: mỗi khối có hash table từ điển riêng bằng chính chuỗi term, không sort token mà append thẳng docID -> O(T) trong khối, nhanh & mở rộng hơn BSBI.",
          "Dynamic Main+Aux: cập nhật vào Auxiliary (cỡ n) + Invalidation bit-vector -> build O(T^2/n), query O(1).",
          "Logarithmic Merge: dãy chỉ mục lũy thừa 2 (Z0, I0, I1...) -> build O(T log(T/n)), query O(log(T/n)), cân bằng chi phí cập nhật liên tục."
        ],
        "answer": "- **BSBI (Blocked Sort-Based Indexing)**: Dùng khi bộ sưu tập tĩnh lớn hơn RAM nhưng bảng ánh xạ `term -> termID` vẫn vừa RAM. Phải sắp xếp từng khối 10M bản ghi `(termID, docID)` rồi Multi-way Merge bằng Min-Heap.\n- **SPIMI (Single-Pass In-Memory Indexing)**: Dùng khi bộ sưu tập quá lớn khiến ngay cả từ điển toàn cục cũng khó giữ trong RAM. Mỗi khối dùng bảng băm riêng (`term -> postings`), không sắp xếp token mà nối thẳng `docID` (chỉ sort khóa `term` lúc xả ra đĩa) $\\Rightarrow$ tốc độ tuyến tính trong khối và kết hợp tốt với nén.\n- **Lập chỉ mục động (Main + Aux vs Logarithmic Merge)**: Khi tài liệu liên tục thêm/xóa (dùng Invalidation bit-vector cho xóa), việc chỉ giữ 1 Main + 1 Aux tốn $O(T^2/n)$ thời gian merge lại đĩa. **Logarithmic Merge** duy trì các chỉ mục cỡ $n, 2n, 4n, \\dots$ như phép cộng nhị phân, hạ độ phức tạp xây dựng xuống **$O(T \\log(T/n))$**, đổi lại truy vấn phải gộp trên $O(\\log(T/n))$ chỉ mục (so với $O(1)$ của Main+Aux)."
      },
      {
        "id": "eq-3",
        "category": "Bài tập tự luận",
        "difficulty": "Trung bình",
        "question": "Giả sử mỗi máy trong cụm MapReduce chỉ có 100 GB đĩa trống, nhưng danh sách postings của từ siêu phổ biến `the` có kích thước tới 200 GB (Bài tập Chương II, Slide 31). Hãy phân tích lý do MapReduce chuẩn thất bại và đề xuất cách sửa đổi để xử lý được.",
        "keyPointsSummary": [
          "Lỗi gốc: MapReduce phân vùng theo term nên toàn bộ 200 GB postings của key='the' dồn hết vào 1 Inverter (Reducer) duy nhất -> tràn ổ đĩa 100 GB (data skew / hot key).",
          "Giải pháp 1 (Salting / Sub-partitioning theo docID range): Đổi khóa Map thành (term, docID_bucket) (VD chia docID thành k khoảng đều nhau) để tách postings của 'the' sang nhiều Reducer (< 100 GB/máy), ghi ra nhiều đoạn postings theo dải docID rồi ghép logic.",
          "Giải pháp 2 (Document-partitioned indexing): Chia tập tài liệu thành nhiều shard độc lập theo docID, mỗi cụm con xây chỉ mục đảo cục bộ riêng -> mọi postings list trên từng shard đều nhỏ hơn nhiều 100 GB."
        ],
        "answer": "**Nguyên nhân thất bại**: Trong MapReduce lập chỉ mục chuẩn (term-partitioned), khóa trung gian là `term`, nên toàn bộ 200 GB cặp `('the', docID)` bị định tuyến về **cùng 1 máy Inverter (Reducer)**, vượt giới hạn 100 GB đĩa.\n\n**Hai phương án sửa đổi chuẩn**:\n1. **Chia nhỏ khóa theo dải `docID` (Range-salted Key)**: Thay vì phát `(term, docID)`, Parser phát `((term, docID // B), docID)` (chia miền `docID` thành $k$ đoạn sao cho mỗi đoạn của `the` nhỏ hơn 100 GB, VD $k \\ge 3$). Mỗi Inverter chỉ xử lý 1 đoạn `docID` đã sắp xếp của `the`, tạo ra các segment nối tiếp nhau không cần gộp chung lên 1 đĩa duy nhất.\n2. **Chuyển hẳn sang kiến trúc Phân vùng theo tài liệu (Document-partitioned)**: Chia toàn bộ bộ sưu tập thành $P$ phân mảnh (shard) tài liệu độc lập; mỗi shard xây dựng chỉ mục đảo hoàn chỉnh trên tập con tài liệu của nó. Cách này vừa loại bỏ hoàn toàn hiện tượng hot-key (`the`), vừa giúp truy vấn chạy song song và cân bằng tải vượt trội (đúng như các công cụ tìm kiếm thực tế đang dùng)."
      },
      {
        "id": "eq-4",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Trung bình",
        "question": "Tại sao nén chỉ mục đảo không những tiết kiệm dung lượng đĩa mà còn giúp **tăng tốc độ truy vấn**? So sánh Elias Gamma, Variable Byte (VB), Group VarInt và Simple-9 về tỷ lệ nén và tốc độ giải mã trên CPU.",
        "keyPointsSummary": [
          "Tốc độ tăng vì: giữ toàn bộ từ điển + nhiều postings trong RAM; tổ hợp [đọc dữ liệu nén từ đĩa + CPU giải nén] nhanh hơn [đọc dữ liệu thô chưa nén] vì I/O đĩa chậm hơn CPU hàng nghìn lần.",
          "Gamma: 101 MB trên RCV1 (nén tốt nhất), cấp bit (2*floor(log2 G)+1), chậm vì cắt ngang ranh giới byte/word.",
          "Variable Byte (VB): 116 MB, căn chỉnh 8-bit (c=1 byte cuối), nhanh & dễ cài đặt nhưng tốn tối thiểu 1 byte cho gap nhỏ (=1).",
          "Group VarInt (~115 MB, cực nhanh — Google): nhóm 4 số vào 5–17B với 1 byte header (4x2-bit độ dài), giải mã qua lookup table ít rẽ nhánh.",
          "Simple-9 / Simple-16 (~110 MB, rất nhanh): gói nhiều số vào 1 word 32-bit (4 bit layout + 28 bit dữ liệu), tận dụng thanh ghi CPU 32/64-bit."
        ],
        "answer": "**Vì sao nén làm tăng tốc độ**: Truy cập đĩa có độ trễ seek ($s = 5\\text{ms}$) và băng thông nhỏ hơn rất nhiều so với tốc độ CPU ($10^9\\text{Hz}$). Nén giúp: (1) giữ trọn từ điển và phần lớn postings trong RAM; (2) giảm lượng byte phải đọc qua đĩa — tổng thời gian `[đọc file nén + giải nén trên CPU]` nhỏ hơn hẳn thời gian `[đọc file chưa nén]`.\n\n**So sánh 4 bộ mã nén postings (trên RCV1 — chưa nén 32-bit là 400 MB)**:\n| Bộ mã | RCV1 | Tốc độ giải mã | Đặc trưng |\n|---|---|---|---|\n| **Elias Gamma** | **101 MB** | Chậm | Tốt nhất về dung lượng ($2\\lfloor\\log_2 G\\rfloor+1$ bit), nhưng thao tác từng bit vượt ranh giới byte/word. |\n| **Variable Byte** | 116 MB | Nhanh | Căn chỉnh byte (MSB `c=1` ở byte cuối), dễ code, phổ biến; hơi lãng phí cho gap nhỏ (gap=1 vẫn tốn 8 bit). |\n| **Group VarInt** | ~115 MB | **Cực nhanh** | Google đề xuất: gom 4 số vào 5–17 byte, byte đầu mã hóa độ dài 4 số (2 bit/số), giải mã bằng bảng tra cứu, giảm rẽ nhánh CPU (nhanh gấp ~2x VB). |\n| **Simple-9 / 16** | ~110 MB | Rất nhanh | Nén theo word 32-bit: 4 bit chọn 1 trong 9 layout (`28x1b` đến `1x28b`) + 28 bit dữ liệu, giải mã hàng loạt số 1 lúc. |"
      },
      {
        "id": "eq-5",
        "category": "Bài tập tự luận",
        "difficulty": "Trung bình",
        "question": "Trình bày cơ chế và so sánh **Permuterm Index** với **Character k-gram Index** trong xử lý truy vấn ký tự đại diện `*`. Minh họa cụ thể cả hai phương pháp với truy vấn `co*tion`.",
        "keyPointsSummary": [
          "Permuterm: thêm `$`, xoay vòng toàn bộ từ -> từ điển tăng ~4x; truy vấn 1 dấu `*` biến thành 1 lần tra tiền tố duy nhất trên B-tree (`co*tion -> tion$co*`), không cần giao tập hay hậu lọc (trừ khi >=2 dấu `*`).",
          "k-gram (VD bigram k=2): tách `$co*tion$` -> `$c, co, ti, io, on, n$`; giao (AND) các postings k-gram rồi BẮT BUỘC hậu lọc regex `^co.*tion$` để loại dương tính giả.",
          "So sánh: k-gram tiết kiệm bộ nhớ hơn và tái sử dụng được cho sửa lỗi chính tả; Permuterm tra 1 dấu '*' nhanh (không cần giao nhiều danh sách)."
        ],
        "answer": "**1. Permuterm Index**:\n- *Cấu trúc*: Với mỗi từ $w$, gắn `$` vào cuối rồi lưu toàn bộ các phép xoay vòng của `w$` vào B-tree (từ điển tăng ~4 lần).\n- *Với `co*tion`*: Gắn `$` thành `co*tion$`, xoay đưa `*` ra cuối $\\Rightarrow$ tra tiền tố **`tion$co*`** trong B-tree. Mọi từ khớp (như `condition`, `connection`, `cooperation`) đều chính xác **không cần hậu lọc** (vì chỉ có 1 dấu `*`).\n\n**2. Character Bigram ($k=2$) Index**:\n- *Cấu trúc*: Lưu chỉ mục ngược `bigram -> danh sách thuật ngữ` (tiết kiệm bộ nhớ hơn Permuterm).\n- *Với `co*tion`*: Tạo biên `$co*tion$` $\\rightarrow$ tách làm 2 mảnh `$co` và `tion$` $\\rightarrow$ thực hiện phép giao **`$c AND co AND ti AND io AND on AND n$`**. Cuối cùng **bắt buộc hậu lọc** bằng mẫu `^co.*tion$` để loại các từ chứa đủ bigram nhưng chồng lấp/sai vị trí (VD một từ có `co` và `tion` trùng ký tự nếu mẫu có mảnh giao nhau).\n\n**So sánh**: Permuterm cực nhanh cho 1 dấu `*` (1 lần tra B-tree) nhưng tốn gấp ~4x bộ nhớ từ điển; k-gram gọn nhẹ hơn và còn dùng trực tiếp để sinh ứng viên sửa lỗi chính tả, đổi lại phải giao nhiều postings k-gram và luôn phải hậu lọc."
      },
      {
        "id": "eq-6",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Khó",
        "question": "Phân biệt sửa lỗi chính tả **Non-word** và **Real-word**. Trình bày đầy đủ công thức Mô hình Noisy Channel kết hợp Ma trận nhầm lẫn (có Add-1 smoothing) và Mô hình ngôn ngữ Bigram có nội suy tuyến tính để giải quyết lỗi Real-word.",
        "keyPointsSummary": [
          "Non-word (graffe -> giraffe): không tồn tại trong từ điển, phát hiện ngay bằng tra từ điển; Real-word (25–40% lỗi, VD three/there, form/from, piece/peace): từ hợp lệ nên bắt buộc dùng ngữ cảnh câu.",
          "Noisy Channel: argmax_w P(x|w)P(w) (hiện đại: P(x|w)P(w)^lambda).",
          "4 xác suất kênh lỗi: del, ins (điều kiện hóa theo ký tự đứng trước), sub, trans; Add-1 smoothing (cộng 1 tử số, cộng |A| mẫu số) tránh xác suất 0; thêm P(w|w) (0.90–0.99) cho trường hợp từ giữ nguyên không lỗi.",
          "Bigram LM + Linear Interpolation: P_li(w_k|w_{k-1}) = lambda*P_uni(w_k) + (1-lambda)*P_bi(w_k|w_{k-1}), tính bằng tổng log để tránh underflow."
        ],
        "answer": "1. **Phân biệt**:\n   - *Non-word*: Từ gõ sai không thuộc từ điển (`acress`, `graffe`), dễ phát hiện, có thể sửa ở mức từ đơn hoặc kết hợp ngữ cảnh.\n   - *Real-word*: Chiếm **25–40%** lỗi chính tả (lỗi đánh máy `form/from` hoặc đồng âm `piece/peace`). Từ vẫn hợp lệ nên **bắt buộc dùng ngữ cảnh** để phát hiện và sửa.\n2. **Mô hình Noisy Channel**: Tìm $\\hat{w} = \\arg\\max_{w \\in V} P(x|w)P(w)$ (thực tế có trọng số $P(x|w)P(w)^\\lambda$).\n   - *Mô hình kênh $P(x|w)$*: Ước lượng từ ma trận nhầm lẫn cho 4 thao tác `del`, `ins`, `sub`, `trans` (có **Add-1 smoothing** như $\\frac{\\text{sub}[x,w]+1}{\\text{count}[w]+|A|}$ để tránh xác suất 0 cho các cặp chưa gặp). Với Real-word, tập ứng viên chứa cả chính từ gốc $x$ với xác suất không lỗi $P(w|w) \\in \\{0{,}90, 0{,}95, 0{,}99\\}$.\n   - *Mô hình ngôn ngữ ngữ cảnh*: Dùng Bigram LM có **nội suy tuyến tính** với Unigram: $P_{\\text{li}}(w_k|w_{k-1}) = \\lambda P_{\\text{uni}}(w_k) + (1-\\lambda)\\frac{C(w_{k-1}, w_k)}{C(w_{k-1})}$, tính bằng **tổng log-probability** $\\log P(w_1) + \\sum \\log P_{\\text{li}}(w_k|w_{k-1})$ để chống tràn số dưới (underflow). Với giả định mỗi câu có tối đa 1 lỗi, thay lần lượt từng từ $x_i$ bằng các ứng viên của nó rồi chọn chuỗi $W$ có xác suất hậu nghiệm lớn nhất."
      },
      {
        "id": "eq-7",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Dễ",
        "question": "Giải thích tại sao trong Mô hình Không gian Vector (VSM), người ta dùng **độ tương tự Cosine** thay vì khoảng cách Euclid, dùng **Log-TF** thay vì TF thô, dùng **DF** thay vì CF cho IDF, và trong chuẩn **`lnc.ltc`** tại sao không nhân IDF cho phía tài liệu?",
        "keyPointsSummary": [
          "Cosine vs Euclid: Nối tài liệu d thành d'=d+d giữ nguyên ngữ nghĩa nhưng khoảng cách Euclid tăng lớn, còn góc bằng 0 độ -> cos = 1 (chuẩn hóa L2 khử thiên lệch độ dài).",
          "Log-TF vs Raw TF: Mức độ liên quan không tăng tuyến tính theo số lần xuất hiện (10 lần không liên quan gấp 10 lần 1 lần).",
          "DF vs CF: Từ phân bố tập trung ở ít tài liệu (df nhỏ như 'insurance') có khả năng phân biệt tài liệu tốt hơn từ rải đều (df lớn như 'try') dù cùng cf.",
          "lnc.ltc không nhân IDF cho tài liệu: Khi kho dữ liệu cập nhật thêm/xóa tài liệu làm đổi N và df_t, ta không phải tính lại vector & norm cho toàn bộ hàng triệu tài liệu đã lập chỉ mục; IDF nhân phía truy vấn (ltc) đã đủ tạo trọng số khác biệt giữa các term!"
        ],
        "answer": "1. **Cosine thay vì Euclid**: Nếu ghép nối tài liệu $d$ với chính nó ($d' = d + d$), nội dung hoàn toàn không đổi nhưng khoảng cách Euclid giữa $d$ và $d'$ rất lớn do độ dài vector tăng gấp đôi; ngược lại góc giữa chúng là $0^\\circ \\Rightarrow \\cos = 1$. Chuẩn hóa độ dài $L_2$ đưa mọi tài liệu lên mặt siêu cầu đơn vị để so sánh công bằng tài liệu dài và ngắn.\n2. **Log-TF ($1+\\log_{10}\\text{tf}$) thay vì TF thô**: Tài liệu chứa 10 lần từ khóa liên quan hơn chứa 1 lần, nhưng không liên quan gấp 10 lần — hàm log làm giảm dần lợi ích biên.\n3. **Document Frequency (`df`) thay vì Collection Frequency (`cf`)**: Xét ví dụ `insurance` (`cf=10440, df=3997`) vs `try` (`cf=10422, df=8760`): `insurance` tập trung sâu vào ít tài liệu chuyên ngành nên phân biệt tốt hơn nhiều so với `try` rải rác khắp nơi.\n4. **Không nhân IDF ở phía tài liệu trong `lnc.ltc`**: Tính hiệu quả cập nhật và tốc độ — vì `df_t` và $N$ thay đổi liên tục khi thêm tài liệu mới, bỏ IDF khỏi vector tài liệu (`lnc`) giúp vector và chuẩn độ dài $L_2$ của từng tài liệu chỉ phụ thuộc vào chính nó, không phải tái tính toán cả kho dữ liệu; việc nhấn mạnh từ hiếm đã được đảm nhận hoàn toàn bởi phía truy vấn (`ltc`)."
      },
      {
        "id": "eq-8",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Trung bình",
        "question": "Tại sao không thể dùng tỷ lệ click tuyệt đối từ log người dùng để đánh giá trực tiếp chất lượng công cụ tìm kiếm? Hãy trình bày hai phương pháp đánh giá khắc phục thiên lệch vị trí (Position Bias): **Pairwise Preferences** và **Interleaved Ranking (Xếp hạng xen kẽ)**.",
        "keyPointsSummary": [
          "Position Bias: Nghiên cứu eye-tracking & thí nghiệm đảo ngược thứ tự cho thấy người dùng luôn click mạnh vào vị trí 1, 2 bất kể chất lượng -> click tuyệt đối bị thiên lệch nặng.",
          "Pairwise Preferences: Khi người dùng bỏ qua kết quả hạng i nhưng click kết quả hạng j > i (VD bỏ 2, click 3), ta suy ra được bằng chứng tương đối (3 > 2) tin cậy hơn nhiều.",
          "Interleaved Ranking: Trộn xen kẽ kết quả từ hệ thống A và B (chọn ngẫu nhiên A hay B lên đầu để cân bằng bias), loại bỏ kết quả trùng lặp, hiển thị cho người dùng rồi đếm số click nhận được của A vs B.",
          "Lưu ý thêm: Không được vừa train vừa test trên cùng dữ liệu click của một thuật toán; lưu ý nhiễu, spam và truy vấn đuôi dài."
        ],
        "answer": "**Vấn đề Position Bias**: Các thí nghiệm theo dõi chuyển động mắt (eye-tracking) và đảo ngược bảng xếp hạng chứng minh vị trí càng cao càng nhận được nhiều lượt click một cách máy móc, bất kể độ liên quan thực sự (*'Click mang thông tin nhưng bị thiên lệch'*). Do đó, số lượt click tuyệt đối ở hạng 1 không chứng minh được hạng 1 tốt hơn hạng 3.\n\n**Hai kỹ thuật khắc phục chuẩn**:\n1. **Ưu tiên theo cặp (Pairwise Preferences)**: Thay vì gán nhãn tuyệt đối, ta khai thác tín hiệu bỏ qua (skip): nếu người dùng xem lướt qua vị trí 2 mà không click, sau đó click vào vị trí 3 $\\Rightarrow$ có bằng chứng mạnh rằng **Kết quả 3 > Kết quả 2** (nhưng không suy ra được 1 > 3).\n2. **Xếp hạng xen kẽ (Interleaved Ranking)**: Muốn so sánh trực tiếp thuật toán A và B trên người dùng thật, ta trộn xen kẽ lần lượt kết quả của A và B thành 1 danh sách duy nhất, **chọn ngẫu nhiên A hoặc B đứng đầu** để cân bằng hoàn toàn Position Bias, **loại bỏ kết quả trùng lặp**, rồi đếm lượt click về mỗi phía (nếu kết quả chung ở cả A và B được click thì cộng cho cả hai). Sau nhiều phiên truy vấn, hệ thống nào nhiều click hơn có chất lượng tốt hơn."
      },
      {
        "id": "eq-9",
        "category": "Lý thuyết trọng tâm",
        "difficulty": "Khó",
        "question": "Trình bày hai giả định nền tảng (A1, A2) của **Phản hồi liên quan (Relevance Feedback — Rocchio)**, các tình huống vi phạm chúng, và giải thích **cách đánh giá đúng** hiệu quả của Relevance Feedback (tránh bẫy 'gian lận' đánh giá).",
        "keyPointsSummary": [
          "Giả định A1: Người dùng có đủ kiến thức đặt truy vấn ban đầu. Vi phạm: sai chính tả (Brittany Speers), xuyên ngôn ngữ (hígado), lệch từ vựng (Cosmonaut vs Astronaut).",
          "Giả định A2: Tài liệu liên quan cụm lại quanh 1 nguyên mẫu (hoặc các nguyên mẫu chồng chéo từ vựng mạnh) tách biệt với tài liệu không liên quan. Vi phạm: đa nguyên mẫu rời nhau (Burma/Myanmar, hoặc các tập con khái niệm không chung từ khóa).",
          "Đánh giá sai ('gian lận'): Chạy q_m trên toàn bộ kho gồm cả D_r đã gán nhãn -> điểm tăng ảo vì D_r tự đẩy chính nó lên top.",
          "Đánh giá đúng: (1) Residual Collection (loại toàn bộ tài liệu đã đánh giá ở vòng 1 ra khỏi tập đo); (2) Tốt nhất: dùng 2 bộ sưu tập độc lập (lấy phản hồi ở tập 1, đánh giá q_m trên tập 2)."
        ],
        "answer": "**1. Hai giả định cốt lõi của Rocchio & Trường hợp vi phạm**:\n- **Giả định A1 (Đủ kiến thức ban đầu)**: Truy vấn $\\vec{q}_0$ phải lấy được ít nhất một số tài liệu liên quan làm mồi. *Vi phạm khi*: người dùng gõ sai chính tả (`Brittany Speers`), tìm kiếm xuyên ngôn ngữ (`hígado` trong kho tiếng Anh), hoặc lệch pha từ vựng (`Cosmonaut` vs `Astronaut`).\n- **Giả định A2 (Nguyên mẫu phân biệt)**: Các tài liệu liên quan phải có phân phối từ tương đồng nhau (cụm quanh 1 trọng tâm) và khác biệt với tài liệu không liên quan. *Vi phạm khi*: chủ đề có nhiều cụm nguyên mẫu tách rời từ vựng (VD `Burma` vs `Myanmar`, hay danh sách các thực thể riêng biệt thỏa một khái niệm tổng quát).\n\n**2. Cách đánh giá đúng (tránh 'gian lận')**:\n- Nếu đánh giá $\\vec{q}_m$ trên toàn bộ bộ sưu tập (bao gồm chính các tài liệu $D_r$ mà người dùng đã xem và đánh dấu ở vòng 1), Precision/Recall tăng vọt nhưng là **ảo giác**, vì Rocchio hiển nhiên kéo $\\vec{q}_m$ về sát $D_r$ (và người dùng cũng đã xem $D_r$ rồi!).\n- **Giải pháp 1 — Bộ sưu tập dư thừa (Residual Collection)**: Loại bỏ tất cả tài liệu đã được người dùng đánh giá ở vòng 1 rồi mới đo Precision/Recall của $\\vec{q}_0$ và $\\vec{q}_m$ trên phần còn lại (tuy trị số tuyệt đối thấp hơn nhưng so sánh tương đối hoàn toàn công bằng).\n- **Giải pháp 2 (Thỏa đáng nhất)**: Chia thành **2 tập tài liệu độc lập** — chạy $\\vec{q}_0$ lấy phản hồi trên tập 1 để tạo $\\vec{q}_m$, sau đó chấm điểm $\\vec{q}_m$ trên tập 2."
      },
      {
        "id": "eq-10",
        "category": "Bài tập tự luận",
        "difficulty": "Trung bình",
        "question": "Trình bày chi tiết cách tổ chức chỉ mục của **Earlybird (hệ thống tìm kiếm thời gian thực tại X/Twitter)** ở Chương II. Các quyết định thiết kế của Earlybird giải quyết mâu thuẫn gì so với chỉ mục đảo truyền thống?",
        "keyPointsSummary": [
          "4 yêu cầu đặc thù của tìm kiếm thời gian thực: độ trễ thấp & thông lượng cao, tốc độ nạp tức thì (real-time ingestion), đọc và ghi đồng thời, tín hiệu thời gian (recency) chiếm ưu thế.",
          "Tổ chức nhiều index segments nhỏ (mỗi segment tối đa 2^23 tweet), mỗi posting gọn đúng 32-bit = 24 bit tweetID + 8 bit vị trí trong tweet.",
          "Cơ chế đọc/ghi: tại 1 thời điểm chỉ có DUY NHẤT 1 segment được ghi (nằm gọn trong RAM), append trực tiếp cuối postings list; khi truy vấn duyệt NGƯỢC để tweet mới nhất lên trước.",
          "Các segment cũ đóng băng sang chế độ chỉ đọc (read-only), nén & sắp xếp theo thứ tự thời gian ngược để tối ưu tốc độ truy vấn."
        ],
        "answer": "Khác với chỉ mục đảo truyền thống (tối ưu cho dữ liệu tĩnh, sắp `docID` tăng dần và lập chỉ mục theo lô lớn), tìm kiếm thời gian thực trên X (Twitter) phải đồng thời thỏa 4 yêu cầu: **độ trễ thấp & thông lượng truy vấn cao**, **nạp tweet mới sẵn sàng tìm kiếm ngay tức thì**, **đọc–ghi đồng thời không khóa cứng hệ thống**, và **ưu tiên mạnh tín hiệu thời gian (tweet mới nhất lên trước)**.\n\n**Kiến trúc Earlybird giải quyết như sau**:\n1. **Phân đoạn nhỏ (Index Segments)**: Chia chỉ mục thành nhiều segment nhỏ, mỗi segment chứa tối đa **$2^{23}$ tweet**.\n2. **Posting 32-bit siêu gọn**: Mỗi posting chiếm đúng **1 word 32-bit** = **24 bit `tweetID`** + **8 bit vị trí trong tweet** (vì tweet ngắn nên 8 bit đủ biểu diễn mọi vị trí, hỗ trợ luôn cả truy vấn cụm từ ngay trong RAM!).\n3. **Tách biệt 1 Segment ghi vs nhiều Segment chỉ đọc**: Tại một thời điểm chỉ có **1 segment đang ghi** nằm hoàn toàn trong RAM; tweet mới được nối thẳng (append) vào cuối postings list mà không cần sắp xếp lại, và bộ truy vấn **duyệt ngược postings list** để trả về tweet mới nhất trước. Khi segment đầy, nó được đóng lại thành **read-only segment** tối ưu hóa sẵn theo thứ tự thời gian ngược."
      }
    ],
    "vivaQuestions": [
      {
        "id": "viva-1",
        "level": "Dễ",
        "question": "Hãy trình bày kiến trúc tổng thể (pipeline) của hệ thống Truy xuất thông tin trong Dự án nhóm của bạn và chỉ rõ phần chức năng IR cụ thể mà BẠN trực tiếp cài đặt.",
        "answer": "Trả lời mạch lạc theo đúng 2 nhánh chuẩn của một hệ thống IR:\n1) **Nhánh Offline (Indexing Pipeline)**: Thu thập dữ liệu $\\rightarrow$ Tiền xử lý (làm sạch HTML/dấu câu, chuẩn hóa chữ thường, tách từ/word segmentation, lọc stop words) $\\rightarrow$ Xây dựng **Chỉ mục đảo / Chỉ mục vị trí** (lưu `df`, `tf`, `doc_length`, vị trí) $\\rightarrow$ Nén & lưu xuống đĩa/RAM.\n2) **Nhánh Online (Query Pipeline)**: Tiền xử lý truy vấn (giống hệt nhánh Offline!) $\\rightarrow$ Sửa lỗi chính tả / Mở rộng truy vấn / Wildcard $\\rightarrow$ Tra cứu postings & chấm điểm xếp hạng (Boolean / `lnc.ltc` Cosine / BM25) $\\rightarrow$ Lấy Top-$K$ bằng Heap $\\rightarrow$ Hiển thị snippet & nhận Relevance Feedback.\nSau đó chỉ thẳng **module/file code, cấu trúc dữ liệu và thuật toán IR cụ thể** do chính bạn phụ trách (theo đúng yêu cầu trên Slide 4 `Introduction.pdf`: mỗi thành viên bắt buộc làm ít nhất 1 chức năng IR).",
        "followUpTip": "Giảng viên rất hay hỏi: 'Nếu rút chức năng của bạn ra khỏi hệ thống thì hệ thống còn chạy được không và giảm chất lượng thế nào?' — hãy chuẩn bị sẵn số liệu so sánh trước/sau khi bật chức năng của bạn!"
      },
      {
        "id": "viva-2",
        "level": "Dễ",
        "question": "Tại sao bước tiền xử lý văn bản (Tokenization, Normalization, Stop words, Stemming) ở nhánh lập chỉ mục và nhánh xử lý truy vấn BẮT BUỘC phải giống hệt nhau?",
        "answer": "Vì quá trình tìm kiếm là khớp khóa (`term`) giữa truy vấn và Từ điển (Dictionary) của chỉ mục ngược. Nếu nhánh lập chỉ mục áp dụng lowercase + stemming (`running -> run`, `U.S.A. -> usa`) nhưng nhánh truy vấn không làm tương tự thì truy vấn `Running` hay `U.S.A.` sẽ **không tìm thấy mục từ tương ứng trong từ điển** (OOV), khiến Recall tụt về 0 dù tài liệu liên quan nằm ngay trong kho!",
        "followUpTip": "Hỏi vặn: 'Khi nào nhóm bạn KHÔNG nên loại bỏ stop words hoặc KHÔNG nên stemming?' -> Trả lời: Khi hỗ trợ truy vấn cụm từ chính xác (như `'to be or not to be'`, `'The Who'`) hoặc tìm tên riêng/mã sản phẩm dễ bị mất nghĩa khi stemming."
      },
      {
        "id": "viva-3",
        "level": "Dễ",
        "question": "Tại sao nhóm bạn chọn Chỉ mục ngược (Inverted Index) thay vì dùng câu lệnh `SQL LIKE '%keyword%'` của cơ sở dữ liệu quan hệ?",
        "answer": "`SQL LIKE '%keyword%'` không dùng được B-tree index thông thường mà phải **quét toàn bảng (full table scan)** với độ phức tạp $O(N \\cdot L)$ tuyến tính theo tổng số ký tự của toàn bộ kho dữ liệu — cực chậm khi có hàng trăm nghìn tài liệu, đồng thời không hỗ trợ trọng số TF-IDF, không xếp hạng độ liên quan, không xử lý độ gần `/k` hay sửa lỗi chính tả. Chỉ mục ngược cho phép tra trực tiếp postings của các từ trong truy vấn với độ phức tạp chỉ tỷ lệ theo độ dài postings liên quan ($O(\\sum \\text{df}_t)$) và kết hợp mượt mà với chấm điểm Cosine/VSM.",
        "followUpTip": "Hỏi vặn: 'Nếu người dùng gõ truy vấn có 10 từ, độ phức tạp tra cứu của hệ thống bạn là bao nhiêu?'"
      },
      {
        "id": "viva-4",
        "level": "Dễ",
        "question": "Nhóm bạn đang dùng mô hình chấm điểm xếp hạng nào (Jaccard, TF-IDF `lnc.ltc`, hay BM25)? Tại sao không dùng khoảng cách Euclid hoặc chỉ dùng tần suất thô (Raw TF)?",
        "answer": "Giải thích đúng bản chất Chương V:\n- **Không dùng Raw TF** vì sự liên quan bão hòa theo hàm log (`1 + log10(tf)`): tài liệu lặp từ khóa 100 lần không liên quan gấp 100 lần tài liệu lặp 1 lần (và dễ bị spam từ khóa).\n- **Không dùng Euclid** vì bị thiên lệch nặng theo độ dài tài liệu (nối đôi 1 tài liệu giữ nguyên ngữ nghĩa nhưng khoảng cách Euclid tăng vọt).\n- **Chọn `lnc.ltc` Cosine** vì chuẩn hóa độ dài $L_2$ đưa mọi văn bản về mặt siêu cầu đơn vị, đồng thời bỏ IDF phía tài liệu giúp không phải cập nhật lại toàn bộ chỉ mục khi thêm văn bản mới (nếu nhóm dùng BM25 thì giải thích thêm ưu điểm độ bão hòa TF theo $k_1$ và chuẩn hóa độ dài mượt theo $b$ so với $L_2$ cứng của VSM).",
        "followUpTip": "Hỏi vặn: 'Trong `lnc.ltc`, nếu truy vấn chỉ có 1 từ thì thành phần `t` (IDF) có làm thay đổi top-10 trả về không?' -> Trả lời dứt khoát: **KHÔNG**, vì IDF chỉ là hằng số nhân chung!"
      },
      {
        "id": "viva-5",
        "level": "Dễ",
        "question": "Nếu dữ liệu Dự án nhóm của bạn là **tiếng Việt**, bước Tách từ (Tokenization) có gì khác biệt lớn so với tiếng Anh trong slide?",
        "answer": "Trong tiếng Anh, khoảng trắng gần như phân tách ranh giới từ (`word`). Trong **tiếng Việt**, khoảng trắng chỉ phân tách **âm tiết (syllable)** chứ không phải **từ (word)**! Ví dụ `học sinh học sinh học` nếu chỉ `.split()` theo dấu cách sẽ tách sai nghĩa hoàn toàn giữa `học sinh` (student), `học` (study) và `sinh học` (biology). Do đó, hệ thống IR tiếng Việt cần bộ tách từ tiếng Việt (VD `underthesea`, `pyvi`, `VnCoreNLP`) để ghép từ ghép có dấu gạch dưới (`học_sinh`, `sinh_học`), đồng thời cân nhắc chuẩn hóa dấu thanh tiếng Việt (bộ gõ cũ/mới `hoà/hòa` theo chuẩn NFC) và chiến lược tìm kiếm không dấu dự phòng khi người dùng gõ thiếu dấu.",
        "followUpTip": "Hỏi vặn: 'Nếu người dùng gõ truy vấn tiếng Việt KHÔNG DẤU (VD `hoc bong ptit`) thì hệ thống bạn xử lý thế nào?' -> Trả lời: Lưu song song trường không dấu (accent-folded) với trọng số thấp hơn trường có dấu, hoặc dùng mô hình khôi phục dấu/k-gram."
      },
      {
        "id": "viva-6",
        "level": "Trung bình",
        "question": "Nhóm bạn đã đánh giá chất lượng hệ thống tìm kiếm trong sản phẩm demo bằng cách nào? Tại sao chỉ demo vài truy vấn rồi bảo 'kết quả nhìn hợp lý' là chưa đủ?",
        "answer": "Theo Chương VI (mô hình **Cranfield**), thử vài truy vấn cảm tính mang tính chủ quan và dễ chọn thiên vị (cherry-picking). Để đánh giá khoa học cần 3 thành phần: (1) tập tài liệu mẫu cố định, (2) bộ truy vấn kiểm thử đa dạng (VD 30–50 truy vấn thực tế), (3) bộ gán nhãn độ liên quan (nhị phân hoặc đa cấp `0..3`) dựa trên **nhu cầu thông tin** của người dùng. Từ đó tính các độ đo định lượng: **Precision@10**, **MAP** (khi cần tìm nhiều kết quả), **MRR** (khi tìm 1 tài liệu đích duy nhất) và **NDCG@10** (khi đánh giá xếp hạng đa cấp), đồng thời so sánh baseline (VD Boolean/TF-IDF cơ bản) với phiên bản cải tiến của nhóm.",
        "followUpTip": "Hỏi vặn: 'Vì sao trong báo cáo bạn dùng NDCG@10 thay vì dùng mỗi Precision@10?' -> Trả lời: P@10 không phân biệt thứ hạng bên trong top-10 và chỉ nhận nhãn 0/1, còn NDCG@10 vừa xử lý mức độ liên quan đa cấp (0–3) vừa phạt nặng tài liệu rất liên quan bị tụt xuống cuối top-10."
      },
      {
        "id": "viva-7",
        "level": "Trung bình",
        "question": "Nếu bộ dữ liệu của dự án tăng gấp 100 lần (vượt quá dung lượng RAM hiện tại), thiết kế xây dựng chỉ mục của nhóm sẽ gặp nút thắt cổ chai ở đâu và bạn sửa thế nào?",
        "answer": "Nút thắt nằm ở việc nạp toàn bộ tài liệu và giữ toàn bộ từ điển + postings list không nén trong RAM dẫn tới `OutOfMemoryError` hoặc tráo đổi đĩa (disk thrashing). Cách nâng cấp chuẩn Chương II–III:\n1) Thay lập chỉ mục in-memory bằng **SPIMI-Invert**: chia dữ liệu thành nhiều khối vừa RAM, mỗi khối tạo từ điển băm cục bộ riêng, sắp xếp term rồi ghi ra đĩa, sau đó dùng **Multi-way Merge với Min-Heap** gộp 1 lượt.\n2) Áp dụng **Nén chỉ mục**: nén từ điển bằng **Dictionary-as-a-string + Blocking + Front-coding** để giữ gọn từ điển trong RAM; nén postings bằng **Gap encoding + Variable Byte (hoặc Simple-9/Group VarInt)** để giảm 70–75% dung lượng đĩa và tăng tốc truyền I/O.\n3) Khi vượt 1 máy: chuyển sang **MapReduce** và **phân vùng theo tài liệu (document-partitioned)** trên nhiều node.",
        "followUpTip": "Hỏi vặn: 'Tại sao thực tế người ta ưu tiên Variable Byte hoặc Group VarInt hơn Elias Gamma dù Gamma nén nhỏ hơn (~101 MB vs 116 MB)?' -> Trả lời: Vì Gamma thao tác ở cấp bit cắt ngang ranh giới byte/word CPU nên giải mã chậm hơn nhiều so với VB/Group VarInt căn chỉnh theo byte."
      },
      {
        "id": "viva-8",
        "level": "Trung bình",
        "question": "Chức năng gợi ý sửa lỗi chính tả (`Did you mean...`) hoặc tự động sửa lỗi trong dự án của bạn xử lý thế nào để vừa nhanh vừa chính xác (không biến từ đúng thành từ sai)?",
        "answer": "Áp dụng kiến trúc 2 giai đoạn của Chương IV:\n1) **Giai đoạn 1 — Sinh ứng viên nhanh**: Không duyệt toàn bộ từ điển để tính Damerau–Levenshtein $O(|V|)$ (quá chậm với từ điển lớn). Thay vào đó dùng **Character k-gram index** (hoặc sinh biến thể edit distance $\\le 1, 2$ rồi tra hash set từ điển) để thu hẹp còn vài chục ứng viên.\n2) **Giai đoạn 2 — Xếp hạng ứng viên bằng Noisy Channel**: Tính $\\arg\\max_w P(x|w) P(w)^\\lambda$, kết hợp **Bigram Language Model có nội suy tuyến tính** với ngữ cảnh từ lân cận trong truy vấn để xử lý luôn lỗi **real-word** (`form -> from`). Để không sửa oan từ đúng, gán xác suất không lỗi $P(w|w)$ cao (VD `0.95`) và chỉ tự động sửa khi điểm ứng viên mới vượt ngưỡng đáng kể, nếu không chỉ hiển thị gợi ý `'Did you mean...'`.",
        "followUpTip": "Hỏi vặn: 'Làm sao giải quyết lỗi khoảng trắng (gõ dính `truyxuat` hoặc gõ tách `data base`)?' -> Trả lời: Mở rộng tập phép chỉnh sửa cho phép chèn/xóa dấu cách và chấm điểm cụm 2 từ bằng Bigram LM."
      },
      {
        "id": "viva-9",
        "level": "Trung bình",
        "question": "Trong lúc truy vấn xếp hạng Cosine, hệ thống của bạn tính điểm cho TẤT CẢ $N$ tài liệu rồi `sort` toàn bộ hay tối ưu hơn? Hãy giải thích sự khác nhau giữa **TAAT** và **DAAT**.",
        "answer": "Không bao giờ tính cho toàn bộ $N$ tài liệu hay `sort` $O(N \\log N)$! Nhờ chỉ mục ngược, ta chỉ chạm vào các tài liệu chứa ít nhất 1 từ trong truy vấn và dùng **Min-Heap kích thước $K$** (`heapq.nsmallest` / `nlargest`) để lấy Top-$K$ trong $O(C \\log K)$ (với $C \\ll N$ là số tài liệu ứng viên).\n- **TAAT (Term-At-A-Time)**: Duyệt xong hết postings list của từng term truy vấn, cộng dồn vào bảng băm `Scores[d]`. Dễ cài đặt, thân thiện cache trên postings nhưng tốn RAM lưu `Scores` khi truy vấn có từ phổ biến.\n- **DAAT (Document-At-A-Time)**: Duyệt song song tất cả postings list của truy vấn theo từng `docID` tăng dần, tính trọn điểm cho từng tài liệu rồi đẩy thẳng vào Min-Heap kích thước $K$ $\\Rightarrow$ bộ nhớ gần như $O(K)$, dễ kết hợp các kỹ thuật cắt tỉa sớm (early termination / WAND).",
        "followUpTip": "Hỏi vặn: 'Tại sao không lưu sẵn số thực `w_{t,d}` trong postings list mà chỉ lưu số nguyên `tf_{t,d}`?' -> Trả lời: Vì số nguyên `tf` nhỏ, dễ nén cực tốt bằng Gamma/VB; còn số thực float tốn 4–8 byte khó nén."
      },
      {
        "id": "viva-10",
        "level": "Trung bình",
        "question": "Nếu sản phẩm của bạn cần hỗ trợ thêm/sửa/xóa tài liệu liên tục mỗi ngày (như Shopee thêm 10.000 sản phẩm/ngày hoặc mạng xã hội), bạn tổ chức cập nhật chỉ mục động ra sao?",
        "answer": "Kết hợp 3 kỹ thuật Chương II:\n1) **Xóa / Sửa**: Không sửa trực tiếp giữa file chỉ mục lớn trên đĩa (rất tốn seek). Dùng **Invalidation bit-vector** đánh dấu `docID` cũ đã bị vô hiệu hóa và lọc bỏ lúc trả kết quả (sửa = xóa bản cũ + thêm bản mới với `docID` mới).\n2) **Thêm mới**: Đưa vào chỉ mục trong bộ nhớ $Z_0$, khi đầy xả ra đĩa theo cơ chế **Logarithmic Merge** ($I_0, I_1, I_2, \\dots$) để giảm chi phí xây dựng từ $O(T^2/n)$ xuống $O(T \\log(T/n))$, hoặc tổ chức nhiều **segment** (1 segment ghi trong RAM + nhiều read-only segment như **Earlybird** / Apache Lucene).\n3) **Định kỳ (off-peak)**: Gộp nền (compaction / re-index) để dọn sạch các tài liệu đã xóa và cập nhật lại thống kê `df_t` toàn cục.",
        "followUpTip": "Hỏi vặn: 'Khi có nhiều chỉ mục song song ($Z_0, I_0, I_1$) và bit-vector xóa, làm sao đảm bảo thống kê `df_t` và tổng $N$ tính IDF vẫn chính xác?' -> Trả lời: Cộng dồn `df` qua các segment đang sống (hoặc dùng xấp xỉ từ chỉ mục chính lớn như Slide 43 Chương II gợi ý)."
      },
      {
        "id": "viva-11",
        "level": "Khó",
        "question": "Khi nhóm bạn áp dụng **Phản hồi liên quan (Rocchio)** hoặc **Phản hồi giả định (PRF)** để cải thiện kết quả trong dự án, làm thế nào để đánh giá trung thực mà KHÔNG bị 'gian lận' số liệu, và làm sao chống hiện tượng **Query Drift**?",
        "answer": "1) **Chống đánh giá gian lận (Chương VII, Slide 31–32)**: Tuyệt đối không tính MAP/Precision của truy vấn mới $\\vec{q}_m$ trên cả những tài liệu $D_r$ đã dùng để cập nhật $\\vec{q}_m$ (vì chúng tự nhiên nhảy lên top 1). Phải dùng **Bộ sưu tập dư thừa (Residual Collection)** — loại bỏ toàn bộ tài liệu đã đánh giá ở vòng 1 rồi mới so sánh $\\vec{q}_0$ vs $\\vec{q}_m$, hoặc tách hẳn 2 tập dữ liệu đánh giá độc lập.\n2) **Chống Query Drift (trôi dạt truy vấn) & truy vấn phình dài**: Chỉ chạy **1 vòng PRF** (không lặp nhiều vòng), chọn số tài liệu top-$k$ nhỏ (VD $k = 3..5$), đặt trọng số truy vấn gốc $\\alpha$ đủ lớn so với $\\beta$ (và $\\gamma < \\beta$), đồng thời **chỉ giữ lại top 10–20 thuật ngữ nổi bật nhất** trong $\\vec{q}_m$ thay vì giữ toàn bộ hàng nghìn từ của tài liệu phản hồi.",
        "followUpTip": "Hỏi vặn: 'Nếu truy vấn ban đầu của người dùng bị lệch từ vựng hoàn toàn (`Cosmonaut` trong kho toàn dùng `Astronaut`) thì PRF có cứu được không?' -> Trả lời: **KHÔNG**, vì vi phạm Giả định A1 (vòng 1 không trả về tài liệu liên quan nào nên PRF chỉ khuếch đại nhiễu!). Khi đó phải dùng **Mở rộng truy vấn bằng từ điển đồng nghĩa / Embedding**."
      },
      {
        "id": "viva-12",
        "level": "Khó",
        "question": "So sánh ưu nhược điểm giữa **Mở rộng truy vấn toàn cục** (Từ điển đồng nghĩa / Ma trận cùng xuất hiện $C = AA^T$) và **Phản hồi liên quan cục bộ** (Rocchio/PRF). Tại sao Query Expansion đôi khi làm tụt Precision nghiêm trọng?",
        "answer": "- **Query Expansion (Toàn cục)**: Phân tích tĩnh trên toàn kho ($C = AA^T$) hoặc từ điển đồng nghĩa thủ công. Ưu điểm: không cần kết quả vòng 1 tốt, giúp vượt qua rào cản khác từ vựng để **tăng Recall**. Nhược điểm chí mạng: **không biết ngữ cảnh truy vấn**, nên khi gặp **từ đa nghĩa (polysemy)** sẽ chèn từ sai nghĩa làm tụt mạnh Precision (VD `interest rate` bị mở rộng thành `interest rate fascinate evaluate`; `Apple computer` thành `Apple red fruit computer`).\n- **Rocchio / PRF (Cục bộ)**: Phân tích động trên tập kết quả của chính truy vấn đó nên **phụ thuộc ngữ cảnh tốt hơn**, tăng được cả Recall và Precision; tuy nhiên chậm hơn (phải tìm 2 lượt) và thất bại nếu vòng 1 quá tệ.\n- **Cách khắc phục thực tế**: Gán trọng số thấp hơn cho các từ mở rộng so với từ gốc của truy vấn, và chỉ mở rộng khi từ đồng nghĩa tương hợp với toàn bộ cụm truy vấn (ngữ cảnh).",
        "followUpTip": "Hỏi vặn: 'Với ma trận $A$ cỡ $400.000 \\times 800.000$, nếu tính trực tiếp $C = AA^T$ sẽ tốn bao nhiêu bộ nhớ và xử lý thế nào?' -> Trả lời: Ma trận $C$ dày đặc $400\\text{K} \\times 400\\text{K}$ khổng lồ (~640 GB), thực tế phải dùng biểu diễn ma trận thưa, lọc ngưỡng cùng xuất hiện tối thiểu hoặc giảm chiều SVD/LSI."
      },
      {
        "id": "viva-13",
        "level": "Khó",
        "question": "Giả sử sản phẩm của bạn đã đưa lên cho người dùng thật sử dụng và thu được log click chuột. Bạn sẽ thiết kế thí nghiệm đánh giá online giữa thuật toán xếp hạng cũ (A) và mới (B) như thế nào để loại bỏ **Position Bias**?",
        "answer": "Dựa vào Chương VI (Slide 41–49):\n1) **Không dùng tỷ lệ click tuyệt đối** trên toàn bộ trang vì mắt người dùng luôn thiên lệch vị trí top đầu (ngay cả khi đảo ngược danh sách).\n2) **Triển khai Xếp hạng xen kẽ (Interleaved Ranking)** trên một tỷ lệ nhỏ lưu lượng truy cập (VD A/B testing 1–5% traffic): với mỗi truy vấn, **chọn ngẫu nhiên A hoặc B lấy vị trí hạng 1** (cân bằng 50/50 xác suất đứng trước), xen kẽ lần lượt các kết quả của A và B, **loại bỏ kết quả trùng lặp**, rồi ghi nhận lượt click thuộc về đội A hay đội B (kết quả chung tính cho cả hai).\n3) Kết hợp thêm các chỉ số **sự hài lòng thực sự** (dwell time — thời gian ở lại trang đích, tỷ lệ bỏ đi ngay lập tức / bounce rate, tỷ lệ chuyển đổi mua hàng) để tránh clickbait từ tiêu đề gây hiểu lầm.",
        "followUpTip": "Hỏi vặn: 'Vì sao Interleaved Ranking cần ít lưu lượng người dùng hơn nhiều so với A/B Testing toàn trang để đạt ý nghĩa thống kê?' -> Trả lời: Vì mỗi truy vấn là một phép so sánh cặp trực tiếp (paired comparison) giữa A và B trên cùng 1 người dùng, loại bỏ phương sai khác biệt giữa hai nhóm người dùng!"
      },
      {
        "id": "viva-14",
        "level": "Khó",
        "question": "Hệ thống tìm kiếm dựa trên từ khóa (Lexical Search như TF-IDF / BM25) có hạn chế căn bản gì? Làm thế nào để kết hợp nó với **Tìm kiếm ngữ nghĩa (Semantic / Dense Retrieval)** thành **Hybrid Search**?",
        "answer": "**Hạn chế căn bản của Lexical Search (Bag of Words / TF-IDF)**: Vấn đề **lệch pha từ vựng (Vocabulary Mismatch)** — hai văn bản cùng nghĩa nhưng dùng từ khác nhau (VD `ô tô` vs `xe hơi`, `triệu chứng sốt` vs `biểu hiện tăng thân nhiệt`) có tích vô hướng vector từ khóa bằng `0`; ngoài ra Bag of Words bỏ qua thứ tự và ngữ pháp.\n**Giải pháp Hybrid Search (Chuẩn công nghiệp hiện đại)**:\n1) Chạy song song **Lexical Search** (Chỉ mục đảo + `lnc.ltc`/BM25 — cực mạnh với mã sản phẩm, tên riêng, thuật ngữ hiếm chính xác) và **Dense Vector Search** (Mã hóa văn bản/truy vấn thành vector nhúng ngữ nghĩa bằng Transformer/Bi-Encoder, tìm gần nhất bằng ANN/FAISS).\n2) Hợp nhất hai bảng xếp hạng bằng **Reciprocal Rank Fusion (RRF)**: $\\text{score}(d) = \\sum \\frac{1}{k + \\text{rank}_i(d)}$ (thường $k=60$) hoặc chuẩn hóa điểm tuyến tính $\\alpha s_{\\text{lex}} + (1-\\alpha) s_{\\text{dense}}$, sau đó có thể re-rank Top-50 bằng Cross-Encoder.",
        "followUpTip": "Hỏi vặn: 'Nếu đã có Dense Embedding (AI) rồi thì tại sao Google/Elasticsearch vẫn giữ Chỉ mục ngược & BM25?' -> Trả lời: Vì Lexical search vượt trội về độ chính xác khi tìm mã định danh/từ khóa hiếm OOV, độ trễ thấp, chi phí CPU rẻ hơn GPU rất nhiều và giải thích được rõ lý do khớp!"
      },
      {
        "id": "viva-15",
        "level": "Khó",
        "question": "Nếu trong buổi Demo, giảng viên nhập một truy vấn có **kết hợp cụm từ chính xác** (`\"học máy\"`), **từ viết sai chính tả**, và **truy vấn dài có từ không xuất hiện trong kho (OOV)**, hệ thống của bạn sẽ xử lý từng bước ra sao và đảm bảo không bị crash?",
        "answer": "Trả lời có hệ thống và phòng thủ edge-case:\n1) **Bộ phân tích truy vấn (Query Parser)**: Tách phần nằm trong ngoặc kép `\"...\"` chuyển sang **Chỉ mục vị trí (Positional Index)** kiểm tra cụm từ chính xác; phần tự do chuyển sang nhánh xếp hạng VSM.\n2) **Xử lý OOV & Lỗi chính tả**: Kiểm tra từng từ trong từ điển; nếu từ không có trong từ điển (hoặc tập kết quả giao trả về rỗng), kích hoạt bộ **Noisy Channel / Damerau–Levenshtein** để gợi ý sửa lỗi hoặc tự động thay bằng ứng viên tin cậy cao nhất.\n3) **Phòng thủ không crash (Defensive Coding)**: Nếu toàn bộ từ sau khi lọc vẫn OOV hoặc truy vấn rỗng (chuẩn $L_2 = 0$), **tránh phép chia cho 0**, trả về danh sách rỗng kèm thông báo thân thiện + danh sách gợi ý truy vấn phổ biến thay vì ném ngoại lệ `ZeroDivisionError` hay `KeyError`.",
        "followUpTip": "Kinh nghiệm sống còn lúc demo: Luôn test trước 4 truy vấn 'phá băng': (1) chuỗi rỗng `\"   \"`, (2) toàn ký tự đặc biệt `\"@#$%\"`, (3) chuỗi siêu dài 100 từ, (4) từ hoàn toàn không tồn tại `\"xyzqwerty\"`!"
      }
    ],
    "codingProblems": [
      {
        "id": "code-1",
        "level": "Dễ",
        "title": "Giao, Hợp & Hiệu Boolean O(x+y) trên Chỉ mục đảo",
        "problemStatement": "Cho $M$ danh sách postings đã được sắp xếp tăng dần theo `docID` (mỗi dòng có dạng `term: d1 d2 ...`) và $Q$ truy vấn Boolean thuộc 3 dạng:\n- `t1 AND t2`\n- `t1 OR t2`\n- `t1 AND NOT t2`\n\n**Yêu cầu**: Cài đặt các phép toán trực tiếp bằng thuật toán **2 con trỏ tuyến tính $O(x+y)$** (không chuyển sang `set` làm mất thứ tự). Với mỗi truy vấn, in danh sách `docID` kết quả tăng dần cách nhau bởi 1 dấu cách; nếu tập kết quả rỗng in `EMPTY`.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $M, Q$ ($1 \\le M, Q \\le 10^4$).\n- $M$ dòng tiếp theo: `term d1 d2 ...` (postings đã sắp tăng dần).\n- $Q$ dòng tiếp theo: biểu thức truy vấn.\n\n**Định dạng Output**: $Q$ dòng kết quả tương ứng.",
        "sampleInput": "3 3\nbrutus 1 2 4 11 31 45 173\ncaesar 1 2 4 5 6 16 57 132\ncalpurnia 2 31\nbrutus AND caesar\nbrutus AND NOT calpurnia\ncalpurnia OR caesar",
        "sampleOutput": "1 2 4\n1 4 11 45 173\n1 2 4 5 6 16 31 57 132",
        "approach": "Lưu chỉ mục dưới dạng `dict[str, list[int]]`. Cài đặt 3 hàm 2 con trỏ `intersect(p1, p2)`, `union(p1, p2)` và `and_not(p1, p2)` duyệt đồng thời từ đầu đến cuối hai danh sách.\n- **Độ phức tạp thời gian**: $O(|p_1| + |p_2|)$ cho mỗi truy vấn.\n- **Độ phức tạp không gian**: $O(|p_1| + |p_2|)$ cho danh sách kết quả.",
        "solutionCode": "import sys\n\ndef intersect(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            res.append(p1[i]); i += 1; j += 1\n        elif p1[i] < p2[j]:\n            i += 1\n        else:\n            j += 1\n    return res\n\ndef union(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            res.append(p1[i]); i += 1; j += 1\n        elif p1[i] < p2[j]:\n            res.append(p1[i]); i += 1\n        else:\n            res.append(p2[j]); j += 1\n    res.extend(p1[i:])\n    res.extend(p2[j:])\n    return res\n\ndef and_not(p1, p2):\n    res, i, j = [], 0, 0\n    while i < len(p1) and j < len(p2):\n        if p1[i] == p2[j]:\n            i += 1; j += 1\n        elif p1[i] < p2[j]:\n            res.append(p1[i]); i += 1\n        else:\n            j += 1\n    res.extend(p1[i:])\n    return res\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    M, Q = map(int, lines[0].split())\n    index = {}\n    for i in range(1, M + 1):\n        parts = lines[i].split()\n        index[parts[0].lower()] = [int(x) for x in parts[1:]]\n    out = []\n    for i in range(M + 1, M + 1 + Q):\n        toks = lines[i].split()\n        if len(toks) == 4 and toks[1] == 'AND' and toks[2] == 'NOT':\n            res = and_not(index.get(toks[0].lower(), []), index.get(toks[3].lower(), []))\n        elif len(toks) == 3 and toks[1] == 'AND':\n            res = intersect(index.get(toks[0].lower(), []), index.get(toks[2].lower(), []))\n        elif len(toks) == 3 and toks[1] == 'OR':\n            res = union(index.get(toks[0].lower(), []), index.get(toks[2].lower(), []))\n        else:\n            res = []\n        out.append(' '.join(map(str, res)) if res else 'EMPTY')\n    print('\\n'.join(out))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Từ khóa trong truy vấn không tồn tại trong chỉ mục (OOV) $\\rightarrow$ dùng `index.get(term, [])` tránh `KeyError`.",
          "Quên nối phần dư `res.extend(p1[i:])` sau vòng `while` trong phép `AND NOT` và `OR`.",
          "Kết quả rỗng phải in đúng chuỗi quy ước (`EMPTY`), không in dòng trống gây WA.",
          "Khác biệt chữ hoa/chữ thường giữa truy vấn và từ điển $\\rightarrow$ chuẩn hóa `.lower()` cả hai phía."
        ]
      },
      {
        "id": "code-2",
        "level": "Dễ",
        "title": "Nén & Giải nén Postings bằng Gap Encoding + Mã Elias Gamma",
        "problemStatement": "Cài đặt hệ thống nén và giải nén danh sách `docID` tăng nghiêm ngặt ($d_1 \\ge 1$) bằng phương pháp **Gap Encoding + Mã Elias Gamma** (Chương III).\n- Lệnh `ENCODE d1 d2 ... dk`: Chuyển sang dãy khoảng cách (gaps) $g_1 = d_1, g_i = d_i - d_{i-1}$, mã hóa mỗi gap bằng Elias Gamma (`Unary(len(offset)) + offset`) và in chuỗi bit liền nhau.\n- Lệnh `DECODE <bitstring>`: Giải mã chuỗi bit Elias Gamma thành dãy gap, sau đó cộng dồn để khôi phục dãy `docID` tăng dần, in cách nhau bởi 1 dấu cách.\n\n**Định dạng Input**:\n- Dòng 1: Số nguyên $T$ ($1 \\le T \\le 1000$) — số thao tác.\n- $T$ dòng tiếp theo: mỗi dòng là 1 lệnh `ENCODE ...` hoặc `DECODE ...`.\n\n**Định dạng Output**: $T$ dòng kết quả tương ứng.",
        "sampleInput": "2\nENCODE 13 14 16 20\nDECODE 1110101010011000",
        "sampleOutput": "1110101010011000\n13 14 16 20",
        "approach": "Với số nguyên dương $G \\ge 1$, đổi sang nhị phân `b = bin(G)[2:]`, phần bù `offset = b[1:]`, độ dài $L = \\text{len}(offset)$. Mã Gamma là `'1' * L + '0' + offset` (tổng $2L + 1$ bit). Giải mã chỉ cần đếm số bit `'1'` trước bit `'0'` để biết $L$, rồi đọc tiếp đúng $L$ bit ghép sau `'1'`.\n- **Độ phức tạp thời gian**: $O(B)$ tuyến tính theo tổng số bit đầu ra/đầu vào.\n- **Độ phức tạp không gian**: $O(B)$.",
        "solutionCode": "import sys\n\ndef gamma_encode_int(g):\n    b = bin(g)[2:]\n    offset = b[1:]\n    return ('1' * len(offset)) + '0' + offset\n\ndef encode_postings(docids):\n    if not docids:\n        return ''\n    gaps = [docids[0]] + [docids[i] - docids[i - 1] for i in range(1, len(docids))]\n    return ''.join(gamma_encode_int(g) for g in gaps)\n\ndef decode_postings(bitstr):\n    docids = []\n    acc = 0\n    i, n = 0, len(bitstr)\n    while i < n:\n        ones = 0\n        while i < n and bitstr[i] == '1':\n            ones += 1\n            i += 1\n        i += 1  # bo qua bit '0' ket thuc Unary\n        offset = bitstr[i:i + ones]\n        i += ones\n        gap = int('1' + offset, 2)\n        acc += gap\n        docids.append(acc)\n    return docids\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    T = int(lines[0])\n    out = []\n    for idx in range(1, T + 1):\n        parts = lines[idx].split()\n        if parts[0] == 'ENCODE':\n            docs = [int(x) for x in parts[1:]]\n            out.append(encode_postings(docs))\n        elif parts[0] == 'DECODE':\n            docs = decode_postings(parts[1])\n            out.append(' '.join(map(str, docs)))\n    print('\\n'.join(out))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Trường hợp `gap = 1`: `bin(1)[2:] = '1'`, `offset = ''` (độ dài 0), mã Gamma là `'0'` — khi giải mã `'1' + '' = '1'` ra đúng `1`.",
          "Quên chuyển sang Gap (mã hóa thẳng `docID`) hoặc quên cộng dồn `acc += gap` khi giải mã.",
          "Danh sách có `docID` rất lớn ($10^9$): dùng thao tác chuỗi `bin()` của Python xử lý mượt số nguyên độ dài tùy ý không tràn 32-bit."
        ]
      },
      {
        "id": "code-3",
        "level": "Dễ",
        "title": "Xếp hạng Top-K bằng Hệ số Jaccard và Điểm tổng TF-IDF cơ bản",
        "problemStatement": "Cho $N$ tài liệu đánh số từ $1$ đến $N$ và một truy vấn văn bản tự do $q$. Hãy xếp hạng và in ra **Top-$K$** tài liệu có điểm dương lớn nhất theo hai phương pháp của Chương V:\n1. **Hệ số Jaccard**: $\\text{Jaccard}(q, d) = |S_q \\cap S_d| / |S_q \\cup S_d|$ (xem $q, d$ là tập các từ phân biệt viết thường).\n2. **Tổng điểm TF-IDF**: $\\text{Score}(q, d) = \\sum_{t \\in S_q \\cap S_d} (1 + \\log_{10} \\text{tf}_{t,d}) \\cdot \\log_{10}(N / \\text{df}_t)$.\n\n**Quy tắc phá hòa**: Điểm giảm dần; nếu điểm bằng nhau (sai khác $< 10^{-12}$), ưu tiên `docID` **tăng dần**. Làm tròn điểm đến 4 chữ số thập phân.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $N, K$ ($1 \\le K \\le N \\le 5000$).\n- $N$ dòng tiếp theo: nội dung tài liệu thứ $1 \\dots N$.\n- Dòng cuối: nội dung truy vấn $q$.\n\n**Định dạng Output**:\n- Dòng 1: `JACCARD: id1:score1 id2:score2 ...`\n- Dòng 2: `TFIDF: id1:score1 id2:score2 ...`",
        "sampleInput": "4 3\nsearch engine search ranking\ninformation retrieval system\nsearch retrieval ranking\nweb search engine\nsearch retrieval",
        "sampleOutput": "JACCARD: 3:0.6667 1:0.2500 2:0.2500\nTFIDF: 3:0.4260 2:0.3010 1:0.1625",
        "approach": "Tách từ bằng `re.findall(r'[a-z0-9]+', s.lower())`. Đếm `Counter` tần suất từ cho mỗi tài liệu và tích lũy `df[t]` trên tập từ phân biệt của từng tài liệu. Tính Jaccard bằng phép giao/hợp `set`, tính tổng TF-IDF bằng `math.log10`. Dùng `heapq.nsmallest(K, items, key=lambda x: (-round(x[1], 12), x[0]))` để lấy Top-K.\n- **Độ phức tạp**: $O(\\sum |d| + N \\log K)$.",
        "solutionCode": "import sys\nimport re\nimport math\nimport heapq\nfrom collections import Counter\n\ndef tokenize(s):\n    return re.findall(r'[a-z0-9]+', s.lower())\n\ndef solve():\n    lines = [ln.rstrip('\\n') for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    N, K = map(int, lines[0].split())\n    doc_counters = []\n    df = Counter()\n    for i in range(1, N + 1):\n        c = Counter(tokenize(lines[i]))\n        doc_counters.append(c)\n        for t in c:\n            df[t] += 1\n    q_set = set(tokenize(lines[N + 1]))\n\n    jacc_scores = []\n    tfidf_scores = []\n    for idx, c in enumerate(doc_counters, start=1):\n        d_set = set(c.keys())\n        inter = q_set & d_set\n        if inter:\n            j_val = len(inter) / len(q_set | d_set)\n            jacc_scores.append((idx, j_val))\n            t_val = 0.0\n            for t in inter:\n                idf = math.log10(N / df[t])\n                t_val += (1.0 + math.log10(c[t])) * idf\n            if t_val > 0:\n                tfidf_scores.append((idx, t_val))\n\n    top_j = heapq.nsmallest(K, jacc_scores, key=lambda x: (-round(x[1], 12), x[0]))\n    top_t = heapq.nsmallest(K, tfidf_scores, key=lambda x: (-round(x[1], 12), x[0]))\n    fmt = lambda arr: ' '.join(f'{d}:{s:.4f}' for d, s in arr) if arr else 'NONE'\n    print('JACCARD:', fmt(top_j))\n    print('TFIDF:', fmt(top_t))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Từ trong truy vấn xuất hiện ở MỌI tài liệu (`df[t] == N`) làm `idf = log10(1) = 0.0` $\\rightarrow$ kiểm tra điều kiện `t_val > 0`.",
          "Dùng nhầm `math.log` (cơ số $e$) thay vì `math.log10` gây sai toàn bộ điểm TF-IDF!",
          "Truy vấn chứa từ lặp lại nhiều lần (VD `search search`): theo định nghĩa công thức `Score(q,d)` ở Slide 23 Chương V, tập giao `t in q cap d` chỉ tính mỗi từ duy nhất 1 lần.",
          "Lỗi làm tròn dấu phẩy động khi so sánh hòa điểm (VD `0.25000000000000006` vs `0.25`) $\\rightarrow$ làm tròn 12 chữ số trong key sort!"
        ]
      },
      {
        "id": "code-4",
        "level": "Dễ",
        "title": "Tính bộ chỉ số Đánh giá IR nhị phân (P, R, F1, P@K, AP, RR)",
        "problemStatement": "Cho danh sách $n$ mã tài liệu được hệ thống IR xếp hạng trả về (từ hạng 1 đến hạng $n$) và tập $R$ gồm $m$ mã tài liệu thực sự liên quan trong toàn bộ bộ sưu tập. Cho ngưỡng $K \\le n$.\n\n**Yêu cầu**: Tính và in ra 6 chỉ số đánh giá chuẩn Chương VI (làm tròn 4 chữ số thập phân):\n- `P`, `R`, `F1`: Precision, Recall và F1-Score trên toàn danh sách $n$ tài liệu trả về.\n- `P@K`: Precision tại ngưỡng $K$.\n- `AP`: Average Precision (chú ý mẫu số là tổng số tài liệu liên quan $m$ trong toàn bộ bộ sưu tập!).\n- `RR`: Reciprocal Rank ($1 / k_{\\text{first}}$, bằng `0.0000` nếu không có tài liệu liên quan nào).\n\n**Định dạng Input**:\n- Dòng 1: Ba số nguyên $n, m, K$ ($1 \\le K \\le n \\le 10^5,\\; 1 \\le m \\le 10^5$).\n- Dòng 2: $n$ số nguyên — danh sách `docID` theo thứ tự xếp hạng.\n- Dòng 3: $m$ số nguyên — tập `docID` thực sự liên quan.\n\n**Định dạng Output**: Một dòng duy nhất theo mẫu:\n`P=x.xxxx R=x.xxxx F1=x.xxxx P@K=x.xxxx AP=x.xxxx RR=x.xxxx`",
        "sampleInput": "6 4 4\n101 102 103 104 105 106\n102 103 106 109",
        "sampleOutput": "P=0.5000 R=0.7500 F1=0.6000 P@K=0.5000 AP=0.4167 RR=0.5000",
        "approach": "Lưu tập tài liệu liên quan trong `set` để tra cứu $O(1)$. Duyệt 1 lượt duy nhất qua danh sách xếp hạng `ranked`: đếm `hits`, cộng dồn `hits / rank` cho AP, ghi nhận `rr = 1 / rank` ở lần gặp đầu tiên, và đếm `hits_k` khi `rank <= K`.\n- **Độ phức tạp thời gian**: $O(n + m)$.\n- **Độ phức tạp không gian**: $O(n + m)$.",
        "solutionCode": "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n, m, K = int(data[0]), int(data[1]), int(data[2])\n    ranked = [int(x) for x in data[3:3 + n]]\n    rel_set = set(int(x) for x in data[3 + n:3 + n + m])\n    total_rel = len(rel_set)\n\n    hits = 0\n    hits_k = 0\n    ap_sum = 0.0\n    rr = 0.0\n    seen = set()\n    for rank, doc_id in enumerate(ranked, start=1):\n        if doc_id in rel_set and doc_id not in seen:\n            seen.add(doc_id)\n            hits += 1\n            if rank <= K:\n                hits_k += 1\n            ap_sum += hits / rank\n            if rr == 0.0:\n                rr = 1.0 / rank\n\n    P = hits / n if n > 0 else 0.0\n    R = hits / total_rel if total_rel > 0 else 0.0\n    F1 = (2.0 * P * R / (P + R)) if (P + R) > 0 else 0.0\n    P_at_K = hits_k / K if K > 0 else 0.0\n    AP = ap_sum / total_rel if total_rel > 0 else 0.0\n    print(f'P={P:.4f} R={R:.4f} F1={F1:.4f} P@K={P_at_K:.4f} AP={AP:.4f} RR={rr:.4f}')\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Chia cho 0 khi không có tài liệu liên quan nào trong kết quả (`P + R == 0` $\\Rightarrow$ `F1 = 0.0000`).",
          "Lỗi kinh điển nhất khi tính AP: chia `ap_sum` cho `hits` thay vì chia cho `total_rel` ($m$)!",
          "Tài liệu trùng lặp trong danh sách xếp hạng: dùng tập `seen` để không đếm đúp cùng 1 tài liệu liên quan."
        ]
      },
      {
        "id": "code-5",
        "level": "Trung bình",
        "title": "Chỉ mục Vị trí: Truy vấn Cụm từ chính xác & Truy vấn Độ gần w1 /k w2",
        "problemStatement": "Cho $N$ tài liệu đánh số từ $1$ đến $N$. Hãy xây dựng **Chỉ mục vị trí (Positional Index)** (tách từ chữ thường `[a-z0-9]+`, đánh số vị trí từ 1) và trả lời $Q$ truy vấn thuộc 2 dạng:\n1. `PHRASE w1 w2 ... wm`: Tìm tất cả `docID` tăng dần chứa chính xác cụm từ `w1 w2 ... wm` liên tiếp đúng thứ tự.\n2. `PROX w1 k w2`: Tìm tất cả `docID` tăng dần mà `w1` và `w2` xuất hiện cách nhau tối đa $k$ từ **ở cả hai phía** ($|\\text{pos}(w_1) - \\text{pos}(w_2)| \\le k$, với $k \\ge 1$; nếu `w1 == w2` yêu cầu hai vị trí phân biệt).\n\nNếu không có tài liệu nào khớp, in `EMPTY`.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $N, Q$ ($1 \\le N, Q \\le 5000$).\n- $N$ dòng tiếp theo: nội dung tài liệu $1 \\dots N$.\n- $Q$ dòng tiếp theo: các lệnh `PHRASE ...` hoặc `PROX ...`.\n\n**Định dạng Output**: $Q$ dòng danh sách `docID` tăng dần hoặc `EMPTY`.",
        "sampleInput": "3 2\ngates joined microsoft early\nmicrosoft builds tools for bill gates\nbill gates microsoft partnership\nPHRASE gates microsoft\nPROX gates 2 microsoft",
        "sampleOutput": "3\n1 3",
        "approach": "Lưu `pos_index[term]` là danh sách đã sắp xếp các cặp `(docID, [pos1, pos2, ...])` (hoặc `dict[docID, list[int]]`).\n- Với `PHRASE`: giao tập `docID` của mọi từ, sau đó trên mỗi tài liệu chung thu hẹp dần tập vị trí hợp lệ `valid = {p for p in pos(w_r) if (p - 1) in valid}`.\n- Với `PROX`: chạy đúng thuật toán `PositionalIntersect(p1, p2, k)` (Chương I, Slide 44) sử dụng cửa sổ trượt `deque` trong thời gian tuyến tính $O(|pos_1| + |pos_2|)$.\n- **Độ phức tạp**: Xây dựng $O(\\sum |d|)$; mỗi truy vấn `PROX` là $O(\\text{tổng số vị trí của } w_1, w_2)$.",
        "solutionCode": "import sys\nimport re\nfrom collections import defaultdict, deque\n\ndef tokenize(s):\n    return re.findall(r'[a-z0-9]+', s.lower())\n\ndef positional_prox_docs(p1, p2, k, same_word=False):\n    # p1, p2: list of (doc_id, [positions]) sorted by doc_id\n    matched = []\n    i = j = 0\n    while i < len(p1) and j < len(p2):\n        d1, pos1 = p1[i]\n        d2, pos2 = p2[j]\n        if d1 == d2:\n            win = deque()\n            p2_idx = 0\n            found = False\n            for pv1 in pos1:\n                while p2_idx < len(pos2):\n                    pv2 = pos2[p2_idx]\n                    if abs(pv1 - pv2) <= k:\n                        win.append(pv2)\n                    elif pv2 > pv1:\n                        break\n                    p2_idx += 1\n                while win and abs(win[0] - pv1) > k:\n                    win.popleft()\n                for ps in win:\n                    if not same_word or ps != pv1:\n                        found = True\n                        break\n                if found:\n                    break\n            if found:\n                matched.append(d1)\n            i += 1; j += 1\n        elif d1 < d2:\n            i += 1\n        else:\n            j += 1\n    return matched\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    N, Q = map(int, lines[0].split())\n    raw_idx = defaultdict(lambda: defaultdict(list))\n    for doc_id in range(1, N + 1):\n        for pos, tok in enumerate(tokenize(lines[doc_id]), start=1):\n            raw_idx[tok][doc_id].append(pos)\n    list_idx = {t: sorted(dmap.items()) for t, dmap in raw_idx.items()}\n\n    out = []\n    for qi in range(N + 1, N + 1 + Q):\n        parts = lines[qi].split()\n        cmd = parts[0]\n        if cmd == 'PHRASE':\n            words = [w.lower() for w in parts[1:]]\n            if not words or any(w not in raw_idx for w in words):\n                res = []\n            else:\n                # Giao docID bat dau tu tu co df nho nhat\n                ordered = sorted(words, key=lambda w: len(raw_idx[w]))\n                common = set(raw_idx[ordered[0]].keys())\n                for w in ordered[1:]:\n                    common &= set(raw_idx[w].keys())\n                res = []\n                for d in sorted(common):\n                    valid = set(raw_idx[words[0]][d])\n                    for w in words[1:]:\n                        valid = {p for p in raw_idx[w][d] if (p - 1) in valid}\n                        if not valid:\n                            break\n                    if valid:\n                        res.append(d)\n        elif cmd == 'PROX':\n            w1, k, w2 = parts[1].lower(), int(parts[2]), parts[3].lower()\n            if w1 not in list_idx or w2 not in list_idx:\n                res = []\n            else:\n                res = positional_prox_docs(list_idx[w1], list_idx[w2], k, same_word=(w1 == w2))\n        else:\n            res = []\n        out.append(' '.join(map(str, res)) if res else 'EMPTY')\n    print('\\n'.join(out))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Cụm từ chỉ có 1 từ (`PHRASE gates`): vòng lặp `words[1:]` không chạy và trả đúng danh sách tài liệu chứa `gates`.",
          "Truy vấn `PROX w1 k w2` khi `w1 == w2` (tìm 2 lần xuất hiện của cùng 1 từ cách nhau $\\le k$): bắt buộc lọc `ps != pv1` để không tự khớp với chính mình!",
          "Kiểm tra hai chiều: `microsoft` đứng trước `gates` (`|1 - 3| = 2`) vẫn thỏa `PROX gates 2 microsoft`."
        ]
      },
      {
        "id": "code-6",
        "level": "Trung bình",
        "title": "Nén & Giải nén Variable Byte (VB) chuẩn IIR (MSB = 1 ở byte cuối)",
        "problemStatement": "Cài đặt bộ nén và giải nén **Gap Encoding + Variable Byte (VB)** theo đúng quy ước chuẩn của Chương III (Slide 37–38):\n- Mỗi số nguyên không âm $G$ được biểu diễn trong hệ cơ số $128$ (7 bit dữ liệu/byte) theo thứ tự từ byte cao đến byte thấp (Big-Endian).\n- Bit cao nhất (MSB — bit tiếp tục $c$) đặt **`c = 1`** ở **byte cuối cùng** của số đó, và đặt **`c = 0`** ở tất cả các byte đứng trước.\n- `ENCODE d1 d2 ... dk`: Chuyển sang gaps rồi mã hóa VB, in các byte dưới dạng chuỗi nhị phân 8-bit cách nhau bởi 1 dấu cách.\n- `DECODE b1 b2 ... bm`: Giải mã chuỗi các byte nhị phân 8-bit thành gaps rồi cộng dồn khôi phục danh sách `docID` gốc.\n\n**Định dạng Input**:\n- Dòng 1: Số nguyên $T$ ($1 \\le T \\le 1000$).\n- $T$ dòng tiếp theo: các lệnh `ENCODE ...` hoặc `DECODE ...`.\n\n**Định dạng Output**: $T$ dòng kết quả tương ứng.",
        "sampleInput": "2\nENCODE 824 829 215406\nDECODE 00000110 10111000 10000101 00001101 00001100 10110001",
        "sampleOutput": "00000110 10111000 10000101 00001101 00001100 10110001\n824 829 215406",
        "approach": "Khi mã hóa $n$: lặp lấy `n & 0x7f` (`n % 128`) đẩy vào mảng và dịch `n >>= 7` (`n //= 128`) cho đến khi `n == 0`, đảo ngược mảng (để Big-Endian), rồi bật bit 7 của byte cuối (`out[-1] |= 0x80`). Khi giải mã: với mỗi byte `b`, nếu `(b & 0x80) == 0` thì `val = (val << 7) | b`, ngược lại `val = (val << 7) | (b & 0x7f)`, chốt 1 gap và reset `val = 0`.\n- **Độ phức tạp**: $O(B)$ tuyến tính theo tổng số byte.",
        "solutionCode": "import sys\n\ndef vb_encode_number(n):\n    bs = []\n    while True:\n        bs.append(n & 0x7F)\n        if n < 128:\n            break\n        n >>= 7\n    bs.reverse()\n    bs[-1] |= 0x80\n    return bs\n\ndef vb_encode_docids(docids):\n    if not docids:\n        return []\n    gaps = [docids[0]] + [docids[i] - docids[i - 1] for i in range(1, len(docids))]\n    res = []\n    for g in gaps:\n        res.extend(vb_encode_number(g))\n    return res\n\ndef vb_decode_bytes(byte_vals):\n    docids = []\n    acc = 0\n    val = 0\n    for b in byte_vals:\n        if b < 128:\n            val = (val << 7) | b\n        else:\n            val = (val << 7) | (b & 0x7F)\n            acc += val\n            docids.append(acc)\n            val = 0\n    return docids\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    T = int(lines[0])\n    out = []\n    for idx in range(1, T + 1):\n        parts = lines[idx].split()\n        if parts[0] == 'ENCODE':\n            docs = [int(x) for x in parts[1:]]\n            bs = vb_encode_docids(docs)\n            out.append(' '.join(f'{b:08b}' for b in bs))\n        elif parts[0] == 'DECODE':\n            bvals = [int(tok, 2) for tok in parts[1:]]\n            docs = vb_decode_bytes(bvals)\n            out.append(' '.join(map(str, docs)))\n    print('\\n'.join(out))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Giá trị biên `G = 0`, `G = 127` (1 byte: `11111111`), và `G = 128` (2 bytes: `00000001 10000000`) — vòng `while True` xử lý chính xác cả `G = 0`.",
          "Lệch quy ước MSB: Một số tài liệu bên ngoài (Protobuf) dùng `MSB = 1` báo byte tiếp theo, nhưng **môn INT14158 dùng chuẩn IIR (`MSB = 1` báo byte CUỐI)**!",
          "Nếu Input ở dạng chuỗi bit dính liền không dấu cách (bội số của 8), chỉ cần cắt `[s[i:i+8] for i in range(0, len(s), 8)]` trước khi giải mã."
        ]
      },
      {
        "id": "code-7",
        "level": "Trung bình",
        "title": "Truy vấn Ký tự đại diện (*) với Permuterm Index & Hậu lọc",
        "problemStatement": "Cho một từ điển gồm $V$ thuật ngữ chữ thường và $Q$ truy vấn wildcard có chứa 0, 1 hoặc nhiều dấu `*` (mỗi `*` khớp 0 hoặc nhiều ký tự bất kỳ). Hãy xây dựng **Permuterm Index** (dùng ký tự biên `$` và tìm kiếm nhị phân `bisect` trên mảng phép xoay đã sắp xếp) kết hợp **hậu lọc (post-filtering)** cho các truy vấn có từ 2 dấu `*` trở lên.\n\nVới mỗi truy vấn, in tất cả thuật ngữ trong từ điển khớp theo thứ tự từ điển tăng dần, cách nhau 1 dấu cách; nếu không khớp từ nào in `NONE`.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $V, Q$ ($1 \\le V \\le 2 \\times 10^4,\\; 1 \\le Q \\le 10^4$).\n- Dòng 2: $V$ thuật ngữ của từ điển cách nhau bởi dấu cách.\n- $Q$ dòng tiếp theo: mỗi dòng 1 truy vấn wildcard.\n\n**Định dạng Output**: $Q$ dòng kết quả tương ứng.",
        "sampleInput": "6 3\nhello halo help hero shell yellow\nh*o\n*ell*\nh*l*o",
        "sampleOutput": "halo hello hero\nhello shell yellow\nhalo hello",
        "approach": "Với mỗi từ $w$, tạo $|w|+1$ phép xoay của `w + '$'` rồi sắp xếp toàn bộ mảng cặp `(rotation, word)` theo `rotation` để tra tiền tố bằng `bisect_left` trong $O(\\log(V\\bar{L}) + \\text{hits})$:\n- Không `*` (`X`): tra tiền tố `X$`.\n- 1 dấu `*` (`X*Y`): tra tiền tố `Y$X`.\n- 2 dấu `*` hai đầu (`*X*`): tra tiền tố `X`.\n- $\\ge 2$ dấu `*` tổng quát (`X*Y*...*Z`): tra tiền tố `Z$X` rồi hậu lọc bằng regex `^X.*Y.*Z$`.\n- **Độ phức tạp**: Xây dựng $O(V \\bar{L} \\log(V\\bar{L}))$; tra cứu siêu nhanh nhờ binary search.",
        "solutionCode": "import sys\nimport bisect\nimport re\n\nclass PermutermIndex:\n    def __init__(self, vocab):\n        entries = []\n        for w in vocab:\n            s = w + '$'\n            for i in range(len(s)):\n                entries.append((s[i:] + s[:i], w))\n        entries.sort()\n        self.rotations = [e[0] for e in entries]\n        self.terms = [e[1] for e in entries]\n\n    def _prefix_search(self, prefix):\n        idx = bisect.bisect_left(self.rotations, prefix)\n        res = set()\n        n = len(self.rotations)\n        while idx < n and self.rotations[idx].startswith(prefix):\n            res.add(self.terms[idx])\n            idx += 1\n        return res\n\n    def query(self, pattern):\n        pattern = pattern.lower()\n        # Rut gon nhieu dau * lien tiep thanh 1 dau *\n        pattern = re.sub(r'\\*+', '*', pattern)\n        regex = re.compile('^' + '.*'.join(re.escape(p) for p in pattern.split('*')) + '$')\n        stars = pattern.count('*')\n        if stars == 0:\n            cands = self._prefix_search(pattern + '$')\n        elif stars == 1:\n            left, right = pattern.split('*')\n            cands = self._prefix_search(right + '$' + left)\n        else:\n            parts = pattern.split('*')\n            if parts[0] == '' and parts[-1] == '':\n                # *X* hoac *X*Y* -> chon manh dai nhat lam tien to tra cuu\n                longest = max(parts, key=len)\n                cands = self._prefix_search(longest)\n            else:\n                cands = self._prefix_search(parts[-1] + '$' + parts[0])\n        return sorted(w for w in cands if regex.match(w))\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    V, Q = map(int, lines[0].split())\n    vocab = [w.lower() for w in lines[1].split()[:V]]\n    pidx = PermutermIndex(vocab)\n    out = []\n    for i in range(2, 2 + Q):\n        res = pidx.query(lines[i])\n        out.append(' '.join(res) if res else 'NONE')\n    print('\\n'.join(out))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Truy vấn chỉ có một dấu `*` duy nhất (`*`): `left='', right=''`, tra tiền tố `'$'` trả về toàn bộ từ điển (đúng!).",
          "Truy vấn chứa nhiều dấu `*` liên tiếp (`h**o`): rút gọn `**` thành `*` trước khi xử lý.",
          "Truy vấn dạng `*a*b*`: chọn mảnh dài nhất (tránh mảnh rỗng `''`) làm tiền tố tra cứu rồi hậu lọc bằng regex.",
          "Một từ có thể khớp nhiều phép xoay (VD `banana` với `*a*`) $\\rightarrow$ dùng `set()` để khử trùng trước khi `sorted()`."
        ]
      },
      {
        "id": "code-8",
        "level": "Trung bình",
        "title": "Đánh giá Xếp hạng đa cấp: DCG, IDCG & NDCG@K (Chuẩn & Web)",
        "problemStatement": "Cho danh sách mức độ liên quan (số nguyên không âm, VD `0, 1, 2, 3`) của $n$ tài liệu theo thứ tự xếp hạng của hệ thống, cùng toàn bộ tập nhãn ground-truth gồm $m$ tài liệu trong bộ sưu tập ($m \\ge n$), và ngưỡng $K \\le n$.\n\n**Yêu cầu**: Tính `DCG@K`, `IDCG@K` và `NDCG@K` theo **CẢ HAI công thức** trên Slide 29 Chương VI (làm tròn 4 chữ số thập phân):\n1. **Công thức chuẩn (`STD`)**: $\\text{DCG}_K = rel_1 + \\sum_{i=2}^{K} \\dfrac{rel_i}{\\log_2 i}$\n2. **Công thức Web (`WEB`)**: $\\text{DCG}_K = \\sum_{i=1}^{K} \\dfrac{2^{rel_i} - 1}{\\log_2(1 + i)}$\n\n**Định dạng Input**:\n- Dòng 1: Ba số nguyên $n, m, K$ ($1 \\le K \\le n \\le m \\le 10^5$).\n- Dòng 2: $n$ số nguyên — mức liên quan của danh sách xếp hạng hệ thống.\n- Dòng 3: $m$ số nguyên — toàn bộ các nhãn liên quan ground-truth của truy vấn.\n\n**Định dạng Output**:\n- Dòng 1: `STD: DCG=x.xxxx IDCG=x.xxxx NDCG=x.xxxx`\n- Dòng 2: `WEB: DCG=x.xxxx IDCG=x.xxxx NDCG=x.xxxx`",
        "sampleInput": "6 6 6\n3 2 3 0 1 2\n3 2 3 0 1 2",
        "sampleOutput": "STD: DCG=8.0972 IDCG=8.6925 NDCG=0.9315\nWEB: DCG=13.8483 IDCG=14.5954 NDCG=0.9488",
        "approach": "Sắp xếp giảm dần toàn bộ mảng ground-truth độ dài $m$ (hoặc dùng `heapq.nlargest(K, pool)` trong $O(m \\log K)$) để lấy dãy lý tưởng top-$K$. Tính DCG và IDCG theo đúng hai công thức cơ số log 2; nếu `IDCG == 0` trả `NDCG = 0.0`.\n- **Độ phức tạp**: $O(m \\log K)$.",
        "solutionCode": "import sys\nimport math\nimport heapq\n\ndef dcg_std(rels):\n    if not rels:\n        return 0.0\n    total = float(rels[0])\n    for i in range(1, len(rels)):\n        total += rels[i] / math.log2(i + 1)\n    return total\n\ndef dcg_web(rels):\n    total = 0.0\n    for i, r in enumerate(rels):\n        total += ((2 ** r) - 1) / math.log2(i + 2)\n    return total\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n, m, K = int(data[0]), int(data[1]), int(data[2])\n    ranked_k = [int(x) for x in data[3:3 + n]][:K]\n    pool = [int(x) for x in data[3 + n:3 + n + m]]\n    ideal_k = heapq.nlargest(K, pool)\n\n    d_s, i_s = dcg_std(ranked_k), dcg_std(ideal_k)\n    n_s = (d_s / i_s) if i_s > 0 else 0.0\n    d_w, i_w = dcg_web(ranked_k), dcg_web(ideal_k)\n    n_w = (d_w / i_w) if i_w > 0 else 0.0\n\n    print(f'STD: DCG={d_s:.4f} IDCG={i_s:.4f} NDCG={n_s:.4f}')\n    print(f'WEB: DCG={d_w:.4f} IDCG={i_w:.4f} NDCG={n_w:.4f}')\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Toàn bộ ground-truth đều có `rel = 0` $\\Rightarrow$ `IDCG = 0.0`, phải bảo vệ chống chia cho 0 và trả về `NDCG = 0.0000`.",
          "Khi $m > n$: `IDCG@K` PHẢI lấy top-$K$ từ **toàn bộ $m$ tài liệu ground-truth**, KHÔNG phải sắp xếp lại $n$ tài liệu hệ thống trả về!",
          "Kiểm tra chỉ số 0-based trong Python: vị trí thứ $i$ (1-based) tương ứng `idx + 1` nên $\\log_2 i \\rightarrow$ `math.log2(idx + 1)` (bắt đầu từ `idx = 1`), còn $\\log_2(1 + i) \\rightarrow$ `math.log2(idx + 2)`."
        ]
      },
      {
        "id": "code-9",
        "level": "Khó",
        "title": "Hệ thống Xếp hạng Không gian Vector chuẩn SMART lnc.ltc (TAAT + Heap Top-K)",
        "problemStatement": "Xây dựng hoàn chỉnh công cụ tìm kiếm xếp hạng theo **Mô hình Không gian Vector chuẩn SMART `lnc.ltc`** (Chương V, Slide 38–42):\n- **Tài liệu (`lnc`)**: $w_{t,d}^{\\text{raw}} = 1 + \\log_{10}(\\text{tf}_{t,d})$, **KHÔNG nhân IDF**, chuẩn hóa Cosine $L_2$ trên **tất cả các từ trong tài liệu**.\n- **Truy vấn (`ltc`)**: $w_{t,q}^{\\text{raw}} = (1 + \\log_{10} \\text{tf}_{t,q}) \\cdot \\log_{10}(N / \\text{df}_t)$ (chỉ tính các từ có $\\text{df}_t > 0$), chuẩn hóa Cosine $L_2$.\n- **Xếp hạng**: Thực hiện thuật toán **TAAT (`CosineScore(q)`)** trên chỉ mục ngược và chọn **Top-$K$** tài liệu có điểm dương lớn nhất bằng Min-Heap (`heapq.nsmallest`), phá hòa theo `docID` tăng dần. Làm tròn điểm 4 chữ số thập phân; nếu không có kết quả in `NONE`.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $N, K$ ($1 \\le K \\le N \\le 2 \\times 10^4$).\n- $N$ dòng tiếp theo: văn bản của các tài liệu $1 \\dots N$.\n- Dòng cuối: câu truy vấn $q$.\n\n**Định dạng Output**: Tối đa $K$ dòng, mỗi dòng `docID score`.",
        "sampleInput": "3 3\ncar insurance auto insurance\nbest car loan\nauto insurance best coverage\nbest car insurance",
        "sampleOutput": "1 0.6913\n2 0.6667\n3 0.5774",
        "approach": "1) **Indexing**: Xây `postings[term] = [(doc_id, 1 + log10(tf))]`, lưu `df[term]` và `doc_len[doc_id] = sqrt(sum(w_d^2))`.\n2) **Querying (TAAT)**: Tính trọng số `ltc` và chuẩn hóa `norm_q`. Chỉ duyệt postings list của các term trong truy vấn có trọng số khác 0, cộng dồn tích vô hướng vào `scores[doc_id]`, cuối cùng chia `doc_len[doc_id]`. Trích Top-$K$ bằng `heapq.nsmallest`.\n- **Độ phức tạp**: Xây dựng $O(\\sum |d|)$; truy vấn $O(\\sum_{t \\in q} \\text{df}_t + C \\log K)$ với $C$ là số tài liệu ứng viên.",
        "solutionCode": "import sys\nimport re\nimport math\nimport heapq\nfrom collections import Counter, defaultdict\n\ndef tokenize(s):\n    return re.findall(r'[a-z0-9]+', s.lower())\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    N, K = map(int, lines[0].split())\n    postings = defaultdict(list)\n    doc_len = {}\n    df = Counter()\n\n    for doc_id in range(1, N + 1):\n        counts = Counter(tokenize(lines[doc_id]))\n        sq = 0.0\n        for t, tf in counts.items():\n            df[t] += 1\n            w = 1.0 + math.log10(tf)\n            postings[t].append((doc_id, w))\n            sq += w * w\n        doc_len[doc_id] = math.sqrt(sq)\n\n    q_counts = Counter(tokenize(lines[N + 1]))\n    q_w = {}\n    q_sq = 0.0\n    for t, tf in q_counts.items():\n        if df[t] > 0:\n            idf = math.log10(N / df[t])\n            w = (1.0 + math.log10(tf)) * idf\n            if w != 0.0:\n                q_w[t] = w\n                q_sq += w * w\n\n    q_norm = math.sqrt(q_sq)\n    if q_norm == 0.0:\n        print('NONE')\n        return\n\n    scores = defaultdict(float)\n    for t, wq in q_w.items():\n        wq_hat = wq / q_norm\n        for doc_id, wd in postings[t]:\n            scores[doc_id] += wq_hat * wd\n\n    cands = []\n    for doc_id, dot in scores.items():\n        if doc_len[doc_id] > 0 and dot > 0:\n            cands.append((doc_id, dot / doc_len[doc_id]))\n\n    if not cands:\n        print('NONE')\n        return\n    top_k = heapq.nsmallest(K, cands, key=lambda x: (-round(x[1], 12), x[0]))\n    for doc_id, sc in top_k:\n        print(f'{doc_id} {sc:.4f}')\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Tất cả từ trong truy vấn đều có `df == N` (từ chung cả bộ sưu tập) $\\Rightarrow$ `idf = 0` $\\Rightarrow$ `q_norm = 0.0` $\\Rightarrow$ phải in `NONE`, KHÔNG được chia cho 0!",
          "Tài liệu chỉ chứa ký tự đặc biệt (sau tokenize rỗng) $\\Rightarrow$ `doc_len[doc_id] == 0.0`.",
          "Quên chuẩn hóa `doc_len` bằng TOÀN BỘ các từ trong tài liệu (chỉ chuẩn hóa theo các từ trùng với truy vấn là SAI HOÀN TOÀN!).",
          "Trong câu truy vấn có từ lặp lại (VD `car car`): `tf_q = 2 \\Rightarrow 1 + log10(2)`."
        ]
      },
      {
        "id": "code-10",
        "level": "Khó",
        "title": "Sửa lỗi chính tả: Damerau–Levenshtein & Mô hình Noisy Channel",
        "problemStatement": "Cho từ điển gồm $V$ từ kèm tần suất xuất hiện $C(w)$ trong corpus (tổng số token $T = \\sum_{w} C(w)$) và xác suất kênh nhiễu $P(x \\mid w)$ đối với từ gõ sai $x$, cùng ngưỡng khoảng cách tối đa $D_{\\max}$ (thường 1 hoặc 2).\n\n**Yêu cầu**:\n1. Lọc tất cả các từ ứng viên $w$ có **khoảng cách chỉnh sửa Damerau–Levenshtein** (gồm 4 thao tác: Insertion, Deletion, Substitution, Transposition) so với $x$ thỏa $d(x, w) \\le D_{\\max}$.\n2. Tính điểm Noisy Channel $\\text{Score}(w) = P(x \\mid w) \\cdot P(w)$ với $P(w) = C(w) / T$.\n3. In tất cả ứng viên hợp lệ theo thứ tự điểm **giảm dần** (hòa điểm ưu tiên từ điển tăng dần), định dạng `word score` (làm tròn 6 chữ số thập phân); nếu không có ứng viên in `NONE`.\n\n**Định dạng Input**:\n- Dòng 1: Hai số nguyên $V, D_{\\max}$ ($1 \\le V \\le 5000,\\; 1 \\le D_{\\max} \\le 3$).\n- $V$ dòng tiếp theo: `word count channel_prob`.\n- Dòng cuối: từ gõ sai $x$.\n\n**Định dạng Output**: Danh sách ứng viên xếp hạng theo Noisy Channel.",
        "sampleInput": "5 1\nacross 1200 0.009\nactress 900 0.117\naccess 400 0.002\nacres 150 0.033\ncaress 50 0.002\nacress",
        "sampleOutput": "actress 0.039000\nacross 0.004000\nacres 0.001833\naccess 0.000296\ncaress 0.000037",
        "approach": "Cài đặt bảng quy hoạch động Damerau–Levenshtein (Optimal String Alignment) có kiểm tra nhánh hoán đổi 2 ký tự liền kề `a[i-1] == b[j-2] and a[i-2] == b[j-1]` với chi phí 1. Lọc các từ $d(x, w) \\le D_{\\max}$ (có thể tỉa sớm ngay nếu $|\\text{len}(x) - \\text{len}(w)| > D_{\\max}$!). Tính $P(x|w)\\cdot C(w)/T$ và sắp xếp.\n- **Độ phức tạp**: $O(V \\cdot |x| \\cdot \\bar{L})$ (nhanh hơn nhiều nhờ tỉa theo hiệu độ dài).",
        "solutionCode": "import sys\n\ndef damerau_levenshtein(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1):\n        dp[i][0] = i\n    for j in range(n + 1):\n        dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            cost = 0 if a[i - 1] == b[j - 1] else 1\n            v = min(\n                dp[i - 1][j] + 1,\n                dp[i][j - 1] + 1,\n                dp[i - 1][j - 1] + cost\n            )\n            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:\n                v = min(v, dp[i - 2][j - 2] + 1)\n            dp[i][j] = v\n    return dp[m][n]\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    V, max_d = map(int, lines[0].split())\n    entries = []\n    total_tokens = 0\n    for i in range(1, V + 1):\n        w, cnt_s, p_s = lines[i].split()\n        cnt = int(cnt_s)\n        total_tokens += cnt\n        entries.append((w.lower(), cnt, float(p_s)))\n    x = lines[V + 1].lower()\n\n    cands = []\n    for w, cnt, p_xw in entries:\n        if abs(len(x) - len(w)) > max_d:\n            continue\n        if damerau_levenshtein(x, w) <= max_d:\n            p_w = cnt / total_tokens if total_tokens > 0 else 0.0\n            cands.append((w, p_xw * p_w))\n\n    if not cands:\n        print('NONE')\n        return\n    cands.sort(key=lambda item: (-round(item[1], 12), item[0]))\n    for w, sc in cands:\n        print(f'{w} {sc:.6f}')\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Thiếu nhánh Transposition: `d('acress', 'caress')` sẽ bị tính sai thành `2` thay vì `1`, dẫn đến loại mất ứng viên hợp lệ khi `D_max = 1`!",
          "Tối ưu cắt tỉa: Nếu `abs(len(x) - len(w)) > max_d` bỏ qua ngay trong $O(1)$ giúp chạy nhanh gấp nhiều lần.",
          "Khi mở rộng sang câu dài dùng Bigram LM: chuyển sang tổng `math.log(p_xw) + sum(math.log(p_bigram))` để tránh tràn số dưới về `0.0`."
        ]
      },
      {
        "id": "code-11",
        "level": "Khó",
        "title": "Mô phỏng Logarithmic Merge & Trộn đa chiều SPIMI (K-way Merge Min-Heap)",
        "problemStatement": "Bài toán gồm hai tác vụ lõi của Chương II:\n1. **Logarithmic Merge (theo quy ước Slide 42)**: Cho kích thước bộ nhớ $n$ và mốc $T_{\\max}$ (bội của $n$), trong đó $Z_0$ chứa tối đa $n$ token và xả ra đĩa ngay khi vượt $n$ (`|Z0| > n`). Với mỗi mốc $T = k \\cdot n \\le T_{\\max}$, in trạng thái 4-bit `(I3 I2 I1 I0)` (1 nếu chỉ mục $I_i$ đang tồn tại trên đĩa, 0 nếu không).\n2. **Multi-way Merge SPIMI**: Cho $B$ khối chỉ mục đã sắp xếp theo `term` (mỗi dòng `term: d1 d2 ...`). Dùng **Min-Heap ($O(P \\log B)$)** trộn toàn bộ $B$ khối thành 1 chỉ mục đảo hoàn chỉnh duy nhất (các `term` theo thứ tự từ điển, `docID` tăng dần không trùng lặp).\n\n**Định dạng Input**:\n- Dòng 1: Ba số nguyên $n, T_{\\max}, B$.\n- Tiếp theo là $B$ khối: mỗi khối bắt đầu bằng dòng chứa số nguyên $s_b$ (số term trong khối), theo sau là $s_b$ dòng `term d1 d2 ...`.\n\n**Định dạng Output**:\n- Các dòng `T=<val>: <b3><b2><b1><b0>` cho từng mốc $T = n, 2n, \\dots, T_{\\max}$.\n- Theo sau là các dòng `term: d1 d2 ...` của chỉ mục đã gộp.",
        "sampleInput": "2 8 2\n2\nbrutus 1 3\ncaesar 1 2 4\n3\nbrutus 6 7\ncaesar 8 9\njulius 10",
        "sampleOutput": "T=2: 0000\nT=4: 0001\nT=6: 0010\nT=8: 0011\nbrutus: 1 3 6 7\ncaesar: 1 2 4 8 9\njulius: 10",
        "approach": "1) **Logarithmic Merge**: Duy trì `disk = set()` và `z0 = 0`; mỗi khi nạp token tăng `z0 += 1`, nếu `z0 > n` thì thực hiện phép cộng nhị phân có nhớ trên `disk` (tìm $i$ nhỏ nhất chưa có trong `disk`, xóa $0 \\dots i-1$, thêm $i$) và đặt `z0 = 1`.\n2) **Multi-way Merge**: Đẩy `(term, block_id, row_idx)` đầu tiên của mỗi khối vào `heapq`. Lặp lấy `term` nhỏ nhất, gom mọi khối có cùng `term` ở đỉnh heap, hợp danh sách `docID` và đẩy phần tử kế tiếp của các khối đó vào heap.\n- **Độ phức tạp**: $O(T_{\\max} + P \\log B)$.",
        "solutionCode": "import sys\nimport heapq\n\ndef run_log_merge(n, T_max):\n    disk = set()\n    z0 = 0\n    out = []\n    for t in range(1, T_max + 1):\n        z0 += 1\n        if z0 > n:\n            i = 0\n            while i in disk:\n                disk.remove(i)\n                i += 1\n            disk.add(i)\n            z0 = 1\n        if t % n == 0:\n            bits = ''.join('1' if b in disk else '0' for b in (3, 2, 1, 0))\n            out.append(f'T={t}: {bits}')\n    return out\n\ndef kway_merge(blocks):\n    heap = []\n    for b_id, blk in enumerate(blocks):\n        if blk:\n            heapq.heappush(heap, (blk[0][0], b_id, 0))\n    merged = []\n    while heap:\n        term, b_id, idx = heapq.heappop(heap)\n        docs = set(blocks[b_id][idx][1])\n        if idx + 1 < len(blocks[b_id]):\n            heapq.heappush(heap, (blocks[b_id][idx + 1][0], b_id, idx + 1))\n        while heap and heap[0][0] == term:\n            _, b2, idx2 = heapq.heappop(heap)\n            docs.update(blocks[b2][idx2][1])\n            if idx2 + 1 < len(blocks[b2]):\n                heapq.heappush(heap, (blocks[b2][idx2 + 1][0], b2, idx2 + 1))\n        merged.append((term, sorted(docs)))\n    return merged\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    n, T_max, B = map(int, lines[0].split())\n    pos = 1\n    blocks = []\n    for _ in range(B):\n        sb = int(lines[pos]); pos += 1\n        blk = []\n        for _ in range(sb):\n            parts = lines[pos].split(); pos += 1\n            blk.append((parts[0], [int(x) for x in parts[1:]]))\n        blocks.append(blk)\n\n    for ln in run_log_merge(n, T_max):\n        print(ln)\n    for term, docs in kway_merge(blocks):\n        print(f\"{term}: {' '.join(map(str, docs))}\")\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Khối rỗng (`sb == 0`): kiểm tra `if blk:` trước khi đẩy phần tử đầu vào Min-Heap tránh `IndexError`.",
          "Cùng một `docID` xuất hiện ở 2 khối khác nhau cho cùng 1 `term` (khi 1 tài liệu bị cắt qua biên khối): dùng `set` để khử trùng lặp rồi `sorted()`.",
          "Chú ý đọc kỹ đề bài thi thực tế xem điều kiện xả `Z0` là `|Z0| > n` (Slide 42) hay `|Z0| == n` (Slide 40)!"
        ]
      },
      {
        "id": "code-12",
        "level": "Khó",
        "title": "Thuật toán Rocchio 1971 (Cắt trọng số âm) & Mở rộng truy vấn C = A A^T",
        "problemStatement": "Cho không gian $D$ chiều (tương ứng $D$ thuật ngữ), vector truy vấn ban đầu $\\vec{q}_0$, bộ tham số $(\\alpha, \\beta, \\gamma)$, tập $R$ vector tài liệu liên quan $D_r$ và tập $U$ vector tài liệu không liên quan $D_{nr}$.\n\n**Yêu cầu**: Tính vector truy vấn cải thiện $\\vec{q}_m$ theo đúng **Thuật toán Rocchio 1971** (Chương VII, Slide 20–21):\n$$\\vec{q}_m = \\max\\!\\left(\\vec{0},\\; \\alpha \\vec{q}_0 + \\frac{\\beta}{|D_r|} \\sum_{\\vec{d} \\in D_r} \\vec{d} - \\frac{\\gamma}{|D_{nr}|} \\sum_{\\vec{d} \\in D_{nr}} \\vec{d}\\right)$$\nIn $D$ thành phần của $\\vec{q}_m$ cách nhau 1 dấu cách, làm tròn 4 chữ số thập phân. (Ghi chú: Code lời giải đính kèm luôn hàm `cooccurrence_expand` tính $C = A A^T$ để dùng khi đề hỏi Query Expansion!).\n\n**Định dạng Input**:\n- Dòng 1: Ba số nguyên $D, R, U$ ($1 \\le D \\le 10^4,\\; 0 \\le R, U \\le 1000$).\n- Dòng 2: Ba số thực $\\alpha, \\beta, \\gamma$.\n- Dòng 3: $D$ số thực — vector $\\vec{q}_0$.\n- $R$ dòng tiếp theo: các vector trong $D_r$.\n- $U$ dòng tiếp theo: các vector trong $D_{nr}$.\n\n**Định dạng Output**: Một dòng chứa $D$ số thực làm tròn 4 chữ số thập phân.",
        "sampleInput": "5 2 1\n1.0 0.75 0.25\n1.0 1.0 0.0 0.0 0.0\n0.6 0.8 0.5 0.0 0.0\n0.4 0.6 0.7 0.0 0.0\n0.0 0.2 0.0 0.9 0.4",
        "sampleOutput": "1.3750 1.4750 0.4500 0.0000 0.0000",
        "approach": "Tính tổng vector trên $D_r$ chia cho $|D_r|$ (nếu $R > 0$) và tổng trên $D_{nr}$ chia cho $|D_{nr}|$ (nếu $U > 0$). Cộng tổ hợp tuyến tính theo $\\alpha, \\beta, -\\gamma$ rồi áp dụng `max(0.0, val)` cho từng chiều để cắt bỏ mọi tọa độ âm.\n- **Độ phức tạp thời gian**: $O((R + U) \\cdot D)$.\n- **Độ phức tạp không gian**: $O(D)$ (cộng dồn trực tiếp không cần lưu cả ma trận nếu muốn tiết kiệm RAM).",
        "solutionCode": "import sys\n\ndef rocchio_update(q0, rel_docs, nonrel_docs, alpha, beta, gamma):\n    D = len(q0)\n    qm = [alpha * v for v in q0]\n    if rel_docs:\n        scale_r = beta / len(rel_docs)\n        for d in rel_docs:\n            for i in range(D):\n                qm[i] += scale_r * d[i]\n    if nonrel_docs:\n        scale_nr = gamma / len(nonrel_docs)\n        for d in nonrel_docs:\n            for i in range(D):\n                qm[i] -= scale_nr * d[i]\n    return [v if v > 0.0 else 0.0 for v in qm]\n\ndef cooccurrence_expand(A, terms, target_term, top_k=3):\n    # A: ma tran M x N (hang = term, cot = doc); tinh dong target cua C = A * A^T\n    idx = terms.index(target_term)\n    row_i = A[idx]\n    scores = []\n    for j, row_j in enumerate(A):\n        if j == idx:\n            continue\n        c_ij = sum(a * b for a, b in zip(row_i, row_j))\n        scores.append((terms[j], c_ij))\n    scores.sort(key=lambda x: (-x[1], x[0]))\n    return scores[:top_k]\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin if ln.strip()]\n    if not lines:\n        return\n    D, R, U = map(int, lines[0].split())\n    alpha, beta, gamma = map(float, lines[1].split())\n    q0 = [float(x) for x in lines[2].split()]\n    rel_docs = [[float(x) for x in lines[3 + i].split()] for i in range(R)]\n    nonrel_docs = [[float(x) for x in lines[3 + R + i].split()] for i in range(U)]\n    qm = rocchio_update(q0, rel_docs, nonrel_docs, alpha, beta, gamma)\n    print(' '.join(f'{v:.4f}' for v in qm))\n\nif __name__ == '__main__':\n    solve()",
        "edgeCases": [
          "Tập phản hồi rỗng ($R = 0$ hoặc $U = 0$, VD trong Pseudo-Relevance Feedback có $U = 0$): bắt buộc kiểm tra `if rel_docs:` / `if nonrel_docs:` tránh `ZeroDivisionError`!",
          "Quên cắt trọng số âm về `0.0` (hoặc in `-0.0000` do dấu phẩy động âm cực nhỏ $\\rightarrow$ viết `v if v > 0.0 else 0.0` triệt tiêu luôn `-0.0`!).",
          "Nếu bài yêu cầu chuẩn hóa $\\vec{q}_m$ hoặc xếp hạng lại tập tài liệu bằng Cosine sau Rocchio: kiểm tra `norm(qm) > 0` trước khi chia."
        ]
      }
    ]
  },
  "flashcards": [
    {
      "id": "fc-1",
      "category": "Khái niệm",
      "front": "Truy xuất thông tin (IR) là gì?",
      "back": "Việc tìm kiếm các **tài liệu phi cấu trúc** (thường là văn bản) thỏa mãn một **nhu cầu thông tin (information need)** từ các **bộ sưu tập lớn** lưu trữ trên máy tính."
    },
    {
      "id": "fc-2",
      "category": "So sánh",
      "front": "Phân biệt Precision và Recall ở mức khái niệm gốc (Chương I)?",
      "back": "**Precision (Độ chính xác)**: Tỷ lệ tài liệu được truy xuất thực sự liên quan.\n**Recall (Độ bao phủ)**: Tỷ lệ tài liệu liên quan có trong toàn bộ sưu tập đã được truy xuất."
    },
    {
      "id": "fc-3",
      "category": "Khái niệm",
      "front": "Chỉ mục ngược (Inverted Index) gồm 2 phần nào và vì sao postings list phải sắp xếp tăng dần theo `docID`?",
      "back": "Gồm **Từ điển (Dictionary)** (chứa thuật ngữ + `df` + con trỏ) và **Danh sách Postings**. Sắp xếp tăng dần theo `docID` để: (1) giao/hợp 2 con trỏ trong thời gian tuyến tính $O(x+y)$; (2) nén cực gọn bằng Gap encoding."
    },
    {
      "id": "fc-4",
      "category": "Thuật toán",
      "front": "Quy tắc tối ưu thứ tự thực thi cho truy vấn `(A OR B) AND (C OR D)`?",
      "back": "Ước lượng kích thước mỗi cụm `OR` bằng **tổng `df`** của các thuật ngữ trong cụm, rồi thực thi phép `AND` theo **thứ tự tăng dần của tổng ước lượng** (thu hẹp tập trung gian nhỏ nhất ngay từ đầu)."
    },
    {
      "id": "fc-5",
      "category": "So sánh",
      "front": "So sánh Biword Index và Positional Index cho truy vấn cụm từ & độ gần?",
      "back": "**Biword**: nhanh cho cụm 2 từ nhưng phình từ điển, sinh **dương tính giả** với cụm $\\ge 3$ từ, không hỗ trợ `/k`.\n**Positional**: lưu vị trí xuất hiện, lớn gấp **2–4x** chỉ mục thường (~35–50% văn bản gốc), xử lý chính xác cả cụm từ lẫn `/k`. Lược đồ **Hybrid** giảm thời gian còn **1/4** với chỉ +26% bộ nhớ."
    },
    {
      "id": "fc-6",
      "category": "Khái niệm",
      "front": "Extended Biword (Biword mở rộng) dùng mẫu từ loại nào?",
      "back": "Gán nhãn POS thành Danh từ (`N`) và Mạo từ/giới từ (`X`), lập chỉ mục mẫu **`NX*N`** (VD: `catcher in the rye` = `N X X N` $\\rightarrow$ `catcher rye`)."
    },
    {
      "id": "fc-7",
      "category": "Khái niệm",
      "front": "Trên Reuters RCV1, vì sao trung bình token chỉ 4,5 byte nhưng trung bình word type lại tới 7,5 byte?",
      "back": "Các từ ngắn (`the`, `a`, `of`, `in`) lặp lại cực nhiều kéo trung bình **token** xuống 4,5B; còn từ dài/hiếm tuy xuất hiện ít nhưng mỗi từ tính 1 mục trong từ điển đẩy trung bình **word type** lên 7,5B."
    },
    {
      "id": "fc-8",
      "category": "So sánh",
      "front": "2 ý tưởng cốt lõi giúp SPIMI vượt trội BSBI là gì?",
      "back": "(1) Tạo **từ điển riêng (hash table)** cho từng khối bằng chuỗi `term` trực tiếp (không cần giữ bảng ánh xạ toàn cục `term -> termID` trong RAM); (2) **Không sắp xếp cặp token** mà nối thẳng `docID` vào postings list ngay khi đọc ($O(T)$ trong khối)."
    },
    {
      "id": "fc-9",
      "category": "Khái niệm",
      "front": "Trong cụm 1.000 máy chủ không chịu lỗi, mỗi máy uptime 99,9%, uptime toàn hệ thống là bao nhiêu?",
      "back": "$0{,}999^{1000} \\approx \\mathbf{37\\%}$ — tức là **63% thời gian** có ít nhất 1 máy bị hỏng! Đây là lý do phải dùng framework chịu lỗi như **MapReduce**."
    },
    {
      "id": "fc-10",
      "category": "So sánh",
      "front": "Phân biệt Phân vùng theo thuật ngữ (Term-partitioned) vs Phân vùng theo tài liệu (Document-partitioned)?",
      "back": "**Term-partitioned**: mỗi máy giữ một khoảng thuật ngữ (kết quả tự nhiên của MapReduce).\n**Document-partitioned**: mỗi máy giữ chỉ mục của một tập con tài liệu — được đa số công cụ tìm kiếm thực tế chọn vì **cân bằng tải tốt hơn**."
    },
    {
      "id": "fc-11",
      "category": "Công thức",
      "front": "So sánh độ phức tạp Build và Query của **Main+Auxiliary Index** vs **Logarithmic Merge**?",
      "back": "- **Main + Aux**: Build **$O(T^2 / n)$**, Query **$O(1)$**.\n- **Logarithmic Merge**: Build **$O(T \\log(T/n))$**, Query **$O(\\log(T/n))$**."
    },
    {
      "id": "fc-12",
      "category": "Khái niệm",
      "front": "Cấu trúc posting 32-bit và cơ chế đọc/ghi của **Earlybird (X/Twitter)** là gì?",
      "back": "Mỗi segment chứa tối đa $2^{23}$ tweet. Posting 32-bit = **24 bit `tweetID` + 8 bit vị trí**. Chỉ có **1 segment ghi** trong RAM (append cuối, duyệt **ngược** ưu tiên tweet mới nhất); các segment cũ là read-only tối ưu theo thời gian ngược."
    },
    {
      "id": "fc-13",
      "category": "So sánh",
      "front": "Trên RCV1, vì sao Case folding & Stemming giảm Dictionary 17% nhưng giảm Positional postings **0%**, còn xóa 150 stopwords ngược lại?",
      "back": "- **Case folding/Stemming**: gộp dạng từ nhưng **tổng số vị trí xuất hiện trong văn bản không đổi** ($\\Delta = 0\\%$).\n- **150 stopwords**: chỉ là ~0,04% từ điển ($\\Delta \\approx 0\\%$) nhưng chiếm gần một nửa tổng số token ($\\Delta = -47\\%$ positional postings)."
    },
    {
      "id": "fc-14",
      "category": "Công thức",
      "front": "Công thức Định luật Heaps và tham số trên Reuters RCV1?",
      "back": "$M = k T^b$ ($\\log_{10} M = b \\log_{10} T + \\log_{10} k$). Trên RCV1: **$k \\approx 44$, $b = 0{,}49$**. Ý nghĩa: kích thước từ vựng không có cận trên."
    },
    {
      "id": "fc-15",
      "category": "Công thức",
      "front": "Công thức Định luật Zipf và ý nghĩa thực tiễn?",
      "back": "$\\text{cf}_i = K / i \\iff \\log \\text{cf}_i = \\log K - \\log i$. Term phổ biến thứ $i$ có tần suất tỷ lệ nghịch với $i$ (từ thứ 2 xuất hiện bằng $1/2$ từ thứ 1, từ thứ 3 bằng $1/3$)."
    },
    {
      "id": "fc-16",
      "category": "So sánh",
      "front": "4 mốc dung lượng nén Từ điển trên RCV1 (400K terms)?",
      "back": "1) Mảng độ rộng cố định: **11,2 MB**\n2) Từ điển dạng chuỗi + con trỏ từng từ: **7,6 MB**\n3) + Phân khối (Blocking $k=4$): **7,1 MB**\n4) + Front-coding (Mã hóa tiền tố): **5,9 MB**"
    },
    {
      "id": "fc-17",
      "category": "Công thức",
      "front": "Cấu trúc và độ dài bit của Mã Elias Gamma cho số nguyên dương $G$?",
      "back": "$\\text{Gamma}(G) = \\text{Unary}(\\lfloor\\log_2 G\\rfloor) \\Vert \\text{offset}(G)$. Tổng độ dài = **$2\\lfloor \\log_2 G \\rfloor + 1$ bit** (luôn là **số lẻ**, prefix-free, không tham số). VD: `13 -> 1110101` (7 bit), `1 -> 0` (1 bit)."
    },
    {
      "id": "fc-18",
      "category": "Thuật toán",
      "front": "Quy ước bit tiếp tục `c` của Mã Variable Byte (VB) trong bài giảng INT14158 là gì?",
      "back": "Mỗi byte dùng 7 bit thấp chứa dữ liệu (cơ số 128) và bit cao nhất (MSB) làm bit `c`: đặt **`c = 1` ở BYTE CUỐI CÙNG** của số, **`c = 0`** ở tất cả các byte trước. VD: `5 -> 10000101`, `824 -> 00000110 10111000`."
    },
    {
      "id": "fc-19",
      "category": "So sánh",
      "front": "So sánh nhanh 4 thuật toán nén Postings trên RCV1 (Gamma, VB, Group VarInt, Simple-9)?",
      "back": "- **Gamma**: **101 MB**, nhỏ nhất nhưng giải mã **chậm** (cấp bit).\n- **VB**: **116 MB**, nhanh, dễ code.\n- **Simple-9**: **~110 MB**, rất nhanh (đóng gói vào 1 word 32-bit: 4b layout + 28b data).\n- **Group VarInt**: **~115 MB**, **cực nhanh** (Google: 4 số/nhóm 5–17B, ít rẽ nhánh CPU)."
    },
    {
      "id": "fc-20",
      "category": "Thuật toán",
      "front": "6 quy tắc tra cứu Wildcard trong Permuterm Index?",
      "back": "- `X` $\\rightarrow$ `X$`\n- `X*` $\\rightarrow$ `$X*`\n- `*X` $\\rightarrow$ `X$*`\n- `*X*` $\\rightarrow$ `X*`\n- `X*Y` $\\rightarrow$ `Y$X*`\n- `X*Y*Z` $\\rightarrow$ tra `Z$X*` rồi **hậu lọc** chứa `Y`."
    },
    {
      "id": "fc-21",
      "category": "Khái niệm",
      "front": "Ưu điểm và điều kiện bắt buộc của Character k-gram Index so với Permuterm Index?",
      "back": "**Ưu điểm**: nhanh và **tiết kiệm bộ nhớ hơn** Permuterm (Permuterm làm từ điển tăng ~4x), đồng thời dùng sinh ứng viên sửa lỗi chính tả.\n**Bắt buộc**: phải **hậu lọc (post-filtering)** vì có dương tính giả (VD `mon*` $\\rightarrow$ `$m AND mo AND on` dính `moon`)."
    },
    {
      "id": "fc-22",
      "category": "Khái niệm",
      "front": "4 phép chỉnh sửa trong khoảng cách Damerau–Levenshtein & thống kê tỷ lệ lỗi?",
      "back": "4 thao tác: **Insertion, Deletion, Substitution, Transposition** (hoán đổi 2 ký tự liền kề). Thống kê: **80%** lỗi ở edit distance $= 1$; gần như tất cả ở $\\le 2$; **25–40%** lỗi chính tả là **Real-word**."
    },
    {
      "id": "fc-23",
      "category": "Công thức",
      "front": "Công thức Mô hình Kênh nhiễu (Noisy Channel) và phiên bản hiện đại có trọng số?",
      "back": "Cơ bản: $\\hat{w} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)$.\nHiện đại: $\\hat{w} = \\arg\\max_{w \\in V} P(x \\mid w) P(w)^{\\lambda}$ (học $\\lambda$ trên tập dev để cân bằng thang đo)."
    },
    {
      "id": "fc-24",
      "category": "Công thức",
      "front": "Công thức Add-1 Smoothing cho lỗi thay thế & Nội suy tuyến tính Bigram–Unigram?",
      "back": "- **Add-1 Smoothing**: $P_{\\text{sub}}(x \\mid w) = \\dfrac{\\text{sub}[x, w] + 1}{\\text{count}[w] + |A|}$.\n- **Nội suy tuyến tính**: $P_{\\text{li}}(w_k \\mid w_{k-1}) = \\lambda P_{\\text{uni}}(w_k) + (1-\\lambda) \\dfrac{C(w_{k-1}, w_k)}{C(w_{k-1})}$."
    },
    {
      "id": "fc-25",
      "category": "Khái niệm",
      "front": "Vấn đề 'Feast or Famine' của truy xuất Boolean là gì?",
      "back": "Truy vấn Boolean thường cho **quá nhiều kết quả** (hàng trăm nghìn — Feast) hoặc **quá ít / 0 kết quả** (Famine). Giải pháp: **Truy xuất có xếp hạng (Ranked Retrieval)** + truy vấn văn bản tự do, chỉ hiển thị Top-$K$."
    },
    {
      "id": "fc-26",
      "category": "Khái niệm",
      "front": "3 nhược điểm lớn của Hệ số Jaccard trong xếp hạng tài liệu?",
      "back": "(1) Bỏ qua tần suất thuật ngữ (`tf`); (2) Không phân biệt từ hiếm vs từ phổ biến (`idf`); (3) Chuẩn hóa theo độ dài tài liệu quá thô (bất lợi cho tài liệu dài)."
    },
    {
      "id": "fc-27",
      "category": "Công thức",
      "front": "Công thức Trọng số Log-TF, IDF và khi nào IDF KHÔNG ảnh hưởng đến xếp hạng?",
      "back": "$w^{\\text{tf}}_{t,d} = 1 + \\log_{10} \\text{tf}_{t,d}$ (nếu $\\text{tf}>0$); $\\text{idf}_t = \\log_{10}(N / \\text{df}_t)$.\n**IDF KHÔNG ảnh hưởng** đến thứ tự xếp hạng đối với **truy vấn 1 từ** (chỉ ảnh hưởng với truy vấn $\\ge 2$ từ)."
    },
    {
      "id": "fc-28",
      "category": "Khái niệm",
      "front": "Tại sao trong VSM dùng độ tương tự Cosine thay vì khoảng cách Euclid?",
      "back": "Nếu nối tài liệu $d$ với chính nó thành $d' = d + d$, ngữ nghĩa không đổi nhưng khoảng cách Euclid tăng lớn do độ dài tăng gấp đôi, trong khi góc bằng $0^\\circ \\Rightarrow \\cos(d, d') = 1$ (bất biến theo độ dài sau chuẩn hóa $L_2$)."
    },
    {
      "id": "fc-29",
      "category": "Khái niệm",
      "front": "Giải mã ký hiệu SMART **`lnc.ltc`**?",
      "back": "- **Tài liệu (`lnc`)**: `l` = logarithm TF ($1+\\log_{10}\\text{tf}$), `n` = **no IDF** (1), `c` = cosine $L_2$ normalization.\n- **Truy vấn (`ltc`)**: `l` = logarithm TF, `t` = **IDF** ($\\log_{10}(N/\\text{df})$), `c` = cosine $L_2$ normalization."
    },
    {
      "id": "fc-30",
      "category": "Khái niệm",
      "front": "3 thành phần bắt buộc của mô hình đánh giá Cranfield & nguyên tắc đánh giá độ liên quan?",
      "back": "(1) Tập tài liệu chuẩn, (2) Tập truy vấn chuẩn, (3) Đánh giá độ liên quan (relevance judgments).\n**Nguyên tắc vàng**: Độ liên quan đánh giá theo **nhu cầu thông tin (Information Need)**, KHÔNG chỉ dựa vào khớp từ khóa truy vấn!"
    },
    {
      "id": "fc-31",
      "category": "Công thức",
      "front": "Điểm dễ sai nhất khi tính Average Precision (AP) & MAP là gì?",
      "back": "Mẫu số của AP **LUÔN là tổng số tài liệu liên quan $|R_q|$ trong toàn bộ bộ sưu tập** (tài liệu liên quan không truy xuất được tính precision = 0). MAP là trung bình **macro** trên các truy vấn."
    },
    {
      "id": "fc-32",
      "category": "Công thức",
      "front": "Viết cả 2 công thức tính $\\text{DCG}_p$ (Chuẩn & Web) và công thức $\\text{NDCG}_p$?",
      "back": "- **Chuẩn**: $\\text{DCG}_p = rel_1 + \\sum_{i=2}^{p} \\dfrac{rel_i}{\\log_2 i}$.\n- **Web**: $\\text{DCG}_p = \\sum_{i=1}^{p} \\dfrac{2^{rel_i}-1}{\\log_2(1+i)}$.\n- **NDCG**: $\\text{NDCG}_p = \\text{DCG}_p / \\text{IDCG}_p \\in [0, 1]$."
    },
    {
      "id": "fc-33",
      "category": "Khái niệm",
      "front": "Thiên lệch vị trí (Position Bias) là gì và Xếp hạng xen kẽ (Interleaved Ranking) xử lý nó thế nào?",
      "back": "**Position Bias**: Vị trí càng cao càng nhận nhiều click bất kể chất lượng.\n**Interleaved Ranking**: Trộn xen kẽ kết quả A và B, **chọn ngẫu nhiên A hoặc B đứng đầu** để cân bằng bias, **loại kết quả trùng lặp**, rồi đếm lượt click về A hay B."
    },
    {
      "id": "fc-34",
      "category": "Công thức",
      "front": "Công thức Rocchio 1971 (SMART) & 2 quy tắc cài đặt thực tế?",
      "back": "$\\vec{q}_m = \\alpha\\vec{q}_0 + \\frac{\\beta}{|D_r|}\\sum_{d\\in D_r}\\vec{d} - \\frac{\\gamma}{|D_{nr}|}\\sum_{d\\in D_{nr}}\\vec{d}$.\n(1) Mọi trọng số **âm đặt về `0`**; (2) Luôn đặt **$\\gamma < \\beta$** (VD $\\alpha=1, \\beta=0{,}75, \\gamma=0{,}25$, thậm chí $\\gamma=0$)."
    },
    {
      "id": "fc-35",
      "category": "Khái niệm",
      "front": "Tại sao phải dùng **Bộ sưu tập dư thừa (Residual Collection)** khi đánh giá Relevance Feedback?",
      "back": "Nếu đánh giá $\\vec{q}_m$ trên toàn kho gồm cả các tài liệu $D_r$ đã dùng để cập nhật $\\vec{q}_m$, điểm số tăng vọt giả tạo ('gian lận'). Residual Collection loại bỏ toàn bộ tài liệu đã được đánh giá ở vòng 1 để đo hiệu năng thực trên tài liệu chưa thấy."
    },
    {
      "id": "fc-36",
      "category": "So sánh",
      "front": "Phân biệt Phản hồi liên quan giả định (PRF) vs Mở rộng truy vấn ($C = A A^T$) & rủi ro của mỗi cách?",
      "back": "- **PRF (cục bộ)**: tự giả định top-$k$ vòng 1 là liên quan rồi chạy Rocchio $\\rightarrow$ rủi ro **trôi dạt truy vấn (Query Drift)** nếu lặp nhiều vòng hoặc vòng 1 kém.\n- **Query Expansion ($C = AA^T$, toàn cục)**: tự tìm từ đồng nghĩa cùng xuất hiện $\\rightarrow$ tăng Recall nhưng rủi ro **tụt mạnh Precision do từ đa nghĩa** (`Apple computer -> red fruit`)."
    }
  ]
};
