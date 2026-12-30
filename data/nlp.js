window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["nlp"] = {
  id: "nlp",
  code: "",
  name: "Xử lý ngôn ngữ tự nhiên",
  shortName: "NLP",
  englishName: "Natural Language Processing",
  instructor: "ThS. Võ Ngọc Bích Uyên · Khoa Trí tuệ nhân tạo (PTIT) · Giáo trình: Jurafsky & Martin, Manning & Schütze, Yoav Goldberg",
  accent: "#059669",
  accentSoft: "rgba(5, 150, 105, 0.10)",
  icon: "message",
  folderPath: "../NLP",
  description: "Nền tảng mô hình hóa, phân tích, hiểu (NLU) và sinh (NLG) ngôn ngữ tự nhiên: từ N-gram, HMM/Viterbi, CFG/CKY/PCFG, TF-IDF/Naive Bayes đến RNN/LSTM/Transformer, Ngữ nghĩa từ vựng, NER/IE và Hỏi đáp/RAG.",
  sourceFiles: [
    { label: "Đề cương ôn tập NLP (PDF — 34 câu LT + 7 BT)", path: "../NLP/Đề cương NLP.pdf", type: "pdf" },
    { label: "Đề cương ôn tập NLP (DOCX — Đáp án tham khảo)", path: "../NLP/Đề cương NLP.docx", type: "docx" },
    { label: "Tuần 1: Giới thiệu NLP (Week1-Intro)", path: "../NLP/Week1-Intro.pdf", type: "pdf" },
    { label: "Tuần 2: Mô hình ngôn ngữ N-gram (Week2-Language model)", path: "../NLP/Week2-Language model.pdf", type: "pdf" },
    { label: "Tuần 3: Gán nhãn từ loại & HMM (Week3-HMM)", path: "../NLP/Week3-HMM.pdf", type: "pdf" },
    { label: "Tuần 4: Phân tích cú pháp CFG/CKY/PCFG (Week4-Parsing)", path: "../NLP/Week4-Parsing.pdf", type: "pdf" },
    { label: "Tuần 5.1: Tiền xử lý văn bản (Week5-1-Text Preprocessing)", path: "../NLP/Week5-1-Text Preprocessing.pdf", type: "pdf" },
    { label: "Tuần 5.2: Phân tích quan điểm (Week5-Sentiment Analysis)", path: "../NLP/Week5-Sentiment Analysis.pdf", type: "pdf" },
    { label: "Tuần 6.1: Mạng nơ-ron hồi quy RNN & LSTM (Week6-RNN)", path: "../NLP/Week6-RNN.pdf", type: "pdf" },
    { label: "Tuần 6.2: Seq2Seq & Attention (Week6-Seq2seq)", path: "../NLP/Week6-Seq2seq.pdf", type: "pdf" },
    { label: "Tuần 6.3: Transformer (Week6-Transformer)", path: "../NLP/Week6-Transformer.pdf", type: "pdf" },
    { label: "Tuần 7: Ngữ nghĩa từ vựng & WordNet/WSD (Week7-Lexical Semantics)", path: "../NLP/Week7-Lexical Semantics.pdf", type: "pdf" },
    { label: "Tuần 8: Trích xuất thông tin & NER/RE (Week8-Information Extraction)", path: "../NLP/Week8-Information Extraction.pdf", type: "pdf" },
    { label: "Tuần 9: Hệ thống hỏi đáp & RAG (Week9-Question-Answering)", path: "../NLP/Week9-Question-Answering.pdf", type: "pdf" }
  ],
  examProfile: {
    assessmentBreakdown: [
      { component: "Điểm danh (Chuyên cần)", weight: "10%", note: "Thuộc nhóm điểm quá trình (40%)" },
      { component: "Kiểm tra giữa kỳ", weight: "10%", note: "Thuộc nhóm điểm quá trình (40%)" },
      { component: "Bài tập lớn (BTL)", weight: "20%", note: "Thuộc nhóm điểm quá trình (40%)" },
      { component: "Thi cuối kỳ", weight: "60%", note: "Tự luận 90 phút — đánh giá CLO1 (Lý thuyết 4đ) và CLO2 (Bài tập 6đ)" }
    ],
    finalExamFormat: "Tự luận (90 phút)",
    duration: "90 phút",
    examPlatform: "",
    structure: "2 câu hỏi lý thuyết (4 điểm — CLO1) + 2 câu bài tập tính toán/trình bày (6 điểm — CLO2) theo Đề cương PDF (lưu ý: bản DOCX ghi 3 câu lý thuyết + 2 câu bài tập nhưng cùng tỷ trọng 4đ lý thuyết và 6đ bài tập).",
    keyRules: [
      "Mọi bài tập xác suất (N-gram, HMM/Viterbi, Naive Bayes, PCFG) đều nên giữ phân số tối giản song song với số thập phân 4 chữ số để tránh sai số làm tròn.",
      "Với bài toán Perplexity và TF-IDF, bắt buộc ghi rõ quy ước công thức sử dụng (ví dụ: có tính token kết thúc `</s>` vào $N$ hay không; dùng $\\ln(N/\\text{df})$, $\\log_{10}(N/\\text{df})$ hay công thức làm trơn sklearn).",
      "Khi liệt kê thành phần CFG (Câu 18), trình bày đủ **5 thành phần** $(T, N, P, S, R)$ theo đúng slide Tuần 4 (trong đó $P \\subset N$ là tập ký hiệu tiền kết thúc — preterminals).",
      "Với bài toán Viterbi và CKY, bắt buộc kẻ bảng quy hoạch động rõ ràng và ghi rõ đường truy vết (backpointer) / kết luận cuối cùng."
    ],
    studyStrategy: [
      "Ưu tiên nắm chắc tuyệt đối 7 dạng bài tập trong Đề cương (chiếm 6/10 điểm): HMM+Viterbi, N-gram+Laplace+Perplexity, TF-IDF+Naive Bayes, CFG/CNF/CKY/PCFG, Cosine+Analogy, NER BIO+Micro/Macro F1, và QA EM/Token-F1.",
      "Học thuộc khung ý chính của toàn bộ 34 câu lý thuyết đề cương (chiếm 4/10 điểm) — đặc biệt chú ý các câu so sánh (Word2Vec vs BERT, Constituency vs Dependency, Top-down vs Bottom-up, IE vs IR, Intrinsic vs Extrinsic, WordNet vs BERT).",
      "Luyện tay ít nhất 2 lượt bảng Viterbi, bảng CKY 3×3 và các bước chuyển đổi CNF (thêm $S_0$ → khử $\\varepsilon$ → khử unit production → nhị phân hóa) để vào phòng thi làm nhanh, không bỏ sót ô."
    ]
  },
  theoryChapters: [
    {
      id: "ch1",
      number: "Tuần 1",
      title: "Giới thiệu Xử lý ngôn ngữ tự nhiên & Thách thức Nhập nhằng",
      sourceFile: "../NLP/Week1-Intro.pdf",
      sourceLabel: "Week1-Intro.pdf",
      overview: "Tổng quan bản chất lĩnh vực NLP, phân biệt NLU và NLG, 6 tầng phân tích ngôn ngữ học, các dạng nhập nhằng cốt lõi và ứng dụng thực tế.",
      keyPoints: [
        {
          id: "ch1-1",
          title: "1.1 Khái niệm NLP, NLU và NLG",
          blocks: [
            {
              type: "definition",
              term: "Xử lý ngôn ngữ tự nhiên (NLP — Natural Language Processing)",
              content: "Là nhánh liên ngành giữa **Khoa học máy tính**, **Trí tuệ nhân tạo (AI)** và **Ngôn ngữ học tính toán**, nghiên cứu phương pháp giúp máy tính phân tích, hiểu và sinh ra ngôn ngữ tự nhiên của con người (văn bản hoặc lời nói)."
            },
            {
              type: "bullets",
              title: "Hai nhánh chính của NLP",
              items: [
                "**NLU (Natural Language Understanding — Hiểu ngôn ngữ tự nhiên)**: Chuyển đổi văn bản/lời nói phi cấu trúc thành biểu diễn có cấu trúc hoặc ý nghĩa mà máy hiểu được (phân loại văn bản, NER, phân tích cảm xúc, đọc hiểu MRC).",
                "**NLG (Natural Language Generation — Sinh ngôn ngữ tự nhiên)**: Tạo ra văn bản tự nhiên, mạch lạc từ dữ liệu cấu trúc hoặc ngữ cảnh (dịch máy, tóm tắt văn bản, chatbot/LLM sinh câu trả lời)."
              ]
            },
            {
              type: "bullets",
              title: "Ứng dụng tiêu biểu của NLP trong đời sống",
              items: [
                "**Dịch máy (Machine Translation)**: Google Translate, DeepL, Microsoft Translator.",
                "**Chatbot & Trợ lý ảo**: ChatGPT, Gemini, Siri, Google Assistant.",
                "**Phân tích quan điểm (Sentiment Analysis)**: Đánh giá phản hồi khách hàng trên sàn TMĐT, theo dõi dư luận mạng xã hội.",
                "**Các ứng dụng khác**: Truy xuất thông tin (Search Engine), kiểm tra chính tả/ngữ pháp, nhận dạng tiếng nói (ASR), chuyển văn bản thành giọng nói (TTS), trích xuất thông tin (IE), hỏi đáp tự động (QA)."
              ]
            }
          ]
        },
        {
          id: "ch1-2",
          title: "1.2 Các cấp độ phân tích ngôn ngữ học",
          blocks: [
            {
              type: "table",
              caption: "6 tầng xử lý ngôn ngữ tự nhiên từ mức thấp lên mức cao",
              headers: ["Cấp độ", "Tiếng Anh", "Đối tượng xử lý & Ví dụ bài toán"],
              rows: [
                ["1. Ngữ âm / Âm vị học", "Phonetics / Phonology", "Sóng âm, âm vị, thanh điệu — dùng trong ASR (Speech-to-Text) và TTS."],
                ["2. Hình thái học", "Morphology", "Cấu tạo từ, tiền tố/hậu tố, hình vị — Stemming, Lemmatization, tách từ tiếng Việt."],
                ["3. Cú pháp học", "Syntax", "Trật tự từ, từ loại, cấu trúc câu — POS Tagging, Constituency & Dependency Parsing."],
                ["4. Ngữ nghĩa học", "Semantics", "Ý nghĩa của từ (Lexical Semantics) và câu — WSD, Word Embeddings, Semantic Role Labeling."],
                ["5. Ngữ dụng học", "Pragmatics", "Ý định người nói trong ngữ cảnh thực tế (hàm ý, châm biếm, lịch sự)."],
                ["6. Phân tích diễn ngôn", "Discourse", "Liên kết giữa nhiều câu trong đoạn văn — Giải quyết đồng tham chiếu (Coreference Resolution)."]
              ]
            }
          ]
        },
        {
          id: "ch1-3",
          title: "1.3 Thách thức lớn nhất: Sự nhập nhằng (Ambiguity)",
          blocks: [
            {
              type: "definition",
              term: "Nhập nhằng ngôn ngữ (Ambiguity)",
              content: "Là hiện tượng một từ, cụm từ hoặc câu có thể được hiểu theo **nhiều cách hợp lệ khác nhau**. Đây là thách thức lớn nhất của NLP vì ngôn ngữ tự nhiên giàu ẩn ý, phụ thuộc mạnh vào ngữ cảnh và tri thức thế giới — điều mà máy tính không sẵn có như con người."
            },
            {
              type: "table",
              caption: "Phân loại các dạng nhập nhằng phổ biến",
              headers: ["Loại nhập nhằng", "Bản chất", "Ví dụ minh họa"],
              rows: [
                ["Nhập nhằng từ vựng (Lexical)", "Một từ có nhiều từ loại hoặc nhiều nghĩa khác nhau.", "Tiếng Việt: *\"Anh ấy **đá** bóng\"* (động từ) vs *\"Hòn **đá** rất cứng\"* (danh từ); *\"đi **câu** cá\"* vs *\"**câu** văn hay\"*. Tiếng Anh: *bank* (ngân hàng / bờ sông)."],
                ["Nhập nhằng cú pháp (Syntactic / Structural)", "Một câu có thể sinh nhiều cây cú pháp khác nhau (ví dụ PP-attachment).", "*\"Con mèo bắt con chuột trong bẫy\"* (con chuột đang ở trong bẫy hay hành động bắt diễn ra trong bẫy); *\"I saw the man with the telescope\"*."],
                ["Nhập nhằng ngữ nghĩa / đồng tham chiếu", "Khó xác định đại từ thay thế cho đối tượng nào hoặc hàm ý thực sự.", "*\"The trophy didn't fit in the suitcase because **it** was too big/small\"* (Winograd Schema)."],
                ["Nhập nhằng tách từ (Đặc thù tiếng Việt)", "Tiếng Việt không ngăn cách từ bằng khoảng trắng mà bằng âm tiết (tiếng).", "*\"Học sinh học sinh học\"* → `Học_sinh` `học` `sinh_học`; *\"ông già đi nhanh quá\"*."]
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Trọng tâm thi (Câu 1 & Câu 2 Đề cương)",
              content: "Khi trả lời Câu 2 về nhập nhằng, luôn nêu đủ: (1) Định nghĩa nhập nhằng, (2) Lý do gây khó cho máy (thiếu tri thức nền & ngữ cảnh, đa nghĩa, đa cấu trúc), và (3) Ví dụ cụ thể về **nhập nhằng từ vựng trong tiếng Việt** (phân tích rõ 2 nghĩa/từ loại)."
            }
          ]
        }
      ]
    },
    {
      id: "ch2",
      number: "Tuần 2",
      title: "Mô hình ngôn ngữ N-gram, Làm trơn & Đánh giá Perplexity",
      sourceFile: "../NLP/Week2-Language model.pdf",
      sourceLabel: "Week2-Language model.pdf",
      overview: "Ước lượng xác suất chuỗi từ bằng quy tắc dây chuyền, giả thuyết Markov bậc n, ước lượng MLE, xử lý xác suất 0 bằng Laplace/Backoff/Interpolation và đánh giá mô hình bằng Perplexity.",
      keyPoints: [
        {
          id: "ch2-1",
          title: "2.1 Mô hình ngôn ngữ, Quy tắc dây chuyền & Giả thuyết Markov",
          blocks: [
            {
              type: "definition",
              term: "Mô hình ngôn ngữ (Language Model — LM)",
              content: "Là mô hình gán một **xác suất** $P(W) = P(w_1, w_2, \\dots, w_m)$ cho một chuỗi từ $W$, hoặc dự đoán phân phối xác suất của từ kế tiếp $P(w_i \\mid w_1, \\dots, w_{i-1})$. Ứng dụng trong dịch máy, nhận dạng giọng nói, sửa lỗi chính tả, gợi ý từ."
            },
            {
              type: "formula",
              title: "Quy tắc dây chuyền (Chain Rule of Probability)",
              latex: "P(w_1^m) = P(w_1)P(w_2 \\mid w_1)P(w_3 \\mid w_1^2)\\cdots P(w_m \\mid w_1^{m-1}) = \\prod_{i=1}^{m} P(w_i \\mid w_1^{i-1})",
              legend: [
                "$w_1^m$: chuỗi gồm $m$ từ $(w_1, w_2, \\dots, w_m)$",
                "Không thể ước lượng trực tiếp $P(w_i \\mid w_1^{i-1})$ bằng đếm tần suất vì số lượng câu dài gần như vô hạn (dữ liệu thưa)."
              ]
            },
            {
              type: "formula",
              title: "Giả thuyết Markov & Mô hình N-gram",
              latex: "P(w_i \\mid w_1^{i-1}) \\approx P(w_i \\mid w_{i-N+1}^{i-1}) \\quad \\Longrightarrow \\quad P(w_1^m) \\approx \\prod_{i=1}^{m} P(w_i \\mid w_{i-N+1}^{i-1})",
              legend: [
                "**Unigram ($N=1$, Markov bậc 0)**: $P(w_1^m) \\approx \\prod_{i=1}^m P(w_i)$ (các từ độc lập nhau).",
                "**Bigram ($N=2$, Markov bậc 1)**: $P(w_1^m) \\approx \\prod_{i=1}^m P(w_i \\mid w_{i-1})$ (chỉ phụ thuộc 1 từ ngay trước).",
                "**Trigram ($N=3$, Markov bậc 2)**: $P(w_1^m) \\approx \\prod_{i=1}^m P(w_i \\mid w_{i-2}, w_{i-1})$ (phụ thuộc 2 từ trước).",
                "**Vai trò**: Giảm mạnh độ phức tạp tính toán và số lượng tham số cần ước lượng, giúp huấn luyện khả thi trên ngữ liệu hữu hạn."
              ]
            },
            {
              type: "formula",
              title: "Ước lượng hợp lý cực đại (MLE) & Log-probability",
              latex: "P_{\\text{MLE}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}, \\qquad \\log P(w_1^m) = \\sum_{i=1}^{m} \\log P(w_i \\mid w_{i-1})",
              legend: [
                "Ký hiệu đặc biệt: thêm `` `<s>` `` ở đầu câu (ngữ cảnh bắt đầu) và `` `</s>` `` ở cuối câu (được dự đoán như một token kết thúc câu).",
                "**Tại sao dùng Log-probability?** (1) Tránh **underflow** (tràn số dưới về 0) khi nhân nhiều xác suất rất nhỏ; (2) Chuyển phép nhân thành phép cộng nhanh và ổn định số học hơn; (3) Hàm $\\log$ đồng biến nên bảo toàn thứ tự so sánh cực đại."
              ]
            }
          ]
        },
        {
          id: "ch2-2",
          title: "2.2 Làm trơn (Smoothing) & Xử lý từ chưa gặp (OOV)",
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "Vấn đề xác suất bằng 0 (Zero-probability Problem)",
              content: "Với MLE thô, chỉ cần **một** n-gram trong câu test chưa từng xuất hiện trong tập train thì $C(w_{i-1}, w_i) = 0 \\Rightarrow P(\\text{cả câu}) = 0 \\Rightarrow \\text{Perplexity} = \\infty$. Giải pháp là **Làm trơn (Smoothing)** — trích một phần khối lượng xác suất từ các sự kiện có tần suất cao chia cho các sự kiện có tần suất 0."
            },
            {
              type: "formula",
              title: "Làm trơn Laplace (Add-One Smoothing) cho Unigram & Bigram",
              latex: "P_{\\text{Laplace}}(w) = \\frac{C(w) + 1}{N + |V|}, \\qquad P_{\\text{Laplace}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}",
              legend: [
                "$|V|$: kích thước tập từ vựng (lưu ý kiểm tra kỹ đề bài có chứa `` `</s>` `` trong $V$ không; thông thường `` `<s>` `` KHÔNG nằm trong $V$ vì không bao giờ được dự đoán).",
                "$N$: tổng số token trong corpus huấn luyện (không đếm `` `<s>` ``, có đếm `` `</s>` `` nếu `` `</s>` `` thuộc $V$).",
                "**Nhược điểm (quá tay trên dữ liệu lớn)**: Khi $|V|$ rất lớn (hàng chục/trăm nghìn từ), số lượng bigram bằng 0 cực lớn $\\Rightarrow$ cộng $+1$ vào mọi bigram sẽ cướp đi lượng lớn khối lượng xác suất từ các bigram xuất hiện thật, làm giảm quá mạnh xác suất của các cụm từ phổ biến."
              ]
            },
            {
              type: "bullets",
              title: "Các kỹ thuật làm trơn nâng cao & Xử lý OOV",
              items: [
                "**Add-$k$ Smoothing**: Thay $+1$ bằng $+k$ với $0 < k < 1$ (chọn $k$ trên tập validation/held-out): $P_{\\text{Add-}k}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + k}{C(w_{i-1}) + k|V|}$.",
                "**Backoff (Lùi bậc)**: Nếu trigram có tần suất $>0$ thì dùng trigram; bằng 0 thì lùi về bigram; nếu vẫn bằng 0 thì lùi về unigram (ví dụ Stupid Backoff, Katz Backoff).",
                "**Linear Interpolation (Nội suy tuyến tính)**: Kết hợp có trọng số mọi bậc n-gram: $\\hat{P}(w_n \\mid w_{n-2}, w_{n-1}) = \\lambda_1 P(w_n \\mid w_{n-2}, w_{n-1}) + \\lambda_2 P(w_n \\mid w_{n-1}) + \\lambda_3 P(w_n)$ với $\\sum \\lambda_i = 1$.",
                "**Kneser-Ney Smoothing**: Chuẩn vàng của n-gram truyền thống — dùng *continuation probability* (số ngữ cảnh khác nhau đứng trước từ $w$) thay cho tần suất thô.",
                "**Xử lý từ ngoài từ điển (OOV / Open vocabulary)**: Thay các từ hiếm (tần suất $< \\theta$) trong tập train bằng token đặc biệt `` `<UNK>` `` rồi huấn luyện xác suất cho `` `<UNK>` `` như một từ bình thường."
              ]
            }
          ]
        },
        {
          id: "ch2-3",
          title: "2.3 Đánh giá Mô hình ngôn ngữ: Intrinsic, Extrinsic & Perplexity",
          blocks: [
            {
              type: "table",
              caption: "So sánh Đánh giá trong (Intrinsic) và Đánh giá ngoài (Extrinsic)",
              headers: ["Tiêu chí", "Intrinsic Evaluation (Đánh giá trong)", "Extrinsic Evaluation (Đánh giá ngoài)"],
              rows: [
                ["Cách đo", "Đo trực tiếp chất lượng LM độc lập trên tập test bằng chỉ số nội tại (**Perplexity**).", "Đặt LM vào ứng dụng thực tế (Dịch máy BLEU, ASR WER, sửa chính tả) và đo hiệu năng cuối."],
                ["Ưu điểm", "Nhanh, rẻ, dễ so sánh nhiều mô hình trong quá trình phát triển.", "Phản ánh chính xác giá trị thực tiễn cuối cùng."],
                ["Nhược điểm", "Perplexity thấp hơn chưa chắc đã cải thiện tác vụ thực tế; chỉ so sánh công bằng khi cùng tập từ vựng $V$.", "Tốn thời gian, chi phí tính toán và công sức tích hợp hệ thống."]
              ]
            },
            {
              type: "formula",
              title: "Chỉ số Perplexity (Độ bối rối — PP)",
              latex: "PP(W) = P(w_1 w_2 \\dots w_N)^{-\\frac{1}{N}} = \\sqrt[N]{\\frac{1}{P(w_1 w_2 \\dots w_N)}} = \\sqrt[N]{\\prod_{i=1}^{N} \\frac{1}{P(w_i \\mid w_1 \\dots w_{i-1})}}",
              legend: [
                "Ý nghĩa trực quan: **Hệ số phân nhánh trung bình có trọng số** (số từ ứng viên mô hình phải phân vân tại mỗi bước).",
                "**Quan hệ nghịch đảo**: Xác suất $P(W)$ trên tập test càng **cao** $\\iff$ Perplexity $PP(W)$ càng **thấp** $\\iff$ mô hình càng **tốt**.",
                "Ví dụ: Bộ dự đoán ngẫu nhiên đều trên 10 chữ số ($P=1/10$) có $PP = 10$."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch3",
      number: "Tuần 3",
      title: "Gán nhãn từ loại (POS Tagging), HMM & Thuật toán Viterbi",
      sourceFile: "../NLP/Week3-HMM.pdf",
      sourceLabel: "Week3-HMM.pdf",
      overview: "Bài toán gán nhãn từ loại, phân biệt từ lớp mở/lớp đóng, mô hình hóa bằng Hidden Markov Model (HMM), giải mã chuỗi nhãn tối ưu bằng Viterbi và xử lý từ chưa biết (unknown words).",
      keyPoints: [
        {
          id: "ch3-1",
          title: "3.1 Bài toán POS Tagging & Từ lớp mở vs Lớp đóng",
          blocks: [
            {
              type: "definition",
              term: "Gán nhãn từ loại (POS Tagging — Part-of-Speech Tagging)",
              content: "Là bài toán gán cho mỗi từ trong câu một nhãn từ loại phù hợp (như Noun, Verb, Adj, Adv, Prep, Det, Pron...) dựa vào cả **bản thân từ đó** và **ngữ cảnh xung quanh**. Đây thực chất là một bài toán **khử nhập nhằng** (ví dụ từ *back* có thể là danh từ, động từ, tính từ hoặc trạng từ)."
            },
            {
              type: "table",
              caption: "Phân biệt Từ lớp mở (Open Class) và Từ lớp đóng (Closed Class)",
              headers: ["Tiêu chí", "Từ lớp mở (Open Class)", "Từ lớp đóng (Closed Class)"],
              rows: [
                ["Đặc trưng", "Dễ dàng bổ sung từ mới liên tục theo sự phát triển xã hội, công nghệ.", "Số lượng từ tương đối cố định, rất hiếm khi sinh thêm từ mới."],
                ["Các từ loại", "Danh từ (N), Động từ (V), Tính từ (Adj), Trạng từ (Adv).", "Giới từ (Prep), Đại từ (Pron), Mạo từ/Từ hạn định (Det), Liên từ (Conj), Trợ động từ."],
                ["Ví dụ", "*smartphone, livestream, TikTok, AI, selfie*.", "*và, nhưng, của, trong, the, a, of, he, she*."],
                ["Ý nghĩa trong POS Tagging", "Nguồn sinh **unknown words (OOV)** chủ yếu — từ mới gặp ở test gần như chắc chắn thuộc lớp mở (đặc biệt là Danh từ/Động từ).", "Xuất hiện tần suất rất cao, đóng vai trò \"mỏ neo\" ngữ cảnh ổn định giúp dự đoán nhãn các từ lân cận."]
              ]
            },
            {
              type: "bullets",
              title: "Ứng dụng thực tế của POS Tagging",
              items: [
                "**Text-to-Speech (TTS)**: Phân biệt cách phát âm/trọng âm khác nhau của cùng một chữ viết (ví dụ: *CONtent* — danh từ vs *conTENT* — tính từ; *REcord* vs *reCORD*).",
                "**Bước tiền xử lý cốt lõi** cho Phân tích cú pháp (Parsing), NER, Trích xuất thông tin (IE), Dịch máy (MT), Hỏi đáp (QA) và Lemmatization."
              ]
            }
          ]
        },
        {
          id: "ch3-2",
          title: "3.2 Mô hình Markov ẩn (HMM) cho POS Tagging",
          blocks: [
            {
              type: "definition",
              term: "Mô hình Markov ẩn (HMM — Hidden Markov Model)",
              content: "Là mô hình sinh (generative model) mô tả quá trình sinh ra chuỗi quan sát $W = w_1\\dots w_n$ (các từ trong câu) từ chuỗi trạng thái ẩn $T = t_1\\dots t_n$ (các nhãn POS)."
            },
            {
              type: "bullets",
              title: "5 thành phần của HMM khi áp dụng cho POS Tagging",
              items: [
                "**$Q = \\{t_1, t_2, \\dots, t_N\\}$ (Tập trạng thái ẩn)**: Tập các nhãn từ loại (ví dụ: PRO, VERB, NOUN, cộng thêm trạng thái đầu câu `` `<s>` `` và cuối câu `` `</s>` ``).",
                "**$O = \\{w_1, w_2, \\dots, w_T\\}$ (Chuỗi quan sát)**: Các từ xuất hiện trong câu đầu vào.",
                "**$\\pi$ (Xác suất khởi tạo)**: Xác suất câu bắt đầu bằng nhãn $t_i$, tương đương $A_{\\langle s\\rangle, i} = P(t_i \\mid \\text{<s>})$.",
                "**$A$ (Ma trận xác suất chuyển trạng thái — Transition Probabilities)**: $a_{ij} = P(t_j \\mid t_i) = \\frac{C(t_i, t_j)}{C(t_i)}$ (phản ánh quy luật cú pháp giữa hai nhãn liên tiếp).",
                "**$B$ (Ma trận xác suất phát xạ — Emission / Observation Likelihoods)**: $b_j(w) = P(w \\mid t_j) = \\frac{C(t_j, w)}{C(t_j)}$ (xác suất nhãn $t_j$ sinh ra từ $w$)."
              ]
            },
            {
              type: "formula",
              title: "Mục tiêu giải mã (Decoding) theo Định lý Bayes & Giả thuyết HMM",
              latex: "\\hat{t}_1^n = \\arg\\max_{t_1^n} P(t_1^n \\mid w_1^n) = \\arg\\max_{t_1^n} \\prod_{i=1}^{n} \\underbrace{P(w_i \\mid t_i)}_{\\text{Emission } B} \\cdot \\underbrace{P(t_i \\mid t_{i-1})}_{\\text{Transition } A}",
              legend: [
                "**Giả thuyết Markov (bậc 1)**: Nhãn $t_i$ chỉ phụ thuộc vào nhãn ngay trước nó $t_{i-1}$.",
                "**Giả thuyết độc lập đầu ra (Output Independence)**: Từ $w_i$ chỉ phụ thuộc vào nhãn hiện tại $t_i$, độc lập với các từ và nhãn khác.",
                "Nếu có trạng thái kết thúc `` `</s>` ``, nhân thêm hệ số chuyển cuối câu $P(\\text{</s>} \\mid t_n)$."
              ]
            }
          ]
        },
        {
          id: "ch3-3",
          title: "3.3 Thuật toán Viterbi & Xử lý Unknown Words",
          blocks: [
            {
              type: "text",
              content: "Thay vì duyệt vét cạn $|Q|^T$ chuỗi nhãn có thể (bùng nổ hàm mũ), **Thuật toán Viterbi** sử dụng **quy hoạch động (Dynamic Programming)** để tìm chuỗi nhãn có xác suất lớn nhất trong thời gian đa thức $O(T \\cdot |Q|^2)$."
            },
            {
              type: "formula",
              title: "Công thức truy hồi Viterbi & Backpointer",
              latex: "v_t(j) = \\max_{i=1}^{|Q|} \\Big[ v_{t-1}(i) \\cdot a_{ij} \\cdot b_j(o_t) \\Big], \\qquad bp_t(j) = \\arg\\max_{i=1}^{|Q|} \\Big[ v_{t-1}(i) \\cdot a_{ij} \\cdot b_j(o_t) \\Big]",
              legend: [
                "**Khởi tạo ($t=1$)**: $v_1(j) = P(t_j \\mid \\text{<s>}) \\cdot P(o_1 \\mid t_j)$ và $bp_1(j) = \\text{<s>}$.",
                "**Kết thúc**: $v_{\\text{end}} = \\max_i [v_T(i) \\cdot P(\\text{</s>} \\mid t_i)]$ (hoặc $\\max_i v_T(i)$ nếu không xét `` `</s>` ``).",
                "**Vai trò của Backpointer ($bp_t(j)$)**: Lưu lại chỉ số trạng thái trước đó $i$ đã tạo ra giá trị cực đại tại ô $(t, j)$. Nếu **bỏ backpointer**, thuật toán **vẫn tính được xác suất lớn nhất**, nhưng **không thể truy vết ngược** để lấy ra chuỗi nhãn POS tối ưu!"
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Vấn đề Unknown Words (OOV) trong HMM (Câu 7 Đề cương)",
              content: "**Nguyên nhân**: Nếu từ $w_t$ chưa từng xuất hiện trong tập train $\\Rightarrow P(w_t \\mid t_j) = 0$ với mọi nhãn $t_j$ $\\Rightarrow$ toàn bộ cột $v_t(j) = 0$, làm sụp đổ phép nhân chuỗi xác suất.\n\n**4 cách xử lý chuẩn**:\n1. **Làm trơn (Smoothing)** xác suất phát xạ $B$ (Laplace/Add-$k$).\n2. **Thay từ hiếm (tần suất 1) trong train bằng `` `<UNK>` ``** để ước lượng phân phối phát xạ $P(\\text{<UNK>} \\mid t_j)$ (thường tập trung cao vào nhóm từ lớp mở như Noun, Verb, Adj).\n3. **Khai thác đặc trưng hình thái (Morphological features)**: viết hoa đầu từ (tên riêng `NNP`), hậu tố (`-ing` → `VBG`, `-ed` → `VBD`, `-ly` → `RB`, `-tion` → `NN`), chứa chữ số (`CD`), dấu gạch nối (`JJ`).\n4. **Chuyển sang mô hình phân biệt / học sâu** (CRF, BiLSTM-CRF, Transformer/BERT với subword tokenization)."
            }
          ]
        }
      ]
    },
    {
      id: "ch4",
      number: "Tuần 4",
      title: "Phân tích cú pháp: CFG, CNF, CKY & PCFG",
      sourceFile: "../NLP/Week4-Parsing.pdf",
      sourceLabel: "Week4-Parsing.pdf",
      overview: "Hai trường phái phân tích cú pháp (Constituency vs Dependency), văn phạm phi ngữ cảnh CFG 5 thành phần, chiến lược Top-down vs Bottom-up, chuyển đổi dạng chuẩn Chomsky (CNF), thuật toán CKY và văn phạm xác suất PCFG.",
      keyPoints: [
        {
          id: "ch4-1",
          title: "4.1 Constituency Parsing vs Dependency Parsing",
          blocks: [
            {
              type: "table",
              caption: "So sánh hai hướng tiếp cận chính trong Phân tích cú pháp",
              headers: ["Tiêu chí", "Constituency Parsing (Cấu trúc cụm)", "Dependency Parsing (Cấu trúc phụ thuộc)"],
              rows: [
                ["Đầu vào", "Câu (chuỗi từ, thường kèm nhãn POS).", "Câu (chuỗi từ, thường kèm nhãn POS)."],
                ["Đầu ra", "**Cây thành phần (Parse tree)**: các nút trong là cụm ngữ pháp (`NP`, `VP`, `PP`, `S`), nút lá là từ.", "**Cây phụ thuộc (Dependency tree)**: đồ thị có hướng nối trực tiếp từ trung tâm (head) tới từ phụ thuộc (dependent) kèm nhãn quan hệ (`nsubj`, `dobj`, `amod`)."],
                ["Cơ sở lý thuyết", "Văn phạm phi ngữ cảnh (CFG / PCFG).", "Văn phạm phụ thuộc (Dependency Grammar)."],
                ["Ưu thế", "Thể hiện rõ cấu trúc phân cấp cụm từ lồng nhau (rất hợp tiếng Anh trật tự cố định).", "Gọn nhẹ, linh hoạt với ngôn ngữ trật tự từ tự do, dễ trích xuất trực tiếp chủ ngữ/tân ngữ cho IE & QA."]
              ]
            }
          ]
        },
        {
          id: "ch4-2",
          title: "4.2 Văn phạm phi ngữ cảnh (CFG) — Đầy đủ 5 thành phần",
          blocks: [
            {
              type: "definition",
              term: "Văn phạm phi ngữ cảnh (CFG — Context-Free Grammar)",
              content: "Là bộ văn phạm hình thức mà mỗi luật sản xuất có vế trái là **đúng một ký hiệu không kết thúc duy nhất** ($X \\to \\gamma$), cho phép thay thế $X$ bằng $\\gamma$ bất kể ngữ cảnh xung quanh $X$ là gì. Theo slide Tuần 4, một CFG gồm **5 thành phần**: $G = (T, N, P, S, R)$."
            },
            {
              type: "bullets",
              title: "5 thành phần cấu thành của CFG (Đề cương Câu 18)",
              items: [
                "**$T$ (Terminals — Tập ký hiệu kết thúc)**: Tập các từ vựng thực tế xuất hiện trong câu (ví dụ: *\"mèo\", \"chuột\", \"bắt\", \"trong\"*).",
                "**$N$ (Non-terminals — Tập ký hiệu không kết thúc)**: Tập các ký hiệu biểu diễn cụm từ và câu (ví dụ: `S`, `NP`, `VP`, `PP`, `Det`, `N`, `V`, `P`).",
                "**$P$ (Preterminals — Tập ký hiệu tiền kết thúc, $P \\subset N$)**: Các ký hiệu không kết thúc sinh trực tiếp ra ký hiệu kết thúc — tương ứng với các nhãn từ loại POS (`Det`, `N`, `V`, `P`).",
                "**$S$ (Start symbol — Ký hiệu khởi đầu, $S \\in N$)**: Ký hiệu đại diện cho toàn bộ một câu hợp lệ.",
                "**$R$ (Rules / Productions — Tập luật sinh)**: Tập hữu hạn các luật có dạng $X \\to \\gamma$ với $X \\in N$ và $\\gamma \\in (T \\cup N)^*$."
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Nhập nhằng cấu trúc (Structural Ambiguity)",
              content: "Một câu đúng ngữ pháp có thể được sinh ra bởi **nhiều cây cú pháp khác nhau**. Hai dạng kinh điển nhất:\n- **PP-attachment ambiguity**: Cụm giới từ (`PP`) có thể gắn vào động từ (`VP -> VP PP`) hoặc vào danh từ (`NP -> NP PP`). Ví dụ: *\"Con mèo bắt con chuột trong bẫy\"*.\n- **Coordination ambiguity**: Phạm vi của liên từ *và/hoặc* (ví dụ: *\"old men and women\"*)."
            }
          ]
        },
        {
          id: "ch4-3",
          title: "4.3 Top-down vs Bottom-up, Dạng chuẩn Chomsky (CNF) & Thuật toán CKY",
          blocks: [
            {
              type: "table",
              caption: "So sánh chiến lược Top-down và Bottom-up Parsing",
              headers: ["Tiêu chí", "Top-down (Từ trên xuống)", "Bottom-up (Từ dưới lên)"],
              rows: [
                ["Hướng tìm kiếm", "Bắt đầu từ ký hiệu khởi đầu `S`, triển khai dần các luật sinh cho tới khi khớp các từ đầu vào.", "Bắt đầu từ các từ đầu vào, gom nhóm dần lên các cụm lớn hơn cho tới khi đạt được `S`."],
                ["Điểm mạnh", "Định hướng mục tiêu rõ ràng — không bao giờ tạo ra cây con không xuất phát từ `S`.", "Bám sát dữ liệu đầu vào — không bao giờ sinh các nhánh vô nghĩa không khớp với từ trong câu."],
                ["Điểm yếu", "Lãng phí công sức thử nhiều nhánh không khớp từ đầu vào; **bị lặp vô hạn với luật đệ quy trái** (ví dụ `NP -> NP PP`).", "Có thể xây dựng nhiều cụm trung gian đúng cục bộ nhưng không thể ghép thành `S` hoàn chỉnh."],
                ["Vai trò của CKY", "CKY thuộc chiến lược **Bottom-up kết hợp Quy hoạch động (Dynamic Programming)**.", "Khắc phục triệt để việc tính lặp lại các cụm con (bùng nổ hàm mũ) nhờ lưu kết quả trung gian vào bảng tam giác kích thước $n \\times n$, đạt độ phức tạp $O(n^3 |G|)$ và miễn nhiễm với đệ quy trái nhờ yêu cầu CNF."]
              ]
            },
            {
              type: "definition",
              term: "Dạng chuẩn Chomsky (CNF — Chomsky Normal Form)",
              content: "Một CFG ở dạng CNF khi mọi luật sinh đều có một trong hai dạng: (1) **$A \\to B\\;C$** (vế phải gồm đúng 2 ký hiệu không kết thúc) hoặc (2) **$A \\to a$** (vế phải là đúng 1 ký hiệu kết thúc). Ngoại lệ duy nhất: ký hiệu bắt đầu mới $S_0 \\to \\varepsilon$ nếu ngôn ngữ chứa xâu rỗng."
            },
            {
              type: "bullets",
              title: "4 bước chuyển CFG sang CNF chuẩn",
              items: [
                "**Bước 1 (Start)**: Nếu $S$ xuất hiện ở vế phải (hoặc sinh ra $\\varepsilon$), thêm ký hiệu khởi đầu mới $S_0 \\to S$.",
                "**Bước 2 (Eliminate $\\varepsilon$-productions)**: Tìm tất cả biến nullable ($A \\Rightarrow^* \\varepsilon$), xóa $A \\to \\varepsilon$ và bổ sung các tổ hợp bỏ/giữ $A$ ở mọi luật chứa $A$ bên vế phải (chỉ giữ $S_0 \\to \\varepsilon$ nếu $S$ nullable).",
                "**Bước 3 (Eliminate Unit productions)**: Loại bỏ các luật đơn vị $A \\to B$ (1 non-terminal) bằng cách thay thế bởi các luật không đơn vị của $B$.",
                "**Bước 4 (Binarize & Separate Terminals)**: Tách terminal lẫn trong luật dài bằng biến giả ($U_a \\to a$); nhị phân hóa luật có $\\ge 3$ non-terminals (ví dụ $VP \\to V\\;NP\\;PP$ thành $VP \\to V\\;X_1$ và $X_1 \\to NP\\;PP$)."
              ]
            },
            {
              type: "table",
              caption: "Phân biệt CKY Recognition và CKY Parsing (Câu 21 Đề cương)",
              headers: ["Tiêu chí", "CKY Recognition (Nhận dạng)", "CKY Parsing (Phân tích cú pháp)"],
              rows: [
                ["Mục tiêu", "Chỉ trả lời câu hỏi Có/Không: câu có thuộc ngôn ngữ sinh bởi văn phạm không?", "Xây dựng **một hoặc tất cả cây cú pháp** hợp lệ cho câu."],
                ["Thông tin lưu trong ô `table[i,j]`", "Chỉ lưu **tập các ký hiệu không kết thúc** (non-terminals) sinh được đoạn từ $w_i \\dots w_j$.", "Lưu non-terminals **kèm con trỏ ngược (backpointers)**: điểm tách $k$ và cặp nút con $(B, C)$ đã tạo ra $A$."],
                ["Khai thác kết quả", "Kiểm tra `S` $\\in$ `table[1, n]` (đúng/sai).", "Truy vết đệ quy từ `S` tại `table[1, n]` theo backpointers để dựng cây cú pháp đầy đủ."],
                ["Khi nào dùng", "Kiểm tra tính hợp lệ ngữ pháp nhanh, lọc ứng viên, tiết kiệm bộ nhớ.", "Cần cây cú pháp cho Dịch máy, Trích xuất quan hệ, Hỏi đáp, Khử nhập nhằng ngữ nghĩa."]
              ]
            }
          ]
        },
        {
          id: "ch4-4",
          title: "4.4 Văn phạm phi ngữ cảnh xác suất (PCFG)",
          blocks: [
            {
              type: "formula",
              title: "Xác suất của một cây cú pháp trong PCFG",
              latex: "P(T, S) = \\prod_{r \\in T} P(r), \\qquad \\text{với điều kiện } \\sum_{\\beta} P(A \\to \\beta) = 1 \\; \\forall A \\in N",
              legend: [
                "Mỗi luật sinh $A \\to \\beta$ được gán một xác suất có điều kiện $P(A \\to \\beta \\mid A)$ ước lượng từ Treebank: $P(A \\to \\beta) = \\frac{C(A \\to \\beta)}{C(A)}$.",
                "**Giải quyết nhập nhằng**: Khi một câu có nhiều cây cú pháp, bộ phân tích PCFG (Probabilistic CKY) chọn cây tối ưu $\\hat{T} = \\arg\\max_T P(T, S)$.",
                "**Hạn chế của PCFG thuần**: Giả định các luật độc lập nhau và thiếu thông tin từ vựng (lexicalized) — các cụm danh từ khác nhau vẫn chia sẻ cùng xác suất luật `NP -> NP PP`."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch5",
      number: "Tuần 5",
      title: "Tiền xử lý văn bản & Phân tích quan điểm (Sentiment Analysis)",
      sourceFile: "../NLP/Week5-Sentiment Analysis.pdf",
      sourceLabel: "Week5-1-Text Preprocessing.pdf & Week5-Sentiment Analysis.pdf",
      overview: "Pipeline tiền xử lý văn bản (Tokenization, Stopwords, Stemming/Lemmatization), trích xuất đặc trưng BoW/Count Vectorization vs TF-IDF, bài toán Phân tích quan điểm với Naive Bayes, Logistic Regression, xử lý phủ định và các độ đo Precision/Recall/F1.",
      keyPoints: [
        {
          id: "ch5-1",
          title: "5.1 Tiền xử lý văn bản (Text Preprocessing)",
          blocks: [
            {
              type: "bullets",
              title: "Các bước tiền xử lý chuẩn trong NLP",
              items: [
                "**Làm sạch & Chuẩn hóa (Normalization)**: Chuyển về chữ thường (lowercasing), xóa thẻ HTML/URL/ký tự thừa, chuẩn hóa khoảng trắng, xử lý từ viết tắt/teencode và ký tự kéo dài (*\"ngonnn quáaa\"* → *\"ngon quá\"*).",
                "**Tách câu & Tách từ (Sentence Segmentation & Tokenization)**: Tách văn bản thành các đơn vị token. Lưu ý đặc thù **tiếng Việt**: khoảng trắng ngăn cách *âm tiết* chứ không phải *từ* (ví dụ *\"sinh viên\"* là 1 từ gồm 2 âm tiết → cần công cụ tách từ như Underthesea, VnCoreNLP, PyVi).",
                "**Loại bỏ dấu câu & Stopwords**: Loại các từ chức năng quá phổ biến (*và, của, là, the, is, a...*) để giảm nhiễu và số chiều. **Cảnh báo Sentiment Analysis**: KHÔNG xóa mù quáng các từ phủ định (*không, chưa, chẳng, not, never*) và cân nhắc giữ `!`, `?`, emoji vì chúng đảo chiều hoặc tăng cường cảm xúc!",
                "**Stemming vs Lemmatization**: **Stemming** cắt gọt hậu tố theo luật cứng (nhanh nhưng có thể tạo từ không có nghĩa, VD: *studies* → *studi*, Porter Stemmer). **Lemmatization** tra từ điển kết hợp POS để đưa về dạng nguyên thể chuẩn (VD: *better* → *good*, *went* → *go*, chính xác hơn nhưng chậm hơn)."
              ]
            }
          ]
        },
        {
          id: "ch5-2",
          title: "5.2 Trích xuất đặc trưng: Count Vectorization (BoW) vs TF-IDF",
          blocks: [
            {
              type: "formula",
              title: "Công thức TF, IDF và TF-IDF",
              latex: "\\text{TF}(t, d) = \\frac{\\text{count}(t, d)}{|d|}, \\qquad \\text{IDF}(t) = \\log\\left(\\frac{N}{\\text{df}(t)}\\right), \\qquad \\text{TF-IDF}(t, d) = \\text{TF}(t, d) \\times \\text{IDF}(t)",
              legend: [
                "$\\text{count}(t, d)$: số lần xuất hiện của từ $t$ trong tài liệu $d$; $|d|$: tổng số từ của tài liệu $d$ (một số biến thể dùng raw count $tf_{t,d} = \\text{count}(t, d)$).",
                "$N$: tổng số văn bản trong corpus; $\\text{df}(t)$: số văn bản chứa từ $t$.",
                "**Biến thể làm trơn (Scikit-learn / Đề cương DOCX)**: $\\text{IDF}_{\\text{smooth}}(t) = \\ln\\left(\\frac{N + 1}{\\text{df}(t) + 1}\\right) + 1$ (tránh chia cho 0 khi $\\text{df}=0$ và tránh IDF $= 0$ khi từ xuất hiện ở mọi văn bản)."
              ]
            },
            {
              type: "table",
              caption: "So sánh Count Vectorization (BoW) và TF-IDF (Câu 16 Đề cương)",
              headers: ["Tiêu chí", "Count Vectorization (Bag of Words)", "TF-IDF"],
              rows: [
                ["Giá trị đặc trưng", "Số lần xuất hiện nguyên thủy của từng từ trong văn bản.", "Tích của tần suất cục bộ (TF) và độ hiếm toàn cục (IDF)."],
                ["Xử lý từ phổ biến", "Từ xuất hiện ở mọi tài liệu (như *the, sản phẩm, rất*) vẫn có trọng số lớn gây nhiễu.", "Tự động **giảm trọng số** từ phổ biến (IDF thấp) và **tăng trọng số** từ đặc trưng cho văn bản (IDF cao)."],
                ["Khi nào nên dùng", "Phân loại văn bản ngắn đơn giản, kết hợp trực tiếp với Multinomial Naive Bayes cần tần suất đếm nguyên.", "Corpus có nhiều từ phổ biến, cần tìm từ khóa đặc trưng, đo độ tương đồng văn bản, tìm kiếm thông tin (IR) hoặc phân loại bằng Logistic Regression/SVM."]
              ]
            }
          ]
        },
        {
          id: "ch5-3",
          title: "5.3 Phân tích quan điểm: Naive Bayes, Xử lý phủ định & Logistic Regression",
          blocks: [
            {
              type: "definition",
              term: "Phân tích quan điểm (Sentiment Analysis / Opinion Mining)",
              content: "Là bài toán tự động nhận diện thái độ, cảm xúc, đánh giá (Tích cực / Tiêu cực / Trung lập) trong văn bản. Gồm 3 cấp độ: **Document-level** (cả bài đánh giá), **Sentence-level** (từng câu), và **Aspect-based (ABSA)** (cảm xúc theo từng khía cạnh: *\"pin trâu nhưng camera xấu\"*)."
            },
            {
              type: "formula",
              title: "Multinomial Naive Bayes có làm trơn Laplace",
              latex: "\\hat{c} = \\arg\\max_{c \\in C} P(c) \\prod_{w \\in d} P(w \\mid c), \\qquad P(w \\mid c) = \\frac{\\text{count}(w, c) + 1}{\\sum_{w' \\in V} \\text{count}(w', c) + |V|}",
              legend: [
                "**Prior**: $P(c) = \\frac{N_c}{N_{\\text{doc}}}$ (tỷ lệ văn bản thuộc lớp $c$).",
                "**Giả thuyết Naive (ngây thơ)**: Các từ trong văn bản độc lập có điều kiện với nhau khi đã biết lớp $c$ (bỏ qua trật tự từ và ngữ pháp).",
                "**Quy tắc xử lý OOV ở test** (theo Slide Tuần 5 trang 59): Nếu một từ trong câu test không thuộc từ vựng $V$ của tập huấn luyện thì **bỏ qua** từ đó khi tính tích xác suất.",
                "**Điểm yếu chí mạng — Phủ định (Negation)**: Câu *\"not a great quality product\"* dễ bị phân loại nhầm thành **Positive** vì các từ độc lập *great, quality, product* đều mang tín hiệu dương mạnh. **Giải pháp**: Giữ từ phủ định, thêm tiền tố `NOT_` vào các từ nằm sau từ phủ định đến dấu câu kế tiếp (ví dụ `not_great`, `not_quality`), dùng N-gram (bigram `not great`), hoặc chuyển sang mô hình ngữ cảnh (LSTM/BERT)."
              ]
            },
            {
              type: "formula",
              title: "Logistic Regression & Hàm mất mát Binary Cross-Entropy",
              latex: "\\hat{y} = \\sigma(w \\cdot x + b) = \\frac{1}{1 + e^{-(w \\cdot x + b)}}, \\qquad L_{\\text{CE}}(\\hat{y}, y) = -\\Big[ y \\log \\hat{y} + (1 - y) \\log(1 - \\hat{y}) \\Big]",
              legend: [
                "Naive Bayes là **Generative classifier** (học $P(x, y) = P(y)P(x|y)$), còn Logistic Regression là **Discriminative classifier** (học trực tiếp $P(y|x)$).",
                "Với bài toán đa lớp (Positive / Neutral / Negative), thay Sigmoid bằng **Softmax**."
              ]
            },
            {
              type: "formula",
              title: "Các độ đo đánh giá: Precision, Recall, F-measure, Macro & Micro",
              latex: "P = \\frac{TP}{TP + FP}, \\quad R = \\frac{TP}{TP + FN}, \\quad F_{\\beta} = \\frac{(\\beta^2 + 1)PR}{\\beta^2 P + R}, \\quad F_1 = \\frac{2PR}{P + R}",
              legend: [
                "$\\beta > 1$: ưu tiên **Recall** (chẩn đoán y khoa — thà báo nhầm hơn bỏ sót); $\\beta < 1$: ưu tiên **Precision** (lọc thư rác).",
                "**Macro-average**: Tính $P, R, F_1$ riêng từng lớp rồi lấy trung bình cộng $\\rightarrow$ coi trọng công bằng mọi lớp (kể cả lớp ít mẫu).",
                "**Micro-average**: Cộng dồn toàn bộ $TP, FP, FN$ của mọi lớp rồi mới tính $\\rightarrow$ phản ánh hiệu năng tổng thể trên toàn bộ mẫu dữ liệu."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch6",
      number: "Tuần 6",
      title: "Học sâu cho NLP: RNN, LSTM, Seq2Seq, Attention & Transformer",
      sourceFile: "../NLP/Week6-Transformer.pdf",
      sourceLabel: "Week6-RNN.pdf, Week6-Seq2seq.pdf & Week6-Transformer.pdf",
      overview: "Lộ trình tiến hóa các kiến trúc học sâu cho chuỗi văn bản: từ RNN và vấn đề Vanishing Gradient đến LSTM/GRU, Seq2Seq Encoder-Decoder, Cơ chế Attention và cuộc cách mạng Transformer (Self-Attention, Multi-Head, Positional Encoding, BERT vs GPT).",
      keyPoints: [
        {
          id: "ch6-1",
          title: "6.1 Mạng nơ-ron hồi quy (RNN), Vanishing Gradient & LSTM / GRU",
          blocks: [
            {
              type: "formula",
              title: "Cập nhật trạng thái ẩn trong RNN cơ bản",
              latex: "h^{(t)} = \\sigma\\big( W_h h^{(t-1)} + W_e e^{(t)} + b_1 \\big), \\qquad \\hat{y}^{(t)} = \\text{softmax}\\big( U h^{(t)} + b_2 \\big)",
              legend: [
                "**Chia sẻ trọng số** $(W_h, W_e, U)$ qua mọi bước thời gian $t$ $\\Rightarrow$ xử lý được chuỗi độ dài bất kỳ mà không tăng số tham số.",
                "Huấn luyện bằng **BPTT (Backpropagation Through Time)** — trải phẳng mạng theo trục thời gian và cộng dồn gradient.",
                "**Hai điểm yếu chí mạng của RNN thuần**: (1) **Vanishing Gradient** (triệt tiêu gradient qua nhiều phép nhân ma trận) khiến không học được phụ thuộc xa (*long-range dependencies*); **Exploding Gradient** (bùng nổ gradient — khắc phục bằng *Gradient Clipping*); (2) **Xử lý tuần tự** $O(n)$ bước nên không thể song song hóa trên GPU."
              ]
            },
            {
              type: "formula",
              title: "Kiến trúc LSTM (Long Short-Term Memory — 3 cổng + Cell State)",
              latex: "\\begin{aligned} f^{(t)} &= \\sigma(W_f h^{(t-1)} + U_f x^{(t)} + b_f) \\quad (\\text{Forget gate}) \\\\ i^{(t)} &= \\sigma(W_i h^{(t-1)} + U_i x^{(t)} + b_i) \\quad (\\text{Input gate}) \\\\ o^{(t)} &= \\sigma(W_o h^{(t-1)} + U_o x^{(t)} + b_o) \\quad (\\text{Output gate}) \\\\ \\tilde{c}^{(t)} &= \\tanh(W_c h^{(t-1)} + U_c x^{(t)} + b_c) \\\\ c^{(t)} &= f^{(t)} \\odot c^{(t-1)} + i^{(t)} \\odot \\tilde{c}^{(t)}, \\qquad h^{(t)} = o^{(t)} \\odot \\tanh(c^{(t)}) \\end{aligned}",
              legend: [
                "**Cell State $c^{(t)}$** hoạt động như \"đường cao tốc\" cộng tuyến tính giúp gradient truyền đi xa ít bị triệt tiêu (giải quyết hiệu quả Vanishing Gradient).",
                "**GRU (Gated Recurrent Unit)**: Rút gọn LSTM thành 2 cổng (*Update gate $z^{(t)}$* và *Reset gate $r^{(t)}$*), bỏ cell state riêng $\\Rightarrow$ ít tham số hơn, huấn luyện nhanh hơn.",
                "**Bidirectional RNN/LSTM**: Ghép 2 mạng chạy xuôi (trái $\\rightarrow$ phải) và ngược (phải $\\rightarrow$ trái) để nắm ngữ cảnh hai chiều (dùng cho Encoder, NER, POS Tagging; không dùng cho Language Modeling sinh từ kế tiếp)."
              ]
            }
          ]
        },
        {
          id: "ch6-2",
          title: "6.2 Mô hình Seq2Seq (Encoder-Decoder) & Cơ chế Attention",
          blocks: [
            {
              type: "diagram",
              title: "Kiến trúc Seq2Seq + Attention (Loại bỏ cổ chai thông tin)",
              content: "Câu nguồn x1..xT  -->  [Encoder (Bi-LSTM)]  -->  Các trạng thái h1..hT\n                                                          |\n                                                 [Cơ chế Attention]\n                                          (alpha_ij = softmax(e_ij))\n                                          c_t = sum_j alpha_tj * h_j\n                                                          |\nCâu đích y1..yM   <--  [Decoder (LSTM)]     <--  Kết hợp [s_t ; c_t]"
            },
            {
              type: "bullets",
              title: "Những ý cốt lõi của Seq2Seq, Beam Search & Attention",
              items: [
                "**Cổ chai thông tin (Information Bottleneck)**: Seq2Seq cơ bản nén toàn bộ câu nguồn (dù dài 5 hay 100 từ) vào **một vector trạng thái cuối duy nhất** $h_T$ $\\Rightarrow$ mất thông tin nghiêm trọng ở câu dài.",
                "**Giải mã (Decoding)**: **Greedy decoding** chọn 1 từ xác suất cao nhất mỗi bước (nhanh nhưng dễ rơi vào tối ưu cục bộ); **Beam Search** giữ đồng thời $k$ giả thuyết tốt nhất (*beam size $k$*) theo tổng log-xác suất $\\sum \\log P(y_t \\mid y_{<t}, x)$.",
                "**Đánh giá dịch máy — BLEU**: Đo độ trùng khớp n-gram (1 đến 4-gram) giữa bản dịch máy và bản dịch mẫu kết hợp hệ số phạt độ dài (*Brevity Penalty*).",
                "**Cơ chế Attention (Bahdanau / Luong)**: Cho phép Decoder tại mỗi bước $t$ \"nhìn trực tiếp\" vào **mọi** trạng thái $h_1, \\dots, h_T$ của Encoder thông qua trọng số $\\alpha_{tj} = \\text{softmax}(e_{tj})$ và tính vector ngữ cảnh động $c_t = \\sum_j \\alpha_{tj} h_j$. Các hàm tính điểm $e_{tj}$: *Dot-product* ($s_t^\\top h_j$), *Multiplicative* ($s_t^\\top W h_j$), *Additive* ($v^\\top \\tanh(W_1 h_j + W_2 s_t)$)."
              ]
            }
          ]
        },
        {
          id: "ch6-3",
          title: "6.3 Kiến trúc Transformer: Self-Attention, Multi-Head & Positional Encoding",
          blocks: [
            {
              type: "text",
              content: "Transformer (*\"Attention Is All You Need\"*, Vaswani et al., 2017) loại bỏ hoàn toàn cấu trúc hồi quy (recurrence), thay bằng **Self-Attention** cho phép: (1) **Song song hóa toàn bộ chuỗi** khi huấn luyện; (2) **Độ dài đường dẫn giữa mọi cặp từ chỉ là $O(1)$** (học phụ thuộc xa cực tốt); (3) Độ phức tạp mỗi lớp $O(n^2 d)$ thấp hơn $O(n d^2)$ của RNN khi $n \\ll d$."
            },
            {
              type: "formula",
              title: "Scaled Dot-Product Self-Attention & Multi-Head Attention",
              latex: "\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{Q K^\\top}{\\sqrt{d_k}}\\right) V, \\qquad \\text{MultiHead}(Q,K,V) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h) W^O",
              legend: [
                "$Q = X W^Q$ (Query), $K = X W^K$ (Key), $V = X W^V$ (Value) — coi attention như bảng băm mờ ánh xạ query với mọi key để lấy tổng trọng số các value.",
                "**Tại sao chia cho $\\sqrt{d_k}$ (Scaling)?** Nếu các phần tử $q, k$ có trung bình $0$, phương sai $1$, thì phương sai của tích vô hướng $q \\cdot k$ bằng $d_k$. Chia cho $\\sqrt{d_k}$ đưa phương sai về $1$, tránh giá trị cực đoan đẩy Softmax vào vùng bão hòa (gradient $\\approx 0$).",
                "**Multi-Head Attention**: Chạy song song $h$ đầu attention trên các không gian con $d/h$ chiều để mỗi head tập trung vào một khía cạnh khác nhau (cú pháp, đồng tham chiếu, ngữ nghĩa).",
                "**3 \"Training Tricks\" của Transformer**: (1) **Residual Connection** $x^{(l)} = F(x^{(l-1)}) + x^{(l-1)}$ chống quên thông tin & làm mịn loss; (2) **Layer Normalization** chuẩn hóa từng mẫu về $\\mu=0, \\sigma=1$; (3) **Scaled Dot-Product** + lớp **Feed-Forward (FFN)** cung cấp tính phi tuyến."
              ]
            },
            {
              type: "bullets",
              title: "Positional Encoding, Masked Attention & Hạn chế $O(n^2)$",
              items: [
                "**Positional Encoding**: Vì Self-Attention không có thứ tự tự nhiên (bất biến hoán vị), phải cộng thêm vector vị trí $p_i$ (dùng hàm $\\sin/\\cos$ các chu kỳ khác nhau, hoặc phương pháp hiện đại **RoPE — Rotary Position Embeddings** dùng trong Llama/Mistral).",
                "**3 loại Attention trong Transformer Encoder-Decoder**: (1) *Encoder Self-Attention* (hai chiều); (2) *Masked Decoder Self-Attention* (gán $e_{ij} = -\\infty$ với $j \\ge i$ để cấm nhìn trộm từ tương lai); (3) *Encoder-Decoder Cross-Attention* ($Q$ từ Decoder, $K$ & $V$ từ Encoder).",
                "**Nhược điểm chính**: Chi phí tính toán & bộ nhớ **bình phương $O(n^2)$** theo độ dài chuỗi $n$ (khắc phục bằng các biến thể thưa/tuyến tính như **Linformer**, **BigBird** với window + global + random attention).",
                "**Các nhánh mô hình tiền huấn luyện (Pretrained)**: **Encoder-only (BERT)** — ngữ cảnh hai chiều, tối ưu cho NLU (phân loại, NER, QA trích xuất); **Decoder-only (GPT, Llama, Claude)** — autoregressive trái sang phải, tối ưu cho NLG/LLM; **Encoder-Decoder (T5, BART)** — tối ưu cho Seq2Seq (dịch, tóm tắt)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch7",
      number: "Tuần 7",
      title: "Ngữ nghĩa từ vựng (Lexical Semantics), WordNet, Word2Vec & BERT",
      sourceFile: "../NLP/Week7-Lexical Semantics.pdf",
      sourceLabel: "Week7-Lexical Semantics.pdf",
      overview: "Nghiên cứu nghĩa từ vựng (Word Form vs Word Sense), bốn quan hệ nghĩa cơ bản, cơ sở tri thức WordNet, bài toán phân giải nhập nhằng nghĩa (WSD), biểu diễn phân bố (Co-occurrence, Cosine Similarity), Word2Vec tĩnh và BERT ngữ cảnh.",
      keyPoints: [
        {
          id: "ch7-1",
          title: "7.1 Word Form vs Word Sense & Bốn hiện tượng quan hệ nghĩa",
          blocks: [
            {
              type: "definition",
              term: "Phân biệt Word Form (Từ) và Word Sense (Nghĩa của từ)",
              content: "**Word Form (Hình thức từ)** là chuỗi ký tự hoặc âm thanh bề mặt của từ (ví dụ: *\"đá\"*, *\"play\"*, *\"bank\"*). **Word Sense (Nghĩa của từ)** là một khía cạnh ý nghĩa cụ thể của từ đó trong một ngữ cảnh xác định (ví dụ: *\"play\"* có sense *vở kịch* trong *\"see a play at the theater\"* và sense *chơi đùa* trong *\"play in the park\"*)."
            },
            {
              type: "table",
              caption: "4 hiện tượng quan hệ nghĩa cơ bản (Đề cương Câu 28) & Quan hệ bao hàm",
              headers: ["Hiện tượng", "Định nghĩa & Đặc điểm", "Ví dụ (Việt & Anh)"],
              rows: [
                ["**Đồng âm (Homonymy)**", "Trùng hình thức âm thanh/chữ viết nhưng các nghĩa **hoàn toàn khác nhau, không liên quan**. Gồm **Homograph** (đồng tự, VD: *dove*) và **Homophone** (đồng âm khác chữ, VD: *sea/see*). Tiếng Việt chia thành đồng âm từ vựng (*đường đi / đường ăn*), đồng âm từ vựng-ngữ pháp (*chỉ khâu / chỉ tay*) và đồng âm từ-tiếng.", "*\"đường\"* (con đường / đường phèn); *\"bank\"* (ngân hàng / bờ sông)."],
                ["**Đa nghĩa (Polysemy)**", "**Một từ** có nhiều nghĩa **có liên hệ với nhau** (phát triển/ẩn dụ từ một nghĩa gốc).", "*\"đầu\"* (đầu người / đầu làng / đầu bài); *\"đi\"* (bước đi / đã mất); *\"peak\"* (đỉnh núi / cao điểm)."],
                ["**Đồng nghĩa (Synonymy)**", "Các từ khác nhau về hình thức nhưng có nghĩa **giống hoặc gần giống nhau**.", "*cố — gắng — nỗ lực*; *bắt đầu — khởi đầu*; *car — automobile*."],
                ["**Trái nghĩa (Antonymy)**", "Các từ có nghĩa **đối lập nhau** trên một chiều thuộc tính (nhị phân hoặc hai đầu thang đo).", "*cao — thấp*; *tốt — xấu*; *dark — light*; *hot — cold*."],
                ["**Bao hàm & Bộ phận**", "**Thượng danh (Hypernym)**: nghĩa rộng (*animal*); **Hạ danh (Hyponym)**: nghĩa hẹp (*cat*). **Meronymy**: bộ phận (*part_of*); **Holonymy**: toàn thể (*has_part*).", "*animal* (thượng danh) $\\supset$ *cat* (hạ danh); *wheel* là meronym của *car*."]
              ]
            }
          ]
        },
        {
          id: "ch7-2",
          title: "7.2 WordNet & Phân giải nhập nhằng nghĩa từ (WSD)",
          blocks: [
            {
              type: "bullets",
              title: "WordNet & Nhược điểm cốt lõi",
              items: [
                "**WordNet**: Cơ sở dữ liệu từ vựng tổ chức theo **khái niệm (ý nghĩa)** chứ không theo thứ tự chữ cái. Mỗi nút là một **Synset** (tập từ đồng nghĩa biểu diễn 1 khái niệm), nối với nhau theo chiều dọc (hypernym/hyponym) và chiều ngang (meronym/holonym).",
                "**Đo tương đồng trên WordNet**: Đếm số cạnh đường đi ngắn nhất giữa 2 synset (khoảng cách tỷ lệ nghịch với độ tương đồng ngữ nghĩa).",
                "**5 Nhược điểm của WordNet**: (1) Giả thiết mọi cạnh dài bằng nhau và độ đậm đặc các nhánh như nhau $\\Rightarrow$ thiếu tin cậy; (2) **Thiếu sắc thái** (xem mọi từ trong synset ngang mức nhau); (3) **Thiếu từ mới/tiếng lóng/chuyên ngành**; (4) Chủ quan, phụ thuộc người biên soạn; (5) Tốn rất nhiều công sức xây dựng và cập nhật thủ công."
              ]
            },
            {
              type: "bullets",
              title: "Phân giải nhập nhằng nghĩa (WSD — Word Sense Disambiguation)",
              items: [
                "**2 biến thể**: *Lexical sample task* (phân giải một tập nhỏ từ mục tiêu) và *All-words task* (phân giải mọi từ trong văn bản).",
                "**4 hướng tiếp cận**: (1) Dựa trên từ điển (**Thuật toán Lesk '86** — đếm số từ chồng lấp giữa định nghĩa từ điển các nghĩa với ngữ cảnh xung quanh, VD *bass* đi với *sea* $\\rightarrow$ cá vược); (2) Học có giám sát (Naive Bayes $\\hat{s} = \\arg\\max_s P(s) \\prod_j P(v_j \\mid s)$); (3) Bán giám sát (Bootstrapping); (4) Không giám sát.",
                "**Tác động tới IR**: Đồng âm & đa nghĩa làm giảm **Precision**; đồng nghĩa làm giảm **Recall**. Nghiên cứu của Sanderson (1997) chỉ ra WSD chỉ thực sự cải thiện IR khi lỗi phân giải rất thấp ($< 10\\%$)."
              ]
            }
          ]
        },
        {
          id: "ch7-3",
          title: "7.3 Vector ngữ nghĩa, Cosine Similarity, Word2Vec vs BERT",
          blocks: [
            {
              type: "formula",
              title: "Cosine Similarity & Phép tương tự hóa vector (Word Analogy)",
              latex: "\\cos(\\vec{x}, \\vec{y}) = \\frac{\\vec{x} \\cdot \\vec{y}}{\\|\\vec{x}\\| \\cdot \\|\\vec{y}\\|} = \\frac{\\sum_{i=1}^d x_i y_i}{\\sqrt{\\sum_{i=1}^d x_i^2}\\sqrt{\\sum_{i=1}^d y_i^2}}, \\qquad \\vec{v}_{B_2} \\approx \\vec{v}_{A_2} - \\vec{v}_{A_1} + \\vec{v}_{B_1}",
              legend: [
                "**Giả thuyết phân bố (Distributional Hypothesis)**: *\"Các từ xuất hiện trong ngữ cảnh giống nhau có xu hướng mang nghĩa tương tự nhau\"* (J.R. Firth).",
                "Ma trận đồng xuất hiện (*Co-occurrence matrix*) đếm tần suất từ ngữ cảnh trong cửa sổ $\\pm k$. Hai từ cùng miền nghĩa (như *stock* và *bond*) có $\\cos \\to 1$.",
                "Ví dụ Word Analogy: *Hà Nội : Việt Nam :: Tokyo : Nhật Bản* $\\Rightarrow \\vec{v}(\\text{Nhật Bản}) = \\vec{v}(\\text{Việt Nam}) - \\vec{v}(\\text{Hà Nội}) + \\vec{v}(\\text{Tokyo})$."
              ]
            },
            {
              type: "bullets",
              title: "Thuật toán Word2Vec (CBOW & Skip-gram)",
              items: [
                "**CBOW (Continuous Bag-of-Words)**: Dùng các từ ngữ cảnh xung quanh để dự đoán **từ trung tâm**.",
                "**Skip-gram**: Dùng **từ trung tâm** để dự đoán các từ ngữ cảnh xung quanh (huấn luyện hiệu quả bằng *Negative Sampling* — phân biệt cặp ngữ cảnh thật với $k$ mẫu nhiễu ngẫu nhiên).",
                "**Hạn chế cốt lõi của Word2Vec**: Tạo **embedding tĩnh (static)** — mỗi từ trong từ điển chỉ có **đúng 1 vector duy nhất** sau khi huấn luyện. Do đó với từ đa nghĩa/đồng âm (như *peak* = đỉnh núi / cao điểm; *bank* = ngân hàng / bờ sông), mọi nghĩa bị **trộn lẫn** vào chung một vector!"
              ]
            },
            {
              type: "table",
              caption: "So sánh Word2Vec, WordNet và BERT Embedding (Đề cương Câu 22, 23, 25, 26)",
              headers: ["Tiêu chí", "WordNet", "Word2Vec", "BERT Embedding"],
              rows: [
                ["Bản chất biểu diễn", "Đồ thị tri thức thủ công (Synset & quan hệ nghĩa).", "Vector dày **tĩnh** (1 từ = 1 vector cố định).", "Vector dày **theo ngữ cảnh** (Contextual — cùng từ có vector khác nhau ở mỗi câu)."],
                ["Kiến trúc / Huấn luyện", "Biên soạn bởi chuyên gia ngôn ngữ học.", "Mạng nơ-ron nông (CBOW / Skip-gram) trên cửa sổ cục bộ.", "Transformer Encoder 2 chiều (Self-Attention toàn câu), tiền huấn luyện MLM + NSP."],
                ["Xử lý từ đa nghĩa / nhập nhằng", "Tách biệt rõ từng synset, nhưng cần thêm thuật toán WSD riêng.", "**Yếu** — trộn mọi nghĩa vào 1 vector duy nhất.", "**Rất tốt** — Self-Attention tổng hợp toàn bộ ngữ cảnh hai chiều nên *\"river bank\"* và *\"bank account\"* có 2 vector khác hẳn nhau."],
                ["Tính giải thích & Tài nguyên", "Rất dễ giải thích; tốn công biên soạn thủ công, khó cập nhật từ mới.", "Khó giải thích trực tiếp; nhẹ, nhanh.", "Khó giải thích; đòi hỏi tài nguyên tính toán lớn & có thể mang thiên lệch dữ liệu."]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch8",
      number: "Tuần 8",
      title: "Trích xuất thông tin (IE), NER & Trích xuất quan hệ (RE)",
      sourceFile: "../NLP/Week8-Information Extraction.pdf",
      sourceLabel: "Week8-Information Extraction.pdf",
      overview: "Phân biệt IE và IR, bài toán Nhận dạng thực thể đặt tên (NER) với lược đồ BIO, các hướng tiếp cận từ luật thủ công đến HMM/CRF/BERT, đánh giá nghiêm ngặt (Strict P/R/F1) và Trích xuất quan hệ (Hearst Patterns, Supervised, Bootstrapping).",
      keyPoints: [
        {
          id: "ch8-1",
          title: "8.1 Trích xuất thông tin (IE) vs Truy xuất thông tin (IR)",
          blocks: [
            {
              type: "definition",
              term: "Trích xuất thông tin (IE — Information Extraction)",
              content: "Là bài toán tự động tìm và rút trích các **thông tin có cấu trúc** (thực thể, thuộc tính, quan hệ, sự kiện) từ các **văn bản phi cấu trúc** để nạp vào cơ sở dữ liệu hoặc đồ thị tri thức."
            },
            {
              type: "table",
              caption: "Sự khác biệt cốt lõi giữa IE và IR (Đề cương Câu 30)",
              headers: ["Tiêu chí", "IE (Information Extraction)", "IR (Information Retrieval)"],
              rows: [
                ["Mục tiêu", "Rút trích **thông tin cụ thể có cấu trúc** bên trong văn bản.", "Tìm kiếm và xếp hạng các **tài liệu liên quan** đến truy vấn."],
                ["Đầu ra", "Bản ghi có cấu trúc / bộ ba `(Thực thể 1, Quan hệ, Thực thể 2)`, bảng CSDL.", "Danh sách văn bản / trang web xếp hạng (như Google Search)."],
                ["Ví dụ", "Từ câu *\"PTIT được thành lập năm 1997\"* $\\rightarrow$ `(PTIT, năm_thành_lập, 1997)`.", "Gõ *\"lịch sử PTIT\"* $\\rightarrow$ trả về top 10 bài viết liên quan."]
              ]
            }
          ]
        },
        {
          id: "ch8-2",
          title: "8.2 Nhận dạng thực thể đặt tên (NER) & Lược đồ BIO",
          blocks: [
            {
              type: "bullets",
              title: "Định nghĩa NER & Tập nhãn phổ biến (Đề cương Câu 29)",
              items: [
                "**Input**: Câu hoặc đoạn văn bản đã tách token (và tập nhãn thực thể định nghĩa trước).",
                "**Output**: Chuỗi các token được gán nhãn thực thể tương ứng.",
                "**Các loại thực thể phổ biến**: `PER` / `PERS` (Người — *Vũ Hải Quân*), `ORG` (Tổ chức — *Bộ Khoa học và Công nghệ*, *PTIT*), `LOC` (Địa điểm — *Hà Nội*), `DATE` / `TIME` (Thời gian — *Ngày 08 tháng 4 năm 2026*), `MISC` (Khác: sản phẩm, sự kiện — *World Cup, iPhone*).",
                "**Lược đồ BIO**: **`B-X`** (Beginning — token đầu tiên của thực thể loại `X`), **`I-X`** (Inside — các token tiếp theo bên trong thực thể `X`), **`O`** (Outside — token không thuộc thực thể nào). Quy ước quan trọng: chức danh (*Bộ trưởng*, *đồng chí*, *ông*) không nằm trong tên tổ chức/người nên gán `O`!"
              ]
            },
            {
              type: "bullets",
              title: "Các hướng tiếp cận & Đặc trưng cho NER",
              items: [
                "**Rule-based (Luật thủ công)**: Dạng `Contextual Pattern -> Action` (gồm 3 loại ngữ cảnh: trước / trong / sau thực thể). Mạnh cho Email, SĐT, Ngày tháng, URL; nhưng recall hạn chế và tốn công bảo trì.",
                "**Thống kê — HMM (Generative) vs CRF (Discriminative)**: HMM mô hình hóa $P(s, o)$ nhưng bị bó buộc bởi giả định độc lập các đặc trưng (dễ đếm lặp nếu dùng nhiều đặc trưng chồng lấn). **CRF (Conditional Random Fields)** mô hình hóa trực tiếp $P(s \\mid o)$ qua các hàm đặc trưng toàn cục (từ, từ xung quanh, POS, nhãn lân cận, **Word Substrings** cho OOV và **Word Shapes** như viết hoa/chữ số/dấu gạch nối) $\\Rightarrow$ vượt trội hơn HMM.",
                "**Học sâu**: BiLSTM-CRF và Transformer tiền huấn luyện (BERT / PhoBERT cho tiếng Việt)."
              ]
            },
            {
              type: "callout",
              variant: "warning",
              title: "Đánh giá NER nghiêm ngặt (Strict Evaluation) & Phạt kép",
              content: "Một thực thể dự đoán chỉ được tính là **Đúng (TP)** khi khớp đồng thời cả **Ranh giới (Boundary)** (đúng điểm đầu & cuối) VÀ **Nhãn (Label)**.\n\n- **Lỗi ranh giới bị phạt kép (vừa FP vừa FN)**: Ví dụ thực thể chuẩn là *\"Bộ Khoa học và Công nghệ\"* nhưng hệ thống chỉ nhận *\"Bộ Khoa học\"* $\\Rightarrow$ sinh 1 **FP** (dự đoán sai) VÀ 1 **FN** (bỏ sót thực thể đúng).\n- **Công thức Micro-average**: Cộng tổng `Correct`, tổng `Predicted`, tổng `Gold` trên mọi lớp rồi mới tính $P_{\\text{micro}} = \\frac{\\sum TP}{\\sum \\text{Pred}}$, $R_{\\text{micro}} = \\frac{\\sum TP}{\\sum \\text{Gold}}$, $F_{1,\\text{micro}} = \\frac{2 \\sum TP}{\\sum \\text{Pred} + \\sum \\text{Gold}}$."
            }
          ]
        },
        {
          id: "ch8-3",
          title: "8.3 Trích xuất quan hệ (Relation Extraction) & Trích xuất sự kiện",
          blocks: [
            {
              type: "bullets",
              title: "3 hướng tiếp cận chính trong Relation Extraction (RE)",
              items: [
                "**Dựa trên mẫu (Hearst Patterns, 1992)**: Mẫu từ vựng-cú pháp thủ công như `$NP_0$ such as $NP_1$ {, $NP_2$ ... , and/or $NP_i$}` để suy diễn quan hệ `hyponym(NP_i, NP_0)`. Ưu: **Precision cao**; Nhược: **Recall thấp**, khó bao phủ mọi cách diễn đạt.",
                "**Học có giám sát (Supervised)**: Chọn tập quan hệ cố định, gán nhãn corpus rồi huấn luyện bộ phân lớp (đánh giá bằng P/R/F1 trên tập gold-standard).",
                "**Bán giám sát qua Bootstrapping (DIPRE / Snowball)**: Bắt đầu từ vài cặp hạt giống (*seeds*) $\\rightarrow$ tìm câu chứa hạt giống $\\rightarrow$ khái quát thành mẫu (*patterns*) $\\rightarrow$ trích xuất cặp mới và lặp lại. Để chống **lệch lạc ngữ nghĩa (Semantic Drift)**, đánh giá độ tin cậy cho từng mẫu $p$ và từng bộ $t$."
              ]
            },
            {
              type: "formula",
              title: "Độ tin cậy trong Bootstrapping chống Semantic Drift (Slide Tuần 8 trang 64)",
              latex: "\\text{Conf}_{\\text{RlogF}}(p) = \\frac{|\\text{hits}(p)|}{|\\text{finds}(p)|} \\log\\big(|\\text{finds}(p)|\\big), \\qquad \\text{Conf}(t) = 1 - \\prod_{p \\in P'} \\big(1 - \\text{Conf}(p)\\big)",
              legend: [
                "$|\\text{hits}(p)|$: số cặp khớp đúng hạt giống đã biết mà mẫu $p$ tìm được; $|\\text{finds}(p)|$: tổng số cặp mẫu $p$ trích xuất được.",
                "$P'$: tập các mẫu đã trích xuất ra bộ (tuple) $t$ — càng nhiều mẫu tin cậy cùng xác nhận $t$ thì $\\text{Conf}(t)$ càng gần $1$."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ch9",
      number: "Tuần 9",
      title: "Hệ thống Hỏi đáp tự động (QA), SQuAD & RAG",
      sourceFile: "../NLP/Week9-Question-Answering.pdf",
      sourceLabel: "Week9-Question-Answering.pdf",
      overview: "Bài toán hỏi đáp tự động và phân loại câu hỏi, Đọc hiểu máy (MRC) trên SQuAD, BiDAF/BERT/ELECTRA, Kiến trúc Retriever-Reader cho Open-Domain QA, đánh giá EM & Token-level F1, và Tăng cường truy xuất (Naive / Advanced / Modular RAG).",
      keyPoints: [
        {
          id: "ch9-1",
          title: "9.1 Tổng quan QA, Phân loại câu hỏi & Tìm kiếm ngữ nghĩa",
          blocks: [
            {
              type: "definition",
              term: "Hệ thống hỏi đáp tự động (QA — Question Answering)",
              content: "Là bài toán xây dựng hệ thống tự động trả lời câu hỏi của con người bằng ngôn ngữ tự nhiên dựa trên đoạn văn bản, web, cơ sở dữ liệu, cơ sở tri thức hoặc tập hỏi-đáp có sẵn."
            },
            {
              type: "bullets",
              title: "Các dạng câu hỏi phổ biến (Slide Tuần 9 trang 4)",
              items: [
                "**Factoid queries**: Câu hỏi sự kiện ngắn dạng WH (Who, Where, When) — VD: *\"PTIT thành lập năm nào?\"* $\\rightarrow$ *\"1997\"*.",
                "**Yes/No queries**: Câu hỏi đúng/sai — VD: *\"Hà Nội có phải thủ đô Việt Nam không?\"* $\\rightarrow$ *\"Có\"*.",
                "**Definition queries**: Câu hỏi định nghĩa — VD: *\"NLP là gì?\"*.",
                "**Các dạng nâng cao**: *Cause/Consequence* (Why/How), *Procedural* (các bước thực hiện), *Comparative* (so sánh A và B), *Queries with examples*, *Opinion queries*."
              ]
            },
            {
              type: "table",
              caption: "Bi-Encoder vs Cross-Encoder trong Tìm kiếm ngữ nghĩa (Slide Tuần 9 trang 13–14)",
              headers: ["Kiến trúc", "Cơ chế", "Ưu & Nhược điểm / Cách kết hợp thực tế"],
              rows: [
                ["**Bi-Encoder**", "Mã hóa độc lập câu hỏi và tài liệu thành 2 vector embedding rồi đo tương đồng (Cosine/Dot).", "**Rất nhanh**, lập chỉ mục trước được cho hàng triệu văn bản; độ chính xác thấp hơn Cross-Encoder. Dùng ở bước 1 lấy **top $N$** (VD $N=100$)."],
                ["**Cross-Encoder**", "Nối cả câu hỏi + tài liệu đưa chung vào BERT để xuất điểm tương đồng trong $(0,1)$ nhờ self-attention chéo.", "**Độ chính xác cao hơn nhiều**, nhưng rất chậm (không lập chỉ mục sẵn được). Dùng ở bước 2 để **xếp hạng lại (rerank)** top $N$ kết quả."]
              ]
            }
          ]
        },
        {
          id: "ch9-2",
          title: "9.2 Machine Reading Comprehension (MRC), SQuAD, BiDAF, BERT & ELECTRA",
          blocks: [
            {
              type: "bullets",
              title: "Bộ dữ liệu SQuAD (Stanford Question Answering Dataset — Câu 33 Đề cương)",
              items: [
                "**Định nghĩa MRC**: $(P, Q) \\to A$ — đọc một đoạn văn bản $P$ (Passage/Context) và trả lời câu hỏi $Q$ bằng câu trả lời $A$.",
                "**Nguồn gốc & Quy mô**: Hơn **100.000** mẫu `(Context, Question, Answer)` gán nhãn cộng đồng từ các bài viết **English Wikipedia** (mỗi đoạn dài ~100–150 từ).",
                "**Định dạng câu trả lời & Đáp án mẫu**: Mỗi câu trả lời là một **đoạn văn bản liên tục (span)** trích trực tiếp từ Context; mỗi câu hỏi có **3 đáp án mẫu** (do nhiều người gán nhãn để chấp nhận các cách cắt ranh giới hợp lệ). **SQuAD v1.1** chỉ gồm câu có đáp án; **SQuAD v2.0** bổ sung thêm câu hỏi **không thể trả lời** từ đoạn văn.",
                "**Hạn chế**: Chủ yếu là tiếng Anh; câu trả lời bị bó buộc là span trích xuất (không phù hợp câu hỏi Yes/No, tổng hợp, suy luận đa bước); mô hình dễ suy giảm mạnh trên dữ liệu ngoài miền (out-of-domain)."
              ]
            },
            {
              type: "bullets",
              title: "Các mô hình đọc hiểu tiêu biểu: BiDAF, BERT & ELECTRA",
              items: [
                "**BiDAF (Bidirectional Attention Flow)**: Dùng GloVe + Character CNN + BiLSTM; điểm đột phá là tầng tương tác hai chiều **Context-to-Query (C2Q)** và **Query-to-Context (Q2C)** Attention; tầng đầu ra dự đoán 2 xác suất vị trí `start` và `end` của span (~2.5M tham số, F1 = 77.3% trên SQuAD 1.1).",
                "**BERT cho MRC**: Nối `[CLS] Question [SEP] Passage [SEP]` qua Transformer Encoder 2 chiều (tiền huấn luyện **MLM + NSP**; $\\text{BERT}_{\\text{base}}$ 12 lớp / 110M tham số, $\\text{BERT}_{\\text{large}}$ 24 lớp / 330M tham số). Self-Attention xử lý đồng thời cả 4 tương tác `(P,P), (P,Q), (Q,P), (Q,Q)` rồi dùng 2 vector trọng số dự đoán `start` và `end`.",
                "**ELECTRA (Google AI)**: Huấn luyện hiệu quả hơn BERT bằng bài toán **Replaced Token Detection**: Generator dự đoán từ che `[MASK]`, còn **Discriminator** dự đoán trên **toàn bộ mọi token** xem token đó là gốc hay bị thay thế $\\Rightarrow$ tận dụng 100% tín hiệu token thay vì chỉ 15% token bị che như BERT (chỉ giữ Discriminator để fine-tune)."
              ]
            }
          ]
        },
        {
          id: "ch9-3",
          title: "9.3 Open-Domain QA (Retriever-Reader), Đánh giá EM/F1 & Kiến trúc RAG",
          blocks: [
            {
              type: "diagram",
              title: "Kiến trúc 2 giai đoạn Retriever-Reader cho Open-Domain QA (Đề cương Câu 32)",
              content: "Câu hỏi Q + Kho tài liệu D = {D1..DN}\n               |\n        [1. RETRIEVER]   (Thưa: TF-IDF/BM25 như DrQA | Dày: DPR dùng BERT)\n               |\n   Top-K đoạn văn liên quan {P1, P2, ..., PK}\n               |\n        [2. READER]      (Mô hình đọc hiểu MRC: BiDAF / BERT / Reader LLM)\n               |\n       Câu trả lời cuối A"
            },
            {
              type: "formula",
              title: "Đánh giá QA: Exact Match (EM) và Token-level F1",
              latex: "P = \\frac{|\\text{Pred} \\cap \\text{Ref}|}{|\\text{Pred}|}, \\qquad R = \\frac{|\\text{Pred} \\cap \\text{Ref}|}{|\\text{Ref}|}, \\qquad F_1 = \\frac{2PR}{P + R}, \\qquad \\text{Score} = \\max_{i} \\text{Metric}(\\text{Pred}, \\text{Ref}_i)",
              legend: [
                "**Exact Match (EM)**: Bằng `1` nếu câu trả lời dự đoán (sau chuẩn hóa chữ thường/dấu câu) **trùng khớp hoàn toàn** với ít nhất 1 đáp án mẫu; ngược lại bằng `0`.",
                "**Token-level F1**: Đo mức độ chồng lấp theo từng token giữa tập từ dự đoán và tập từ mẫu (mềm hơn EM, ghi nhận phần trả lời đúng một phần).",
                "Khi có nhiều đáp án mẫu ($\\text{Ref}_1, \\text{Ref}_2, \\text{Ref}_3$), luôn **lấy giá trị lớn nhất (max)** trên tất cả các đáp án mẫu."
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "RAG (Retrieval-Augmented Generation) & 3 bước Naive RAG (Đề cương Câu 34)",
              content: "**Lý do cần RAG**: Khắc phục 5 hạn chế của LLM thuần — **Ảo giác (Hallucination)**, **thông tin lỗi thời**, khó nén hết tri thức vào tham số, thiếu tri thức chuyên ngành và thiếu khả năng truy nguồn.\n\n**3 bước của Naive RAG**:\n1. **Indexing (Đánh chỉ số)**: *Input*: Tập tài liệu thô $\\rightarrow$ *Kỹ thuật*: Làm sạch, chia nhỏ thành đoạn (**chunking**), mã hóa thành vector bằng mô hình embedding $\\rightarrow$ *Output*: Chỉ mục lưu trong **Vector Database**.\n2. **Retrieval (Truy hồi)**: *Input*: Câu hỏi người dùng $\\rightarrow$ *Kỹ thuật*: Mã hóa câu hỏi thành vector cùng không gian, tìm kiếm láng giềng gần nhất (**Cosine Similarity / ANN**) lấy Top-$K$ chunks $\\rightarrow$ *Output*: Các đoạn ngữ cảnh liên quan nhất.\n3. **Generation (Tạo văn bản)**: *Input*: Câu hỏi gốc + các chunks truy hồi được ghép thành **Prompt** $\\rightarrow$ *Kỹ thuật*: LLM tổng hợp và sinh câu trả lời bám sát ngữ cảnh $\\rightarrow$ *Output*: Câu trả lời cuối cùng có căn cứ.\n\n**Mở rộng**: *Advanced RAG* (thêm Pre-retrieval viết lại truy vấn & Post-retrieval reranking/nén ngữ cảnh) và *Modular RAG*. **3 chỉ số đánh giá RAG**: *Context Relevance* (độ liên quan ngữ cảnh), *Answer Faithfulness/Fidelity* (tính trung thực với ngữ cảnh), *Answer Relevance* (đúng trọng tâm câu hỏi)."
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
      title: "HMM (Ma trận A, B, Xác suất câu-nhãn) & Thuật toán Viterbi",
      relatedChapter: "Tuần 3 — POS Tagging & HMM",
      recognition: "Đề cho một corpus huấn luyện nhỏ gồm các câu đã gán nhãn dạng `` `<s>` `` `từ/NHÃN ...` `` `</s>` ``, yêu cầu: (a) lập ma trận chuyển trạng thái $A$, (b) lập ma trận phát xạ $B$, (c) tính xác suất kết hợp $P(W, T)$ cho một cặp câu-nhãn, và (d) chạy thuật toán **Viterbi** tìm chuỗi nhãn tối ưu cho một câu test.",
      coreFormulas: [
        {
          name: "Xác suất chuyển trạng thái A (Transition)",
          latex: "A_{ij} = P(t_j \\mid t_i) = \\frac{C(t_i, t_j)}{C(t_i)}",
          note: "Bao gồm chuyển từ trạng thái đầu câu `<s>` sang nhãn đầu và từ nhãn cuối sang `</s>`. Tổng mỗi hàng (trừ hàng `</s>`) phải bằng 1."
        },
        {
          name: "Xác suất phát xạ B (Emission)",
          latex: "B_j(w) = P(w \\mid t_j) = \\frac{C(t_j, w)}{C(t_j)}",
          note: "Tổng xác suất các từ sinh bởi cùng một nhãn $t_j$ phải bằng 1."
        },
        {
          name: "Xác suất kết hợp câu & chuỗi nhãn",
          latex: "P(w_1^n, t_1^n) = P(t_1 \\mid \\langle s\\rangle) \\cdot \\left[\\prod_{k=1}^{n} P(w_k \\mid t_k)\\right] \\cdot \\left[\\prod_{k=2}^{n} P(t_k \\mid t_{k-1})\\right] \\cdot P(\\langle /s\\rangle \\mid t_n)",
          note: "Nhân xen kẽ chuyển trạng thái và phát xạ từ `<s>` đến `</s>`."
        },
        {
          name: "Quy hoạch động Viterbi & Backpointer",
          latex: "v_t(j) = \\max_{i} \\big[ v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t) \\big], \\qquad bp_t(j) = \\arg\\max_{i} \\big[ v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t) \\big]",
          note: "Khởi tạo $v_1(j) = A_{\\langle s\\rangle, j} \\cdot B_j(o_1)$; kết thúc nhân thêm $A_{i, \\langle /s\\rangle}$."
        }
      ],
      steps: [
        { step: "Bước 1: Đếm nhãn và cặp nhãn liên tiếp", detail: "Liệt kê chuỗi nhãn đầy đủ kèm `` `<s>` `` và `` `</s>` `` của từng câu train. Đếm $C(t_i)$ và $C(t_i, t_j)$, lập bảng ma trận $A$ và tự kiểm tra tổng mỗi hàng $= 1$." },
        { step: "Bước 2: Đếm cặp (Nhãn, Từ) lập ma trận B", detail: "Với từng nhãn $t_j$, đếm số lần sinh ra mỗi từ $w$ trong danh sách đề yêu cầu, chia cho $C(t_j)$. Kiểm tra tổng mỗi hàng $= 1$." },
        { step: "Bước 3: Tính xác suất kết hợp (nếu đề hỏi)", detail: "Viết đầy đủ tích các xác suất từ `` `<s>` `` $\\to t_1 \\to \\dots \\to t_n \\to$ `` `</s>` `` nhân với các $P(w_k \\mid t_k)$, rút gọn phân số rồi đổi sang thập phân." },
        { step: "Bước 4: Kẻ bảng Viterbi theo từng bước thời gian t = 1..T", detail: "Khởi tạo cột $t=1$: $v_1(j) = P(t_j \\mid \\text{<s>}) P(o_1 \\mid t_j)$. Với mỗi bước $t \\ge 2$ và mỗi nhãn $j$, tính tích từ **tất cả** nhãn $i$ trước đó rồi lấy $\\max$ và ghi lại `bp`." },
        { step: "Bước 5: Kết thúc & Truy vết Backpointer", detail: "Nhân cột cuối với $P(\\text{</s>} \\mid t_i)$, chọn trạng thái có giá trị lớn nhất, truy ngược theo `bp` từ từ cuối về từ đầu và kết luận cặp `(Chuỗi nhãn tối ưu, Xác suất)`." }
      ],
      presentationTemplate: "1. **Ma trận chuyển trạng thái $A$**: Nêu bảng đếm cặp nhãn $\\rightarrow$ trình bày ma trận $A$ (có hàng/cột `` `<s>` ``, `` `</s>` ``).\n2. **Ma trận phát xạ $B$**: Nêu số lần xuất hiện của từng nhãn $\\rightarrow$ trình bày bảng $B$.\n3. **Xác suất chuỗi**: Viết rõ biểu thức $P(W, T)$ từng thừa số $\\rightarrow$ phân số $\\rightarrow$ thập phân.\n4. **Viterbi**: Trình bày rõ từng bước $t=1, 2, \\dots, T$ (ghi công thức lấy $\\max$ và `bp`), tổng hợp thành **Bảng Viterbi**, tính bước kết thúc `` `</s>` ``, truy vết ngược và ghi dòng **Kết luận**.",
      workedExamples: [
        {
          title: "Ví dụ minh họa ngắn (Corpus 2 câu có phân nhánh nhãn)",
          problem: "Corpus: (1) `` `<s>` `` `dog/N runs/V` `` `</s>` ``; (2) `` `<s>` `` `cat/N sleeps/V` `` `</s>` ``; (3) `` `<s>` `` `runs/N stop/V` `` `</s>` `` (giả sử *runs* vừa có thể là V vừa là N). Tính xác suất Viterbi cho câu `dog runs`.",
          solutionSteps: [
            "**Ma trận A**: $P(N \\mid \\text{<s>}) = 3/3 = 1$, $P(V \\mid N) = 3/3 = 1$, $P(\\text{</s>} \\mid V) = 3/3 = 1$, các chuyển khác $= 0$.",
            "**Ma trận B**: $C(N)=3 \\Rightarrow P(\\text{dog}|N)=1/3, P(\\text{runs}|N)=1/3$; $C(V)=3 \\Rightarrow P(\\text{runs}|V)=1/3$.",
            "**Viterbi $t=1$ (`dog`)**: $v_1(N) = 1 \\times 1/3 = 1/3$; $v_1(V) = 0$.",
            "**Viterbi $t=2$ (`runs`)**: $v_2(N) = \\max(v_1(N)\\cdot 0, v_1(V)\\cdot 0)\\cdot \\frac{1}{3} = 0$; $v_2(V) = v_1(N) \\cdot P(V|N) \\cdot P(\\text{runs}|V) = \\frac{1}{3} \\times 1 \\times \\frac{1}{3} = \\frac{1}{9}$ (`bp` = `N`).",
            "**Kết thúc**: $P = v_2(V) \\cdot P(\\text{</s>}|V) = \\frac{1}{9} \\times 1 = \\frac{1}{9} \\approx 0.1111$."
          ],
          finalAnswer: "Chuỗi nhãn tối ưu: `dog/N runs/V`, xác suất $P = 1/9 \\approx 0.1111$ (nhờ ràng buộc chuyển trạng thái $N \\to V$, mô hình khử được nhập nhằng từ `runs`)."
        }
      ],
      mnemonics: [
        "**A là Ăn-nối (chuyển trạng thái nhãn→nhãn), B là Bắn-ra (nhãn bắn ra từ)**.",
        "Tự kiểm tra nhanh: **Tổng xác suất mỗi hàng trong ma trận A và B luôn phải bằng 1** (trừ hàng `` `</s>` `` toàn 0)."
      ],
      commonTraps: [
        "Quên nhân hệ số đầu câu $P(t_1 \\mid \\text{<s>})$ hoặc hệ số kết thúc câu $P(\\text{</s>} \\mid t_n)$ khi đề yêu cầu bao gồm `` `<s>` `` và `` `</s>` ``.",
        "Nhầm giữa Viterbi (lấy **max** các đường đi) với thuật toán Forward (lấy **tổng** các đường đi).",
        "Tính được xác suất cực đại cuối bảng nhưng quên viết bước **truy vết backpointer** để kết luận chuỗi nhãn."
      ]
    },
    {
      id: "ex2",
      tag: "Dạng 2",
      difficulty: "Trọng tâm thi",
      title: "Mô hình ngôn ngữ N-gram (Unigram/Bigram thô & Laplace) + Perplexity",
      relatedChapter: "Tuần 2 — Mô hình ngôn ngữ N-gram",
      recognition: "Đề cho một corpus gồm vài câu có `` `<s>` `` và `` `</s>` ``, tập từ vựng $V$ (cho sẵn hoặc tự liệt kê), yêu cầu xây dựng Unigram/Bigram không làm trơn và có làm trơn Laplace, tính $P(\\text{câu test})$ và tính **Perplexity (PP)**.",
      coreFormulas: [
        {
          name: "Unigram & Bigram MLE (không làm trơn)",
          latex: "P(w) = \\frac{C(w)}{N}, \\qquad P(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}",
          note: "$N$ là tổng số token trong corpus thuộc $V$ (không tính `<s>`, có tính `</s>` nếu `</s>` thuộc $V$)."
        },
        {
          name: "Làm trơn Laplace (Add-One) cho Unigram & Bigram",
          latex: "P_{\\text{Lap}}(w) = \\frac{C(w) + 1}{N + |V|}, \\qquad P_{\\text{Lap}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}",
          note: "Chú ý mẫu số Bigram Laplace dùng $C(w_{i-1}) + |V|$ (riêng với từ đầu câu thì $C(\\langle s\\rangle)$ = số câu trong corpus!)."
        },
        {
          name: "Perplexity (PP) trên chuỗi có N token dự đoán",
          latex: "PP(W) = P(W)^{-\\frac{1}{N}} = \\sqrt[N]{\\frac{1}{P(W)}}",
          note: "Với câu test `<s> w1 w2 ... wk </s>`: chuẩn Jurafsky & Martin tính cả `</s>` nên $N = k + 1$ (bằng đúng số thừa số xác suất trong tích $P(W)$). Luôn ghi rõ quy ước $N$ trong bài thi!"
        }
      ],
      steps: [
        { step: "Bước 1: Xác định |V| và đếm tần suất Unigram", detail: "Đếm chính xác số phần tử $|V|$ (kiểm tra `` `</s>` `` có trong $V$ không; `` `<s>` `` KHÔNG nằm trong $V$). Lập bảng đếm $C(w)$ và tính tổng $N = \\sum_{w \\in V} C(w)$. Ghi thêm $C(\\text{<s>})$ = số câu." },
        { step: "Bước 2: Liệt kê các cặp Bigram xuất hiện & tính MLE", detail: "Duyệt từng câu từ `` `<s>` `` đến `` `</s>` ``, đếm mọi cặp $(w_{i-1}, w_i)$, chia cho $C(w_{i-1})$. Tự kiểm tra: tổng xác suất các bigram xuất phát từ cùng một từ $u$ phải bằng $1$." },
        { step: "Bước 3: Tính xác suất câu test bằng Bigram không làm trơn", detail: "Khai triển $P(\\text{<s> } w_1 \\dots w_k \\text{ </s>}) = P(w_1|\\text{<s>})\\cdots P(\\text{</s>}|w_k)$. Nếu có bất kỳ cặp nào $C=0$, kết luận ngay $P=0$ và giải thích **Zero-probability problem**." },
        { step: "Bước 4: Áp dụng Laplace Smoothing", detail: "Unigram Laplace: mẫu chung $N + |V|$. Bigram Laplace: tính từng thừa số $\\frac{C(w_{i-1}, w_i)+1}{C(w_{i-1})+|V|}$, nhân lại dưới dạng phân số tối giản rồi đổi ra số thập phân." },
        { step: "Bước 5: Tính Perplexity", detail: "Lấy căn bậc $N$ của nghịch đảo $1/P(W)$ với $N$ = số token được dự đoán (gồm cả `` `</s>` ``, tức $N = k+1$). Nêu rõ quy ước $N$ (có thể ghi chú thêm giá trị nếu chỉ tính $k$ từ nội dung)." }
      ],
      presentationTemplate: "1. **Thống kê Corpus**: Nêu $|V|$, bảng tần suất Unigram, tổng $N$ và $C(\\text{<s>})$.\n2. **Bảng Unigram & Bigram MLE** (kiểm tra tổng $= 1$).\n3. **Câu test chưa làm trơn**: Khai triển từng thừa số $\\rightarrow$ chỉ ra cặp có tần suất $0$ $\\rightarrow$ kết luận $P = 0$ (Zero-probability problem).\n4. **Unigram & Bigram Laplace**: Viết rõ công thức mẫu $C(w_{i-1}) + |V|$ cho từng cặp $\\rightarrow$ nhân kết quả.\n5. **Perplexity**: Ghi rõ $N$ (có tính `` `</s>` ``), tính $PP = (1/P)^{1/N}$ và kết luận.",
      workedExamples: [
        {
          title: "Ví dụ minh họa ngắn (Corpus 2 câu)",
          problem: "Corpus: `` `<s>` `` `tôi yêu AI` `` `</s>` ``; `` `<s>` `` `tôi học AI` `` `</s>` ``. Tập $V = \\{\\text{tôi, yêu, học, AI, </s>}\\}$ ($|V|=5$). Tính $P_{\\text{Lap}}(\\text{<s> tôi học yêu </s>})$ và Perplexity ($N=4$).",
          solutionSteps: [
            "**Đếm**: $C(\\text{<s>})=2, C(\\text{tôi})=2, C(\\text{học})=1, C(\\text{yêu})=1, C(\\text{AI})=2, C(\\text{</s>})=2$; $|V|=5$.",
            "**Bigram Laplace**: $P(\\text{tôi}|\\text{<s>}) = \\frac{2+1}{2+5} = \\frac{3}{7}$; $P(\\text{học}|\\text{tôi}) = \\frac{1+1}{2+5} = \\frac{2}{7}$; $P(\\text{yêu}|\\text{học}) = \\frac{0+1}{1+5} = \\frac{1}{6}$; $P(\\text{</s>}|\\text{yêu}) = \\frac{0+1}{1+5} = \\frac{1}{6}$.",
            "**Xác suất câu**: $P = \\frac{3}{7} \\times \\frac{2}{7} \\times \\frac{1}{6} \\times \\frac{1}{6} = \\frac{6}{1764} = \\frac{1}{294} \\approx 0.003401$.",
            "**Perplexity ($N=4$ gồm `` `</s>` ``)**: $PP = 294^{1/4} \\approx 4.1408$."
          ],
          finalAnswer: "$P_{\\text{Lap}} = \\frac{1}{294} \\approx 0.0034$; $PP \\approx 4.14$ (với $N=4$)."
        }
      ],
      mnemonics: [
        "**`<s>` chỉ đứng sau dấu `|` (là điều kiện), KHÔNG nằm trong $V$ và KHÔNG đếm vào $N$ của Unigram!**",
        "**`</s>` CÓ được dự đoán, nên CÓ trong $V$ và CÓ tính vào $N$ khi tính Unigram & Perplexity!**"
      ],
      commonTraps: [
        "Đếm nhầm `` `<s>` `` vào $N$ hoặc $|V|$ làm lệch toàn bộ mẫu số Unigram và Bigram Laplace.",
        "Quên nhân thừa số cuối cùng $P(\\text{</s>} \\mid w_k)$ khi tính xác suất câu `` `<s> ... </s>` ``.",
        "Nhầm $C(w_{i-1})$ ở mẫu số Bigram thành tổng $N$ của cả corpus."
      ]
    },
    {
      id: "ex3",
      tag: "Dạng 3",
      difficulty: "Trọng tâm thi",
      title: "TF-IDF & Phân loại quan điểm Naive Bayes (Laplace) + Xử lý phủ định",
      relatedChapter: "Tuần 5 — Tiền xử lý & Phân tích quan điểm",
      recognition: "Đề cho vài câu mẫu gán nhãn Positive/Negative và một câu test, yêu cầu: (a) tính **TF-IDF** của một từ trong tài liệu $D_i$, (b) phân loại câu test bằng **Multinomial Naive Bayes (Laplace)**, và (c) phân tích câu có từ phủ định (`not`, `không`) cùng giải pháp tiền xử lý.",
      coreFormulas: [
        {
          name: "TF-IDF chuẩn slide & biến thể làm trơn",
          latex: "\\text{TF}(t, d) = \\frac{\\text{count}(t, d)}{|d|}, \\qquad \\text{IDF}(t) = \\ln\\left(\\frac{N}{\\text{df}(t)}\\right) \\quad \\text{hoặc} \\quad \\text{IDF}_{\\text{smooth}}(t) = \\ln\\left(\\frac{N+1}{\\text{df}(t)+1}\\right) + 1",
          note: "Nêu rõ quy ước $\\ln$ hay $\\log_{10}$ và có làm trơn sklearn hay không trước khi thay số!"
        },
        {
          name: "Phân loại Multinomial Naive Bayes (Laplace)",
          latex: "\\text{Score}(c \\mid d) = P(c) \\prod_{w \\in d \\cap V} \\frac{\\text{count}(w, c) + 1}{N_c + |V|}",
          note: "$N_c$: tổng số token (tính cả lặp) trong các văn bản thuộc lớp $c$; $|V|$: số từ duy nhất trên toàn tập huấn luyện; từ ngoài $V$ (OOV) thì bỏ qua."
        }
      ],
      steps: [
        { step: "Bước 1: Tính TF-IDF", detail: "Đếm $\\text{count}(t, D_i)$ và độ dài $|D_i|$ để tính $\\text{TF}$. Đếm tổng văn bản $N$ và số văn bản chứa $t$ ($\\text{df}(t)$) để tính $\\text{IDF}$. Nhân $\\text{TF} \\times \\text{IDF}$ (nên trình bày rõ công thức đang dùng)." },
        { step: "Bước 2: Xây dựng từ vựng V và Prior P(c)", detail: "Liệt kê tất cả từ duy nhất trong tập train (không tính lặp) để ra $|V|$. Tính $P(\\text{Pos}) = N_{\\text{doc, Pos}}/N_{\\text{doc}}$ và $P(\\text{Neg}) = N_{\\text{doc, Neg}}/N_{\\text{doc}}$." },
        { step: "Bước 3: Đếm tổng token từng lớp và tính mẫu số Laplace", detail: "Tính $N_{\\text{pos}}$ = tổng số từ (tính lặp) trong tất cả câu Positive; tương tự $N_{\\text{neg}}$. Mẫu số Laplace của từng lớp là $N_c + |V|$." },
        { step: "Bước 4: Tính điểm Score(Pos) và Score(Neg) rồi kết luận", detail: "Với từng từ trong câu test (bỏ từ OOV nếu không có trong $V$), tính $P(w \\mid c) = \\frac{\\text{count}(w,c)+1}{N_c + |V|}$, nhân cùng $P(c)$. So sánh 2 lớp và kết luận." },
        { step: "Bước 5: Phân tích câu phủ định & đề xuất tiền xử lý", detail: "Giải thích Naive Bayes theo mô hình Bag-of-Words coi các từ độc lập nên không nhận biết phủ định đảo nghĩa (và `not` thường là OOV hoặc bị xóa như stopword). Đề xuất: giữ `not`, gắn tiền tố `NOT_` (`not_great`), dùng bigram (`not great`) hoặc mô hình ngữ cảnh." }
      ],
      presentationTemplate: "1. **TF-IDF**: Nêu công thức TF & IDF đang dùng $\\rightarrow$ thay $\\text{count}, |D_1|, N, \\text{df}$ $\\rightarrow$ kết quả (có thể mở ngoặc ghi thêm giá trị theo công thức chuẩn/làm trơn).\n2. **Naive Bayes**: Liệt kê $V$ và $|V|$ $\\rightarrow$ tính $P(\\text{Pos}), P(\\text{Neg})$ $\\rightarrow$ tính $N_{\\text{pos}}, N_{\\text{neg}}$ $\\rightarrow$ tính từng $P(w \\mid c)$ cho 2 lớp $\\rightarrow$ tính $\\text{Score}(\\text{Pos})$ vs $\\text{Score}(\\text{Neg})$ $\\rightarrow$ kết luận nhãn.\n3. **Phủ định**: Khẳng định **Có xu hướng sai** $\\rightarrow$ phân tích 2 nguyên nhân (độc lập BoW + OOV/stopword) $\\rightarrow$ đề xuất ít nhất 2 kỹ thuật cụ thể (`NOT_` tagging, Bigram).",
      workedExamples: [
        {
          title: "Ví dụ nhanh về xử lý từ OOV & phủ định",
          problem: "Nếu tập train chỉ có $V=\\{\\text{good, movie, bad, boring}\\}$ với $N_{\\text{pos}}=4, N_{\\text{neg}}=4$, xét câu test `not good movie`.",
          solutionSteps: [
            "Từ `not` không có trong $V$ nên Naive Bayes thuần sẽ **bỏ qua** `not`, biến câu thành `good movie` $\\Rightarrow$ dự đoán sai thành **Positive**!",
            "Áp dụng **Negation tagging**: chuyển các từ đứng sau `not` thành `NOT_good`, `NOT_movie` (khi tập train cũng được tiền xử lý đồng bộ), mô hình học được $P(\\text{NOT\\_good} \\mid \\text{Neg})$ cao và phân loại đúng."
          ],
          finalAnswer: "Naive Bayes thuần bỏ qua/độc lập hóa `not` dẫn tới phân loại sai; tiền xử lý `NOT_` hoặc Bigram (`not good`) khắc phục hiệu quả."
        }
      ],
      mnemonics: [
        "**Mẫu số Laplace Naive Bayes = Tổng số từ CỦA RIÊNG LỚP ĐÓ ($N_c$) + Kích thước từ vựng TOÀN TẬP TRAIN ($|V|$)**.",
        "Gặp từ trong câu test không có ở train $\\rightarrow$ **bỏ qua** (không tính vào tích, không cộng vào $|V|$)."
      ],
      commonTraps: [
        "Nhầm $|V|$ thành tổng số token lặp (đếm trùng từ *quality* 3 lần thay vì chỉ đếm 1 lần trong $V$).",
        "Đếm nhầm $N_c$ thành số *văn bản* thay vì tổng số *từ* trong lớp $c$.",
        "Quên nhân xác suất tiên nghiệm $P(c)$ (nếu hai lớp mất cân bằng số câu thì sẽ ra kết quả sai)."
      ]
    },
    {
      id: "ex4",
      tag: "Dạng 4",
      difficulty: "Trọng tâm thi",
      title: "CFG (Vẽ cây & Nhập nhằng), Chuyển đổi CNF, Bảng CKY & PCFG",
      relatedChapter: "Tuần 4 — Phân tích cú pháp",
      recognition: "Đề cho một văn phạm CFG có luật sinh, yêu cầu 4 kỹ năng liên hoàn: (a) vẽ cây cú pháp & chỉ ra nhập nhằng (thường là PP-attachment), (b) chuyển văn phạm con sang dạng **CNF** đủ các bước, (c) điền bảng **CKY** ($3\\times 3$ hoặc $4\\times 4$), và (d) so sánh xác suất **PCFG** giữa 2 cây.",
      coreFormulas: [
        {
          name: "Điều kiện dạng chuẩn Chomsky (CNF)",
          latex: "A \\to B\\;C \\quad (B, C \\in N \\setminus \\{S_0\\}) \\qquad \\text{hoặc} \\qquad A \\to a \\quad (a \\in T)",
          note: "Ngoại lệ duy nhất: $S_0 \\to \\varepsilon$ nếu ngôn ngữ chứa xâu rỗng."
        },
        {
          name: "Điền ô CKY tổng quát (Span từ i đến j)",
          latex: "\\text{table}[i, j] = \\bigcup_{k=i}^{j-1} \\Big\\{ A \\;\\Big|\\; (A \\to B\\;C) \\in R,\\; B \\in \\text{table}[i, k],\\; C \\in \\text{table}[k+1, j] \\Big\\}",
          note: "Đường chéo $[i, i]$ chứa preterminals sinh $w_i$ (và đóng theo luật đơn vị nếu đề cho văn phạm rút gọn còn luật đơn vị như `NP -> N`). Câu hợp lệ khi $S \\in \\text{table}[1, n]$."
        },
        {
          name: "Xác suất cây PCFG",
          latex: "P(T) = \\prod_{r \\in T} P(r)",
          note: "Khi so sánh 2 cây chỉ khác nhau ở cách gắn `PP`, các luật giống nhau tạo thành hằng số dương chung $C$ $\\rightarrow$ chỉ cần so sánh tích các luật khác nhau!"
        }
      ],
      steps: [
        { step: "Bước 1: Vẽ cây cú pháp & phát hiện nhập nhằng PP-attachment", detail: "Gán POS cho từng từ trước. Kiểm tra cụm giới từ `PP` có thể gắn vào danh từ ngay trước (`NP -> NP PP`) VÀ gắn vào cụm động từ (`VP -> VP PP`) không. Vẽ cả 2 cây và giải thích rõ **2 ý nghĩa khác nhau**." },
        { step: "Bước 2: Chuyển CNF theo đúng 4 bước chuẩn", detail: "(1) Thêm $S_0 \\to S$ nếu $S$ ở vế phải hoặc nullable; (2) Khử $\\varepsilon$-production (tìm biến nullable, thêm tổ hợp bỏ biến đó, chỉ giữ $S_0 \\to \\varepsilon$); (3) Khử unit production $A \\to B$ (chép luật không đơn vị của $B$ lên $A$); (4) Nhị phân hóa luật $\\ge 3$ ký hiệu bằng biến mới $X_1, X_2\\dots$" },
        { step: "Bước 3: Điền bảng CKY theo từng độ dài span l = 1, 2, ..., n", detail: "Điền đường chéo chính $[1,1], [2,2], \\dots, [n,n]$ trước (nhớ áp dụng luật đơn vị nếu đề cho). Sau đó điền các ô độ dài 2 ($[1,2], [2,3]$), rồi độ dài 3 ($[1,3]$) bằng cách thử **tất cả** điểm tách $k$." },
        { step: "Bước 4: Tính xác suất PCFG & chọn cây tối ưu", detail: "Liệt kê rõ các luật dùng trong Cây 1 và Cây 2, chỉ ra phần luật giống nhau (hằng số $C > 0$), nhân xác suất các luật khác nhau của từng cây, so sánh và kết luận parser chọn cây xác suất lớn hơn." }
      ],
      presentationTemplate: "1. **Vẽ cây**: Gán nhãn từ loại $\\rightarrow$ Vẽ Cây 1 (gắn NP) + giải thích nghĩa $\\rightarrow$ Vẽ Cây 2 (gắn VP) + giải thích nghĩa $\\rightarrow$ gọi tên **PP-attachment ambiguity**.\n2. **Chuyển CNF**: Đánh số rõ Bước 1 (Start $S_0$) $\\rightarrow$ Bước 2 (Khử $\\varepsilon$) $\\rightarrow$ Bước 3 (Khử Unit) $\\rightarrow$ Bước 4 (Nhị phân hóa) $\\rightarrow$ đóng khung kết quả cuối.\n3. **Bảng CKY**: Trình bày tính toán từng ô $[i,j]$ theo độ dài 1, 2, 3 $\\rightarrow$ vẽ bảng $3\\times 3$ hoàn chỉnh $\\rightarrow$ kiểm tra $S \\in [1,3]$ và kết luận.\n4. **PCFG**: Viết tích xác suất Cây 1 và Cây 2 $\\rightarrow$ so sánh $\\rightarrow$ kết luận cách hiểu được ưu tiên.",
      workedExamples: [
        {
          title: "Ví dụ nhanh kiểm tra Bảng CKY 3×3",
          problem: "Với $S \\to NP\\;VP$, $VP \\to V\\;NP$, $NP \\to N$, $N \\to \\text{chó} \\mid \\text{xương}$, $V \\to \\text{gặm}$. Xét câu `chó gặm xương`.",
          solutionSteps: [
            "**Độ dài 1**: `[1,1] = {N, NP}` (`chó`); `[2,2] = {V}` (`gặm`); `[3,3] = {N, NP}` (`xương`).",
            "**Độ dài 2**: `[1,2]` ghép `{N, NP} + {V}` $\\rightarrow \\emptyset$; `[2,3]` ghép `{V} + {N, NP}` $\\rightarrow \\{VP\\}$ (luật `VP -> V NP`).",
            "**Độ dài 3**: `[1,3]` thử tách $k=1$: `[1,1]+[2,3] = {N,NP}+{VP}` $\\rightarrow \\{S\\}$ (luật `S -> NP VP`); tách $k=2$: `[1,2]+[3,3]` = $\\emptyset + \\{N, NP\\} \\rightarrow \\emptyset$."
          ],
          finalAnswer: "Ô $[1,3] = \\{S\\}$ chứa ký hiệu khởi đầu $S$ $\\Rightarrow$ câu đúng ngữ pháp."
        }
      ],
      mnemonics: [
        "Thứ tự chuyển CNF: **S — E — U — B** (**S**tart $S_0$ $\\rightarrow$ **E**psilon $\\rightarrow$ **U**nit $\\rightarrow$ **B**inarize).",
        "CKY điền từ **đường chéo chính lên góc trên phải** $[1, n]$ (span ngắn trước, span dài sau)."
      ],
      commonTraps: [
        "Chuyển CNF quên tạo luật mới khi khử $VP \\to \\varepsilon$ (quên thêm $S \\to NP$ từ $S \\to NP\\;VP$, hoặc giữ nhầm $S \\to \\varepsilon$ thay vì đẩy lên $S_0 \\to \\varepsilon$).",
        "Điền CKY quên xét luật đơn vị `NP -> N` ngay trên đường chéo nên không ghép được `VP -> V NP` ở bước sau!",
        "Trong PCFG so sánh 2 cây nhưng quên nhân `VP -> V NP` ở cây VP-attachment (vì `VP -> VP PP` vẫn phải triển khai `VP -> V NP`!)."
      ]
    },
    {
      id: "ex5",
      tag: "Dạng 5",
      difficulty: "Cơ bản",
      title: "Ma trận đồng xuất hiện, Cosine Similarity & Tương tự hóa vector (Word Analogy)",
      relatedChapter: "Tuần 7 — Ngữ nghĩa từ vựng",
      recognition: "Đề cho bảng ma trận đồng xuất hiện (*co-occurrence matrix*) của vài từ với các từ ngữ cảnh, yêu cầu tính **Cosine Similarity**, so sánh độ gần ngữ nghĩa, phân tích hiện tượng **đa nghĩa (polysemy)** & hạn chế của Word2Vec, và tính **Word Analogy** dạng $A_1 : A_2 :: B_1 : B_2$.",
      coreFormulas: [
        {
          name: "Độ tương đồng Cosine (Cosine Similarity)",
          latex: "\\cos(\\vec{u}, \\vec{v}) = \\frac{\\sum_{i=1}^d u_i v_i}{\\sqrt{\\sum_{i=1}^d u_i^2} \\cdot \\sqrt{\\sum_{i=1}^d v_i^2}}",
          note: "Với vector tần suất không âm, $\\cos \\in [0, 1]$; càng gần $1$ thì hai từ càng gần nhau về ngữ cảnh và ngữ nghĩa."
        },
        {
          name: "Công thức tương tự hóa vector (Word Analogy)",
          latex: "\\text{Nếu } A_1 : A_2 :: B_1 : B_2 \\quad \\Longrightarrow \\quad \\vec{v}(B_2) \\approx \\vec{v}(A_2) - \\vec{v}(A_1) + \\vec{v}(B_1)",
          note: "Ví dụ: Thủ đô $A_1$ : Quốc gia $A_2$ :: Thủ đô $B_1$ : Quốc gia $B_2$ $\\Rightarrow$ $\\vec{v}(\\text{Quốc gia}_2) = \\vec{v}(\\text{Quốc gia}_1) - \\vec{v}(\\text{Thủ đô}_1) + \\vec{v}(\\text{Thủ đô}_2)$."
        }
      ],
      steps: [
        { step: "Bước 1: Trích vector hàng từ ma trận", detail: "Ghi rõ từng tọa độ của vector $\\vec{u}$ và $\\vec{v}$ đúng theo thứ tự cột của bảng đề bài." },
        { step: "Bước 2: Tính tích vô hướng và độ dài (Chuẩn L2)", detail: "Tính $\\vec{u} \\cdot \\vec{v} = \\sum u_i v_i$, $\\|\\vec{u}\\| = \\sqrt{\\sum u_i^2}$ và $\\|\\vec{v}\\| = \\sqrt{\\sum v_i^2}$. Giữ dạng căn $\\sqrt{\\dots}$ trước khi bấm máy." },
        { step: "Bước 3: Tính Cosine và nhận xét ngữ nghĩa", detail: "Chia tích vô hướng cho tích hai độ dài (làm tròn 3–4 chữ số). Giải thích vì sao 2 từ có cosine cao hơn bằng cách chỉ rõ các cột ngữ cảnh chung có tần suất cao." },
        { step: "Bước 4: Phân tích Polysemy & Tính Word Analogy", detail: "Khẳng định hiện tượng đa nghĩa (**Polysemy**), Word2Vec chỉ gán **1 vector tĩnh duy nhất** nên trộn nghĩa. Với Analogy, kiểm tra đúng chiều quan hệ ($A_2 - A_1 + B_1$) rồi cộng/trừ cẩn thận từng tọa độ (đặc biệt chú ý dấu trừ số âm `-( -0.5 ) = +0.5`!)." }
      ],
      presentationTemplate: "1. Ghi rõ vector hàng: $\\vec{u} = [\\dots]$, $\\vec{v} = [\\dots]$.\n2. Tính 3 giá trị: $\\vec{u}\\cdot\\vec{v}$, $\\|\\vec{u}\\|$, $\\|\\vec{v}\\|$ $\\rightarrow$ thay vào công thức $\\cos(\\vec{u}, \\vec{v})$.\n3. Nhận xét so sánh và chỉ đích danh các cột ngữ cảnh tạo nên sự tương đồng/khác biệt.\n4. Analogy: Viết quan hệ tỷ lệ $A_1 : A_2 :: B_1 : B_2$ $\\rightarrow$ công thức $\\vec{v}(B_2) = \\vec{v}(A_2) - \\vec{v}(A_1) + \\vec{v}(B_1)$ $\\rightarrow$ tính từng chiều $x, y, z$ $\\rightarrow$ kết luận.",
      workedExamples: [
        {
          title: "Ví dụ nhanh kiểm tra Analogy King - Man + Woman",
          problem: "Cho $\\vec{v}(\\text{king})=[1.0, 0.8]$, $\\vec{v}(\\text{man})=[0.2, 0.9]$, $\\vec{v}(\\text{woman})=[0.2, -0.7]$. Ước tính $\\vec{v}(\\text{queen})$.",
          solutionSteps: [
            "Quan hệ: `man : king :: woman : queen` $\\Rightarrow \\vec{v}(\\text{queen}) = \\vec{v}(\\text{king}) - \\vec{v}(\\text{man}) + \\vec{v}(\\text{woman})$.",
            "Chiều 1: $1.0 - 0.2 + 0.2 = 1.0$. Chiều 2: $0.8 - 0.9 + (-0.7) = -0.8$."
          ],
          finalAnswer: "$\\vec{v}(\\text{queen}) = [1.0, -0.8]$."
        }
      ],
      mnemonics: [
        "Analogy: **Cái cần tìm cùng vế với cái cùng loại** — tìm *Quốc gia* thì lấy *Quốc gia cũ* $-$ *Thủ đô cũ* $+$ *Thủ đô mới*!"
      ],
      commonTraps: [
        "Đảo ngược dấu công thức Analogy thành $V(\\text{Hà Nội}) - V(\\text{Việt Nam}) + V(\\text{Tokyo})$ (sai hẳn chiều quan hệ!).",
        "Tính nhầm dấu trừ số âm: $-0.3 - (-0.5) + 1.1 = +1.3$ (hay tính nhầm thành $0.3$).",
        "Quên lấy căn bậc hai khi tính chuẩn $\\|\\vec{u}\\|$ ở mẫu số Cosine."
      ]
    },
    {
      id: "ex6",
      tag: "Dạng 6",
      difficulty: "Cơ bản",
      title: "Gán nhãn NER theo lược đồ BIO & Tính Micro / Macro Precision, Recall, F1",
      relatedChapter: "Tuần 8 — Trích xuất thông tin & NER",
      recognition: "Đề cho một câu tiếng Việt chứa tên người, tổ chức, địa danh, ngày tháng yêu cầu gán bảng **token–nhãn BIO**, kèm một bảng kết quả `Gold / Dự đoán / Đúng` theo từng loại thực thể yêu cầu tính **Micro-average P/R/F1** và chỉ ra loại thực thể có **F1 thấp nhất**.",
      coreFormulas: [
        {
          name: "Precision, Recall, F1 cho từng lớp & Micro-average",
          latex: "P_c = \\frac{\\text{Correct}_c}{\\text{Pred}_c}, \\quad R_c = \\frac{\\text{Correct}_c}{\\text{Gold}_c}, \\quad F_{1,c} = \\frac{2 P_c R_c}{P_c + R_c} = \\frac{2\\cdot \\text{Correct}_c}{\\text{Pred}_c + \\text{Gold}_c}",
          note: "Micro-average: thay $\\text{Correct}_c, \\text{Pred}_c, \\text{Gold}_c$ bằng tổng của tất cả các lớp $\\sum \\text{Correct}, \\sum \\text{Pred}, \\sum \\text{Gold}$!"
        },
        {
          name: "Macro-average (nếu đề hỏi thêm)",
          latex: "P_{\\text{macro}} = \\frac{1}{K}\\sum_{c=1}^{K} P_c, \\qquad R_{\\text{macro}} = \\frac{1}{K}\\sum_{c=1}^{K} R_c, \\qquad F_{1,\\text{macro}} = \\frac{1}{K}\\sum_{c=1}^{K} F_{1,c}",
          note: "Trung bình cộng đồng đều trên $K$ loại thực thể."
        }
      ],
      steps: [
        { step: "Bước 1: Khoanh vùng các thực thể và ranh giới chính xác", detail: "Đọc kỹ toàn bộ câu, xác định đủ 4 loại `PER`, `ORG`, `LOC`, `DATE`. Loại bỏ các từ chức danh/tiền tố không thuộc thực thể (`đồng chí`, `ông`, `bà`, `chức`, `Bộ trưởng`, `tại`, `nhiệm kỳ`)." },
        { step: "Bước 2: Tách token và gán B- / I- / O thành bảng", detail: "Token đầu tiên của mỗi thực thể mang `B-<LOẠI>`, các token tiếp theo trong cùng thực thể mang `I-<LOẠI>`, dấu câu và từ thường mang `O`." },
        { step: "Bước 3: Tính Micro-average P, R, F1", detail: "Cộng tổng `Gold`, tổng `Dự đoán`, tổng `Đúng`. Tính $P_{\\text{micro}} = \\frac{\\sum \\text{Đúng}}{\\sum \\text{Dự đoán}}$, $R_{\\text{micro}} = \\frac{\\sum \\text{Đúng}}{\\sum \\text{Gold}}$ và $F_{1,\\text{micro}} = \\frac{2\\sum \\text{Đúng}}{\\sum \\text{Dự đoán} + \\sum \\text{Gold}}$." },
        { step: "Bước 4: Tính F1 riêng từng loại & Giải thích loại thấp nhất", detail: "Tính $P, R, F_1$ cho từng hàng `PER`, `ORG`, `LOC`, lập bảng so sánh, chọn loại có $F_1$ nhỏ nhất (thường là `ORG`) và nêu lý do thực tế (tên tổ chức dài, chứa nhiều từ chung, dễ lỗi ranh giới bị phạt kép FP+FN)." }
      ],
      presentationTemplate: "1. **Liệt kê các cụm thực thể phát hiện được** (tên cụm $\\rightarrow$ loại).\n2. **Bảng Token — Nhãn BIO** đầy đủ từng từ & dấu câu + ghi chú ngắn về chức vụ (`Bộ trưởng` $\\rightarrow$ `O`).\n3. **Tính Micro-average**: Tổng Gold, Tổng Dự đoán, Tổng Đúng $\\rightarrow P_{\\text{micro}}, R_{\\text{micro}}, F_{1,\\text{micro}}$.\n4. **Bảng $P, R, F_1$ từng loại thực thể** $\\rightarrow$ kết luận loại thấp nhất & phân tích nguyên nhân.",
      workedExamples: [
        {
          title: "Ví dụ nhanh kiểm tra ranh giới BIO",
          problem: "Gán nhãn BIO cho câu: `Giáo sư Ngô Bảo Châu làm việc tại Viện Nghiên cứu Cao cấp về Toán.`",
          solutionSteps: [
            "Xác định thực thể: `Ngô Bảo Châu` (`PER`), `Viện Nghiên cứu Cao cấp về Toán` (`ORG`). Chức danh `Giáo sư` gán `O`.",
            "Chuỗi nhãn: `Giáo/O sư/O Ngô/B-PER Bảo/I-PER Châu/I-PER làm/O việc/O tại/O Viện/B-ORG Nghiên/I-ORG cứu/I-ORG Cao/I-ORG cấp/I-ORG về/I-ORG Toán/I-ORG ./O`."
          ],
          finalAnswer: "Chức danh *Giáo sư* là `O`, chỉ gán `B-PER/I-PER` cho tên người và `B-ORG/I-ORG` cho trọn vẹn tên tổ chức."
        }
      ],
      mnemonics: [
        "**Precision chia cho Predicted (cùng chữ P!), Recall chia cho Real/Gold (cùng chữ R!)**.",
        "Công thức rút gọn siêu nhanh cho $F_1$: $F_1 = \\frac{2 \\times \\text{Correct}}{\\text{Predicted} + \\text{Gold}}$ (tránh sai số làm tròn khi tính qua $P$ và $R$!)."
      ],
      commonTraps: [
        "Gán nhầm chức vụ (`Bộ trưởng`, `đồng chí`, `Giám đốc`) vào nhãn `PER` hoặc `ORG`.",
        "Dùng `I-` cho token bắt đầu thực thể, hoặc quên gán nhãn cho dấu phẩy `,` và dấu chấm `.` (phải gán `O`).",
        "Tính nhầm Micro-average thành Macro-average (lấy trung bình cộng 3 lớp thay vì cộng tổng rồi mới chia)."
      ]
    },
    {
      id: "ex7",
      tag: "Dạng 7",
      difficulty: "Cơ bản",
      title: "Đánh giá Hỏi đáp (QA): Exact Match (EM) & Token-level F1 (Max trên nhiều Ref)",
      relatedChapter: "Tuần 9 — Hệ thống Hỏi đáp & RAG",
      recognition: "Đề cho một đoạn văn, câu hỏi, câu trả lời dự đoán (`Pred`) của hệ thống và nhiều đáp án mẫu (`Ref 1`, `Ref 2`, `Ref 3`), yêu cầu tính **Exact Match (EM)** và **Token-level F1** (lấy max trên các đáp án mẫu).",
      coreFormulas: [
        {
          name: "Exact Match (EM)",
          latex: "\\text{EM} = \\max_{i} \\mathbb{I}\\big(\\text{norm}(\\text{Pred}) = \\text{norm}(\\text{Ref}_i)\\big) \\in \\{0, 1\\}",
          note: "Bằng 1 nếu trùng hoàn toàn với ÍT NHẤT 1 đáp án mẫu sau chuẩn hóa; ngược lại bằng 0."
        },
        {
          name: "Token-level Precision, Recall và F1",
          latex: "P_i = \\frac{\\text{Common}_i}{|\\text{Pred}|}, \\qquad R_i = \\frac{\\text{Common}_i}{|\\text{Ref}_i|}, \\qquad F_{1,i} = \\frac{2 P_i R_i}{P_i + R_i} = \\frac{2 \\cdot \\text{Common}_i}{|\\text{Pred}| + |\\text{Ref}_i|}",
          note: "Kết quả cuối: $F_1 = \\max_i F_{1,i}$. Lưu ý: nếu token xuất hiện lặp lại, `Common` đếm theo giao multiset $\\sum_w \\min(c_{\\text{Pred}}(w), c_{\\text{Ref}}(w))$."
        }
      ],
      steps: [
        { step: "Bước 1: Chuẩn hóa và tách token", detail: "Chuyển về chữ thường, loại bỏ dấu câu thừa (nếu có), tách thành danh sách token theo khoảng trắng cho `Pred` và từng `Ref i`. Ghi rõ độ dài $|\\text{Pred}|$ và $|\\text{Ref}_i|$." },
        { step: "Bước 2: Tính Exact Match (EM)", detail: "Đối chiếu chuỗi `Pred` với từng `Ref i` trong bảng. Chỉ cần khớp hoàn toàn với 1 mẫu $\\Rightarrow \\text{EM} = 1$; không khớp mẫu nào $\\Rightarrow \\text{EM} = 0$." },
        { step: "Bước 3: Tính P, R, F1 với từng đáp án mẫu Ref i", detail: "Với mỗi `Ref i`, liệt kê tập token chung (`Common`), tính $P_i = \\text{Common}/|\\text{Pred}|$, $R_i = \\text{Common}/|\\text{Ref}_i|$, và $F_{1,i} = \\frac{2 P_i R_i}{P_i + R_i}$." },
        { step: "Bước 4: Lấy Max và kết luận", detail: "Tính $F_1 = \\max(F_{1,1}, F_{1,2}, F_{1,3})$ và kết luận rõ cả hai chỉ số `EM` và `F1`." }
      ],
      presentationTemplate: "1. **Tách token**: Ghi mảng token và độ dài của `Pred` và từng `Ref i`.\n2. **Exact Match (EM)**: Lập bảng so sánh khớp hoàn toàn với từng Ref $\\rightarrow$ kết luận $\\text{EM} \\in \\{0, 1\\}$.\n3. **Token-level F1 từng Ref**: Lần lượt tính `Common`, $P$, $R$, $F_1$ cho Ref 1, Ref 2, Ref 3.\n4. **Kết luận**: $F_1 = \\max(F_{1,1}, F_{1,2}, F_{1,3}) = \\dots$; tóm tắt cặp `(EM, F1)`.",
      workedExamples: [
        {
          title: "Ví dụ trường hợp EM = 0 nhưng F1 > 0",
          problem: "Pred: `Hà Nội Việt Nam` (4 token). Ref 1: `Hà Nội` (2 token); Ref 2: `thủ đô Hà Nội` (4 token).",
          solutionSteps: [
            "**EM**: Không trùng hoàn toàn Ref 1 hay Ref 2 $\\Rightarrow \\text{EM} = 0$.",
            "**Ref 1 (`[hà, nội]`)**: Common $= 2$ (`hà, nội`), $P = 2/4 = 0.5$, $R = 2/2 = 1.0 \\Rightarrow F_{1,1} = \\frac{2\\times 0.5\\times 1}{1.5} = \\frac{2}{3} \\approx 0.6667$.",
            "**Ref 2 (`[thủ, đô, hà, nội]`)**: Common $= 2$, $P = 2/4 = 0.5$, $R = 2/4 = 0.5 \\Rightarrow F_{1,2} = 0.5$.",
            "**Lấy max**: $F_1 = \\max(0.6667, 0.5) = 0.6667$."
          ],
          finalAnswer: "$\\text{EM} = 0$, $F_1 = \\frac{2}{3} \\approx 0.6667$ (minh họa rõ F1 mềm hơn EM khi hệ thống trả lời hơi thừa từ)."
        }
      ],
      mnemonics: [
        "**EM = All-or-nothing (0 hoặc 1)**; **Token-F1 = điểm từng phần** — nhớ luôn lấy **MAX** chứ KHÔNG lấy trung bình trên các Ref!"
      ],
      commonTraps: [
        "Lấy trung bình cộng của 3 giá trị $F_1$ thay vì lấy $\\max$ theo chuẩn SQuAD.",
        "Nhầm tử/mẫu giữa Precision (chia cho $|\\text{Pred}|$) và Recall (chia cho $|\\text{Ref}|$).",
        "Đếm sai số token tiếng Việt (đếm nhầm từ ghép thành 1 token thay vì tách theo khoảng trắng: `được thành lập năm 1997` gồm **5 token**, không phải 3)."
      ]
    }
  ],
  cheatSheet: {
    formulaGroups: [
      {
        groupTitle: "1. Mô hình ngôn ngữ N-gram, Làm trơn & Perplexity (Tuần 2)",
        items: [
          {
            name: "Bigram & Trigram MLE",
            latex: "P(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}, \\qquad P(w_i \\mid w_{i-2}, w_{i-1}) = \\frac{C(w_{i-2}, w_{i-1}, w_i)}{C(w_{i-2}, w_{i-1})}",
            whenToUse: "Ước lượng xác suất chuỗi từ khi chưa làm trơn.",
            quickTip: "Unigram = Markov bậc 0; Bigram = bậc 1; Trigram = bậc 2."
          },
          {
            name: "Laplace Smoothing (Add-1)",
            latex: "P_{\\text{Lap}}(w) = \\frac{C(w) + 1}{N + |V|}, \\qquad P_{\\text{Lap}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}",
            whenToUse: "Khắc phục Zero-probability problem khi gặp n-gram tần suất 0.",
            quickTip: "Tử $+1$, mẫu $+|V|$. Không đếm `<s>` vào $V$ hay $N$; CÓ đếm `</s>` nếu `</s>` thuộc $V$."
          },
          {
            name: "Perplexity (PP) & Log-probability",
            latex: "PP(W) = P(W)^{-\\frac{1}{N}} = \\sqrt[N]{\\frac{1}{P(W)}}, \\qquad \\log P(W) = \\sum_{i=1}^N \\log P(w_i \\mid w_{i-1})",
            whenToUse: "Đánh giá nội tại (Intrinsic) mô hình ngôn ngữ; dùng log tránh underflow.",
            quickTip: "Xác suất càng CAO $\\iff$ Perplexity càng THẤP $\\iff$ mô hình càng TỐT."
          }
        ]
      },
      {
        groupTitle: "2. HMM & Thuật toán Viterbi (Tuần 3)",
        items: [
          {
            name: "Ma trận chuyển A & Ma trận phát xạ B",
            latex: "A_{ij} = P(t_j \\mid t_i) = \\frac{C(t_i, t_j)}{C(t_i)}, \\qquad B_j(w) = P(w \\mid t_j) = \\frac{C(t_j, w)}{C(t_j)}",
            whenToUse: "Huấn luyện HMM từ corpus đã gán nhãn POS.",
            quickTip: "A = nhãn nối nhãn (Transition); B = nhãn bắn ra từ (Emission). Tổng mỗi hàng $= 1$."
          },
          {
            name: "Quy hoạch động Viterbi & Backpointer",
            latex: "v_t(j) = \\max_i \\big[ v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t) \\big], \\qquad bp_t(j) = \\arg\\max_i \\big[ v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t) \\big]",
            whenToUse: "Tìm chuỗi nhãn POS tối ưu trong $O(T \\cdot |Q|^2)$.",
            quickTip: "Khởi tạo $v_1(j) = A_{\\langle s\\rangle, j} B_j(o_1)$; kết thúc nhân thêm $A_{i, \\langle /s\\rangle}$. Bỏ `bp` vẫn ra xác suất max nhưng mất chuỗi nhãn!"
          }
        ]
      },
      {
        groupTitle: "3. Phân tích cú pháp CFG, CNF, CKY & PCFG (Tuần 4)",
        items: [
          {
            name: "Dạng chuẩn Chomsky (CNF) & Bảng CKY",
            latex: "A \\to B\\;C \\quad \\text{hoặc} \\quad A \\to a; \\qquad O(n^3 |G|), \\quad \\text{Hợp lệ} \\iff S \\in \\text{table}[1, n]",
            whenToUse: "Chuyển CFG sang CNF (S-E-U-B) rồi chạy CKY bottom-up.",
            quickTip: "CFG đủ 5 thành phần $(T, N, P, S, R)$ trong đó $P \\subset N$ là preterminals."
          },
          {
            name: "Xác suất cây cú pháp PCFG",
            latex: "P(T, S) = \\prod_{r \\in T} P(r), \\qquad \\hat{T} = \\arg\\max_T P(T, S)",
            whenToUse: "Khử nhập nhằng PP-attachment khi câu có 2 cây hợp lệ.",
            quickTip: "Các luật chung triệt tiêu $\\rightarrow$ chỉ cần so sánh tích các luật khác nhau giữa 2 cây."
          }
        ]
      },
      {
        groupTitle: "4. TF-IDF, Naive Bayes, Logistic Regression & F-measure (Tuần 5)",
        items: [
          {
            name: "TF-IDF (Slide & Sklearn Smooth)",
            latex: "\\text{TF}(t,d)=\\frac{\\text{count}(t,d)}{|d|}, \\quad \\text{IDF}(t)=\\ln\\frac{N}{\\text{df}(t)} \\;\\big|\\; \\text{IDF}_{\\text{sm}}(t)=\\ln\\frac{N+1}{\\text{df}(t)+1}+1",
            whenToUse: "Trích xuất đặc trưng văn bản, giảm trọng số từ quá phổ biến.",
            quickTip: "Luôn viết rõ công thức IDF đang chọn trong bài thi."
          },
          {
            name: "Multinomial Naive Bayes (Laplace)",
            latex: "\\hat{c} = \\arg\\max_c P(c) \\prod_{w \\in d \\cap V} \\frac{\\text{count}(w, c) + 1}{N_c + |V|}",
            whenToUse: "Phân loại quan điểm Positive/Negative trên tập nhỏ.",
            quickTip: "Mẫu = tổng từ của lớp $c$ ($N_c$) + số từ duy nhất toàn train ($|V|$). Từ OOV thì bỏ qua."
          },
          {
            name: "Precision, Recall, F-beta & Micro/Macro",
            latex: "P = \\frac{TP}{TP+FP}, \\quad R = \\frac{TP}{TP+FN}, \\quad F_{\\beta} = \\frac{(\\beta^2+1)PR}{\\beta^2 P + R}, \\quad F_{1,\\text{micro}} = \\frac{2\\sum TP}{\\sum \\text{Pred} + \\sum \\text{Gold}}",
            whenToUse: "Đánh giá phân loại quan điểm, NER (Strict) và Trích xuất quan hệ.",
            quickTip: "$\\beta > 1$ ưu tiên Recall; $\\beta < 1$ ưu tiên Precision; $\\beta = 1$ là $F_1$."
          }
        ]
      },
      {
        groupTitle: "5. Học sâu: LSTM & Transformer Scaled Self-Attention (Tuần 6)",
        items: [
          {
            name: "LSTM Cell & Hidden State",
            latex: "c^{(t)} = f^{(t)} \\odot c^{(t-1)} + i^{(t)} \\odot \\tilde{c}^{(t)}, \\qquad h^{(t)} = o^{(t)} \\odot \\tanh(c^{(t)})",
            whenToUse: "Xử lý chuỗi dài khắc phục Vanishing Gradient của RNN thuần.",
            quickTip: "3 cổng sigmoid: Forget ($f$), Input ($i$), Output ($o$); cell state cộng tuyến tính."
          },
          {
            name: "Scaled Dot-Product Self-Attention",
            latex: "\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{Q K^\\top}{\\sqrt{d_k}}\\right) V",
            whenToUse: "Cốt lõi kiến trúc Transformer (Encoder, Masked Decoder, Cross-Attention).",
            quickTip: "Chia $\\sqrt{d_k}$ để phương sai tích vô hướng bằng $1$; Masked Decoder gán $-\\infty$ cho $j \\ge i$."
          }
        ]
      },
      {
        groupTitle: "6. Ngữ nghĩa vector, Bootstrapping RE & Đánh giá QA (Tuần 7–9)",
        items: [
          {
            name: "Cosine Similarity & Word Analogy",
            latex: "\\cos(\\vec{x}, \\vec{y}) = \\frac{\\vec{x}\\cdot\\vec{y}}{\\|\\vec{x}\\|\\|\\vec{y}\\|}, \\qquad \\vec{v}(B_2) = \\vec{v}(A_2) - \\vec{v}(A_1) + \\vec{v}(B_1)",
            whenToUse: "Đo độ gần ngữ nghĩa trên co-occurrence/embedding & suy luận tương tự hóa từ.",
            quickTip: "Tìm Quốc gia mới = Quốc gia cũ $-$ Thủ đô cũ $+$ Thủ đô mới."
          },
          {
            name: "QA Exact Match (EM) & Token-level F1",
            latex: "P = \\frac{\\text{Common}}{|\\text{Pred}|}, \\quad R = \\frac{\\text{Common}}{|\\text{Ref}|}, \\quad F_1 = \\max_i \\frac{2 \\cdot \\text{Common}_i}{|\\text{Pred}| + |\\text{Ref}_i|}",
            whenToUse: "Đánh giá hệ thống hỏi đáp đọc hiểu (SQuAD) có nhiều đáp án mẫu.",
            quickTip: "Luôn lấy **MAX** trên tất cả các Ref; không lấy trung bình!"
          }
        ]
      }
    ],
    decisionMatrix: {
      title: "Bảng chọn nhanh mô hình & phương pháp NLP theo tình huống",
      headers: ["Tình huống / Bài toán", "Phương pháp / Mô hình tối ưu", "Lý do & Đặc trưng quyết định"],
      rows: [
        ["Ước lượng xác suất câu nhanh, ít tài nguyên", "N-gram + Smoothing (Laplace / Interpolation / Kneser-Ney)", "Giả thuyết Markov giảm mạnh tham số; smoothing xử lý n-gram tần suất 0."],
        ["Gán nhãn chuỗi đơn giản (POS Tagging)", "HMM + Thuật toán Viterbi ($O(T|Q|^2)$)", "Sinh chuỗi tối ưu bằng quy hoạch động; cần xử lý OOV bằng `<UNK>`/hình thái."],
        ["Gán nhãn chuỗi cần nhiều đặc trưng chồng lấn (NER)", "CRF / BiLSTM-CRF / BERT", "Mô hình phân biệt $P(y|x)$ tránh giả định độc lập đặc trưng của HMM."],
        ["Phân tích cú pháp câu & khử nhập nhằng PP", "CKY (Bottom-up DP) trên CNF + PCFG", "Tránh lặp vô hạn đệ quy trái của Top-down; PCFG chọn cây xác suất cực đại."],
        ["Phân loại văn bản có nhiều từ phổ biến / Tìm từ đặc trưng", "TF-IDF (+ Logistic Regression / SVM)", "Giảm trọng số từ phổ biến (IDF thấp), nổi bật từ khóa đặc trưng hơn Count BoW."],
        ["Phân loại cảm xúc gặp câu phủ định (`not great`)", "Negation tagging (`NOT_`) / Bigram / BERT", "Naive Bayes BoW độc lập các từ nên dễ phân loại sai câu phủ định."],
        ["Xử lý từ đa nghĩa & nhập nhằng ngữ cảnh (`bank`, `peak`, `đá`)", "BERT (Contextual Embedding)", "Self-Attention 2 chiều tạo vector động theo câu; vượt trội Word2Vec tĩnh."],
        ["Tìm kiếm tài liệu vs Rút trích bộ ba có cấu trúc", "IR (Bi-Encoder + Cross-Encoder) vs IE (NER + RE)", "IR trả về danh sách tài liệu; IE trả về bảng/CSDL có cấu trúc."],
        ["Hỏi đáp miền mở & giảm ảo giác (Hallucination) LLM", "Open-Domain QA (Retriever-Reader) / RAG", "Truy hồi tri thức mới từ Vector DB trước khi sinh câu trả lời, có nguồn dẫn."]
      ]
    },
    memoryTricks: [
      {
        title: "So sánh siêu tốc: Word2Vec vs WordNet vs BERT",
        content: "- **WordNet**: Đồ thị tri thức thủ công (Synsets) $\\rightarrow$ dễ giải thích nhưng thiếu từ mới, tốn công cập nhật.\n- **Word2Vec** (CBOW/Skip-gram): **1 từ = 1 vector tĩnh** $\\rightarrow$ nhanh nhưng yếu với từ đa nghĩa (*bank, peak*).\n- **BERT** (Transformer Encoder 2 chiều): **1 từ = nhiều vector theo ngữ cảnh** nhờ Self-Attention $\\rightarrow$ xử lý nhập nhằng cực tốt nhưng nặng tài nguyên."
      },
      {
        title: "So sánh siêu tốc: Constituency vs Dependency & Top-down vs Bottom-up",
        content: "- **Constituency**: Cây **cụm từ** (`NP, VP, PP`) theo CFG. **Dependency**: Cây **quan hệ trực tiếp giữa từ** (`head -> dependent`).\n- **Top-down**: Từ `S` xuống từ $\\rightarrow$ chết vì **đệ quy trái** (`NP -> NP PP`). **Bottom-up**: Từ từ lên `S` $\\rightarrow$ **CKY** kết hợp Bottom-up + Quy hoạch động trên CNF ($O(n^3|G|)$)."
      },
      {
        title: "So sánh siêu tốc: IE vs IR & Intrinsic vs Extrinsic",
        content: "- **IE (Extract)** = rút thông tin có cấu trúc (bảng, bộ ba); **IR (Retrieve)** = trả về danh sách tài liệu.\n- **Intrinsic (Trong)** = đo trực tiếp bằng Perplexity (nhanh, rẻ); **Extrinsic (Ngoài)** = đo qua hiệu quả ứng dụng thật như dịch máy/ASR (chính xác thực tế nhưng tốn công)."
      },
      {
        title: "Mẹo chống bẫy 4 lỗi mất điểm phổ biến nhất phòng thi",
        content: "1. **CFG nhớ 5 thành phần**: $(T, N, P, S, R)$ — đừng quên **$P$ (Preterminals)**!\n2. **Viterbi nhớ `bp`**: Bỏ backpointer vẫn ra xác suất max nhưng không truy vết được chuỗi nhãn.\n3. **NER Strict Evaluation**: Lỗi ranh giới bị **phạt kép (cả FP lẫn FN)**; chức vụ như *Bộ trưởng*, *đồng chí* mang nhãn **`O`**.\n4. **SQuAD / QA nhiều Ref**: EM và F1 đều lấy **MAX** trên các đáp án mẫu, tuyệt đối không chia trung bình."
      }
    ]
  },
  examBank: {
    essayQuestions: [
      {
        id: "eq-lt-1",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 1. NLP là gì? Kể tên 3 ứng dụng phổ biến của NLP trong đời sống hiện nay.",
        keyPointsSummary: [
          "Định nghĩa liên ngành (AI + KHMT + Ngôn ngữ học) giúp máy xử lý, hiểu và sinh ngôn ngữ tự nhiên",
          "Nêu 2 hướng chính: NLU (hiểu) và NLG (sinh)",
          "Kể tên 3 ứng dụng phổ biến kèm ví dụ thực tế (Dịch máy, Chatbot/Trợ lý ảo, Phân tích quan điểm)"
        ],
        answer: "**1. Định nghĩa NLP**\n**NLP (Natural Language Processing — Xử lý ngôn ngữ tự nhiên)** là lĩnh vực liên ngành kết hợp giữa Trí tuệ nhân tạo (AI), Khoa học máy tính và Ngôn ngữ học, nhằm giúp máy tính có khả năng xử lý, phân tích, hiểu và sinh ra ngôn ngữ tự nhiên của con người (dạng văn bản hoặc lời nói).\n\nNLP gồm hai nhánh cốt lõi:\n- **NLU (Natural Language Understanding)**: Giúp máy hiểu, phân tích và rút ra ý nghĩa từ văn bản/lời nói.\n- **NLG (Natural Language Generation)**: Giúp máy tự động tạo ra văn bản tự nhiên (sinh câu trả lời, tóm tắt, dịch thuật).\n\n**2. Ba ứng dụng phổ biến trong đời sống**\n1. **Dịch máy (Machine Translation)**: Tự động dịch văn bản/giọng nói giữa các ngôn ngữ (VD: *Google Translate, DeepL, Microsoft Translator*).\n2. **Chatbot & Trợ lý ảo thông minh**: Giao tiếp, hỗ trợ khách hàng và giải đáp câu hỏi bằng ngôn ngữ tự nhiên (VD: *ChatGPT, Gemini, Siri, Google Assistant*).\n3. **Phân tích quan điểm (Sentiment Analysis)**: Tự động nhận diện cảm xúc tích cực/tiêu cực từ đánh giá sản phẩm trên sàn thương mại điện tử và bình luận mạng xã hội.\n\n*(Ngoài ra còn có: kiểm tra chính tả, tìm kiếm thông tin, nhận dạng giọng nói ASR, tóm tắt văn bản và hệ thống hỏi đáp tự động.)*"
      },
      {
        id: "eq-lt-2",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 2. Tại sao sự nhập nhằng lại là thách thức lớn nhất của NLP? Cho ví dụ về nhập nhằng từ vựng trong tiếng Việt.",
        keyPointsSummary: [
          "Định nghĩa nhập nhằng (1 từ/cụm/câu mang nhiều cách hiểu hợp lệ)",
          "Nguyên nhân khó cho máy (thiếu tri thức nền, phụ thuộc mạnh ngữ cảnh, đa nghĩa & đa cấu trúc cú pháp)",
          "Ví dụ rõ ràng về nhập nhằng từ vựng trong tiếng Việt (VD: từ 'đá', 'câu', 'đường')"
        ],
        answer: "**1. Tại sao sự nhập nhằng (Ambiguity) là thách thức lớn nhất của NLP?**\nNhập nhằng là hiện tượng một từ, cụm từ hoặc câu có thể được hiểu theo **nhiều nghĩa hoặc nhiều cấu trúc hợp lệ khác nhau**. Đây là rào cản lớn nhất vì máy tính xử lý ngôn ngữ theo quy tắc hình thức và xác suất, thiếu tri thức nền về thế giới thực và trực giác ngữ cảnh tự nhiên như con người:\n- **Đa nghĩa & đồng âm ở mức từ**: Một hình thức từ có thể mang nhiều từ loại hoặc nhiều nghĩa khác nhau.\n- **Đa cấu trúc ở mức câu**: Một câu có thể tương ứng với nhiều cây cú pháp khác nhau (ví dụ nhập nhằng gắn cụm giới từ PP-attachment).\n- **Phụ thuộc mạnh vào ngữ cảnh & ngữ dụng**: Cùng một phát ngôn nhưng thay đổi tình huống, sắc thái (như châm biếm) thì ý nghĩa đảo ngược hoàn toàn.\n\n**2. Ví dụ về nhập nhằng từ vựng (Lexical Ambiguity) trong tiếng Việt**\n- **Ví dụ 1 — Từ \"đá\"**:\n  - *\"Anh ấy **đá** bóng.\"* $\\rightarrow$ \"đá\" là **động từ**, chỉ hành động dùng chân sút bóng.\n  - *\"Hòn **đá** rất cứng.\"* $\\rightarrow$ \"đá\" là **danh từ**, chỉ vật thể rắn trong tự nhiên.\n- **Ví dụ 2 — Từ \"câu\"**:\n  - *\"Tôi đi **câu** cá.\"* $\\rightarrow$ \"câu\" là động từ (bắt cá bằng cần).\n  - *\"Đây là một **câu** văn hay.\"* $\\rightarrow$ \"câu\" là danh từ (đơn vị ngôn ngữ)."
      },
      {
        id: "eq-lt-3",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 3. Gán nhãn từ loại (POS Tagging) là gì? Tại sao cần gán nhãn từ loại? Nêu ít nhất 01 ứng dụng thực tế của POS Tagging.",
        keyPointsSummary: [
          "Định nghĩa POS Tagging (Input: văn bản đã tách từ + tập nhãn; Output: chuỗi nhãn từ loại) & bản chất khử nhập nhằng",
          "Lý do cần POS Tagging (bước tiền xử lý cho nhiều tác vụ, khử nhập nhằng từ loại, dễ đánh giá)",
          "Ít nhất 1 ứng dụng thực tế (Text-to-Speech, Parsing, IE/NER, Lemmatization)"
        ],
        answer: "**1. Định nghĩa POS Tagging**\n**Gán nhãn từ loại (Part-of-Speech Tagging)** là bài toán gán cho mỗi từ trong câu một nhãn từ loại phù hợp (danh từ, động từ, tính từ, trạng từ, đại từ, giới từ...). Đây thực chất là bài toán **khử nhập nhằng từ loại** vì một từ có thể thuộc nhiều từ loại tùy ngữ cảnh.\n- **Đầu vào**: Đoạn văn bản đã tách từ và một tập nhãn (tagset).\n- **Đầu ra**: Chuỗi nhãn từ loại tối ưu cho từng từ (VD: `I/Pronoun love/Verb NLP/Noun`).\n\n**2. Tại sao cần gán nhãn từ loại?**\n- **Bước tiền xử lý nền tảng**: Cung cấp thông tin cú pháp sơ cấp cho phân tích cú pháp (Parsing), trích xuất thông tin (NER/IE), dịch máy, hỏi đáp và đưa từ về nguyên thể (Lemmatization).\n- **Khử nhập nhằng ý nghĩa & cấu trúc**: Giúp phân biệt vai trò của cùng một từ trong câu (VD: *\"cuộc **chiến**\"* — danh từ vs *\"**chiến** đấu\"* — động từ).\n- **Cơ sở đánh giá rõ ràng**: Dễ định lượng độ chính xác so với tập nhãn chuẩn.\n\n**3. Ứng dụng thực tế**\n- **Chuyển văn bản thành giọng nói (Text-to-Speech — TTS)**: Hệ thống cần biết từ loại để xác định trọng âm và cách phát âm chính xác (ví dụ trong tiếng Anh: *CONtent* là danh từ nhưng *conTENT* là tính từ; *REcord* là danh từ nhưng *reCORD* là động từ).\n- *(Ngoài ra còn dùng trực tiếp trong nhận dạng tiếng nói, phân tích cú pháp và tìm kiếm thông tin.)*"
      },
      {
        id: "eq-lt-4",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 4. Mô hình Markov ẩn bao gồm những thành phần nào khi áp dụng cho bài toán POS tagging? Mô tả ý nghĩa của từng thành phần.",
        keyPointsSummary: [
          "Liên kết POS Tagging: Chuỗi quan sát = các từ; Chuỗi trạng thái ẩn = các nhãn POS",
          "Đủ 5 thành phần: Tập trạng thái ẩn Q, Tập quan sát O, Xác suất khởi tạo pi, Ma trận chuyển A, Ma trận phát xạ B",
          "Nêu rõ công thức/ý nghĩa của A (transition) và B (emission)"
        ],
        answer: "Khi áp dụng **Mô hình Markov ẩn (HMM)** cho bài toán POS Tagging, chuỗi các **từ trong câu** là **chuỗi quan sát**, còn chuỗi **nhãn từ loại** tương ứng là **chuỗi trạng thái ẩn**. Mô hình gồm **5 thành phần** chính:\n\n1. **Tập trạng thái ẩn $Q = \\{t_1, t_2, \\dots, t_N\\}$**: Tập các nhãn từ loại (VD: `PRO`, `VERB`, `NOUN`... có thể kèm trạng thái đầu `` `<s>` `` và cuối `` `</s>` ``).\n2. **Tập quan sát $O = \\{w_1, w_2, \\dots, w_T\\}$**: Chuỗi các từ xuất hiện trong câu cần gán nhãn.\n3. **Xác suất khởi tạo $\\pi$ (hoặc $P(t_1 \\mid \\langle s\\rangle)$)**: Xác suất một nhãn từ loại $t_1$ xuất hiện ngay ở đầu câu.\n4. **Ma trận xác suất chuyển trạng thái $A$ (Transition Probabilities)**: $a_{ij} = P(t_j \\mid t_i)$ — xác suất chuyển từ nhãn $t_i$ sang nhãn $t_j$ liền sau nó, phản ánh quy luật cú pháp (VD: sau đại từ thường là động từ).\n5. **Ma trận xác suất phát xạ $B$ (Emission Probabilities)**: $b_j(w_k) = P(w_k \\mid t_j)$ — xác suất trạng thái nhãn $t_j$ sinh ra từ quan sát $w_k$.\n\nMục tiêu của HMM là tìm chuỗi nhãn tối ưu: $\\hat{t}_1^n = \\arg\\max_{t_1^n} \\prod_{i=1}^n P(w_i \\mid t_i) P(t_i \\mid t_{i-1})$."
      },
      {
        id: "eq-lt-5",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 5. Phân biệt các từ lớp mở (open class) với lớp đóng (closed class). Tại sao sự phân chia này quan trọng trong POS tagging?",
        keyPointsSummary: [
          "Định nghĩa & ví dụ từ lớp mở (N, V, Adj, Adv — liên tục thêm từ mới)",
          "Định nghĩa & ví dụ từ lớp đóng (Prep, Pron, Det, Conj — số lượng cố định)",
          "Ý nghĩa trong POS Tagging (dự đoán unknown words thuộc lớp mở; lớp đóng làm mỏ neo ngữ cảnh)"
        ],
        answer: "**1. Phân biệt từ lớp mở và từ lớp đóng**\n| Tiêu chí | Từ lớp mở (Open Class) | Từ lớp đóng (Closed Class) |\n|---|---|---|\n| **Bản chất** | Luôn mở rộng, dễ dàng tiếp nhận từ mới theo xã hội & công nghệ. | Số lượng tương đối cố định, hầu như không sinh thêm từ mới. |\n| **Các từ loại** | Danh từ (Noun), Động từ (Verb), Tính từ (Adj), Trạng từ (Adv). | Giới từ (Prep), Đại từ (Pron), Mạo từ/Hạn định từ (Det), Liên từ (Conj), Trợ động từ. |\n| **Ví dụ** | *smartphone, livestream, TikTok, AI*. | *và, của, trong, the, a, he, she, of*. |\n\n**2. Tại sao sự phân chia này quan trọng trong POS Tagging?**\n- **Xử lý từ chưa biết (Unknown words / OOV)**: Một từ mới chưa xuất hiện trong tập huấn luyện gần như chắc chắn thuộc **lớp mở** (phổ biến nhất là Danh từ riêng/Danh từ thường, Động từ, Tính từ), giúp mô hình thu hẹp không gian dự đoán nhãn.\n- **Làm \"mỏ neo\" ngữ cảnh**: Các từ lớp đóng có tần suất xuất hiện cực cao, ít nhập nhằng và ổn định $\\Rightarrow$ dễ học chính xác xác suất chuyển trạng thái $P(t_i \\mid t_{i-1})$ để hỗ trợ suy luận nhãn cho các từ lớp mở đứng kề bên (VD: sau mạo từ *\"the\"* thường là Danh từ hoặc Tính từ)."
      },
      {
        id: "eq-lt-6",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 6. Tại sao backpointer là cần thiết cho thuật toán Viterbi? Nếu bỏ backpointer đi, thuật toán có thể tính được xác suất cao nhất không?",
        keyPointsSummary: [
          "Vai trò backpointer: lưu trạng thái trước đó (argmax) tạo ra xác suất lớn nhất tại mỗi bước (t, j)",
          "Trả lời thẳng: Bỏ backpointer VẪN tính được giá trị xác suất cao nhất",
          "Nhưng KHÔNG thể truy vết ngược để khôi phục chuỗi nhãn POS tối ưu"
        ],
        answer: "**1. Vai trò của Backpointer trong thuật toán Viterbi**\nTại mỗi bước thời gian $t$ và mỗi trạng thái $j$, Viterbi tính hai đại lượng:\n$$v_t(j) = \\max_i \\big[v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t)\\big], \\qquad bp_t(j) = \\arg\\max_i \\big[v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t)\\big]$$\nTrong đó, **backpointer** $bp_t(j)$ lưu lại **chỉ số trạng thái $i$ ở bước trước** đã dẫn đến xác suất lớn nhất tại ô $(t, j)$. Sau khi điền xong bảng, thuật toán dựa vào các con trỏ này để **truy vết ngược (backtracking)** từ từ cuối câu về đầu câu nhằm khôi phục chuỗi nhãn tối ưu.\n\n**2. Nếu bỏ backpointer đi thì sao?**\n- **Vẫn tính được xác suất cao nhất**: Bởi vì ma trận $v_t(j)$ chỉ cần phép toán $\\max$ trên cột trước đó để tính giá trị xác suất cực đại cuối cùng $P^* = \\max_i [v_T(i) \\cdot P(\\langle /s\\rangle \\mid t_i)]$.\n- **Không thể lấy ra chuỗi nhãn tối ưu**: Không có thông tin lưu đường đi đã chọn nên không truy ngược được nhãn của từng từ trong câu. Vì mục tiêu cốt lõi của POS Tagging là **tìm chuỗi nhãn**, backpointer là thành phần bắt buộc."
      },
      {
        id: "eq-lt-7",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 7. Trong thực tế, HMM gặp vấn đề với “unknown words” (từ không xuất hiện trong tập huấn luyện). Phân tích nguyên nhân tại sao unknown words gây ra vấn đề nghiêm trọng trong HMM và đề xuất phương pháp xử lý.",
        keyPointsSummary: [
          "Nguyên nhân: P(w_t | t_j) = 0 với mọi nhãn t_j do HMM đếm MLE từ tập train -> toàn bộ cột Viterbi bằng 0 -> sụp đổ xác suất cả câu",
          "4 phương pháp xử lý: (1) Smoothing ma trận phát xạ B, (2) Thay từ hiếm bằng <UNK>, (3) Khai thác đặc trưng hình thái (viết hoa, hậu tố, số), (4) Mô hình phân biệt/học sâu (CRF, BiLSTM-CRF, BERT)"
        ],
        answer: "**1. Nguyên nhân unknown words (OOV) gây vấn đề nghiêm trọng trong HMM**\n- HMM ước lượng xác suất phát xạ $B$ theo tần suất thống kê MLE từ tập huấn luyện: $P(w \\mid t_j) = \\frac{C(t_j, w)}{C(t_j)}$.\n- Trong thực tế luôn xuất hiện tên riêng, từ lóng, thuật ngữ chuyên ngành mới chưa từng có mặt trong tập train.\n- Khi gặp một unknown word $w_t$, ta có $C(t_j, w_t) = 0 \\Rightarrow P(w_t \\mid t_j) = 0$ với **mọi** nhãn $t_j$. Trong phép nhân của HMM và công thức Viterbi $v_t(j) = \\max_i [v_{t-1}(i) A_{ij} B_j(w_t)]$, chỉ một thừa số bằng $0$ sẽ kéo toàn bộ cột xác suất $v_t(\\cdot) = 0$, làm sụp đổ xác suất cả câu và khiến thuật toán không chọn được chuỗi nhãn hợp lý.\n\n**2. Các phương pháp xử lý**\n1. **Làm trơn (Smoothing) xác suất phát xạ $B$**: Dùng Laplace hoặc Add-$k$ để cấp xác suất nhỏ khác $0$ cho từ chưa gặp.\n2. **Dùng token đặc biệt `` `<UNK>` ``**: Trong quá trình huấn luyện, thay các từ hiếm (VD: xuất hiện 1 lần — *hapax legomena*) bằng `` `<UNK>` `` để học phân phối $P(\\text{<UNK>} \\mid t_j)$ (phản ánh thực tế từ mới chủ yếu rơi vào nhóm từ lớp mở).\n3. **Khai thác đặc trưng hình thái (Morphological features)**: Dựa vào quy luật chữ viết — viết hoa đầu từ (tên riêng `NNP`), hậu tố (`-ing`, `-ed`, `-ly`, `-tion`), chứa chữ số (`CD`), dấu gạch nối (`JJ`).\n4. **Dùng mô hình phân biệt hoặc học sâu**: CRF, BiLSTM-CRF (kết hợp character embedding) hoặc Transformer/BERT (tách subword như WordPiece/BPE) để tổng quát hóa tốt cho từ chưa gặp."
      },
      {
        id: "eq-lt-8",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 8. Mô hình N-gram là gì? Công thức tính xác suất của một câu sử dụng bigram, trigram.",
        keyPointsSummary: [
          "Định nghĩa N-gram: mô hình ngôn ngữ ước lượng xác suất từ dựa trên N-1 từ ngay trước nó",
          "Công thức quy tắc dây chuyền tổng quát P(w_1^m)",
          "Công thức chính xác cho Bigram và Trigram"
        ],
        answer: "**1. Định nghĩa Mô hình N-gram**\n**Mô hình N-gram** là mô hình ngôn ngữ xác suất ước lượng xác suất xuất hiện của từ hiện tại $w_i$ chỉ dựa trên **$N-1$ từ đứng ngay trước nó** (thay vì toàn bộ lịch sử từ đầu câu), giúp bài toán ước lượng xác suất câu khả thi trên tập dữ liệu hữu hạn.\n\n**2. Công thức xác suất câu tổng quát (Quy tắc dây chuyền)**\n$$P(w_1^m) = \\prod_{i=1}^{m} P(w_i \\mid w_1^{i-1})$$\n\n**3. Công thức cho Bigram ($N=2$) và Trigram ($N=3$)**\n- **Mô hình Bigram** (mỗi từ chỉ phụ thuộc 1 từ đứng ngay trước; ước lượng $P(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}$):\n$$P(w_1^m) \\approx \\prod_{i=1}^{m} P(w_i \\mid w_{i-1})$$\n*(với $w_0 =$ `` `<s>` `` và kết thúc bằng $w_{m+1} =$ `` `</s>` ``)*.\n- **Mô hình Trigram** (mỗi từ phụ thuộc 2 từ đứng ngay trước; ước lượng $P(w_i \\mid w_{i-2}, w_{i-1}) = \\frac{C(w_{i-2}, w_{i-1}, w_i)}{C(w_{i-2}, w_{i-1})}$):\n$$P(w_1^m) \\approx \\prod_{i=1}^{m} P(w_i \\mid w_{i-2}, w_{i-1})$$"
      },
      {
        id: "eq-lt-9",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 9. Phát biểu giả thuyết Markov bậc n trong mô hình ngôn ngữ N-gram. Tại sao giả thuyết này lại quan trọng?",
        keyPointsSummary: [
          "Phát biểu: xác suất từ hiện tại chỉ phụ thuộc vào n từ gần nhất trước đó (tương ứng (n+1)-gram)",
          "Công thức toán học chuẩn & ví dụ bậc 0 (Unigram), bậc 1 (Bigram), bậc 2 (Trigram)",
          "3 lý do quan trọng: giảm độ phức tạp tính toán, giảm số tham số, khắc phục dữ liệu thưa giúp huấn luyện được trong thực tế"
        ],
        answer: "**1. Phát biểu giả thuyết Markov bậc $n$**\nGiả thuyết Markov bậc $n$ phát biểu rằng xác suất xuất hiện của từ hiện tại $w_i$ chỉ phụ thuộc vào **$n$ từ gần nhất** đứng ngay trước nó, độc lập với toàn bộ phần lịch sử xa hơn:\n$$P(w_i \\mid w_1, w_2, \\dots, w_{i-1}) \\approx P(w_i \\mid w_{i-n}, \\dots, w_{i-1})$$\nTrong mô hình $N$-gram, mỗi từ phụ thuộc vào $N-1$ từ trước đó (tương ứng **Markov bậc $N-1$**):\n- Unigram ($N=1$): Markov bậc $0$.\n- Bigram ($N=2$): Markov bậc $1$.\n- Trigram ($N=3$): Markov bậc $2$.\n\n**2. Tại sao giả thuyết Markov lại quan trọng?**\n- **Tránh bùng nổ số lượng tham số**: Nếu xét cả lịch sử độ dài $L$, số tổ hợp chuỗi là $|V|^L$ — không thể ước lượng nổi ngay cả với kho văn bản lớn nhất thế giới.\n- **Khắc phục vấn đề dữ liệu thưa (Data Sparsity)**: Hầu hết các câu dài chỉ xuất hiện $0$ hoặc $1$ lần trong ngữ liệu; rút gọn lịch sử còn $1$–$2$ từ giúp thống kê tần suất có ý nghĩa.\n- **Giảm chi phí tính toán & lưu trữ**: Cho phép huấn luyện và suy luận mô hình ngôn ngữ nhanh chóng trên dữ liệu thực tế."
      },
      {
        id: "eq-lt-10",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 10. Giải thích cơ chế của phương pháp làm trơn Laplace (Add-one smoothing). Tại sao phương pháp này đôi khi lại “quá tay” đối với tập dữ liệu lớn?",
        keyPointsSummary: [
          "Cơ chế: cộng thêm 1 vào mọi tần suất đếm n-gram (cả đã thấy và chưa thấy) để khử xác suất 0",
          "Công thức Laplace cho Bigram (tử +1, mẫu +|V|) và Unigram (mẫu N+|V|)",
          "Giải thích 'quá tay' với dữ liệu lớn: |V| rất lớn -> số n-gram bằng 0 khổng lồ -> lấy đi quá nhiều khối lượng xác suất từ các n-gram phổ biến thật sự"
        ],
        answer: "**1. Cơ chế làm trơn Laplace (Add-One Smoothing)**\nĐể khắc phục hiện tượng xác suất bằng $0$ (zero-probability) cho các n-gram chưa từng gặp trong tập train, Laplace smoothing giả định mọi n-gram đều xuất hiện thêm **1 lần** rồi chuẩn hóa lại phân phối xác suất:\n$$P_{\\text{Laplace}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}, \\qquad P_{\\text{Laplace}}(w) = \\frac{C(w) + 1}{N + |V|}$$\ntrong đó $|V|$ là kích thước tập từ vựng.\n\n**2. Tại sao Laplace lại \"quá tay\" với tập dữ liệu & từ vựng lớn?**\n- Trong ngôn ngữ tự nhiên thực tế, tập từ vựng $|V|$ có thể lên tới hàng chục nghìn hoặc hàng trăm nghìn từ $\\Rightarrow$ ma trận bigram chứa đại đa số ô bằng $0$ (cực kỳ thưa).\n- Khi cộng $+1$ vào **tất cả** hàng vạn bigram chưa từng xuất hiện đó, một **khối lượng xác suất khổng lồ** bị rút từ các bigram xuất hiện thật để đem chia cho các sự kiện bằng $0$.\n- Hậu quả: Xác suất của các cụm từ phổ biến bị **giảm xuống quá mạnh** (méo mó phân phối gốc), khiến mô hình kém chính xác hơn hẳn các kỹ thuật làm trơn tinh tế hơn như *Add-$k$ ($k \\ll 1$), Backoff, Interpolation* hay *Kneser-Ney*."
      },
      {
        id: "eq-lt-11",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 11. Định nghĩa chỉ số perplexity (PP). Mối quan hệ giữa xác suất của tập kiểm tra và perplexity là gì?",
        keyPointsSummary: [
          "Định nghĩa Perplexity: độ bối rối của LM khi dự đoán chuỗi từ (nghịch đảo xác suất chuẩn hóa theo độ dài N)",
          "Công thức chuẩn PP(W) = P(W)^(-1/N)",
          "Quan hệ nghịch đảo: P(test) càng cao <-> PP càng thấp <-> LM càng tốt"
        ],
        answer: "**1. Định nghĩa Perplexity (PP)**\n**Perplexity** (độ bối rối) là chỉ số đánh giá nội tại (intrinsic) phổ biến nhất của mô hình ngôn ngữ, được định nghĩa là **nghịch đảo xác suất của tập kiểm tra $W = w_1 w_2 \\dots w_N$ được chuẩn hóa theo số lượng từ $N$**:\n$$PP(W) = P(w_1, w_2, \\dots, w_N)^{-\\frac{1}{N}} = \\sqrt[N]{\\frac{1}{P(w_1, w_2, \\dots, w_N)}} = \\sqrt[N]{\\prod_{i=1}^{N} \\frac{1}{P(w_i \\mid w_1 \\dots w_{i-1})}}$$\nVề mặt trực quan, $PP$ chính là **hệ số phân nhánh trung bình có trọng số** — tức trung bình tại mỗi vị trí, mô hình phân vân giữa bao nhiêu từ ứng viên.\n\n**2. Mối quan hệ giữa xác suất tập kiểm tra và Perplexity**\n- $PP(W)$ và $P(W)$ có **quan hệ nghịch biến**:\n  - Xác suất $P(W)$ của tập kiểm tra càng **cao** $\\Longrightarrow$ Perplexity càng **thấp** $\\Longrightarrow$ mô hình ngôn ngữ càng **tốt** (ít bối rối).\n  - Nếu có bất kỳ n-gram nào xác suất bằng $0$ $\\Longrightarrow P(W) = 0 \\Longrightarrow PP(W) = \\infty$."
      },
      {
        id: "eq-lt-12",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 12. Phân biệt đánh giá trong (intrinsic evaluation) và đánh giá ngoài (extrinsic evaluation) đối với một mô hình ngôn ngữ.",
        keyPointsSummary: [
          "Intrinsic: đánh giá độc lập trực tiếp LM bằng chỉ số nội tại (Perplexity); ưu (nhanh, rẻ) & nhược (chưa chắc phản ánh hiệu quả ứng dụng thật)",
          "Extrinsic: tích hợp LM vào ứng dụng đầu cuối (dịch máy, ASR, QA) và đo chất lượng tác vụ; ưu (sát thực tế) & nhược (chậm, tốn chi phí)"
        ],
        answer: "| Tiêu chí | Đánh giá trong (Intrinsic Evaluation) | Đánh giá ngoài (Extrinsic Evaluation) |\n|---|---|---|\n| **Định nghĩa** | Đánh giá độc lập chất lượng mô hình ngôn ngữ bằng thước đo nội tại trực tiếp trên tập test. | Đưa mô hình ngôn ngữ vào một hệ thống ứng dụng đầu cuối (downstream task) và đo hiệu năng ứng dụng đó. |\n| **Chỉ số tiêu biểu** | **Perplexity (PP)**, Cross-Entropy. | **BLEU** (dịch máy), **WER** (nhận dạng tiếng nói), Accuracy/F1 (sửa chính tả, hỏi đáp). |\n| **Ưu điểm** | Nhanh chóng, chi phí thấp, dễ lặp thử nghiệm và so sánh nhiều phiên bản mô hình. | Phản ánh chính xác nhất giá trị thực tế và tác động của LM lên sản phẩm cuối. |\n| **Nhược điểm** | Perplexity thấp hơn chưa chắc đảm bảo cải thiện tác vụ thực tế (chỉ có ý nghĩa so sánh khi cùng tập từ vựng $V$). | Chậm, tốn kém tài nguyên tích hợp và huấn luyện toàn bộ pipeline ứng dụng. |"
      },
      {
        id: "eq-lt-13",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 13. Tại sao trong thực tế, các xác suất của mô hình ngôn ngữ thường được tính toán và lưu trữ dưới dạng Log-probability thay vì xác suất thô?",
        keyPointsSummary: [
          "Xác suất câu là tích của rất nhiều số nhỏ trong (0,1) -> dễ gây tràn số dưới (floating-point underflow về 0)",
          "Chuyển phép nhân thành phép cộng: log(P) = sum log P(w_i|...) nhanh hơn và ổn định số học hơn",
          "Hàm log đồng biến chặt nên bảo toàn thứ tự so sánh/argmax (tiện lợi cho Viterbi, Beam Search)"
        ],
        answer: "Trong mô hình ngôn ngữ, xác suất của một chuỗi từ là tích của rất nhiều xác suất thành phần nằm trong khoảng $(0, 1]$:\n$$P(W) = \\prod_{i=1}^{N} P(w_i \\mid w_{i-1}) \\quad \\Longrightarrow \\quad \\log P(W) = \\sum_{i=1}^{N} \\log P(w_i \\mid w_{i-1})$$\n\nTrong thực tế, ta luôn tính toán và lưu trữ dưới dạng **Log-probability** vì **3 lý do cốt lõi**:\n1. **Tránh hiện tượng tràn số dưới (Numerical Underflow)**: Khi nhân hàng chục hay hàng nghìn số rất nhỏ (VD: $10^{-4}$), tích nhanh chóng nhỏ hơn giới hạn biểu diễn dấu phẩy động của máy tính và bị làm tròn thành $0$. Biểu diễn log biến $10^{-300}$ thành khoảng $-690$, hoàn toàn an toàn.\n2. **Chuyển phép nhân thành phép cộng**: Phép cộng các số thực nhanh hơn và ổn định số học hơn phép nhân lặp nhiều lần.\n3. **Bảo toàn thứ tự tối ưu**: Hàm $\\log$ là hàm đồng biến chặt nên $\\arg\\max P(W) = \\arg\\max \\log P(W)$, cực kỳ thuận tiện khi so sánh câu hoặc tìm đường đi tối ưu trong **Viterbi** và **Beam Search**."
      },
      {
        id: "eq-lt-14",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 14. Giải thích sự khác biệt giữa các đặc trưng sau: (1) Term Frequency, (2) TF-IDF.",
        keyPointsSummary: [
          "Term Frequency (TF): chỉ phản ánh tần suất cục bộ của từ trong 1 văn bản (công thức)",
          "TF-IDF: kết hợp TF cục bộ với IDF toàn cục (độ hiếm trên cả corpus)",
          "Khác biệt cốt lõi: TF gán trọng số cao cho cả từ phổ biến nhiễu; TF-IDF phạt từ xuất hiện ở mọi tài liệu và làm nổi bật từ đặc trưng"
        ],
        answer: "**1. Term Frequency (TF)**\n- **Bản chất**: Chỉ đo mức độ xuất hiện **cục bộ** của một từ $t$ bên trong một tài liệu đơn lẻ $d$:\n$$\\text{TF}(t, d) = \\frac{\\text{count}(t, d)}{|d|} \\quad (\\text{hoặc dùng tần suất đếm thô } \\text{count}(t, d))$$\n- **Hạn chế**: Coi mọi từ có vai trò như nhau; các từ quá phổ biến xuất hiện dày đặc ở mọi văn bản (như *\"sản phẩm\"*, *\"là\"*, *\"rất\"*) vẫn có TF rất cao dù không giúp phân biệt nội dung văn bản.\n\n**2. TF-IDF (Term Frequency – Inverse Document Frequency)**\n- **Bản chất**: Kết hợp tần suất cục bộ **TF** với độ hiếm toàn cục **IDF** trên toàn bộ corpus gồm $N$ văn bản:\n$$\\text{IDF}(t) = \\log\\left(\\frac{N}{\\text{df}(t)}\\right), \\qquad \\text{TF-IDF}(t, d) = \\text{TF}(t, d) \\times \\text{IDF}(t)$$\n- **Khác biệt cốt lõi**: TF-IDF bổ sung nhân tố **IDF** để **giảm mạnh trọng số** của các từ xuất hiện ở quá nhiều tài liệu ($\\text{df}(t) \\approx N \\Rightarrow \\text{IDF} \\approx 0$), đồng thời **nâng cao trọng số** cho các từ xuất hiện nhiều trong tài liệu $d$ nhưng hiếm ở các tài liệu khác — tức các từ khóa đặc trưng nhất cho tài liệu $d$."
      },
      {
        id: "eq-lt-15",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 15. Phân tích quan điểm là gì? Lấy 03 ứng dụng thực tế sử dụng phân tích quan điểm.",
        keyPointsSummary: [
          "Định nghĩa Sentiment Analysis / Opinion Mining (xác định thái độ, cảm xúc: Tích cực / Tiêu cực / Trung lập)",
          "3 ứng dụng thực tế cụ thể (Đánh giá sản phẩm TMĐT, Theo dõi phản hồi khách hàng/CSKH, Phân tích dư luận mạng xã hội / thị trường)"
        ],
        answer: "**1. Định nghĩa Phân tích quan điểm (Sentiment Analysis)**\n**Phân tích quan điểm** (còn gọi là *Opinion Mining*) là bài toán NLP nhằm tự động nhận diện, trích xuất và phân loại thái độ, cảm xúc hoặc đánh giá của người viết đối với một đối tượng, sản phẩm, dịch vụ hay sự kiện. Kết quả thường được gán nhãn ở các mức **Tích cực (Positive)**, **Tiêu cực (Negative)** hoặc **Trung lập (Neutral)** (có thể thực hiện ở cấp tài liệu, cấp câu hoặc cấp khía cạnh — Aspect-based).\n\n**2. Ba ứng dụng thực tế**\n1. **Phân tích đánh giá sản phẩm trên sàn thương mại điện tử (Shopee, Lazada, Amazon)**: Tự động tổng hợp khen/chê của người mua về chất lượng, giá cả, giao hàng để hỗ trợ doanh nghiệp cải thiện sản phẩm.\n2. **Giám sát chất lượng dịch vụ & Chăm sóc khách hàng**: Phát hiện sớm các phản hồi, khiếu nại tiêu cực từ email/ticket/chat để ưu tiên xử lý kịp thời.\n3. **Theo dõi dư luận mạng xã hội & Phân tích thị trường**: Đo lường phản ứng công chúng về thương hiệu, chiến dịch truyền thông, phim ảnh hoặc biến động tâm lý nhà đầu tư tài chính."
      },
      {
        id: "eq-lt-16",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 16. So sánh hai phương pháp trích xuất đặc trưng: Count Vectorization và TF-IDF. Khi nào nên dùng TF-IDF thay vì Count?",
        keyPointsSummary: [
          "So sánh rõ giá trị đặc trưng, khả năng lọc từ phổ biến, độ nhạy với độ dài văn bản",
          "Nêu rõ 3 tình huống nên dùng TF-IDF thay vì Count (corpus nhiều từ phổ biến, cần từ khóa đặc trưng, bài toán IR / đo tương đồng / phân loại SVM & Logistic Regression)"
        ],
        answer: "**1. So sánh Count Vectorization và TF-IDF**\n| Tiêu chí | Count Vectorization (Bag-of-Words) | TF-IDF |\n|---|---|---|\n| **Giá trị biểu diễn** | Số lần xuất hiện nguyên thủy (raw count) của từ trong tài liệu. | Trọng số thực kết hợp tần suất trong văn bản (TF) và độ hiếm toàn corpus (IDF). |\n| **Phân biệt từ phổ biến / đặc trưng** | **Không** — từ xuất hiện tràn lan vẫn có giá trị lớn gây nhiễu. | **Có** — tự động giảm trọng số từ phổ biến, đề cao từ đặc trưng. |\n| **Độ phức tạp** | Rất đơn giản, tính nhanh, dễ diễn giải trực tiếp. | Cần duyệt toàn bộ corpus để tính $\\text{df}(t)$ trước. |\n\n**2. Khi nào nên dùng TF-IDF thay vì Count Vectorization?**\n- Khi **corpus chứa nhiều từ phổ biến** xuất hiện xuyên suốt các văn bản (ví dụ *\"sản phẩm\"*, *\"dịch vụ\"*, *\"công ty\"*) dễ làm át tín hiệu phân biệt.\n- Khi cần **trích xuất từ khóa đặc trưng** cho từng tài liệu hoặc các văn bản có độ dài chênh lệch lớn.\n- Khi làm các bài toán **Tìm kiếm thông tin (IR)**, **đo độ tương đồng tài liệu (Cosine Similarity)**, phân cụm văn bản hoặc huấn luyện các mô hình phân loại tuyến tính (**Logistic Regression, SVM**)."
      },
      {
        id: "eq-lt-17",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 17. Bạn đang xây dựng mô hình phân loại quan điểm cho các bình luận đánh giá sản phẩm. Hãy liệt kê ít nhất 03 kỹ thuật tiền xử lý cơ bản và 03 loại đặc trưng có thể dùng.",
        keyPointsSummary: [
          "Ít nhất 3 kỹ thuật tiền xử lý (Chuẩn hóa văn bản/lowercase/teencode/URL, Tokenization, Xử lý Stopwords lưu ý giữ từ phủ định, Sửa chính tả/Stemming-Lemmatization)",
          "Ít nhất 3 loại đặc trưng (BoW/Count, TF-IDF, N-gram/Lexicon cảm xúc, Word Embeddings Word2Vec/BERT)"
        ],
        answer: "**1. Các kỹ thuật tiền xử lý cơ bản cho bình luận đánh giá sản phẩm**\n1. **Chuẩn hóa văn bản (Normalization)**: Đưa về chữ thường, xóa thẻ HTML/URL/ký tự nhiễu, chuẩn hóa teencode/viết tắt (*\"ko\" $\\to$ \"không\"*, *\"sp\" $\\to$ \"sản phẩm\"*) và rút gọn ký tự lặp (*\"đẹpppp\" $\\to$ \"đẹp\"*).\n2. **Tách từ (Tokenization)**: Chia bình luận thành các token (đặc biệt với tiếng Việt cần ghép âm tiết thành từ có nghĩa như `giao_hàng`, `chất_lượng`).\n3. **Xử lý Stopwords & Dấu câu có chọn lọc**: Loại bỏ các từ chức năng ít thông tin (*và, của, là...*), **nhưng bắt buộc giữ lại các từ phủ định** (*không, chưa, chẳng, not*) và cân nhắc giữ dấu `!`, `?`, emoji vì chúng tác động trực tiếp đến cảm xúc.\n4. *(Bổ sung)* **Sửa lỗi chính tả** và **Stemming / Lemmatization** (đưa từ tiếng Anh về dạng gốc để giảm số chiều từ vựng).\n\n**2. Các loại đặc trưng (Features) có thể sử dụng**\n1. **Bag of Words (Count Vectorization) & N-gram**: Đếm tần suất từ đơn (unigram) và cụm từ liên tiếp (bigram như `không tốt`, `rất đẹp`) để bắt được phủ định và bổ nghĩa.\n2. **TF-IDF**: Biểu diễn trọng số kết hợp tần suất và độ hiếm của từ/n-gram.\n3. **Đặc trưng từ điển cảm xúc (Lexicon-based features)**: Đếm số từ tích cực, số từ tiêu cực, điểm cường độ cảm xúc và đánh dấu phạm vi phủ định (`NOT_`).\n4. **Word / Contextual Embeddings**: Biểu diễn ngữ nghĩa dày bằng *Word2Vec, fastText, GloVe* hoặc vector theo ngữ cảnh từ *BERT / PhoBERT*."
      },
      {
        id: "eq-lt-18",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 18. Trình bày định nghĩa văn phạm phi ngữ cảnh và liệt kê đầy đủ 5 thành phần cấu thành.",
        keyPointsSummary: [
          "Định nghĩa CFG: luật sinh X -> gamma với vế trái là ĐÚNG 1 non-terminal duy nhất",
          "Đầy đủ 5 thành phần theo slide Tuần 4: G = (T, N, P, S, R) — KHÔNG quên P (Preterminals)",
          "Ví dụ minh họa luật CFG ngắn gọn"
        ],
        answer: "**1. Định nghĩa Văn phạm phi ngữ cảnh (CFG — Context-Free Grammar)**\nVăn phạm phi ngữ cảnh là một hệ thống văn phạm hình thức mô tả cấu trúc cú pháp của ngôn ngữ, trong đó mỗi luật sản xuất có dạng:\n$$X \\to \\gamma$$\nvới vế trái $X$ là **một ký hiệu không kết thúc duy nhất**, còn vế phải $\\gamma$ là một chuỗi các ký hiệu kết thúc và/hoặc không kết thúc (có thể rỗng). Tính *\"phi ngữ cảnh\"* nghĩa là $X$ có thể được thay thế bằng $\\gamma$ bất kể ngữ cảnh đứng trước hay sau $X$.\n\n**2. Đầy đủ 5 thành phần cấu thành của CFG (theo chuẩn xử lý cú pháp): $G = (T, N, P, S, R)$**\n1. **$T$ (Terminals — Tập ký hiệu kết thúc)**: Tập hữu hạn các từ thực tế trong ngôn ngữ (VD: *the, cat, eats, mèo, bắt*).\n2. **$N$ (Non-terminals — Tập ký hiệu không kết thúc)**: Tập hữu hạn các ký hiệu đại diện cho cụm từ và câu (VD: `S`, `NP`, `VP`, `PP`, `Det`, `N`, `V`).\n3. **$P$ (Preterminals — Tập ký hiệu tiền kết thúc, $P \\subset N$)**: Tập con các ký hiệu không kết thúc viết lại trực tiếp thành ký hiệu kết thúc — tương ứng với các nhãn từ loại POS (VD: `Det`, `N`, `V`, `P`).\n4. **$S$ (Start symbol — Ký hiệu khởi đầu, $S \\in N$)**: Ký hiệu gốc đại diện cho một câu hoàn chỉnh.\n5. **$R$ (Rules / Productions — Tập luật sinh)**: Tập hữu hạn các luật viết lại dạng $X \\to \\gamma$ với $X \\in N, \\gamma \\in (T \\cup N)^*$.\n\n**Ví dụ minh họa**: `S -> NP VP`; `NP -> Det N`; `VP -> V NP`; `Det -> \"con\"`; `N -> \"mèo\" | \"chuột\"`; `V -> \"bắt\"`."
      },
      {
        id: "eq-lt-19",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 19. Phân biệt hai hướng tiếp cận chính trong phân tích cú pháp: constituency parsing và dependency parsing về đặc điểm đầu vào/đầu ra và nêu ít nhất hai điểm khác biệt cốt lõi giữa hai hướng.",
        keyPointsSummary: [
          "Đầu vào giống nhau: câu (chuỗi từ, thường kèm nhãn POS)",
          "Đầu ra: Constituency -> cây cụm từ lồng nhau (NP, VP, PP); Dependency -> đồ thị/cây quan hệ trực tiếp giữa các từ (head -> dependent)",
          "Ít nhất 2 điểm khác biệt cốt lõi (đơn vị phân tích, tập trung cấu trúc cụm vs quan hệ chức năng ngữ pháp, khả năng thích nghi ngôn ngữ trật tự tự do)"
        ],
        answer: "**1. Đặc điểm đầu vào và đầu ra**\n- **Đầu vào (giống nhau)**: Một câu đã tách từ (thường đi kèm nhãn từ loại POS).\n- **Đầu ra của Constituency Parsing (Phân tích cấu trúc cụm)**: Một **cây thành phần (Constituency Parse Tree)**, trong đó các nút lá là các từ của câu, còn các nút trong là các cụm cú pháp trung gian (`S`, `NP`, `VP`, `PP`...).\n- **Đầu ra của Dependency Parsing (Phân tích cấu trúc phụ thuộc)**: Một **cây phụ thuộc có hướng (Dependency Tree)** nối trực tiếp từ từ trung tâm (*head*) đến từ phụ thuộc (*dependent*) kèm nhãn quan hệ ngữ pháp (`nsubj`, `dobj`, `amod`, `prep`...), **không có nút cụm trung gian**.\n\n**2. Những điểm khác biệt cốt lõi**\n| Tiêu chí | Constituency Parsing | Dependency Parsing |\n|---|---|---|\n| **Đơn vị & Nút cây** | Phân tích thành **cụm từ lồng nhau**; thêm nhiều nút không kết thúc (`NP, VP, PP`). | Chỉ chứa **các từ trong câu** (cộng nút `ROOT`) và cung nối trực tiếp giữa các từ. |\n| **Trọng tâm thông tin** | Nhấn mạnh cấu trúc phân cấp và phạm vi cụm từ theo văn phạm CFG. | Nhấn mạnh trực tiếp **quan hệ chức năng ngữ pháp** (chủ ngữ, tân ngữ, bổ ngữ). |\n| **Ngôn ngữ & Ứng dụng** | Rất tự nhiên với ngôn ngữ trật tự từ chặt (như tiếng Anh). | Linh hoạt hơn với ngôn ngữ trật tự từ tự do và thuận tiện trực tiếp cho trích xuất quan hệ (RE) / hỏi đáp (QA). |"
      },
      {
        id: "eq-lt-20",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 20. So sánh chiến lược top-down và bottom-up trong phân tích cú pháp về hướng tìm kiếm, điểm mạnh/yếu và khả năng xử lý văn phạm đệ quy trái. Thuật toán CKY thuộc chiến lược nào và tại sao nó khắc phục được nhược điểm của các chiến lược đơn thuần?",
        keyPointsSummary: [
          "Top-down: từ S xuống từ; mạnh (định hướng mục tiêu); yếu (nhánh sai không khớp input, lặp vô hạn với đệ quy trái)",
          "Bottom-up: từ các từ lên S; mạnh (bám sát input, không lặp đệ quy trái theo cách top-down); yếu (tạo nhiều cụm cục bộ không dẫn tới S)",
          "CKY: Bottom-up + Quy hoạch động (Dynamic Programming) trên CNF -> lưu bảng tránh tính lại (O(n^3 |G|)) và khử đệ quy trái"
        ],
        answer: "**1. So sánh chiến lược Top-down và Bottom-up**\n| Tiêu chí | Top-down Parsing | Bottom-up Parsing |\n|---|---|---|\n| **Hướng tìm kiếm** | Từ ký hiệu khởi đầu `S` triển khai dần xuống các từ đầu vào. | Từ các từ đầu vào gom dần lên các cụm lớn hơn tới khi đạt `S`. |\n| **Điểm mạnh** | Định hướng mục tiêu rõ ràng; không bao giờ xây cây con vô can với `S`. | Dựa trực tiếp vào dữ liệu đầu vào; không tốn công sinh nhánh không chứa từ của câu. |\n| **Điểm yếu** | Thử nhiều nhánh sai trước khi gặp từ thật; dễ quay lui tốn kém. | Có thể tạo ra nhiều cụm hợp lệ cục bộ nhưng không bao giờ ghép được thành `S`. |\n| **Xử lý đệ quy trái** (`NP -> NP PP`) | **Rơi vào vòng lặp vô hạn** (liên tục mở rộng `NP` bên trái mà không tiêu thụ từ nào). | **Không bị lặp vô hạn** do đệ quy trái khi đi lên từ các từ đầu vào. |\n\n**2. Thuật toán CKY thuộc chiến lược nào và tại sao khắc phục được nhược điểm?**\n- **CKY** thuộc chiến lược **Bottom-up kết hợp Quy hoạch động (Dynamic Programming)**, hoạt động trên văn phạm **dạng chuẩn Chomsky (CNF)**.\n- **Lý do khắc phục được nhược điểm của tìm kiếm đơn thuần**:\n  1. **Tránh tính toán lặp lại (bùng nổ hàm mũ)**: Mọi cụm con trên đoạn $[i, j]$ chỉ được tính và lưu đúng một lần trong bảng tam giác $n \\times n$, hạ độ phức tạp xuống đa thức $O(n^3 |G|)$.\n  2. **Không bị vòng lặp đệ quy trái hay luật rỗng**: Nhờ bước chuyển sang CNF ($A \\to B\\;C$ hoặc $A \\to a$), mỗi bước ghép đều tăng độ dài đoạn phủ lên chặt chẽ, bảo đảm thuật toán luôn dừng."
      },
      {
        id: "eq-lt-21",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 21. Phân biệt hai chế độ hoạt động CKY recognition và CKY parsing về mục tiêu, thông tin lưu trữ trong bảng và cách khai thác kết quả. Trong bài toán thực tế, khi nào ưu tiên dùng Recognition, khi nào cần Parsing?",
        keyPointsSummary: [
          "Mục tiêu: Recognition kiểm tra đúng/sai (thuộc ngôn ngữ?); Parsing dựng cây cú pháp",
          "Thông tin lưu trong bảng: Recognition chỉ lưu tập non-terminals; Parsing lưu thêm backpointer (điểm tách k và cặp con B, C)",
          "Khai thác & ứng dụng thực tế khi nào dùng Recognition vs Parsing"
        ],
        answer: "**1. Phân biệt CKY Recognition và CKY Parsing**\n| Tiêu chí | CKY Recognition (Nhận dạng) | CKY Parsing (Phân tích cú pháp) |\n|---|---|---|\n| **Mục tiêu** | Kiểm tra câu có đúng ngữ pháp (thuộc ngôn ngữ sinh bởi văn phạm) hay không (trả về Đúng/Sai). | Không chỉ kiểm tra hợp lệ mà còn **xây dựng cây cú pháp** (hoặc tất cả cây hợp lệ) của câu. |\n| **Thông tin lưu trong ô `table[i, j]`** | Chỉ lưu **tập các non-terminal** có thể sinh ra đoạn từ $w_i \\dots w_j$. | Lưu các non-terminal **kèm backpointer** (vị trí tách $k$ và cặp nút con $B, C$ đã tạo ra $A$). |\n| **Cách khai thác kết quả** | Kiểm tra xem ký hiệu khởi đầu `S` có thuộc ô phủ toàn câu `table[1, n]` hay không. | Xuất phát từ `S` tại `table[1, n]`, **truy vết đệ quy** theo backpointer để dựng hoàn chỉnh cây cú pháp. |\n\n**2. Khi nào dùng Recognition, khi nào cần Parsing?**\n- **Ưu tiên CKY Recognition** khi chỉ cần kiểm tra tính hợp lệ ngữ pháp nhanh, lọc các câu ứng viên lỗi cú pháp, hoặc khi cần tối ưu tốc độ và bộ nhớ.\n- **Cần CKY Parsing** khi cần cấu trúc cây chi tiết phục vụ các tác vụ bậc cao như **dịch máy, hỏi đáp tự động (QA), trích xuất thông tin/quan hệ (IE/RE), khử nhập nhằng ngữ nghĩa** hoặc gán xác suất cây bằng PCFG."
      },
      {
        id: "eq-lt-22",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 22. Phân tích sự khác nhau giữa word2vec và BERT embedding?",
        keyPointsSummary: [
          "Word2Vec: Static embedding (1 từ = 1 vector cố định), kiến trúc mạng nông CBOW/Skip-gram, cửa sổ cục bộ, yếu với từ đa nghĩa",
          "BERT: Contextual embedding (vector thay đổi theo câu), kiến trúc Transformer Encoder 2 chiều (Self-Attention toàn câu), huấn luyện MLM + NSP, mạnh với từ đa nghĩa",
          "Trình bày bảng so sánh 5 tiêu chí rõ ràng"
        ],
        answer: "**Word2Vec** và **BERT** đại diện cho hai thế hệ biểu diễn từ (Word Embeddings) với sự khác biệt cốt lõi nằm ở tính **tĩnh (static)** và tính **theo ngữ cảnh (contextual)**:\n\n| Tiêu chí | Word2Vec | BERT Embedding |\n|---|---|---|\n| **Loại embedding** | **Tĩnh (Static)**: Mỗi từ trong từ điển chỉ có **1 vector duy nhất** sau khi huấn luyện. | **Theo ngữ cảnh (Contextual)**: Cùng một từ có các vector khác nhau tùy câu chứa nó. |\n| **Kiến trúc mô hình** | Mạng nơ-ron nông (Shallow neural network, 1 lớp ẩn). | Mạng **Transformer Encoder** nhiều lớp dùng cơ chế **Self-Attention**. |\n| **Cơ chế huấn luyện** | **CBOW** (ngữ cảnh $\\to$ từ giữa) hoặc **Skip-gram** (từ giữa $\\to$ ngữ cảnh). | **Masked Language Modeling (MLM)** và **Next Sentence Prediction (NSP)**. |\n| **Phạm vi ngữ cảnh** | Cửa sổ từ cục bộ cố định (VD: $\\pm 2$ đến $\\pm 5$ từ). | **Hai chiều trên toàn bộ câu** (mọi token tương tác trực tiếp với nhau). |\n| **Xử lý từ đa nghĩa** | **Yếu** (trộn mọi nghĩa vào chung 1 vector). | **Rất tốt** (tách biệt rõ nghĩa theo ngữ cảnh). |\n| **Chi phí tính toán** | Rất nhẹ, huấn luyện và suy luận nhanh. | Nặng, đòi hỏi GPU và tài nguyên tính toán lớn. |"
      },
      {
        id: "eq-lt-23",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 23. Tại sao BERT thường tốt hơn word2vec cho bài toán xử lý nhập nhằng nghĩa của từ?",
        keyPointsSummary: [
          "BERT tạo vector động phụ thuộc ngữ cảnh (Contextual Embedding) nhờ Self-Attention hai chiều toàn câu",
          "Word2Vec gán 1 vector tĩnh duy nhất cho mọi ngữ cảnh -> trộn lẫn các nghĩa của từ đa nghĩa/đồng âm",
          "Minh họa cụ thể bằng ví dụ từ 'bank' (river bank vs bank account) hoặc 'đá'"
        ],
        answer: "**BERT** vượt trội hơn **Word2Vec** trong bài toán xử lý nhập nhằng nghĩa (Word Sense Disambiguation) vì bản chất biểu diễn khác nhau hoàn toàn:\n\n1. **Hạn chế của Word2Vec (Static Embedding)**: Sau khi huấn luyện, Word2Vec chỉ lưu **một vector cố định duy nhất** cho mỗi từ. Với từ đồng âm/đa nghĩa như *\"bank\"*, vector của nó là sự pha trộn trung bình giữa nghĩa *\"ngân hàng\"* và nghĩa *\"bờ sông\"*, không thể phân biệt trong từng câu cụ thể.\n2. **Ưu thế của BERT (Contextual Embedding)**: BERT sử dụng kiến trúc **Transformer Encoder** với cơ chế **Self-Attention hai chiều**, tính biểu diễn đầu ra của mỗi từ bằng cách kết hợp thông tin từ **toàn bộ các từ xung quanh** ở cả bên trái và bên phải.\n3. **Ví dụ minh họa**:\n   - Trong *\"I sat by the **river bank**\"*: Self-Attention của *bank* chú ý mạnh vào *river, sat* $\\Rightarrow$ sinh vector gần với miền *địa lý/tự nhiên*.\n   - Trong *\"I opened a **bank account**\"*: Self-Attention chú ý mạnh vào *account, opened* $\\Rightarrow$ sinh vector khác hẳn, gần với miền *tài chính*.\n\nNhờ tách biệt trực tiếp không gian biểu diễn theo từng ngữ cảnh, BERT khử nhập nhằng nghĩa chính xác hơn hẳn Word2Vec."
      },
      {
        id: "eq-lt-24",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 24. Giải thích thuật toán word2vec. Trong word2vec, một từ sẽ có một vec tơ biểu diễn duy nhất hay có nhiều vec tơ phụ thuộc ngữ cảnh khác nhau?",
        keyPointsSummary: [
          "Cơ sở lý thuyết: Giả thuyết phân bố (từ cùng ngữ cảnh có nghĩa gần nhau)",
          "2 kiến trúc huấn luyện: CBOW (ngữ cảnh -> từ trung tâm) và Skip-gram (từ trung tâm -> ngữ cảnh) + Negative Sampling",
          "Khẳng định rõ: sau huấn luyện, mỗi từ chỉ có MỘT vector biểu diễn duy nhất (static) -> hạn chế với từ đa nghĩa"
        ],
        answer: "**1. Giải thích thuật toán Word2Vec**\nWord2Vec (Mikolov et al., 2013) là thuật toán học biểu diễn từ dưới dạng vector số thực dày đặc (dense vectors) dựa trên **giả thuyết phân bố (Distributional Hypothesis)**: *những từ thường xuyên xuất hiện trong ngữ cảnh giống nhau thì có ý nghĩa gần nhau*.\n\nWord2Vec huấn luyện một mạng nơ-ron nông trên cửa sổ ngữ cảnh trượt qua corpus theo một trong hai kiến trúc:\n- **CBOW (Continuous Bag-of-Words)**: Lấy trung bình/tổng các từ ngữ cảnh xung quanh để **dự đoán từ ở trung tâm** (nhanh, tốt cho từ phổ biến).\n- **Skip-gram**: Lấy **từ trung tâm** làm đầu vào để **dự đoán các từ ngữ cảnh xung quanh** (tốt hơn cho từ hiếm và ngữ liệu nhỏ; thường dùng kỹ thuật *Negative Sampling* để tăng tốc huấn luyện).\n\nSau khi tối ưu, hàng tương ứng trong ma trận trọng số đầu vào chính là vector embedding của mỗi từ.\n\n**2. Một từ có một hay nhiều vector trong Word2Vec?**\nTrong Word2Vec truyền thống, sau khi huấn luyện, mỗi từ trong từ điển chỉ có **MỘT vector biểu diễn duy nhất (static embedding)**, không thay đổi theo ngữ cảnh. Đây chính là hạn chế lớn khi gặp từ đa nghĩa hoặc đồng âm."
      },
      {
        id: "eq-lt-25",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 25. Trong mô hình BERT, tại sao một từ có thể có nhiều biểu diễn vec tơ khác nhau trong các câu khác nhau?",
        keyPointsSummary: [
          "BERT dùng kiến trúc Transformer Encoder nhiều lớp với cơ chế Self-Attention hai chiều",
          "Biểu diễn đầu ra của token là tổ hợp có trọng số (alpha_ij) của toàn bộ các token khác trong câu",
          "Khi câu thay đổi -> tập token xung quanh và trọng số attention thay đổi -> vector đầu ra thay đổi (kèm ví dụ từ 'đá' / 'bank')"
        ],
        answer: "Trong **BERT**, một từ có thể nhận nhiều vector biểu diễn khác nhau ở các câu khác nhau vì BERT không chỉ tra cứu một bảng embedding tĩnh mà **tính toán động vector đầu ra đi qua nhiều tầng Transformer Encoder với cơ chế Self-Attention hai chiều**:\n\n1. Ở tầng đầu vào, mỗi token nhận tổng của *token embedding* + *position embedding* + *segment embedding*.\n2. Đi qua từng tầng **Multi-Head Self-Attention**, vector mới của token thứ $i$ được cập nhật thành **tổng có trọng số** của vector Value ($v_j$) từ **mọi token khác** trong câu (cả trái lẫn phải):\n$$a_i = \\sum_{j=1}^{T} \\alpha_{ij} v_j, \\qquad \\alpha_{ij} = \\text{softmax}\\left(\\frac{q_i \\cdot k_j}{\\sqrt{d_k}}\\right)$$\n3. Khi cùng một từ xuất hiện trong hai câu khác nhau, các từ ngữ cảnh $x_j$ thay đổi $\\Rightarrow$ trọng số $\\alpha_{ij}$ và vector đầu ra ở các tầng trên thay đổi theo.\n\n**Ví dụ**: Từ *\"đá\"* trong *\"Anh ấy **đá** bóng\"* chú ý vào *bóng* nên có vector mang nghĩa *hành động thể thao*, còn trong *\"Hòn **đá** rất nặng\"* chú ý vào *hòn, nặng* nên có vector mang nghĩa *vật thể rắn*."
      },
      {
        id: "eq-lt-26",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 26. So sánh biểu diễn ngữ nghĩa của từ bằng WordNet và BERT: ưu điểm và nhược điểm.",
        keyPointsSummary: [
          "WordNet: CSDL từ vựng/synset thủ công -> Ưu (tường minh, dễ giải thích, rõ quan hệ phân cấp); Nhược (tốn công, thiếu từ mới/sắc thái, không tự động theo ngữ cảnh)",
          "BERT: Vector ngữ cảnh học từ dữ liệu lớn -> Ưu (xử lý tốt từ đa nghĩa, đo cosine linh hoạt, bao phủ tốt); Nhược (hộp đen khó giải thích, tốn tài nguyên, có thể mang thiên lệch dữ liệu)"
        ],
        answer: "**1. Biểu diễn ngữ nghĩa bằng WordNet (Dựa trên tri thức từ vựng)**\nWordNet tổ chức từ theo các tập đồng nghĩa (**Synsets**) liên kết bởi các quan hệ tường minh (đồng nghĩa, trái nghĩa, thượng danh/hạ danh, bộ phận/toàn thể).\n- **Ưu điểm**:\n  - Cấu trúc rõ ràng, minh bạch và **rất dễ giải thích** đối với con người.\n  - Biểu diễn tường minh các quan hệ ngữ nghĩa phân cấp phục vụ suy luận logic.\n- **Nhược điểm**:\n  - Phải biên soạn và cập nhật thủ công, tốn rất nhiều công sức và mang tính chủ quan.\n  - **Thiếu từ mới**, tiếng lóng, thuật ngữ chuyên ngành; không phân biệt được **sắc thái nghĩa** trong cùng một synset.\n  - Đo khoảng cách ngữ nghĩa bằng đếm cạnh thiếu chính xác (giả thiết mọi cạnh dài bằng nhau).\n\n**2. Biểu diễn ngữ nghĩa bằng BERT (Dựa trên học sâu theo ngữ cảnh)**\nBERT biểu diễn từ bằng các vector dày nhiều chiều sinh động từ Transformer Encoder hai chiều.\n- **Ưu điểm**:\n  - **Biểu diễn theo ngữ cảnh (Contextual)**: Xử lý xuất sắc từ đa nghĩa và nhập nhằng.\n  - Học tự động từ dữ liệu khổng lồ, xử lý tốt từ mới nhờ subword tokenization, dễ đo tương đồng bằng Cosine Similarity.\n- **Nhược điểm**:\n  - **Khó giải thích (hộp đen)** vì ý nghĩa nằm rải rác trong vector hàng trăm chiều.\n  - Đòi hỏi tài nguyên tính toán (GPU/bộ nhớ) lớn và có thể nhiễm thiên lệch (bias) từ dữ liệu huấn luyện."
      },
      {
        id: "eq-lt-27",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 27. Ngữ nghĩa từ vựng nghiên cứu những vấn đề gì? Phân biệt khái niệm “nghĩa của từ” (word sense) với “từ” (word form).",
        keyPointsSummary: [
          "Nội dung nghiên cứu của Lexical Semantics: nghĩa của từ, quan hệ từ vựng, ràng buộc lựa chọn, phân rã nghĩa & WSD",
          "Word form: hình thức bề mặt (chuỗi ký tự/âm thanh)",
          "Word sense: một nghĩa cụ thể của từ trong ngữ cảnh (kèm ví dụ rõ ràng)"
        ],
        answer: "**1. Ngữ nghĩa từ vựng (Lexical Semantics) nghiên cứu những vấn đề gì?**\nNgữ nghĩa từ vựng là nhánh của ngữ nghĩa học tập trung vào **ý nghĩa của từng từ** và **mạng lưới quan hệ ngữ nghĩa giữa các từ**, bao gồm các vấn đề trọng tâm:\n- Phân loại và phân rã nghĩa của từ (*word senses*).\n- Các **quan hệ từ vựng** giữa các từ (đồng âm, đa nghĩa, đồng nghĩa, trái nghĩa, thượng danh/hạ danh, bộ phận/toàn thể).\n- **Ràng buộc lựa chọn (Selectional Restrictions)**: cấu trúc ràng buộc ngữ nghĩa bên trong vị từ với các tham số (VD: động từ *ăn* đòi hỏi chủ thể là sinh vật sống).\n- Sự tương đồng/khác biệt cấu trúc ngữ nghĩa giữa các ngôn ngữ, mối liên hệ giữa nghĩa từ với cú pháp câu và bài toán **phân giải nhập nhằng nghĩa (WSD)**.\n\n**2. Phân biệt “Từ” (Word Form) và “Nghĩa của từ” (Word Sense)**\n- **Word Form (Hình thức từ)**: Là **vỏ bề mặt** của từ — tức chuỗi ký tự chữ viết hoặc chuỗi âm thanh.\n- **Word Sense (Nghĩa của từ)**: Là **một khía cạnh ý nghĩa riêng biệt** gắn với word form đó trong một ngữ cảnh cụ thể.\n- **Ví dụ**: Cùng một word form *\"play\"* có ít nhất hai word sense: (1) *vở kịch* trong *\"see a play at the theater\"* và (2) *chơi đùa* trong *\"play in the park\"* (tương tự tiếng Việt: word form *\"đá\"* có sense *sút bóng* và sense *tảng đá*)."
      },
      {
        id: "eq-lt-28",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 28. Trình bày định nghĩa và đặc điểm của bốn hiện tượng quan hệ nghĩa cơ bản: đồng âm, đa nghĩa, đồng nghĩa và trái nghĩa. Lấy một ví dụ cho mỗi hiện tượng.",
        keyPointsSummary: [
          "Đồng âm (Homonymy): cùng hình thức/âm thanh, nghĩa khác nhau và không liên quan (VD: đường đi / đường ăn)",
          "Đa nghĩa (Polysemy): 1 từ có nhiều nghĩa có liên hệ với nhau (VD: đầu người / đầu làng / đầu bài)",
          "Đồng nghĩa (Synonymy): khác hình thức, nghĩa giống/gần giống nhau (VD: bắt đầu / khởi đầu)",
          "Trái nghĩa (Antonymy): nghĩa đối lập nhau trên một chiều thuộc tính (VD: cao / thấp)"
        ],
        answer: "1. **Đồng âm (Homonymy)**:\n   - *Định nghĩa & đặc điểm*: Các từ trùng nhau về hình thức âm thanh (hoặc cả chữ viết) nhưng có **nghĩa hoàn toàn khác nhau và không liên quan rõ rệt về nguồn gốc**. Gồm đồng âm đồng tự (*homograph*, VD: *saw*) và đồng âm không đồng tự (*homophone*, VD: *sea/see*).\n   - *Ví dụ*: *\"đường\"* trong **đường đi** và **đường phèn**; tiếng Anh: *bank* (ngân hàng / bờ sông).\n\n2. **Đa nghĩa (Polysemy)**:\n   - *Định nghĩa & đặc điểm*: **Một từ duy nhất** mang nhiều nghĩa khác nhau nhưng các nghĩa đó **có mối liên hệ với nhau** (thường mở rộng theo ẩn dụ/hoán dụ từ một nghĩa gốc).\n   - *Ví dụ*: *\"đầu\"* trong **đầu người**, **đầu làng**, **đầu bài**; hoặc *\"peak\"* (đỉnh núi / cao điểm).\n\n3. **Đồng nghĩa (Synonymy)**:\n   - *Định nghĩa & đặc điểm*: Các từ khác nhau về hình thức âm thanh/chữ viết nhưng có **nghĩa giống hoặc gần giống nhau**, có thể thay thế cho nhau trong một số ngữ cảnh (nhưng thường khác sắc thái biểu cảm).\n   - *Ví dụ*: **cố — gắng — nỗ lực**, **bắt đầu — khởi đầu**; tiếng Anh: *car — automobile*.\n\n4. **Trái nghĩa (Antonymy)**:\n   - *Định nghĩa & đặc điểm*: Các từ có **nghĩa đối lập nhau** xét trên một thuộc tính cụ thể (đối lập nhị phân hoặc hai cực của một thang đo).\n   - *Ví dụ*: **cao — thấp**, **nóng — lạnh**, **tốt — xấu**; tiếng Anh: *dark — light*."
      },
      {
        id: "eq-lt-29",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 29. Trình bày định nghĩa bài toán nhận dạng thực thể đặt tên (NER): đầu vào, đầu ra, các loại thực thể phổ biến và nhãn tương ứng.",
        keyPointsSummary: [
          "Định nghĩa NER: định vị ranh giới và phân loại thực thể có tên trong văn bản",
          "Input (văn bản tách token + tập nhãn) & Output (chuỗi token đã gán nhãn thực thể)",
          "Các loại thực thể phổ biến (PER, ORG, LOC, DATE, MISC) và lược đồ nhãn BIO (B-, I-, O)"
        ],
        answer: "**1. Định nghĩa NER (Named Entity Recognition)**\nNER là bài toán con cốt lõi của Trích xuất thông tin (IE), nhằm **định vị ranh giới** và **phân loại** các cụm từ chỉ đối tượng có tên (thực thể) xuất hiện trong văn bản vào các nhóm định nghĩa trước.\n- **Đầu vào (Input)**: Một câu hoặc đoạn văn bản đã được tách token (kèm tập nhãn định nghĩa trước).\n- **Đầu ra (Output)**: Chuỗi token đã được gán nhãn thực thể tương ứng (theo lược đồ như BIO).\n\n**2. Các loại thực thể phổ biến và nhãn tương ứng**\n| Nhãn | Loại thực thể | Ví dụ |\n|---|---|---|\n| **`PER` (hoặc `PERS`)** | Tên người | *Vũ Hải Quân, Nguyễn Chi Mai* |\n| **`ORG`** | Tên tổ chức, cơ quan, doanh nghiệp | *PTIT, Bộ Khoa học và Công nghệ, Vinamilk* |\n| **`LOC`** | Tên địa điểm, địa danh | *Hà Nội, Việt Nam, Đường Tạ Quang Bửu* |\n| **`DATE` / `TIME`** | Ngày tháng, mốc thời gian | *Ngày 08 tháng 4 năm 2026, năm 1997* |\n| **`MISC`** | Thực thể khác (sự kiện, sản phẩm...) | *World Cup, iPhone* |\n\n**3. Biểu diễn theo lược đồ BIO**\n- **`B-<LOẠI>`** (Beginning): Token bắt đầu một thực thể (VD: `B-PER`, `B-ORG`, `B-LOC`).\n- **`I-<LOẠI>`** (Inside): Các token tiếp theo bên trong cùng thực thể (VD: `I-PER`, `I-ORG`).\n- **`O`** (Outside): Token không thuộc bất kỳ thực thể nào."
      },
      {
        id: "eq-lt-30",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 30. Trích xuất thông tin (IE) là gì? Nêu sự khác biệt cơ bản về mục tiêu và đầu ra giữa trích xuất thông tin và truy xuất thông tin (IR).",
        keyPointsSummary: [
          "Định nghĩa IE: tự động rút trích thông tin có cấu trúc từ văn bản phi cấu trúc (kèm ví dụ)",
          "Định nghĩa IR: tìm kiếm và xếp hạng tài liệu liên quan đến truy vấn",
          "Bảng so sánh mục tiêu, đầu ra và ví dụ giữa IE và IR"
        ],
        answer: "**1. Trích xuất thông tin (IE — Information Extraction) là gì?**\nIE là bài toán tự động tìm và trích chọn các **thông tin có cấu trúc** (thực thể, thuộc tính, quan hệ, sự kiện) từ các **văn bản phi cấu trúc** nhằm lưu trữ vào cơ sở dữ liệu hoặc đồ thị tri thức cho máy tính phân tích.\n- *Ví dụ*: Từ câu *\"PTIT được thành lập năm 1997\"*, IE trích ra bộ ba có cấu trúc: `(PTIT, năm_thành_lập, 1997)`.\n\n**2. Khác biệt cơ bản giữa IE và IR (Information Retrieval)**\n| Tiêu chí | Trích xuất thông tin (IE) | Truy xuất thông tin (IR) |\n|---|---|---|\n| **Mục tiêu** | Đi sâu vào nội dung văn bản để **rút trích thông tin cụ thể** (ai, tổ chức nào, quan hệ gì, thời gian nào). | **Tìm kiếm và xếp hạng các tài liệu** liên quan nhất đến câu truy vấn của người dùng. |\n| **Đầu ra** | **Dữ liệu có cấu trúc** (bảng CSDL, JSON, bộ ba thực thể–quan hệ). | **Danh sách tài liệu / văn bản phi cấu trúc** (kèm điểm liên quan). |\n| **Ví dụ** | Trích tên lãnh đạo, chức vụ, ngày bổ nhiệm từ báo chí. | Máy tìm kiếm Google Search trả về danh sách trang web. |"
      },
      {
        id: "eq-lt-31",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 31. Trình bày định nghĩa bài toán hỏi đáp tự động. Lấy ví dụ 3 dạng câu hỏi, trả lời tương ứng.",
        keyPointsSummary: [
          "Định nghĩa QA: xây dựng hệ thống tự động trả lời câu hỏi của con người bằng ngôn ngữ tự nhiên từ nguồn văn bản/web/KB/CSDL",
          "Nêu 3 dạng câu hỏi rõ ràng kèm cặp Hỏi–Đáp (Factoid, Yes/No, Definition — hoặc Procedural/Cause-Consequence/Comparative)"
        ],
        answer: "**1. Định nghĩa bài toán Hỏi đáp tự động (QA — Question Answering)**\nHỏi đáp tự động là bài toán xây dựng hệ thống có khả năng **tự động hiểu và trả lời trực tiếp câu hỏi của con người bằng ngôn ngữ tự nhiên** (thay vì chỉ trả về danh sách tài liệu như công cụ tìm kiếm). Nguồn tri thức đầu vào có thể là đoạn văn bản, trang web, cơ sở dữ liệu, cơ sở tri thức (Knowledge Base) hoặc kho cặp hỏi–đáp có sẵn.\n\n**2. Ví dụ 3 dạng câu hỏi và câu trả lời tương ứng**\n1. **Câu hỏi sự kiện (Factoid question — Who/Where/When)**:\n   - *Hỏi*: \"Học viện Công nghệ Bưu chính Viễn thông (PTIT) được thành lập năm nào?\"\n   - *Đáp*: \"Năm 1997.\"\n2. **Câu hỏi Đúng/Sai (Yes/No question)**:\n   - *Hỏi*: \"Hà Nội có phải là thủ đô của Việt Nam không?\"\n   - *Đáp*: \"Có.\"\n3. **Câu hỏi định nghĩa (Definition question)**:\n   - *Hỏi*: \"Xử lý ngôn ngữ tự nhiên (NLP) là gì?\"\n   - *Đáp*: \"Là lĩnh vực nghiên cứu giúp máy tính hiểu, phân tích và sinh ngôn ngữ tự nhiên của con người.\"\n\n*(Các dạng khác theo slide Tuần 9: Nguyên nhân–kết quả Why/How, Quy trình Procedural, So sánh Comparative, Liệt kê ví dụ, Quan điểm Opinion.)*"
      },
      {
        id: "eq-lt-32",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 32. Mô tả kiến trúc hai giai đoạn Retriever-Reader. Nêu rõ đầu vào, đầu ra và nhiệm vụ của từng thành phần.",
        keyPointsSummary: [
          "Bối cảnh: Kiến trúc chuẩn cho Hỏi đáp miền mở (Open-Domain QA)",
          "Giai đoạn 1 — Retriever: Input (Q + kho tài liệu D), Nhiệm vụ (lọc nhanh tài liệu liên quan bằng TF-IDF/BM25 hoặc DPR), Output (Top-K đoạn văn P1..PK)",
          "Giai đoạn 2 — Reader: Input (Q + Top-K đoạn văn), Nhiệm vụ (đọc hiểu MRC sâu bằng BERT/BiDAF trích xuất đáp án), Output (câu trả lời cuối A)"
        ],
        answer: "Kiến trúc **Retriever–Reader** là khung chuẩn cho bài toán **Hỏi đáp miền mở (Open-Domain QA)** trên kho tài liệu lớn $\\mathcal{D} = \\{D_1, D_2, \\dots, D_N\\}$ (như toàn bộ Wikipedia), chia xử lý thành **2 giai đoạn**:\n\n```\nCâu hỏi Q + Kho D  --->  [1. Retriever]  --->  Top-K đoạn {P1..PK}  --->  [2. Reader]  --->  Đáp án A\n```\n\n**1. Giai đoạn 1: Retriever (Bộ truy xuất)**\n- **Đầu vào**: Câu hỏi $Q$ và kho tài liệu lớn $\\mathcal{D}$.\n- **Nhiệm vụ**: Tìm kiếm nhanh và thu hẹp không gian từ hàng triệu tài liệu xuống một tập nhỏ các đoạn văn có khả năng chứa câu trả lời cao nhất (dùng tìm kiếm thưa *TF-IDF/BM25* như trong DrQA hoặc tìm kiếm dày *DPR* dùng BERT Bi-Encoder).\n- **Đầu ra**: Danh sách Top-$K$ đoạn văn ứng viên $\\{P_1, P_2, \\dots, P_K\\}$ (VD: $K = 5$ đến $100$).\n\n**2. Giai đoạn 2: Reader (Bộ đọc hiểu)**\n- **Đầu vào**: Câu hỏi $Q$ cùng tập Top-$K$ đoạn văn $\\{P_1, \\dots, P_K\\}$ do Retriever trả về.\n- **Nhiệm vụ**: Phân tích ngữ nghĩa sâu (mô hình đọc hiểu máy MRC như *BiDAF, BERT, ELECTRA*) để xác định chính xác vị trí đoạn trích (*start/end span*) hoặc tổng hợp câu trả lời.\n- **Đầu ra**: Câu trả lời cuối cùng $A$ cho người dùng."
      },
      {
        id: "eq-lt-33",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 33. Trình bày các đặc điểm chính của bộ dữ liệu SQuAD (Stanford Question Answering Dataset): quy mô, nguồn gốc, định dạng câu trả lời, số câu trả lời mẫu cho mỗi câu hỏi và hạn chế của bộ dữ liệu này.",
        keyPointsSummary: [
          "Nguồn gốc: Các đoạn văn từ English Wikipedia (~100-150 từ/đoạn), câu hỏi do cộng đồng tạo",
          "Quy mô: >100.000 mẫu (Context, Question, Answer); SQuAD 1.1 vs SQuAD 2.0 (thêm câu không có đáp án)",
          "Định dạng đáp án: 1 xâu liên tục (extractive span) nằm trong đoạn văn; Số đáp án mẫu: 3 đáp án mẫu/câu hỏi",
          "Hạn chế: chỉ tiếng Anh, bó buộc dạng span trích xuất, kém suy luận đa bước & suy giảm mạnh ngoài miền"
        ],
        answer: "**SQuAD (Stanford Question Answering Dataset)** là bộ dữ liệu chuẩn mực hàng đầu cho bài toán Đọc hiểu máy (MRC), với 5 đặc điểm chính:\n\n1. **Nguồn gốc**: Các đoạn văn (*passages*) dài khoảng $100\\text{--}150$ từ được trích từ **English Wikipedia**; các câu hỏi và đáp án được cộng đồng (*crowdworkers*) tạo và gán nhãn thủ công.\n2. **Quy mô**: Hơn **100.000 mẫu** `(Context, Question, Answer)`. Trong đó **SQuAD v1.1** chỉ gồm câu hỏi chắc chắn có đáp án trong đoạn văn, còn **SQuAD v2.0** bổ sung thêm ~50.000 câu hỏi **không thể trả lời** để buộc mô hình biết từ chối khi thiếu thông tin.\n3. **Định dạng câu trả lời**: Mỗi câu trả lời là một **đoạn xâu liên tục (extractive span)** nằm nguyên vẹn bên trong đoạn văn bản đầu vào (được xác định bởi vị trí `start` và `end`).\n4. **Số câu trả lời mẫu cho mỗi câu hỏi**: Mỗi câu hỏi trong tập đánh giá có **3 câu trả lời mẫu** do nhiều người gán nhãn độc lập, nhằm chấp nhận sự khác biệt nhỏ về ranh giới cách diễn đạt đúng (khi tính EM và F1 sẽ lấy **max** trên 3 mẫu).\n5. **Hạn chế**:\n   - Chủ yếu là tiếng Anh và một miền văn phong bách khoa (Wikipedia).\n   - Không phải câu hỏi thực tế nào cũng có đáp án dạng *span* trích nguyên văn (khó áp dụng cho câu Yes/No, đếm, so sánh hoặc suy luận đa bước).\n   - Mô hình đạt điểm vượt con người trên SQuAD nhưng vẫn **giảm hiệu năng mạnh trên dữ liệu ngoài miền (out-of-domain)** và chưa giải quyết trực tiếp bài toán hỏi đáp miền mở."
      },
      {
        id: "eq-lt-34",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 34. Trình bày ba bước cơ bản của một hệ thống Naive RAG: Indexing, Retrieval và Generation. Ở mỗi bước, nêu rõ đầu vào, đầu ra và kỹ thuật chính được sử dụng.",
        keyPointsSummary: [
          "Khái niệm RAG: kết hợp truy hồi tài liệu ngoài với LLM để giảm hallucination và cập nhật tri thức mới",
          "Bước 1 — Indexing: Input (tài liệu thô), Kỹ thuật (làm sạch, chunking, embedding), Output (chỉ mục Vector DB)",
          "Bước 2 — Retrieval: Input (câu hỏi), Kỹ thuật (embedding câu hỏi + tìm tương đồng Cosine/ANN lấy Top-K), Output (Top-K chunks liên quan)",
          "Bước 3 — Generation: Input (câu hỏi + Top-K chunks ghép prompt), Kỹ thuật (LLM sinh câu trả lời bám ngữ cảnh), Output (câu trả lời cuối)"
        ],
        answer: "**RAG (Retrieval-Augmented Generation)** kết hợp truy xuất kho tri thức bên ngoài với mô hình ngôn ngữ lớn (LLM) nhằm giảm **ảo giác (hallucination)**, cập nhật thông tin mới mà không phải huấn luyện lại LLM và tăng tính minh bạch truy nguồn.\n\nMột hệ thống **Naive RAG** vận hành theo **3 bước cơ bản**:\n\n**1. Bước 1: Indexing (Đánh chỉ số — ngoại tuyến)**\n- **Đầu vào**: Tập tài liệu gốc (PDF, HTML, Word, cơ sở tri thức nội bộ).\n- **Kỹ thuật chính**: Trích xuất & làm sạch văn bản $\\rightarrow$ chia nhỏ văn bản thành các đoạn vừa phải (**Text Chunking**) $\\rightarrow$ chuyển từng chunk thành vector ngữ nghĩa bằng mô hình **Embedding** $\\rightarrow$ lập chỉ mục lưu vào **Vector Database**.\n- **Đầu ra**: Cơ sở dữ liệu vector đã đánh chỉ mục sẵn sàng tìm kiếm.\n\n**2. Bước 2: Retrieval (Truy hồi — trực tuyến)**\n- **Đầu vào**: Câu hỏi (query) của người dùng.\n- **Kỹ thuật chính**: Mã hóa câu hỏi thành vector bằng **cùng mô hình Embedding**, sau đó tính độ tương đồng vector (**Cosine Similarity / tìm kiếm láng giềng gần nhất ANN**) với Vector Database để chọn ra **Top-$K$ chunks** gần nhất.\n- **Đầu ra**: Danh sách Top-$K$ đoạn ngữ cảnh liên quan nhất.\n\n**3. Bước 3: Generation (Tạo văn bản — trực tuyến)**\n- **Đầu vào**: Câu hỏi gốc của người dùng + Top-$K$ đoạn ngữ cảnh vừa truy hồi.\n- **Kỹ thuật chính**: Ghép câu hỏi và ngữ cảnh thành một **Prompt** có cấu trúc (yêu cầu trả lời dựa trên tài liệu cung cấp) rồi đưa vào **LLM** sinh văn bản.\n- **Đầu ra**: Câu trả lời tự nhiên cuối cùng bám sát dữ liệu thực tế (có thể kèm trích dẫn nguồn)."
      },
      {
        id: "eq-bt-1",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài 1 (HMM/POS Tagging & Viterbi). Cho corpus huấn luyện gồm 4 câu:\n`<s>` she/PRO likes/VERB fish/NOUN `</s>`\n`<s>` he/PRO eats/VERB rice/NOUN `</s>`\n`<s>` she/PRO eats/VERB fish/NOUN `</s>`\n`<s>` he/PRO likes/VERB rice/NOUN `</s>`\n\na) Tính ma trận chuyển trạng thái A (bao gồm trạng thái `<s>` và `</s>`).\nb) Tính ma trận phát xạ B cho các từ: she, he, likes, eats, fish, rice.\nc) Tính xác suất để chuỗi từ “he likes rice” đi kèm với chuỗi nhãn “PRO VERB NOUN”.\nd) Sử dụng thuật toán Viterbi để tìm chuỗi nhãn tối ưu cho câu: “she eats rice”. Tính xác suất của chuỗi nhãn tối ưu này.",
        keyPointsSummary: [
          "Ma trận A: P(PRO|<s>)=1, P(VERB|PRO)=1, P(NOUN|VERB)=1, P(</s>|NOUN)=1, các ô còn lại = 0",
          "Ma trận B: mỗi nhãn phát xạ 2 từ đều nhau với xác suất 2/4 = 1/2 = 0.5",
          "Câu c: P(he likes rice, PRO VERB NOUN) = 1 × 1/2 × 1 × 1/2 × 1 × 1/2 × 1 = 1/8 = 0.125",
          "Câu d: Bảng Viterbi 3 bước -> v1(PRO)=0.5, v2(VERB)=0.25, v3(NOUN)=0.125 -> she/PRO eats/VERB rice/NOUN (P=0.125)"
        ],
        answer: "**a) Ma trận chuyển trạng thái $A$**\nChuỗi nhãn của cả 4 câu huấn luyện đều là: `` `<s>` `` $\\to$ `PRO` $\\to$ `VERB` $\\to$ `NOUN` $\\to$ `` `</s>` ``.\n- Đếm tần suất: $C(\\langle s\\rangle) = C(\\text{PRO}) = C(\\text{VERB}) = C(\\text{NOUN}) = 4$.\n- Các cặp chuyển khác $0$: $C(\\langle s\\rangle, \\text{PRO}) = C(\\text{PRO}, \\text{VERB}) = C(\\text{VERB}, \\text{NOUN}) = C(\\text{NOUN}, \\langle /s\\rangle) = 4$.\n- Công thức $A_{ij} = P(t_j \\mid t_i) = \\frac{C(t_i, t_j)}{C(t_i)}$ cho:\n$$P(\\text{PRO} \\mid \\langle s\\rangle) = \\frac{4}{4} = 1, \\quad P(\\text{VERB} \\mid \\text{PRO}) = \\frac{4}{4} = 1, \\quad P(\\text{NOUN} \\mid \\text{VERB}) = \\frac{4}{4} = 1, \\quad P(\\langle /s\\rangle \\mid \\text{NOUN}) = \\frac{4}{4} = 1$$\n\n| Từ \\ Sang | `<s>` | `PRO` | `VERB` | `NOUN` | `</s>` |\n|---|---|---|---|---|---|\n| **`<s>`** | 0 | **1** | 0 | 0 | 0 |\n| **`PRO`** | 0 | 0 | **1** | 0 | 0 |\n| **`VERB`** | 0 | 0 | 0 | **1** | 0 |\n| **`NOUN`** | 0 | 0 | 0 | 0 | **1** |\n| **`</s>`** | 0 | 0 | 0 | 0 | 0 |\n\n**b) Ma trận phát xạ $B$**\nCông thức $B_j(w) = P(w \\mid t_j) = \\frac{C(t_j, w)}{C(t_j)}$:\n- Với `PRO` ($C=4$): `she` (2 lần), `he` (2 lần) $\\Rightarrow P(\\text{she} \\mid \\text{PRO}) = P(\\text{he} \\mid \\text{PRO}) = \\frac{2}{4} = \\frac{1}{2} = 0.5$.\n- Với `VERB` ($C=4$): `likes` (2 lần), `eats` (2 lần) $\\Rightarrow P(\\text{likes} \\mid \\text{VERB}) = P(\\text{eats} \\mid \\text{VERB}) = \\frac{2}{4} = \\frac{1}{2} = 0.5$.\n- Với `NOUN` ($C=4$): `fish` (2 lần), `rice` (2 lần) $\\Rightarrow P(\\text{fish} \\mid \\text{NOUN}) = P(\\text{rice} \\mid \\text{NOUN}) = \\frac{2}{4} = \\frac{1}{2} = 0.5$.\n\n| Nhãn \\ Từ | she | he | likes | eats | fish | rice |\n|---|---|---|---|---|---|---|\n| **`PRO`** | **1/2** | **1/2** | 0 | 0 | 0 | 0 |\n| **`VERB`** | 0 | 0 | **1/2** | **1/2** | 0 | 0 |\n| **`NOUN`** | 0 | 0 | 0 | 0 | **1/2** | **1/2** |\n\n**c) Tính $P(\\text{he likes rice},\\; \\text{PRO VERB NOUN})$**\n$$P(W, T) = P(\\text{PRO}\\mid\\langle s\\rangle)\\cdot P(\\text{he}\\mid\\text{PRO})\\cdot P(\\text{VERB}\\mid\\text{PRO})\\cdot P(\\text{likes}\\mid\\text{VERB})\\cdot P(\\text{NOUN}\\mid\\text{VERB})\\cdot P(\\text{rice}\\mid\\text{NOUN})\\cdot P(\\langle /s\\rangle\\mid\\text{NOUN})$$\n$$= 1 \\times \\frac{1}{2} \\times 1 \\times \\frac{1}{2} \\times 1 \\times \\frac{1}{2} \\times 1 = \\frac{1}{8} = 0.125$$\n\n**d) Thuật toán Viterbi cho câu “she eats rice”**\nCông thức truy hồi: $v_t(j) = \\max_i [v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t)]$.\n\n1. **Bước 1 ($t=1$, từ `she`)**:\n   - $v_1(\\text{PRO}) = P(\\text{PRO}\\mid\\langle s\\rangle)\\cdot P(\\text{she}\\mid\\text{PRO}) = 1 \\times 0.5 = 0.5$ (`bp` = `` `<s>` ``)\n   - $v_1(\\text{VERB}) = 0 \\times 0 = 0$; $v_1(\\text{NOUN}) = 0 \\times 0 = 0$.\n2. **Bước 2 ($t=2$, từ `eats`)**:\n   - $v_2(\\text{PRO}) = \\max_i [v_1(i) A_{i,\\text{PRO}} \\cdot 0] = 0$.\n   - $v_2(\\text{VERB}) = \\max\\big(0.5 \\times 1 \\times 0.5,\\; 0 \\times 0 \\times 0.5,\\; 0 \\times 0 \\times 0.5\\big) = 0.25$ (`bp` = `PRO`).\n   - $v_2(\\text{NOUN}) = \\max_i [v_1(i) A_{i,\\text{NOUN}} \\cdot 0] = 0$.\n3. **Bước 3 ($t=3$, từ `rice`)**:\n   - $v_3(\\text{PRO}) = 0$; $v_3(\\text{VERB}) = 0$.\n   - $v_3(\\text{NOUN}) = \\max\\big(0 \\times 0 \\times 0.5,\\; 0.25 \\times 1 \\times 0.5,\\; 0 \\times 0 \\times 0.5\\big) = 0.125$ (`bp` = `VERB`).\n4. **Bước kết thúc (chuyển sang `` `</s>` ``)**:\n   - $P^* = \\max_i [v_3(i) \\cdot P(\\langle /s\\rangle \\mid i)] = v_3(\\text{NOUN}) \\cdot 1 = 0.125 \\times 1 = 0.125$ (trạng thái cuối = `NOUN`).\n\n| Bước / Từ | `PRO` | `VERB` | `NOUN` |\n|---|---|---|---|\n| $t=1$: **she** | **0.5** (`bp: <s>`) | 0 | 0 |\n| $t=2$: **eats** | 0 | **0.25** (`bp: PRO`) | 0 |\n| $t=3$: **rice** | 0 | 0 | **0.125** (`bp: VERB`) |\n\n**Truy vết backpointer**: `rice -> NOUN` $\\leftarrow$ `eats -> VERB` $\\leftarrow$ `she -> PRO`.\n**Kết luận**: Chuỗi nhãn tối ưu là **`she/PRO eats/VERB rice/NOUN`** với xác suất **$P = \\frac{1}{8} = 0.125$**."
      },
      {
        id: "eq-bt-2",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài 2 (Unigram, Bigram, Laplace Smoothing & Perplexity). Cho corpus huấn luyện gồm 4 câu:\n`<s>` em yêu học NLP `</s>`\n`<s>` anh học NLP rất vui `</s>`\n`<s>` em học rất chăm `</s>`\n`<s>` anh yêu NLP `</s>`\n\nCho tập từ vựng V = {em, yêu, học, NLP, anh, rất, vui, chăm, `</s>`}.\na) Xây dựng mô hình ngôn ngữ unigram và bigram (không làm trơn)?\nb) Tính xác suất câu test P(`<s>` anh chăm học `</s>`) bằng mô hình bigram không làm trơn. Kết quả có vấn đề gì không? Giải thích.\nc) Xây dựng mô hình ngôn ngữ unigram (làm trơn Laplace)?\nd) Tính xác suất câu test P(`<s>` anh chăm học `</s>`) bằng mô hình bigram đã làm trơn.\ne) Tính perplexity của mô hình bigram sau khi làm trơn trên câu test: “anh chăm học”.",
        keyPointsSummary: [
          "|V| = 9, tổng số token Unigram N = 20 (không đếm <s>, có đếm </s>); C(<s>) = 4",
          "Câu b: P_MLE = 0 vì C(anh, chăm) = 0 -> Zero-probability problem",
          "Câu c: Unigram Laplace có mẫu số chung N + |V| = 20 + 9 = 29",
          "Câu d: P_Laplace = (3/13) × (1/11) × (1/10) × (1/12) = 3/17160 = 1/5720 ≈ 0.0001748",
          "Câu e: Với N = 4 (gồm </s>): PP = 5720^(1/4) ≈ 8.70 (ghi chú: nếu N = 3 từ nội dung thì PP = 5720^(1/3) ≈ 17.88)"
        ],
        answer: "**a) Mô hình Unigram và Bigram không làm trơn (MLE)**\nTập từ vựng $V$ có kích thước $|V| = 9$ (gồm `` `</s>` ``, không gồm `` `<s>` ``). Tổng số token thuộc $V$ trong corpus là $N = 20$; ngoài ra $C(\\langle s\\rangle) = 4$ (4 câu).\n\n**Bảng Unigram MLE ($P(w) = C(w)/20$)**:\n| Từ $w$ | em | yêu | học | NLP | anh | rất | vui | chăm | `</s>` |\n|---|---|---|---|---|---|---|---|---|---|\n| $C(w)$ | 2 | 2 | 3 | 3 | 2 | 2 | 1 | 1 | 4 |\n| $P(w)$ | 2/20 | 2/20 | 3/20 | 3/20 | 2/20 | 2/20 | 1/20 | 1/20 | 4/20 |\n\n**Bảng các Bigram xuất hiện ($P(w_i \\mid w_{i-1}) = C(w_{i-1}, w_i)/C(w_{i-1})$)** *(các bigram khác có xác suất $= 0$)*:\n| Bigram | Count | $P_{\\text{MLE}}$ | Bigram | Count | $P_{\\text{MLE}}$ |\n|---|---|---|---|---|---|\n| `<s>` em | 2 | 2/4 = 1/2 | học NLP | 2 | 2/3 |\n| `<s>` anh | 2 | 2/4 = 1/2 | học rất | 1 | 1/3 |\n| em yêu | 1 | 1/2 | NLP `</s>` | 2 | 2/3 |\n| em học | 1 | 1/2 | NLP rất | 1 | 1/3 |\n| anh học | 1 | 1/2 | rất vui | 1 | 1/2 |\n| anh yêu | 1 | 1/2 | rất chăm | 1 | 1/2 |\n| yêu học | 1 | 1/2 | vui `</s>` | 1 | 1/1 = 1 |\n| yêu NLP | 1 | 1/2 | chăm `</s>` | 1 | 1/1 = 1 |\n\n**b) Xác suất câu test bằng Bigram không làm trơn**\n$$P(\\langle s\\rangle\\text{ anh chăm học }\\langle /s\\rangle) = P(\\text{anh}\\mid\\langle s\\rangle)\\cdot P(\\text{chăm}\\mid\\text{anh})\\cdot P(\\text{học}\\mid\\text{chăm})\\cdot P(\\langle /s\\rangle\\mid\\text{học})$$\n$$= \\frac{2}{4} \\times \\frac{0}{2} \\times \\frac{0}{1} \\times \\frac{0}{3} = 0$$\n- **Vấn đề**: Xác suất câu test bằng **$0$** — đây là **vấn đề xác suất bằng 0 (Zero-probability / Zero-frequency problem)**. Chỉ cần một bigram hợp nghĩa (*anh chăm*, *chăm học*, *học* `` `</s>` ``) chưa từng xuất hiện trong tập train, mô hình MLE gán $P = 0$ cho toàn bộ câu (và Perplexity $= \\infty$).\n\n**c) Mô hình Unigram làm trơn Laplace**\nCông thức: $P_{\\text{Lap}}(w) = \\frac{C(w) + 1}{N + |V|} = \\frac{C(w) + 1}{20 + 9} = \\frac{C(w) + 1}{29}$.\n\n| Từ $w$ | em | yêu | học | NLP | anh | rất | vui | chăm | `</s>` |\n|---|---|---|---|---|---|---|---|---|---|\n| $P_{\\text{Lap}}(w)$ | 3/29 | 3/29 | 4/29 | 4/29 | 3/29 | 3/29 | 2/29 | 2/29 | 5/29 |\n*(Kiểm tra tổng tử số: $3+3+4+4+3+3+2+2+5 = 29 \\Rightarrow \\sum P = 1$.)*\n\n**d) Xác suất câu test bằng Bigram đã làm trơn Laplace**\nCông thức: $P_{\\text{Lap}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i) + 1}{C(w_{i-1}) + |V|}$ với $|V| = 9$:\n- $P_{\\text{Lap}}(\\text{anh} \\mid \\langle s\\rangle) = \\frac{2 + 1}{4 + 9} = \\frac{3}{13}$\n- $P_{\\text{Lap}}(\\text{chăm} \\mid \\text{anh}) = \\frac{0 + 1}{2 + 9} = \\frac{1}{11}$\n- $P_{\\text{Lap}}(\\text{học} \\mid \\text{chăm}) = \\frac{0 + 1}{1 + 9} = \\frac{1}{10}$\n- $P_{\\text{Lap}}(\\langle /s\\rangle \\mid \\text{học}) = \\frac{0 + 1}{3 + 9} = \\frac{1}{12}$\n\nNhân lại:\n$$P_{\\text{Lap}}(\\langle s\\rangle\\text{ anh chăm học }\\langle /s\\rangle) = \\frac{3}{13} \\times \\frac{1}{11} \\times \\frac{1}{10} \\times \\frac{1}{12} = \\frac{3}{17160} = \\frac{1}{5720} \\approx 0.0001748$$\n\n**e) Perplexity trên câu test “anh chăm học”**\nTheo chuẩn Jurafsky & Martin (tính số token được dự đoán bao gồm token kết thúc `` `</s>` ``: `anh, chăm, học,` `` `</s>` `` $\\Rightarrow N = 4$, khớp với 4 thừa số xác suất ở câu d):\n$$PP(W) = P(W)^{-\\frac{1}{N}} = \\left(\\frac{1}{5720}\\right)^{-\\frac{1}{4}} = 5720^{1/4} \\approx 8.6966 \\approx \\mathbf{8.70}$$\n*(Ghi chú quy ước: Nếu chỉ tính $N = 3$ từ nội dung không gồm `` `</s>` `` thì $PP = 5720^{1/3} \\approx 17.88$. Trong bài thi tự luận cần ghi rõ quy ước $N=4$ như trên.)*"
      },
      {
        id: "eq-bt-3",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài 3 (TF-IDF & Naive Bayes). Cho tập dữ liệu huấn luyện:\nPositive: “good quality product” | “great value and quality”\nNegative: “bad product poor value” | “very poor quality”\nVà câu test: “great quality product”\n\na) Tính TF-IDF của từ “quality” trong document D1 = “good quality product”, với corpus gồm cả 4 documents trên.\nb) Sử dụng thuật toán Naive Bayes (có Laplace smoothing) để phân loại câu test.\nc) Nếu câu test là “not a great quality product”, mô hình Naive Bayes có xu hướng phân loại sai không? Tại sao? Đề xuất một kỹ thuật tiền xử lý để cải thiện.",
        keyPointsSummary: [
          "Câu a: TF(quality, D1) = 1/3; N = 4, df(quality) = 3 -> Slide IDF ln(4/3) => TF-IDF ≈ 0.0959 (log10 => 0.0416); Sklearn smooth IDF ln(5/4)+1 ≈ 1.2231 => TF-IDF ≈ 0.4077",
          "Câu b: |V| = 9, P(Pos) = P(Neg) = 1/2, N_pos = N_neg = 7, mẫu Laplace = 16 -> Score(Pos) = 3/2048 ≈ 0.001465 > Score(Neg) = 1/2048 ≈ 0.000488 -> Positive",
          "Câu c: Có xu hướng phân loại sai thành Positive (BoW độc lập, bỏ qua/không hiểu 'not'); cải thiện bằng giữ 'not', gắn tiền tố NOT_ (not_great), dùng bigram hoặc BERT"
        ],
        answer: "**a) Tính TF-IDF của từ “quality” trong $D_1 =$ “good quality product”**\n- Trong $D_1$ (3 từ): `quality` xuất hiện $1$ lần $\\Rightarrow \\text{TF}(\\text{quality}, D_1) = \\frac{1}{3} \\approx 0.3333$.\n- Trên corpus gồm $N = 4$ tài liệu: `quality` xuất hiện trong $D_1, D_2, D_4 \\Rightarrow \\text{df}(\\text{quality}) = 3$.\n- **Theo công thức chuẩn Slide Tuần 5** ($\\text{IDF}(t) = \\log(N/\\text{df}(t))$):\n  - Với logarit tự nhiên $\\ln$: $\\text{IDF} = \\ln(4/3) \\approx 0.2877 \\Rightarrow \\text{TF-IDF} = \\frac{1}{3} \\times 0.2877 \\approx \\mathbf{0.0959}$.\n  - Với logarit cơ số 10 $\\log_{10}$: $\\text{IDF} = \\log_{10}(4/3) \\approx 0.1249 \\Rightarrow \\text{TF-IDF} = \\frac{1}{3} \\times 0.1249 \\approx \\mathbf{0.0416}$.\n- **Theo công thức IDF có làm trơn (Scikit-learn / Đề cương DOCX)** ($\\text{IDF}_{\\text{smooth}}(t) = \\ln\\left(\\frac{N+1}{\\text{df}(t)+1}\\right) + 1$):\n  $$\\text{IDF}_{\\text{smooth}}(\\text{quality}) = \\ln\\left(\\frac{4+1}{3+1}\\right) + 1 = \\ln(1.25) + 1 \\approx 0.2231 + 1 = 1.2231$$\n  $$\\text{TF-IDF}(\\text{quality}, D_1) = \\frac{1}{3} \\times 1.2231 \\approx \\mathbf{0.4077}$$\n*(Khi làm bài thi, chỉ cần nêu rõ công thức mình sử dụng; khuyến khích trình bày công thức chuẩn slide hoặc ghi rõ cả hai để tuyệt đối an toàn.)*\n\n**b) Phân loại câu test “great quality product” bằng Naive Bayes (Laplace)**\n1. **Tập từ vựng $V$**: $\\{\\text{good, quality, product, great, value, and, bad, poor, very}\\} \\Rightarrow |V| = 9$.\n2. **Xác suất tiên nghiệm (Prior)**: $P(\\text{Pos}) = \\frac{2}{4} = \\frac{1}{2}$; $P(\\text{Neg}) = \\frac{2}{4} = \\frac{1}{2}$.\n3. **Lớp Positive**: Gồm 7 token (`good quality product great value and quality`) $\\Rightarrow N_{\\text{pos}} = 7$, mẫu số Laplace $= N_{\\text{pos}} + |V| = 7 + 9 = 16$.\n   - $P(\\text{great}\\mid\\text{Pos}) = \\frac{1+1}{16} = \\frac{2}{16}$; $P(\\text{quality}\\mid\\text{Pos}) = \\frac{2+1}{16} = \\frac{3}{16}$; $P(\\text{product}\\mid\\text{Pos}) = \\frac{1+1}{16} = \\frac{2}{16}$.\n   - $\\text{Score}(\\text{Pos}) = \\frac{1}{2} \\times \\frac{2}{16} \\times \\frac{3}{16} \\times \\frac{2}{16} = \\frac{12}{8192} = \\frac{3}{2048} \\approx \\mathbf{0.001465}$.\n4. **Lớp Negative**: Gồm 7 token (`bad product poor value very poor quality`) $\\Rightarrow N_{\\text{neg}} = 7$, mẫu số Laplace $= N_{\\text{neg}} + |V| = 7 + 9 = 16$.\n   - $P(\\text{great}\\mid\\text{Neg}) = \\frac{0+1}{16} = \\frac{1}{16}$; $P(\\text{quality}\\mid\\text{Neg}) = \\frac{1+1}{16} = \\frac{2}{16}$; $P(\\text{product}\\mid\\text{Neg}) = \\frac{1+1}{16} = \\frac{2}{16}$.\n   - $\\text{Score}(\\text{Neg}) = \\frac{1}{2} \\times \\frac{1}{16} \\times \\frac{2}{16} \\times \\frac{2}{16} = \\frac{4}{8192} = \\frac{1}{2048} \\approx \\mathbf{0.000488}$.\n5. **Kết luận**: Vì $\\text{Score}(\\text{Pos}) = \\frac{3}{2048} > \\text{Score}(\\text{Neg}) = \\frac{1}{2048}$ (gấp 3 lần), câu test được phân loại là **Positive**.\n\n**c) Phân tích câu “not a great quality product” & Giải pháp tiền xử lý**\n- **Nhận định**: **Có**, mô hình Naive Bayes có xu hướng **phân loại sai thành Positive**.\n- **Nguyên nhân**:\n  1. Naive Bayes hoạt động theo **Bag-of-Words** với giả thiết các từ độc lập, hoàn toàn bỏ qua trật tự và quan hệ cú pháp phủ định giữa `not` và `great`.\n  2. Trong tập huấn luyện trên, hai từ `not` và `a` đều không xuất hiện (OOV — bị bỏ qua ở bước dự đoán, hoặc thường bị xóa nhầm ở bước lọc stopwords) $\\Rightarrow$ câu test suy biến thành đúng `\"great quality product\"` và bị gán nhãn **Positive**!\n- **Kỹ thuật tiền xử lý cải thiện**:\n  1. **Giữ lại từ phủ định & Gắn tiền tố phạm vi phủ định (`Negation Tagging`)**: Chuyển mọi từ đứng sau từ phủ định (`not`, `never`, `không`) đến dấu câu kế tiếp thành token mới có tiền tố `NOT_` (VD: `not a great quality product` $\\rightarrow$ `NOT_great NOT_quality NOT_product`).\n  2. **Sử dụng đặc trưng Bigram / N-gram**: Tạo các cặp như `not great` để mô hình học trực tiếp sắc thái tiêu cực của cụm phủ định (hoặc chuyển sang mô hình ngữ cảnh như LSTM / BERT)."
      },
      {
        id: "eq-bt-4",
        category: "Bài tập đề cương",
        difficulty: "Khó",
        question: "Bài 4 (CFG, CNF, CKY & PCFG). Cho văn phạm CFG sau:\nS → NP VP | VP\nNP → Det N | NP PP | N\nVP → V | V NP | VP PP\nPP → P NP\nDet → “một” | “con”\nN → “mèo” | “chuột” | “bẫy”\nV → “bắt” | “thấy”\nP → “trong”\n\na) Vẽ cây cú pháp cho câu: “con mèo bắt con chuột trong bẫy”. Nếu có hiện tượng nhập nhằng, hãy chỉ ra và vẽ cây cú pháp thứ hai tương ứng.\nb) Chuyển văn phạm con sau sang dạng CNF (thực hiện đầy đủ các bước):\nS → VP | NP VP ; VP → V NP | V NP PP | ε ; PP → P NP\nc) Với văn phạm CNF rút gọn sau và câu “mèo bắt chuột” (w1=mèo, w2=bắt, w3=chuột): S → NP VP; NP → N; VP → V NP; N → “mèo” | “chuột”; V → “bắt”. Điền đầy đủ bảng CKY 3×3 và kết luận câu có đúng ngữ pháp không.\nd) Cho thêm xác suất PCFG: P(VP → V NP) = 0.7, P(VP → VP PP) = 0.3, P(PP → P NP) = 1.0, P(NP → NP PP) = 0.25. Nếu câu “con mèo bắt chuột trong bẫy” có 2 cây cú pháp thì bộ phân tích sẽ ưu tiên cách hiểu nào? Tại sao?",
        keyPointsSummary: [
          "Câu a: Nhập nhằng PP-attachment (cụm 'trong bẫy' gắn vào NP 'con chuột' hoặc gắn vào VP 'bắt con chuột') -> vẽ 2 cây cú pháp",
          "Câu b: 4 bước CNF: (1) S0 -> S, (2) Khử VP -> ε (thêm S0 -> ε và S -> NP), (3) Khử Unit S0->S & S->VP (ghi chú S->NP), (4) Đặt X1 -> NP PP để nhị phân hóa V NP PP -> V X1",
          "Câu c: Bảng CKY 3×3: [1,1]={N,NP}, [2,2]={V}, [3,3]={N,NP}, [1,2]=∅, [2,3]={VP}, [1,3]={S} -> Đúng ngữ pháp",
          "Câu d: P(Cây 1 - gắn NP) = 0.7×0.25×1.0×C = 0.175C < P(Cây 2 - gắn VP) = 0.3×0.7×1.0×C = 0.21C -> Ưu tiên gắn vào VP"
        ],
        answer: "**a) Cây cú pháp & Nhập nhằng câu “con mèo bắt con chuột trong bẫy”**\nTừ loại: `con/Det` `mèo/N` `bắt/V` `con/Det` `chuột/N` `trong/P` `bẫy/N`. Cụm `trong bẫy` là một `PP` (`PP -> P NP`, `NP -> N`). Câu xảy ra **nhập nhằng cú pháp dạng PP-attachment ambiguity** vì `PP` có thể gắn vào `NP` hoặc vào `VP`:\n\n- **Cách hiểu 1 (PP gắn vào NP)**: `con mèo bắt [con chuột trong bẫy]` — con mèo bắt con chuột đang nằm trong bẫy.\n```text\nS\n├── NP\n│   ├── Det: con\n│   └── N: mèo\n└── VP\n    ├── V: bắt\n    └── NP\n        ├── NP\n        │   ├── Det: con\n        │   └── N: chuột\n        └── PP\n            ├── P: trong\n            └── NP -> N: bẫy\n```\n\n- **Cách hiểu 2 (PP gắn vào VP)**: `con mèo [bắt con chuột] trong bẫy` — hành động bắt con chuột diễn ra ở bên trong cái bẫy.\n```text\nS\n├── NP\n│   ├── Det: con\n│   └── N: mèo\n└── VP\n    ├── VP\n    │   ├── V: bắt\n    │   └── NP\n    │       ├── Det: con\n    │       └── N: chuột\n    └── PP\n        ├── P: trong\n        └── NP -> N: bẫy\n```\n\n**b) Chuyển văn phạm con sang dạng chuẩn Chomsky (CNF)**\nVăn phạm con: `S -> VP | NP VP`; `VP -> V NP | V NP PP | ε`; `PP -> P NP`.\n\n1. **Bước 1 — Thêm ký hiệu khởi đầu mới $S_0$** (vì $S$ có thể sinh $\\varepsilon$ qua $S \\to VP \\to \\varepsilon$):\n   `S0 -> S` ; `S -> VP | NP VP` ; `VP -> V NP | V NP PP | ε` ; `PP -> P NP`.\n2. **Bước 2 — Khử luật sinh rỗng ($\\varepsilon$-production)**:\n   - Các biến nullable: `VP`, `S`, `S0`.\n   - Xóa `VP -> ε`. Từ `S -> NP VP` sinh thêm `S -> NP`; từ `S0 -> S` và `S -> VP` cho phép `S0 -> ε`.\n   - Văn phạm trở thành: `S0 -> S | ε` ; `S -> VP | NP VP | NP` ; `VP -> V NP | V NP PP` ; `PP -> P NP`.\n3. **Bước 3 — Khử luật đơn vị (Unit productions: `S0 -> S`, `S -> VP`, `S -> NP`)**:\n   - Thay `S -> VP` bởi các vế phải của `VP`: `S -> V NP | V NP PP`.\n   - Thay `S0 -> S` bởi các luật không đơn vị của `S`: `S0 -> ε | NP VP | V NP | V NP PP`.\n   - *(Ghi chú về `S -> NP` và `S0 -> NP`: trong văn phạm con không liệt kê luật triển khai của `NP`; nếu gắn với văn phạm đầy đủ ở câu a `NP -> Det N | NP PP | N`, ta thay tiếp `NP` bằng `Det N | NP PP | \"mèo\" | \"chuột\" | \"bẫy\"` cho cả `S` và `S0`.)*\n4. **Bước 4 — Nhị phân hóa luật có $\\ge 3$ ký hiệu (`V NP PP`)**:\n   - Đặt biến phụ `X1 -> NP PP`, thay mọi `V NP PP` thành `V X1`.\n\n**Kết quả CNF của văn phạm con**:\n```text\nS0 -> ε | NP VP | V NP | V X1\nS  -> NP VP | V NP | V X1\nVP -> V NP | V X1\nX1 -> NP PP\nPP -> P NP\n```\n\n**c) Bảng CKY $3 \\times 3$ cho câu “mèo bắt chuột”**\nVới $w_1 = \\text{mèo}, w_2 = \\text{bắt}, w_3 = \\text{chuột}$:\n- **Độ dài 1 (đường chéo chính — áp dụng thêm luật đơn vị `NP -> N`)**:\n  - `[1, 1]` (`mèo`): `N -> mèo` và `NP -> N` $\\Rightarrow \\{\\text{N, NP}\\}$.\n  - `[2, 2]` (`bắt`): `V -> bắt` $\\Rightarrow \\{\\text{V}\\}$.\n  - `[3, 3]` (`chuột`): `N -> chuột` và `NP -> N` $\\Rightarrow \\{\\text{N, NP}\\}$.\n- **Độ dài 2**:\n  - `[1, 2]` (`mèo bắt`): ghép `[1,1]+[2,2]` = `{N, NP} + {V}` $\\rightarrow$ không có luật nào $\\Rightarrow \\emptyset$.\n  - `[2, 3]` (`bắt chuột`): ghép `[2,2]+[3,3]` = `{V} + {N, NP}` $\\rightarrow$ khớp `VP -> V NP` $\\Rightarrow \\{\\text{VP}\\}$.\n- **Độ dài 3**:\n  - `[1, 3]` (`mèo bắt chuột`): tách $k=1$ ghép `[1,1]+[2,3]` = `{N, NP} + {VP}` $\\rightarrow$ khớp `S -> NP VP` $\\Rightarrow \\{\\text{S}\\}$; tách $k=2$ ghép `[1,2]+[3,3]` = $\\emptyset + \\{\\text{N, NP}\\} \\Rightarrow \\emptyset$.\n\n| $i \\setminus j$ | 1 (`mèo`) | 2 (`bắt`) | 3 (`chuột`) |\n|---|---|---|---|\n| **1 (`mèo`)** | `{N, NP}` | $\\emptyset$ | **`{S}`** |\n| **2 (`bắt`)** | — | `{V}` | `{VP}` |\n| **3 (`chuột`)** | — | — | `{N, NP}` |\n\n**Kết luận**: Ô phủ toàn câu `[1, 3]` chứa ký hiệu khởi đầu **`S`** $\\Rightarrow$ câu “mèo bắt chuột” **đúng ngữ pháp**.\n\n**d) So sánh xác suất PCFG cho câu “con mèo bắt chuột trong bẫy”**\nGọi $C > 0$ là tích xác suất của toàn bộ các luật giống nhau giữa 2 cây (`S -> NP VP`, `NP -> Det N`, `NP -> N`, các luật từ vựng `Det, N, V, P`). Hai cây chỉ khác nhau ở các luật cấu trúc gắn `PP`:\n- **Cây 1 (PP gắn vào NP — “con mèo bắt [chuột trong bẫy]”)**: dùng `VP -> V NP` ($0.7$), `NP -> NP PP` ($0.25$), `PP -> P NP` ($1.0$):\n$$P(T_1) = 0.7 \\times 0.25 \\times 1.0 \\times C = \\mathbf{0.175\\,C}$$\n- **Cây 2 (PP gắn vào VP — “con mèo [bắt chuột] trong bẫy”)**: dùng `VP -> VP PP` ($0.3$), `VP -> V NP` ($0.7$), `PP -> P NP` ($1.0$):\n$$P(T_2) = 0.3 \\times 0.7 \\times 1.0 \\times C = \\mathbf{0.21\\,C}$$\n\n**Kết luận**: Vì $0.21\\,C > 0.175\\,C$, bộ phân tích PCFG sẽ ưu tiên **Cây 2 (PP gắn vào VP — hành động bắt chuột diễn ra trong bẫy)** vì có xác suất lớn hơn."
      },
      {
        id: "eq-bt-5",
        category: "Bài tập đề cương",
        difficulty: "Cơ bản",
        question: "Bài 5 (Ma trận đồng xuất hiện, Cosine Similarity & Word Analogy). Cho ma trận đồng xuất hiện (cửa sổ ngữ cảnh ±2) của ba từ:\n| Từ | market | price | trade | river | mountain | forest |\n|---|---|---|---|---|---|---|\n| stock | 15 | 12 | 8 | 0 | 0 | 1 |\n| peak | 2 | 3 | 1 | 4 | 14 | 6 |\n| bond | 10 | 9 | 11 | 0 | 0 | 0 |\n\na) Biểu diễn vector raw count cho từ “stock” và “bond”. Tính cosine similarity giữa hai vector này. Nhận xét về mối quan hệ ngữ nghĩa của chúng.\nb) Tính cosine similarity giữa “stock” và “peak”. So sánh với kết quả câu (a) và giải thích tại sao “stock” và “bond” gần nhau hơn về mặt vector không gian.\nc) Từ “peak” có thể mang hai nghĩa: (1) đỉnh núi, (2) đỉnh cao/cao điểm (như “peak performance”). Đây là hiện tượng gì trong ngữ nghĩa từ vựng? Một mô hình Word2Vec sẽ biểu diễn từ “peak” bằng bao nhiêu vector? Tại sao đây là hạn chế?\nd) Nếu có sẵn V(Hà Nội) = [0.8, 1.2, -0.5], V(Việt Nam) = [0.6, 1.0, -0.3], V(Tokyo) = [0.9, -0.5, 1.1]. Hãy ước tính vector của từ “Nhật Bản” theo công thức tương tự hóa.",
        keyPointsSummary: [
          "Câu a: stock·bond = 346, ||stock|| = √434 ≈ 20.8327, ||bond|| = √302 ≈ 17.3781 -> cos(stock, bond) ≈ 0.9557 (rất gần nghĩa kinh tế/tài chính)",
          "Câu b: stock·peak = 80, ||peak|| = √262 ≈ 16.1864 -> cos(stock, peak) ≈ 0.2372 << 0.9557 vì peak thiên mạnh về ngữ cảnh địa lý (mountain=14, forest=6, river=4)",
          "Câu c: Đa nghĩa (Polysemy); Word2Vec biểu diễn bằng ĐÚNG 1 vector tĩnh duy nhất -> trộn lẫn các nghĩa",
          "Câu d: V(Nhật Bản) = V(Việt Nam) - V(Hà Nội) + V(Tokyo) = [0.7, -0.7, 1.3]"
        ],
        answer: "**a) Cosine Similarity giữa “stock” và “bond”**\n- Vector raw count:\n  - $\\vec{v}(\\text{stock}) = [15, 12, 8, 0, 0, 1]$\n  - $\\vec{v}(\\text{bond}) = [10, 9, 11, 0, 0, 0]$\n- Tích vô hướng:\n$$\\vec{v}(\\text{stock}) \\cdot \\vec{v}(\\text{bond}) = 15\\times 10 + 12\\times 9 + 8\\times 11 + 0 + 0 + 0 = 150 + 108 + 88 = 346$$\n- Độ dài vector (chuẩn $L_2$):\n$$\\|\\vec{v}(\\text{stock})\\| = \\sqrt{15^2 + 12^2 + 8^2 + 0^2 + 0^2 + 1^2} = \\sqrt{225 + 144 + 64 + 1} = \\sqrt{434} \\approx 20.8327$$\n$$\\|\\vec{v}(\\text{bond})\\| = \\sqrt{10^2 + 9^2 + 11^2} = \\sqrt{100 + 81 + 121} = \\sqrt{302} \\approx 17.3781$$\n- Độ tương đồng Cosine:\n$$\\cos(\\text{stock}, \\text{bond}) = \\frac{346}{\\sqrt{434}\\cdot\\sqrt{302}} = \\frac{346}{\\sqrt{131068}} \\approx \\mathbf{0.9557}$$\n- **Nhận xét**: Giá trị rất gần $1$ ($0.9557$) chứng tỏ *stock* (cổ phiếu) và *bond* (trái phiếu) có **quan hệ ngữ nghĩa rất gần nhau**, cùng thuộc lĩnh vực tài chính/kinh tế do đều đồng xuất hiện mật độ cao với *market, price, trade*.\n\n**b) Cosine Similarity giữa “stock” và “peak” & So sánh**\n- Vector: $\\vec{v}(\\text{peak}) = [2, 3, 1, 4, 14, 6]$.\n- Tích vô hướng:\n$$\\vec{v}(\\text{stock}) \\cdot \\vec{v}(\\text{peak}) = 15\\times 2 + 12\\times 3 + 8\\times 1 + 0\\times 4 + 0\\times 14 + 1\\times 6 = 30 + 36 + 8 + 6 = 80$$\n- Độ dài vector:\n$$\\|\\vec{v}(\\text{peak})\\| = \\sqrt{2^2 + 3^2 + 1^2 + 4^2 + 14^2 + 6^2} = \\sqrt{4 + 9 + 1 + 16 + 196 + 36} = \\sqrt{262} \\approx 16.1864$$\n- Độ tương đồng Cosine:\n$$\\cos(\\text{stock}, \\text{peak}) = \\frac{80}{\\sqrt{434}\\cdot\\sqrt{262}} = \\frac{80}{\\sqrt{113708}} \\approx \\mathbf{0.2372}$$\n- **So sánh & Giải thích**: Vì $0.9557 \\gg 0.2372$, *stock* gần *bond* hơn rất nhiều so với *peak*. Nguyên nhân là theo giả thuyết phân bố, *stock* và *bond* dồn gần như toàn bộ trọng số vào nhóm ngữ cảnh kinh tế (*market, price, trade*), trong khi *peak* có tần suất áp đảo ở nhóm địa lý (*mountain=14, forest=6, river=4*) nên hai vector gần như lệch hướng trong không gian ngữ nghĩa.\n\n**c) Hiện tượng đa nghĩa (Polysemy) & Hạn chế của Word2Vec**\n- Hiện tượng từ *peak* mang hai nghĩa có liên hệ (*đỉnh núi* và *đỉnh cao/cao điểm*) là **hiện tượng đa nghĩa (Polysemy)**.\n- Mô hình Word2Vec truyền thống biểu diễn từ *peak* bằng **đúng 1 vector tĩnh duy nhất**.\n- **Hạn chế**: Tất cả các nghĩa khác nhau của *peak* bị **gộp/trộn chung** vào một vector cố định, khiến mô hình không thể phân biệt nghĩa *peak* trong *\"mountain peak\"* với *\"peak performance\"*. Các mô hình theo ngữ cảnh như **BERT** khắc phục được điểm yếu này.\n\n**d) Ước tính vector của từ “Nhật Bản” (Word Analogy)**\nQuan hệ tương tự: $\\text{Hà Nội} : \\text{Việt Nam} :: \\text{Tokyo} : \\text{Nhật Bản}$\n$$\\vec{v}(\\text{Nhật Bản}) \\approx \\vec{v}(\\text{Việt Nam}) - \\vec{v}(\\text{Hà Nội}) + \\vec{v}(\\text{Tokyo})$$\n$$= [0.6,\\; 1.0,\\; -0.3] - [0.8,\\; 1.2,\\; -0.5] + [0.9,\\; -0.5,\\; 1.1]$$\nTính từng tọa độ:\n- Chiều 1: $0.6 - 0.8 + 0.9 = 0.7$\n- Chiều 2: $1.0 - 1.2 + (-0.5) = -0.7$\n- Chiều 3: $-0.3 - (-0.5) + 1.1 = -0.3 + 0.5 + 1.1 = 1.3$\n\n**Kết luận**: $\\vec{v}(\\text{Nhật Bản}) = \\mathbf{[0.7,\\; -0.7,\\; 1.3]}$."
      },
      {
        id: "eq-bt-6",
        category: "Bài tập đề cương",
        difficulty: "Cơ bản",
        question: "Bài 6 (NER BIO & Micro/Macro Precision, Recall, F1). Cho đoạn văn bản:\n“Ngày 08 tháng 4 năm 2026, tại Hà Nội, đồng chí Vũ Hải Quân được phê chuẩn giữ chức Bộ trưởng Bộ Khoa học và Công nghệ nhiệm kỳ 2026-2031.”\n\na) Thực hiện gán nhãn NER theo lược đồ BIO với tập nhãn {B-PER, I-PER, B-ORG, I-ORG, B-LOC, I-LOC, B-DATE, I-DATE, O}. Trình bày kết quả dưới dạng bảng token–nhãn.\nb) Một hệ thống NER được đánh giá trên tập test với kết quả:\n- PER: Gold = 40, Dự đoán = 35, Đúng = 32\n- ORG: Gold = 30, Dự đoán = 28, Đúng = 22\n- LOC: Gold = 30, Dự đoán = 32, Đúng = 27\nTính Precision, Recall và F1 theo micro-average cho toàn hệ thống. Loại thực thể nào có hiệu suất thấp nhất theo F1? Đề xuất một nguyên nhân có thể giải thích điều đó.",
        keyPointsSummary: [
          "5 thực thể: Ngày 08 tháng 4 năm 2026 (DATE), Hà Nội (LOC), Vũ Hải Quân (PER), Bộ Khoa học và Công nghệ (ORG), 2026-2031 (DATE); chức danh 'đồng chí' & 'Bộ trưởng' mang nhãn O",
          "Micro-average: Tổng Gold = 100, Tổng Pred = 95, Tổng Correct = 81 -> P_micro = 81/95 ≈ 85.26%, R_micro = 81/100 = 81.00%, F1_micro = 162/195 ≈ 83.08%",
          "F1 từng loại: PER = 0.8533, ORG = 0.7586 (THẤP NHẤT), LOC = 0.8710",
          "Nguyên nhân ORG thấp nhất: tên tổ chức dài, chứa nhiều từ chung/phổ thông, dễ lỗi ranh giới (bị phạt kép FP+FN) hoặc nhầm với chức vụ"
        ],
        answer: "**a) Gán nhãn NER theo lược đồ BIO**\nCác thực thể trong câu: `Ngày 08 tháng 4 năm 2026` (`DATE`), `Hà Nội` (`LOC`), `Vũ Hải Quân` (`PER`), `Bộ Khoa học và Công nghệ` (`ORG`), `2026-2031` (`DATE`). Lưu ý: `đồng chí`, `Bộ trưởng` là danh xưng/chức vụ nên gán nhãn `O`.\n\n| STT | Token | Nhãn BIO | STT | Token | Nhãn BIO | STT | Token | Nhãn BIO |\n|---|---|---|---|---|---|---|---|---|\n| 1 | Ngày | `B-DATE` | 12 | đồng | `O` | 23 | trưởng | `O` |\n| 2 | 08 | `I-DATE` | 13 | chí | `O` | 24 | Bộ | `B-ORG` |\n| 3 | tháng | `I-DATE` | 14 | Vũ | `B-PER` | 25 | Khoa | `I-ORG` |\n| 4 | 4 | `I-DATE` | 15 | Hải | `I-PER` | 26 | học | `I-ORG` |\n| 5 | năm | `I-DATE` | 16 | Quân | `I-PER` | 27 | và | `I-ORG` |\n| 6 | 2026 | `I-DATE` | 17 | được | `O` | 28 | Công | `I-ORG` |\n| 7 | , | `O` | 18 | phê | `O` | 29 | nghệ | `I-ORG` |\n| 8 | tại | `O` | 19 | chuẩn | `O` | 30 | nhiệm | `O` |\n| 9 | Hà | `B-LOC` | 20 | giữ | `O` | 31 | kỳ | `O` |\n| 10 | Nội | `I-LOC` | 21 | chức | `O` | 32 | 2026-2031 | `B-DATE` |\n| 11 | , | `O` | 22 | Bộ | `O` | 33 | . | `O` |\n\n**b) Tính Micro-average P, R, F1 & Phân tích từng loại thực thể**\n**1. Micro-average cho toàn hệ thống**:\n- Tổng Gold $= 40 + 30 + 30 = 100$.\n- Tổng Dự đoán (Predicted) $= 35 + 28 + 32 = 95$.\n- Tổng Đúng (Correct / TP) $= 32 + 22 + 27 = 81$.\n$$P_{\\text{micro}} = \\frac{81}{95} \\approx 0.8526 \\; (\\mathbf{85.26\\%}), \\qquad R_{\\text{micro}} = \\frac{81}{100} = 0.8100 \\; (\\mathbf{81.00\\%})$$\n$$F_{1,\\text{micro}} = \\frac{2 \\times P_{\\text{micro}} \\times R_{\\text{micro}}}{P_{\\text{micro}} + R_{\\text{micro}}} = \\frac{2 \\times 81}{95 + 100} = \\frac{162}{195} \\approx 0.8308 \\; (\\mathbf{83.08\\%})$$\n\n**2. Tính $P, R, F_1$ cho từng loại thực thể**:\n| Loại thực thể | Precision ($\\text{Đúng}/\\text{Dự đoán}$) | Recall ($\\text{Đúng}/\\text{Gold}$) | $F_1 = \\frac{2\\cdot\\text{Đúng}}{\\text{Dự đoán}+\\text{Gold}}$ |\n|---|---|---|---|\n| **PER** | $32/35 \\approx 0.9143$ | $32/40 = 0.8000$ | $64/75 \\approx \\mathbf{0.8533}$ |\n| **ORG** | $22/28 \\approx 0.7857$ | $22/30 \\approx 0.7333$ | $44/58 \\approx \\mathbf{0.7586}$ |\n| **LOC** | $27/32 \\approx 0.8438$ | $27/30 = 0.9000$ | $54/62 \\approx \\mathbf{0.8710}$ |\n\n- **Loại thực thể có hiệu suất thấp nhất theo $F_1$**: **`ORG`** ($F_1 \\approx 75.86\\%$, thấp hơn rõ rệt so với `PER` $85.33\\%$ và `LOC` $87.10\\%$).\n- **Nguyên nhân**: Tên tổ chức thường có **độ dài nhiều từ**, cấu trúc đa dạng và chứa nhiều từ phổ thông/chức danh (như *Bộ, Công nghệ, Khoa học, Trường, Viện, và*) nên mô hình rất dễ mắc **lỗi ranh giới (boundary error)** — chỉ cần cắt thiếu hoặc thừa 1 từ là bị **phạt kép (vừa FP vừa FN)** trong đánh giá NER nghiêm ngặt — hoặc dễ nhầm lẫn với địa danh (`LOC`) và chức vụ."
      },
      {
        id: "eq-bt-7",
        category: "Bài tập đề cương",
        difficulty: "Cơ bản",
        question: "Bài 7 (Đánh giá QA: Exact Match & Token-level F1). Cho đoạn văn bản:\n“Học viện Công nghệ Bưu chính Viễn thông (PTIT) được thành lập năm 1997, trực thuộc Bộ Thông tin và Truyền thông. PTIT có hai cơ sở chính tại Hà Nội và Thành phố Hồ Chí Minh, đào tạo các ngành Công nghệ thông tin, Điện tử viễn thông và Kinh tế.”\nCâu hỏi: “PTIT được thành lập năm nào?”\nHệ thống dự đoán câu trả lời là: “năm 1997”.\nCác đáp án mẫu (ground truth) là:\n- Ref 1: “1997”\n- Ref 2: “năm 1997”\n- Ref 3: “được thành lập năm 1997”\n\nTính Exact Match (EM) và F1 token-level cho câu trả lời dự đoán (lấy max trên 3 đáp án mẫu). Trình bày chi tiết cách tính F1 với từng đáp án mẫu.",
        keyPointsSummary: [
          "Tách token dự đoán Pred = ['năm', '1997'] (|Pred| = 2)",
          "Exact Match: Trùng hoàn toàn với Ref 2 ('năm 1997') => EM = 1",
          "F1 vs Ref 1 ('1997'): Common=1, P=1/2, R=1/1 => F1 = 2/3 ≈ 0.6667",
          "F1 vs Ref 2 ('năm 1997'): Common=2, P=2/2=1, R=2/2=1 => F1 = 1.0000",
          "F1 vs Ref 3 ('được thành lập năm 1997'): Common=2, P=2/2=1, R=2/5=0.4 => F1 = 4/7 ≈ 0.5714",
          "Kết luận cuối: EM = 1 và F1 = max(0.6667, 1.0, 0.5714) = 1.0"
        ],
        answer: "**1. Chuẩn hóa & Tách token**\n- Dự đoán `Pred` = `\"năm 1997\"` $\\rightarrow$ danh sách token: `[năm, 1997]`, độ dài $|\\text{Pred}| = 2$.\n\n**2. Tính Exact Match (EM)**\n| Đáp án mẫu | Nội dung | So khớp hoàn toàn với `\"năm 1997\"`? |\n|---|---|---|\n| **Ref 1** | `\"1997\"` | Không ($0$) |\n| **Ref 2** | `\"năm 1997\"` | **Có ($1$)** |\n| **Ref 3** | `\"được thành lập năm 1997\"` | Không ($0$) |\n\nVì dự đoán trùng khớp hoàn toàn với **Ref 2**, lấy max trên 3 đáp án mẫu ta có:\n$$\\text{EM} = \\max(0, 1, 0) = \\mathbf{1}$$\n\n**3. Tính Token-level F1 với từng đáp án mẫu**\nCông thức: $P = \\frac{\\text{Common}}{|\\text{Pred}|}$, $R = \\frac{\\text{Common}}{|\\text{Ref}|}$, $F_1 = \\frac{2PR}{P+R}$.\n\n- **So với Ref 1 (`\"1997\"`)**:\n  - Token: `[1997]` ($|\\text{Ref}_1| = 1$). Token chung: `[1997]` $\\Rightarrow \\text{Common}_1 = 1$.\n  - $P_1 = \\frac{1}{2} = 0.5$; $R_1 = \\frac{1}{1} = 1.0$.\n  - $F_{1,1} = \\frac{2 \\times 0.5 \\times 1.0}{0.5 + 1.0} = \\frac{1}{1.5} = \\frac{2}{3} \\approx \\mathbf{0.6667}$.\n\n- **So với Ref 2 (`\"năm 1997\"`)**:\n  - Token: `[năm, 1997]` ($|\\text{Ref}_2| = 2$). Token chung: `[năm, 1997]` $\\Rightarrow \\text{Common}_2 = 2$.\n  - $P_2 = \\frac{2}{2} = 1.0$; $R_2 = \\frac{2}{2} = 1.0$.\n  - $F_{1,2} = \\frac{2 \\times 1.0 \\times 1.0}{1.0 + 1.0} = \\mathbf{1.0000}$.\n\n- **So với Ref 3 (`\"được thành lập năm 1997\"`)**:\n  - Token: `[được, thành, lập, năm, 1997]` ($|\\text{Ref}_3| = 5$). Token chung: `[năm, 1997]` $\\Rightarrow \\text{Common}_3 = 2$.\n  - $P_3 = \\frac{2}{2} = 1.0$; $R_3 = \\frac{2}{5} = 0.4$.\n  - $F_{1,3} = \\frac{2 \\times 1.0 \\times 0.4}{1.0 + 0.4} = \\frac{0.8}{1.4} = \\frac{4}{7} \\approx \\mathbf{0.5714}$.\n\n**4. Lấy max trên 3 đáp án mẫu & Kết luận**\n$$F_1 = \\max(F_{1,1}, F_{1,2}, F_{1,3}) = \\max(0.6667,\\; 1.0000,\\; 0.5714) = \\mathbf{1.0}$$\n**Kết luận cuối cùng**: **$\\text{EM} = 1$** và **$\\text{F1 token-level} = 1.0$**."
      }
    ],
    mcqs: [
      {
        id: "mcq-1",
        topic: "Tuần 1 — Nhập nhằng NLP",
        difficulty: "Dễ",
        question: "Câu “Con mèo bắt con chuột trong bẫy” có thể hiểu theo hai nghĩa khác nhau tùy cụm “trong bẫy” bổ nghĩa cho “con chuột” hay “bắt”. Đây là dạng nhập nhằng nào?",
        options: [
          "Nhập nhằng cú pháp (PP-attachment ambiguity)",
          "Nhập nhằng âm vị học (Phonological ambiguity)",
          "Nhập nhằng hình thái học (Morphological ambiguity)",
          "Nhập nhằng đồng âm khác chữ (Homophone ambiguity)"
        ],
        correctIndex: 0,
        explanation: "Cụm giới từ PP (“trong bẫy”) có thể gắn vào NP (“con chuột”) hoặc VP (“bắt con chuột”), sinh ra 2 cây cú pháp khác nhau — gọi là nhập nhằng cú pháp PP-attachment."
      },
      {
        id: "mcq-2",
        topic: "Tuần 2 — N-gram & Markov",
        difficulty: "Dễ",
        question: "Mô hình ngôn ngữ Trigram (N = 3) tương ứng với giả thuyết Markov bậc mấy?",
        options: [
          "Markov bậc 0",
          "Markov bậc 1",
          "Markov bậc 2",
          "Markov bậc 3"
        ],
        correctIndex: 2,
        explanation: "Mô hình N-gram giả định từ hiện tại chỉ phụ thuộc vào N-1 từ trước đó, nên Trigram (N=3) phụ thuộc 2 từ trước = Markov bậc 2."
      },
      {
        id: "mcq-3",
        topic: "Tuần 2 — Laplace Smoothing",
        difficulty: "Trung bình",
        question: "Trong mô hình Bigram làm trơn Laplace trên tập từ vựng kích thước |V|, xác suất P(w_i | w_{i-1}) được tính theo công thức nào?",
        options: [
          "(C(w_{i-1}, w_i) + 1) / (C(w_{i-1}) + 1)",
          "(C(w_{i-1}, w_i) + 1) / (C(w_{i-1}) + |V|)",
          "(C(w_{i-1}, w_i) + 1) / (N + |V|)",
          "(C(w_{i-1}, w_i) + |V|) / (C(w_{i-1}) + |V|)"
        ],
        correctIndex: 1,
        explanation: "Add-one (Laplace) cộng 1 vào tử số cho mọi từ có thể đi sau w_{i-1} (gồm |V| khả năng), nên mẫu số phải cộng |V| để tổng xác suất bằng 1."
      },
      {
        id: "mcq-4",
        topic: "Tuần 2 — Perplexity",
        difficulty: "Dễ",
        question: "Phát biểu nào sau đây ĐÚNG về chỉ số Perplexity (PP) của mô hình ngôn ngữ?",
        options: [
          "Perplexity càng cao thì mô hình ngôn ngữ càng tốt",
          "Perplexity là chỉ số đánh giá ngoài (Extrinsic evaluation)",
          "Xác suất của tập kiểm tra càng cao thì Perplexity càng thấp",
          "Nếu có 1 bigram chưa xuất hiện (P = 0) thì Perplexity bằng 0"
        ],
        correctIndex: 2,
        explanation: "PP(W) = P(W)^(-1/N) tỷ lệ nghịch với P(W): xác suất càng cao thì PP càng thấp (mô hình càng tốt). Nếu P(W)=0 thì PP = vô cực."
      },
      {
        id: "mcq-5",
        topic: "Tuần 2 — Log-probability",
        difficulty: "Dễ",
        question: "Lý do chính khiến xác suất mô hình ngôn ngữ được tính ở miền Log-probability trong thực tế là gì?",
        options: [
          "Để loại bỏ hoàn toàn vấn đề zero-probability",
          "Để tránh tràn số dưới (underflow) và chuyển phép nhân thành phép cộng",
          "Để tự động chuẩn hóa tổng xác suất về 1 mà không cần mẫu số",
          "Để giảm kích thước từ vựng |V|"
        ],
        correctIndex: 1,
        explanation: "Nhân nhiều xác suất nhỏ trong (0,1) gây numerical underflow về 0; lấy log chuyển tích thành tổng an toàn và vẫn bảo toàn thứ tự cực đại."
      },
      {
        id: "mcq-6",
        topic: "Tuần 3 — POS Tagging",
        difficulty: "Dễ",
        question: "Nhóm từ loại nào sau đây thuộc lớp đóng (Closed Class)?",
        options: [
          "Danh từ, Động từ, Tính từ",
          "Giới từ, Đại từ, Liên từ, Mạo từ",
          "Động từ, Trạng từ, Danh từ riêng",
          "Tính từ, Trạng từ, Thán từ mới"
        ],
        correctIndex: 1,
        explanation: "Từ lớp đóng có số lượng ổn định, hầu như không sinh từ mới: giới từ, đại từ, mạo từ/từ hạn định, liên từ."
      },
      {
        id: "mcq-7",
        topic: "Tuần 3 — Viterbi & Backpointer",
        difficulty: "Trung bình",
        question: "Điều gì xảy ra nếu ta loại bỏ hoàn toàn mảng backpointer khỏi thuật toán Viterbi?",
        options: [
          "Thuật toán không tính được cả xác suất lớn nhất lẫn chuỗi nhãn tối ưu",
          "Thuật toán vẫn tính được xác suất lớn nhất, nhưng không truy vết được chuỗi nhãn tối ưu",
          "Độ phức tạp thời gian tăng từ O(T·|Q|²) lên O(|Q|^T)",
          "Thuật toán tự động chuyển thành thuật toán Forward"
        ],
        correctIndex: 1,
        explanation: "Bảng v_t(j) vẫn tính được xác suất cực đại nhờ phép max, nhưng thiếu backpointer thì không thể lần ngược đường đi để lấy chuỗi nhãn."
      },
      {
        id: "mcq-8",
        topic: "Tuần 3 — Unknown Words trong HMM",
        difficulty: "Trung bình",
        question: "Khi một câu test chứa từ chưa từng gặp trong tập huấn luyện HMM (không smoothing), đại lượng nào bị bằng 0 làm sụp đổ phép tính Viterbi?",
        options: [
          "Xác suất khởi tạo π",
          "Xác suất chuyển trạng thái A_ij",
          "Xác suất phát xạ B_j(w) = P(w | t_j) với mọi nhãn t_j",
          "Độ dài chuỗi quan sát T"
        ],
        correctIndex: 2,
        explanation: "Từ chưa xuất hiện trong tập train có C(t_j, w) = 0 với mọi nhãn t_j nên mọi xác suất phát xạ B_j(w) đều bằng 0."
      },
      {
        id: "mcq-9",
        topic: "Tuần 4 — CFG",
        difficulty: "Trung bình",
        question: "Theo slide Tuần 4, 5 thành phần cấu thành của văn phạm phi ngữ cảnh G = (T, N, P, S, R) gồm thêm thành phần đặc trưng nào so với dạng 4 bộ truyền thống?",
        options: [
          "P — Tập ký hiệu tiền kết thúc (Preterminals, P ⊂ N)",
          "P — Phân phối xác suất luật sinh",
          "P — Tập cây cú pháp mẫu (Parse trees)",
          "P — Tập dấu câu (Punctuations)"
        ],
        correctIndex: 0,
        explanation: "Slide Tuần 4 trang 13 định nghĩa CFG gồm 5 thành phần: T (Terminals), N (Non-terminals), P (Preterminals ⊂ N, tương ứng POS), S (Start), R (Rules)."
      },
      {
        id: "mcq-10",
        topic: "Tuần 4 — Top-down, Bottom-up & CKY",
        difficulty: "Trung bình",
        question: "Nhược điểm nghiêm trọng nhất của chiến lược Top-down parsing đơn thuần khi gặp luật đệ quy trái (ví dụ `NP -> NP PP`) là gì?",
        options: [
          "Không thể sinh ra nút lá là terminal",
          "Rơi vào vòng lặp vô hạn mà không tiêu thụ thêm từ đầu vào",
          "Chỉ tìm được cây phụ thuộc thay vì cây thành phần",
          "Độ phức tạp luôn giảm xuống O(n)"
        ],
        correctIndex: 1,
        explanation: "Top-down mở rộng nhánh trái liên tục NP -> NP PP -> NP PP PP... mà chưa khớp tới từ đầu vào nên rơi vào lặp vô hạn."
      },
      {
        id: "mcq-11",
        topic: "Tuần 4 — CNF & CKY",
        difficulty: "Trung bình",
        question: "Luật sinh nào sau đây VI PHẠM dạng chuẩn Chomsky (CNF)?",
        options: [
          "S -> NP VP",
          "N -> \"mèo\"",
          "VP -> V NP PP",
          "X1 -> NP PP"
        ],
        correctIndex: 2,
        explanation: "CNF chỉ cho phép vế phải có đúng 2 non-terminal (A -> B C) hoặc 1 terminal (A -> a). `VP -> V NP PP` có 3 non-terminal nên phải nhị phân hóa."
      },
      {
        id: "mcq-12",
        topic: "Tuần 5 — TF-IDF & Sentiment",
        difficulty: "Dễ",
        question: "Vì sao không nên xóa mù quáng mọi stopwords tiếng Việt/tiếng Anh khi tiền xử lý bài toán Phân tích quan điểm?",
        options: [
          "Vì xóa stopwords làm tăng kích thước từ vựng |V|",
          "Vì danh sách stopwords thường chứa từ phủ định (không, chưa, not) có thể làm đảo ngược hoàn toàn cảm xúc câu",
          "Vì TF-IDF không thể chạy nếu đã xóa stopwords",
          "Vì Naive Bayes yêu cầu mọi câu có cùng độ dài"
        ],
        correctIndex: 1,
        explanation: "Xóa từ phủ định như 'not' hoặc 'không' biến “không ngon” thành “ngon”, khiến mô hình phân loại ngược hoàn toàn cảm xúc."
      },
      {
        id: "mcq-13",
        topic: "Tuần 5 — F-measure",
        difficulty: "Trung bình",
        question: "Trong công thức $F_\\beta = \\frac{(\\beta^2 + 1)PR}{\\beta^2 P + R}$, khi bài toán chẩn đoán y khoa muốn ưu tiên tránh bỏ sót bệnh nhân (ưu tiên Recall hơn Precision), ta chọn $\\beta$ như thế nào?",
        options: [
          "β = 0",
          "0 < β < 1",
          "β = 1",
          "β > 1 (ví dụ F2-score)"
        ],
        correctIndex: 3,
        explanation: "Theo slide Tuần 5 trang 76: β > 1 ưu tiên Recall (chẩn đoán y khoa); β < 1 ưu tiên Precision (lọc thư rác); β = 1 cân bằng P và R."
      },
      {
        id: "mcq-14",
        topic: "Tuần 6 — RNN & LSTM",
        difficulty: "Trung bình",
        question: "Thành phần nào trong kiến trúc LSTM đóng vai trò \"đường cao tốc\" cộng tuyến tính giúp giảm thiểu vấn đề Vanishing Gradient trên chuỗi dài?",
        options: [
          "Lớp Softmax đầu ra",
          "Trạng thái ô nhớ (Cell State c^(t)) được cập nhật cộng qua Forget gate và Input gate",
          "Bộ giải mã Beam Search",
          "Hàm mất mát Hinge Loss"
        ],
        correctIndex: 1,
        explanation: "Cell state c^(t) = f^(t) ⊙ c^(t-1) + i^(t) ⊙ c̃^(t) cho phép dòng gradient truyền thẳng qua nhiều bước thời gian mà ít bị suy giảm theo cấp số nhân."
      },
      {
        id: "mcq-15",
        topic: "Tuần 6 — Transformer",
        difficulty: "Khó",
        question: "Trong Transformer, tại sao phải chia tích vô hướng $QK^\\top$ cho $\\sqrt{d_k}$ trước khi đưa vào hàm Softmax?",
        options: [
          "Để giảm độ phức tạp tính toán từ O(n²) xuống O(n)",
          "Để đưa phương sai của tích vô hướng (tăng theo d_k) về 1, tránh làm bão hòa Softmax gây triệt tiêu gradient",
          "Để mã hóa thứ tự vị trí của các từ trong câu",
          "Để che giấu các token tương lai trong Decoder"
        ],
        correctIndex: 1,
        explanation: "Nếu q, k có trung bình 0, phương sai 1 thì phương sai của q·k bằng d_k. Chia cho √d_k giữ phương sai bằng 1, tránh đẩy Softmax vào vùng gradient gần 0."
      },
      {
        id: "mcq-16",
        topic: "Tuần 6 — Transformer Decoder",
        difficulty: "Trung bình",
        question: "Để ngăn Transformer Decoder \"nhìn trộm\" các từ tương lai khi huấn luyện song song, Masked Self-Attention gán điểm attention $e_{ij}$ (với $j \\ge i$ hoặc vị trí tương lai) bằng giá trị nào trước Softmax?",
        options: [
          "0",
          "1",
          "-∞ (âm vô cực)",
          "+∞ (dương vô cực)"
        ],
        correctIndex: 2,
        explanation: "Gán điểm attention các vị trí tương lai bằng -∞ để sau khi qua hàm mũ exp(-∞) = 0, trọng số attention cho từ tương lai bằng đúng 0."
      },
      {
        id: "mcq-17",
        topic: "Tuần 7 — Ngữ nghĩa từ vựng",
        difficulty: "Dễ",
        question: "Cặp từ “đường” trong “con đường” và “đường phèn” (cùng hình thức âm thanh/chữ viết, hai nghĩa hoàn toàn không liên quan) minh họa hiện tượng gì?",
        options: [
          "Đa nghĩa (Polysemy)",
          "Đồng âm (Homonymy)",
          "Đồng nghĩa (Synonymy)",
          "Hạ danh (Hyponymy)"
        ],
        correctIndex: 1,
        explanation: "Đồng âm (Homonymy) là các từ trùng hình thức ngữ âm/chữ viết nhưng nghĩa khác hẳn và không liên quan nhau (theo slide Tuần 7 trang 7: đồng âm từ vựng)."
      },
      {
        id: "mcq-18",
        topic: "Tuần 8 — NER & Đánh giá nghiêm ngặt",
        difficulty: "Trung bình",
        question: "Trong đánh giá NER nghiêm ngặt (Strict Evaluation), nếu thực thể chuẩn là “Bộ Khoa học và Công nghệ” (ORG) nhưng mô hình chỉ dự đoán “Bộ Khoa học” (ORG), lỗi ranh giới này bị tính thế nào?",
        options: [
          "Được tính 0.5 TP (điểm bán phần)",
          "Chỉ bị tính 1 FN (bỏ sót)",
          "Chỉ bị tính 1 FP (dự đoán thừa)",
          "Bị phạt kép: tính đồng thời cả 1 FP và 1 FN"
        ],
        correctIndex: 3,
        explanation: "Theo slide Tuần 8 trang 54: lỗi ranh giới trong Strict Evaluation bị phạt kép — sinh 1 FP (dự đoán sai thực thể không tồn tại) và 1 FN (bỏ lỡ thực thể đúng)."
      },
      {
        id: "mcq-19",
        topic: "Tuần 9 — SQuAD & QA",
        difficulty: "Dễ",
        question: "Điểm bổ sung quan trọng nhất của bộ dữ liệu SQuAD v2.0 so với SQuAD v1.1 là gì?",
        options: [
          "Chuyển toàn bộ dữ liệu sang tiếng Việt",
          "Bổ sung các câu hỏi không có đáp án trong đoạn văn (unanswerable questions)",
          "Thay thế đáp án span bằng câu trả lời Yes/No",
          "Chỉ giữ lại 1 đáp án mẫu cho mỗi câu hỏi"
        ],
        correctIndex: 1,
        explanation: "SQuAD v2.0 bổ sung các câu hỏi không thể trả lời từ ngữ cảnh, buộc mô hình đọc hiểu phải biết từ chối thay vì luôn cố trích ra một đoạn văn."
      },
      {
        id: "mcq-20",
        topic: "Tuần 9 — Naive RAG",
        difficulty: "Dễ",
        question: "Ba bước vận hành cơ bản của một hệ thống Naive RAG theo đúng thứ tự là gì?",
        options: [
          "Tokenization → Stemming → Classification",
          "Indexing → Retrieval → Generation",
          "Encoding → Backpropagation → Decoding",
          "Parsing → Disambiguation → Summarization"
        ],
        correctIndex: 1,
        explanation: "Naive RAG gồm 3 bước: (1) Indexing (chunking + embedding lưu Vector DB), (2) Retrieval (tìm Top-K chunks liên quan), (3) Generation (LLM sinh câu trả lời từ câu hỏi + ngữ cảnh)."
      }
    ],
    vivaQuestions: [
      {
        id: "viva-1",
        level: "Dễ",
        question: "Trong bài toán N-gram, vì sao token đầu câu `<s>` KHÔNG nằm trong tập từ vựng V nhưng token cuối câu `</s>` lại CÓ nằm trong V?",
        answer: "Tập từ vựng $V$ là tập các sự kiện **có thể được mô hình dự đoán** (nằm bên trái dấu `|` trong $P(w_i \\mid w_{i-1})$). Mô hình ngôn ngữ **không bao giờ dự đoán** ra `` `<s>` `` (`` `<s>` `` chỉ đóng vai trò ngữ cảnh mở đầu câu, đứng bên phải dấu `|`), trong khi mô hình **phải dự đoán được khi nào câu kết thúc** bằng cách gán xác suất cho `` `</s>` ``.",
        followUpTip: "Giảng viên có thể hỏi tiếp: vậy khi tính Perplexity cho câu gồm $k$ từ nội dung, $N$ bằng $k$ hay $k+1$? Trả lời: chuẩn sách Jurafsky & Martin lấy $N=k+1$ (có tính `` `</s>` ``) để khớp đúng số thừa số xác suất trong tích $P(W)$."
      },
      {
        id: "viva-2",
        level: "Dễ",
        question: "Phân biệt nhanh Đồng âm (Homonymy) và Đa nghĩa (Polysemy) — làm sao để nhận ra ranh giới giữa hai hiện tượng này?",
        answer: "**Đồng âm** là hai từ khác nhau tình cờ trùng vỏ âm thanh/chữ viết nhưng các nghĩa **không có mối liên hệ nguồn gốc** (VD: *đường đi* vs *đường phèn*; *bank* ngân hàng vs bờ sông). **Đa nghĩa** là **một từ** phát triển nhiều nghĩa **có liên hệ ẩn dụ/mở rộng** từ cùng một nghĩa gốc (VD: *đầu người* $\\to$ *đầu làng* $\\to$ *đầu bài*; *peak* đỉnh núi $\\to$ cao điểm).",
        followUpTip: "Hay bị hỏi vặn: trong thực tế WordNet hay từ điển, hai nghĩa đó có ảnh hưởng khác nhau lên bài toán WSD không? Cả hai đều gây nhập nhằng từ vựng và làm giảm Precision của hệ thống IR."
      },
      {
        id: "viva-3",
        level: "Dễ",
        question: "Tại sao trong bài toán NER, khi gán nhãn BIO cho câu “Bộ trưởng Bộ Khoa học và Công nghệ”, cụm “Bộ trưởng” lại gán nhãn `O` thay vì `B-PER` hay `B-ORG`?",
        answer: "Trong các chuẩn NER phổ biến (CoNLL, VLSP), `PER` chỉ gán cho **tên riêng của người** (VD: *Vũ Hải Quân*), còn `ORG` chỉ gán cho **tên tổ chức** (*Bộ Khoa học và Công nghệ*). Chức vụ (*Bộ trưởng, Giám đốc*) và danh xưng (*đồng chí, Ông, Bà*) là danh từ chung đóng vai trò **ngữ cảnh nhận diện (contextual cue)** đứng trước thực thể chứ không phải bản thân thực thể đó.",
        followUpTip: "Hỏi vặn: vậy nếu có danh từ chung nằm *bên trong* tên tổ chức như chữ “Bộ” thứ hai trong “Bộ Khoa học và Công nghệ” thì sao? Chữ “Bộ” đó thuộc tên riêng đầy đủ của cơ quan nên phải gán `B-ORG`!"
      },
      {
        id: "viva-4",
        level: "Dễ",
        question: "Tại sao khi đánh giá bài toán QA trên SQuAD có 3 đáp án mẫu, ta lại lấy **max** của EM và F1 thay vì lấy trung bình cộng?",
        answer: "Một câu hỏi có thể có nhiều cách cắt ranh giới câu trả lời đều đúng 100% về ngữ nghĩa (VD: *\"1997\"* hay *\"năm 1997\"*). Nếu lấy trung bình cộng, một hệ thống trả lời hoàn hảo *\"năm 1997\"* vẫn bị kéo tụt điểm xuống $< 1$ do 2 người gán nhãn khác viết ngắn hơn hoặc dài hơn. Lấy **max** đảm bảo không phạt oan các cách diễn đạt đúng hợp lệ.",
        followUpTip: "Hỏi vặn: khi nào EM = 0 nhưng Token-level F1 lại rất cao (VD 0.8)? Khi câu trả lời chỉ thừa hoặc thiếu 1 từ phụ so với mọi đáp án mẫu."
      },
      {
        id: "viva-5",
        level: "Trung bình",
        question: "So sánh HMM (Generative) và CRF (Discriminative) cho bài toán gán nhãn chuỗi như POS Tagging hoặc NER — vì sao CRF thường vượt trội hơn HMM?",
        answer: "HMM là mô hình **sinh** học phân phối đồng thời $P(X, Y)$ dựa trên giả thiết độc lập đầu ra cực chặt (từ $w_t$ chỉ phụ thuộc nhãn $t_t$), nên không thể đưa vào các đặc trưng phong phú chồng lấn (tiền tố, hậu tố, từ đứng trước/sau, word shape) mà không bị đếm lặp xác suất. Ngược lại, **CRF** là mô hình **phân biệt** học trực tiếp $P(Y \\mid X)$ qua các hàm đặc trưng tùy ý trên toàn câu và chuẩn hóa toàn cục, nên vừa tránh lỗi nhãn cục bộ vừa khai thác tốt đặc trưng hình thái cho từ OOV.",
        followUpTip: "Giảng viên có thể hỏi thêm về **Label Bias Problem** ở MEMM mà CRF đã giải quyết nhờ chuẩn hóa toàn cục thay vì chuẩn hóa cục bộ theo từng trạng thái."
      },
      {
        id: "viva-6",
        level: "Trung bình",
        question: "Tại sao nói làm trơn Laplace “quá tay” trên tập dữ liệu lớn và các phương pháp như Backoff hay Linear Interpolation giải quyết điều đó ra sao?",
        answer: "Khi $|V|$ lên tới hàng trăm nghìn từ, số bigram bằng $0$ chiếm $> 99\\%$, nên cộng $+1$ vào mọi bigram sẽ hút cạn xác suất của các bigram xuất hiện thật. **Linear Interpolation** khắc phục bằng cách trộn có trọng số $\\lambda_1 P_{\\text{tri}} + \\lambda_2 P_{\\text{bi}} + \\lambda_3 P_{\\text{uni}}$ (tối ưu $\\lambda$ trên tập validation), còn **Backoff** chỉ lùi về bậc thấp hơn khi tần suất bậc cao bằng $0$ và trích xác suất vừa đủ (discounting) thay vì cộng phẳng $+1$.",
        followUpTip: "Hỏi vặn: nếu Kneser-Ney tốt hơn thì ý tưởng cốt lõi của nó là gì? Nó dùng *continuation probability* (từ đó đứng sau bao nhiêu ngữ cảnh khác nhau — ví dụ *Francisco* xuất hiện nhiều nhưng chỉ đi sau *San*, nên xác suất unigram dự phòng phải thấp!)."
      },
      {
        id: "viva-7",
        level: "Trung bình",
        question: "Vì sao thuật toán CKY đòi hỏi văn phạm phải ở dạng chuẩn Chomsky (CNF)? Nếu còn luật $A \\to B\\;C\\;D$ hoặc $A \\to \\varepsilon$ thì chuyện gì xảy ra?",
        answer: "CKY hoạt động bằng cách chia mỗi đoạn $[i, j]$ tại **một điểm tách $k$ duy nhất** thành đúng **2 đoạn con** $[i, k]$ và $[k+1, j]$, tương ứng 1-1 với luật nhị phân $A \\to B\\;C$ (cho độ phức tạp $O(n^3 |G|)$). Nếu còn luật 3 vế phải $A \\to B\\;C\\;D$, phải tìm 2 điểm tách làm độ phức tạp tăng lên $O(n^4)$; còn nếu có luật $\\varepsilon$ hay vòng luật đơn vị $A \\to B \\to A$, bảng quy hoạch động theo chiều tăng độ dài span sẽ không đảm bảo tính đúng thứ tự hoặc lặp vô hạn.",
        followUpTip: "Hỏi vặn: trong Bài 4c đề cương có luật `NP -> N` (unit production) nhưng vẫn chạy CKY được — tại sao? Vì đây là luật đơn vị không có chu trình chỉ xuất hiện ở tầng preterminal, ta chỉ cần áp dụng đóng đơn vị ngay tại ô đường chéo `[i, i]`."
      },
      {
        id: "viva-8",
        level: "Trung bình",
        question: "Trong bài toán Tìm kiếm ngữ nghĩa (Semantic Search) cho QA, tại sao hệ thống thực tế lại kết hợp **Bi-Encoder** ở bước 1 và **Cross-Encoder** ở bước 2 thay vì chỉ dùng 1 trong 2?",
        answer: "**Bi-Encoder** mã hóa câu hỏi và tài liệu độc lập thành vector riêng nên có thể tính trước embedding cho hàng triệu tài liệu (truy xuất siêu nhanh bằng ANN), nhưng mất tương tác token-với-token giữa câu hỏi và đoạn văn nên độ chính xác kém hơn. **Cross-Encoder** đưa cả `[Q ; P]` vào BERT để Self-Attention tương tác chéo đầy đủ nên rất chính xác, nhưng phải chạy BERT cho từng cặp nên quá chậm trên kho lớn. Kết hợp: Bi-Encoder lấy Top-100 nhanh $\\rightarrow$ Cross-Encoder xếp hạng lại Top-100 cho vừa nhanh vừa chính xác!",
        followUpTip: "Liên hệ ngay với **Advanced RAG**: bước Cross-Encoder chính là kỹ thuật **Reranking** ở giai đoạn Post-Retrieval!"
      },
      {
        id: "viva-9",
        level: "Khó",
        question: "Phân tích 3 động lực cốt lõi khiến Transformer thay thế RNN/LSTM trong NLP hiện đại, đồng thời chỉ ra \"điểm nghẽn\" $O(n^2)$ của chính Transformer.",
        answer: "3 động lực vượt trội của Transformer: (1) **Tối đa hóa song song hóa**: loại bỏ phụ thuộc tuần tự $h_{t-1} \\to h_t$ của RNN nên GPU xử lý song song toàn bộ $n$ token; (2) **Độ dài đường dẫn tương tác $O(1)$**: mọi cặp từ cách xa nhau trong câu đều kết nối trực tiếp qua Self-Attention (khác với $O(n)$ bước của RNN dễ mất gradient); (3) **Độ phức tạp mỗi lớp thấp hơn khi $n \\ll d$**: Self-Attention tốn $O(n^2 d)$ còn RNN tốn $O(n d^2)$.\n\n**Điểm nghẽn của Transformer**: Khi chuỗi rất dài ($n \\gg d$, VD hàng trăm nghìn token), ma trận attention $QK^\\top$ kích thước $n \\times n$ bùng nổ chi phí tính toán và bộ nhớ bậc hai $O(n^2)$ — thúc đẩy các kiến trúc như **Linformer**, **BigBird** (window + global + random attention) và FlashAttention.",
        followUpTip: "Hỏi vặn: nếu loại bỏ recurrence thì Transformer làm sao biết sự khác nhau giữa *\"Man eats dinosaur\"* và *\"Dinosaur eats man\"*? Nhờ **Positional Encoding** (sin/cos cố định hoặc RoPE hiện đại)."
      },
      {
        id: "viva-10",
        level: "Khó",
        question: "Tại sao ELECTRA (Google AI) lại học hiệu quả hơn BERT đáng kể với cùng ngân sách tính toán?",
        answer: "BERT dùng mục tiêu **Masked Language Modeling (MLM)**: chỉ che khoảng 15% token bằng `[MASK]` và **chỉ tính hàm mất mát trên 15% token đó** (lãng phí 85% còn lại), đồng thời sinh lệch phân phối vì `[MASK]` không xuất hiện khi fine-tune. **ELECTRA** dùng Generator nhỏ sinh từ thay thế các vị trí `[MASK]`, còn **Discriminator** dự đoán *gốc hay bị thay thế* trên **toàn bộ 100% token trong câu** $\\Rightarrow$ thu được tín hiệu huấn luyện dày đặc hơn nhiều và không bị lệch token `[MASK]` ở bước fine-tune.",
        followUpTip: "Nhớ nêu rõ: sau pre-training, **bỏ Generator** và chỉ giữ lại **Discriminator** để fine-tune cho các tác vụ MRC/NLP!"
      },
      {
        id: "viva-11",
        level: "Khó",
        question: "Tại sao nghiên cứu của Sanderson (1997) lại kết luận WSD đôi khi làm GIẢM hiệu năng của hệ thống Tìm kiếm thông tin (IR), và khi nào WSD mới thực sự có ích cho IR?",
        answer: "Trong câu truy vấn ngắn có nhiều từ, sự **đồng xuất hiện của các từ trong chính câu truy vấn** đã tự động khử phần lớn nhập nhằng (VD: gõ *\"river bank\"* tự khớp tài liệu có cả 2 từ). Nếu áp dụng WSD tự động để thay từ bằng mã synset nhưng bộ WSD mắc lỗi phân giải, sai sót đó làm **mất hẳn khả năng khớp đúng tài liệu**. Sanderson chỉ ra lỗi WSD phải rất thấp ($< 10\\%$, độ chính xác $> 90\\%$) mới vượt được IR dùng từ gốc — và hiện tượng **đồng nghĩa (giảm Recall)** mới là yếu tố ảnh hưởng mạnh hơn đồng âm/đa nghĩa.",
        followUpTip: "Liên hệ thực tế: ngày nay Dense Retrieval dùng BERT embedding giải quyết đồng thời cả nhập nhằng nghĩa lẫn đồng nghĩa trong không gian vector liên tục mà không cần phân giải cứng ra synset WordNet."
      },
      {
        id: "viva-12",
        level: "Khó",
        question: "Hệ thống Naive RAG có những điểm yếu nào khiến thực tế phải nâng cấp lên Advanced RAG / Modular RAG, và làm sao đánh giá chất lượng một hệ thống RAG?",
        answer: "**Hạn chế của Naive RAG**: (1) *Retrieval kém*: truy vấn người dùng mơ hồ hoặc chia chunk cắt đứt ngữ cảnh dẫn đến lấy nhầm đoạn không liên quan; (2) *Generation vẫn ảo giác hoặc bị nhiễu* khi Top-$K$ chứa đoạn mâu thuẫn/rác. **Advanced RAG** khắc phục bằng Pre-retrieval (viết lại/mở rộng query, tối ưu chunking) và Post-retrieval (Cross-Encoder Reranking, nén ngữ cảnh).\n\n**Đánh giá RAG** dựa trên **3 trụ cột chính**: (1) **Context Relevance** (đoạn truy hồi có thực sự liên quan câu hỏi không?), (2) **Answer Faithfulness / Fidelity** (câu trả lời có trung thực bám sát ngữ cảnh, không bịa đặt không?), và (3) **Answer Relevance** (câu trả lời có đi thẳng vào câu hỏi không?), cùng các năng lực *Noise Robustness*, *Negative Rejection* và *Counterfactual Robustness*.",
        followUpTip: "Nêu rõ sự khác biệt giữa *Faithfulness* (trung thực với tài liệu truy hồi) và *Answer Relevance* (trả lời đúng ý người hỏi)."
      }
    ],
    codingProblems: [
      {
        id: "code-1",
        level: "Trung bình",
        title: "Cài đặt Thuật toán Viterbi cho HMM POS Tagging",
        problemStatement: "Cho danh sách trạng thái (nhãn POS), ma trận chuyển trạng thái A (gồm trạng thái bắt đầu `BOS` và kết thúc `EOS`), ma trận phát xạ B và một câu đầu vào. Hãy cài đặt thuật toán Viterbi (có mảng backpointer) trả về cặp `(chuỗi_nhãn_tối_ưu, xác_suất_tối_ưu)`.",
        sampleInput: "sentence = ['she', 'eats', 'rice'] (từ Bài 1 Đề cương NLP)",
        sampleOutput: "(['PRO', 'VERB', 'NOUN'], 0.125)",
        approach: "Sử dụng quy hoạch động với bảng `V[t][tag]` lưu xác suất lớn nhất đạt tới `tag` tại bước `t` và `BP[t][tag]` lưu nhãn tối ưu ngay trước đó. Độ phức tạp thời gian $O(T \\cdot |Q|^2)$, bộ nhớ $O(T \\cdot |Q|)$. Trong thực tế nên dùng log-probability (`math.log`) để tránh underflow với câu dài.",
        solutionCode: "def viterbi(words, states, A, B, bos='BOS', eos='EOS'):\n    T = len(words)\n    V = [{} for _ in range(T)]\n    BP = [{} for _ in range(T)]\n\n    # Bước 1: Khởi tạo tại t = 0\n    for s in states:\n        V[0][s] = A.get((bos, s), 0.0) * B.get((s, words[0]), 0.0)\n        BP[0][s] = bos\n\n    # Bước 2: Quy hoạch động cho t = 1 .. T-1\n    for t in range(1, T):\n        for s in states:\n            best_prob, best_prev = -1.0, None\n            emit = B.get((s, words[t]), 0.0)\n            for prev in states:\n                prob = V[t - 1][prev] * A.get((prev, s), 0.0) * emit\n                if prob > best_prob:\n                    best_prob, best_prev = prob, prev\n            V[t][s] = best_prob\n            BP[t][s] = best_prev\n\n    # Bước 3: Kết thúc (chuyển sang EOS)\n    best_final_prob, best_last_state = -1.0, None\n    for s in states:\n        prob = V[T - 1][s] * A.get((s, eos), 0.0)\n        if prob > best_final_prob:\n            best_final_prob, best_last_state = prob, s\n\n    # Bước 4: Truy vết ngược backpointer\n    path = [best_last_state]\n    for t in range(T - 1, 0, -1):\n        path.append(BP[t][path[-1]])\n    path.reverse()\n    return path, best_final_prob\n\n# Kiểm chứng Bài 1 Đề cương NLP\nstates = ['PRO', 'VERB', 'NOUN']\nA = {('BOS', 'PRO'): 1.0, ('PRO', 'VERB'): 1.0, ('VERB', 'NOUN'): 1.0, ('NOUN', 'EOS'): 1.0}\nB = {('PRO', 'she'): 0.5, ('PRO', 'he'): 0.5, ('VERB', 'likes'): 0.5,\n     ('VERB', 'eats'): 0.5, ('NOUN', 'fish'): 0.5, ('NOUN', 'rice'): 0.5}\nprint(viterbi(['she', 'eats', 'rice'], states, A, B))  # (['PRO', 'VERB', 'NOUN'], 0.125)",
        edgeCases: [
          "Từ chưa gặp (OOV) khiến mọi emission = 0: cần làm trơn B hoặc ánh xạ về `<UNK>` trước khi chạy Viterbi.",
          "Câu dài hàng trăm từ gây underflow: thay phép nhân bằng tổng `math.log(p)` (xử lý `p == 0` thành `-math.inf`)."
        ]
      },
      {
        id: "code-2",
        level: "Dễ",
        title: "Mô hình ngôn ngữ Bigram có làm trơn Laplace & Tính Perplexity",
        problemStatement: "Xây dựng lớp `BigramLM` đọc corpus huấn luyện (mỗi câu là danh sách từ), tự động chèn token bắt đầu `BOS` và kết thúc `EOS`, ước lượng xác suất Bigram với làm trơn Laplace (Add-1) và tính xác suất câu cùng Perplexity cho một câu test.",
        sampleInput: "4 câu Bài 2 Đề cương NLP; câu test = ['anh', 'chăm', 'học']",
        sampleOutput: "P_Laplace = 0.00017483 (1/5720), Perplexity (N=4) = 8.6966",
        approach: "Đếm tần suất unigram `uni[w]` (gồm cả `BOS` để làm mẫu số cho bigram đầu câu) và bigram `bi[(w_prev, w_curr)]`. Tập từ vựng `V` gồm mọi từ nội dung và `EOS` (KHÔNG chứa `BOS`). Tính xác suất ở miền log để tránh underflow rồi suy ra `PP = math.exp(-log_prob / N)` với `N = len(sentence) + 1` (gồm `EOS`).",
        solutionCode: "import math\nfrom collections import Counter\n\nclass BigramLaplaceLM:\n    def __init__(self, corpus, bos='BOS', eos='EOS'):\n        self.bos, self.eos = bos, eos\n        self.uni = Counter()\n        self.bi = Counter()\n        self.vocab = set([eos])\n        for sent in corpus:\n            tokens = [bos] + sent + [eos]\n            self.vocab.update(sent)\n            for i, tok in enumerate(tokens):\n                self.uni[tok] += 1\n                if i > 0:\n                    self.bi[(tokens[i - 1], tok)] += 1\n        self.V = len(self.vocab)\n\n    def bigram_prob(self, w_prev, w_curr, laplace=True):\n        if laplace:\n            return (self.bi[(w_prev, w_curr)] + 1) / (self.uni[w_prev] + self.V)\n        denom = self.uni[w_prev]\n        return self.bi[(w_prev, w_curr)] / denom if denom > 0 else 0.0\n\n    def sentence_prob_and_pp(self, sent, laplace=True):\n        tokens = [self.bos] + sent + [self.eos]\n        N = len(sent) + 1  # tính cả token kết thúc EOS\n        prob = 1.0\n        for i in range(1, len(tokens)):\n            prob *= self.bigram_prob(tokens[i - 1], tokens[i], laplace=laplace)\n        pp = float('inf') if prob == 0 else prob ** (-1.0 / N)\n        return prob, pp\n\n# Kiểm chứng Bài 2 Đề cương NLP\ncorpus = [\n    ['em', 'yêu', 'học', 'NLP'],\n    ['anh', 'học', 'NLP', 'rất', 'vui'],\n    ['em', 'học', 'rất', 'chăm'],\n    ['anh', 'yêu', 'NLP']\n]\nlm = BigramLaplaceLM(corpus)\np_raw, _ = lm.sentence_prob_and_pp(['anh', 'chăm', 'học'], laplace=False)\np_lap, pp = lm.sentence_prob_and_pp(['anh', 'chăm', 'học'], laplace=True)\nprint(f'|V|={lm.V}, P_raw={p_raw}, P_lap={p_lap:.7f}, PP(N=4)={pp:.4f}')",
        edgeCases: [
          "Đảm bảo KHÔNG thêm `BOS` vào `self.vocab` để `|V|` không bị lệch +1.",
          "Với câu test dài, cộng `math.log(p)` thay vì nhân trực tiếp `prob *= p`."
        ]
      },
      {
        id: "code-3",
        level: "Khó",
        title: "Cài đặt Thuật toán CKY Recognition & Parsing trên văn phạm CNF",
        problemStatement: "Cho một văn phạm ở dạng chuẩn Chomsky (CNF) gồm các luật nhị phân `A -> B C`, luật kết thúc `A -> a` (và tùy chọn luật đơn vị tầng lá như `NP -> N`). Hãy cài đặt thuật toán CKY điền bảng $n \\times n$ theo hướng bottom-up, kiểm tra tính đúng ngữ pháp và in bảng CKY cùng cây cú pháp (dạng ngoặc).",
        sampleInput: "Câu: ['mèo', 'bắt', 'chuột']; Văn phạm Bài 4c Đề cương NLP",
        sampleOutput: "Hợp lệ: True | Cây: (S (NP (N mèo)) (VP (V bắt) (NP (N chuột))))",
        approach: "Dùng bảng 2 chiều `table[i][j]` lưu từ điển ánh xạ `non_terminal -> cây con`. Điền đường chéo chính `i == j` trước (áp dụng thêm đóng luật đơn vị nếu có), sau đó duyệt tăng dần độ dài đoạn `length = 2..n`, với mỗi điểm tách `k` từ `i` đến `j-1` kiểm tra mọi cặp `(B, C)` khớp vế phải của luật nhị phân. Độ phức tạp $O(n^3 |G|)$.",
        solutionCode: "from collections import defaultdict\n\ndef cky_parse(words, terminal_rules, binary_rules, unary_rules=None, start='S'):\n    n = len(words)\n    unary_rules = unary_rules or []\n    # table[i][j] ánh xạ A -> chuỗi cây cú pháp cho đoạn words[i..j]\n    table = [[{} for _ in range(n)] for _ in range(n)]\n\n    # Bước 1: Đường chéo chính (span độ dài 1)\n    for i, w in enumerate(words):\n        for lhs, rhs in terminal_rules:\n            if rhs == w:\n                table[i][i][lhs] = f'({lhs} {w})'\n        # Đóng theo luật đơn vị (ví dụ NP -> N)\n        changed = True\n        while changed:\n            changed = False\n            for lhs, rhs in unary_rules:\n                if rhs in table[i][i] and lhs not in table[i][i]:\n                    table[i][i][lhs] = f'({lhs} {table[i][i][rhs]})'\n                    changed = True\n\n    # Bước 2: Span độ dài 2 .. n\n    for length in range(2, n + 1):\n        for i in range(n - length + 1):\n            j = i + length - 1\n            for k in range(i, j):\n                left_cell, right_cell = table[i][k], table[k + 1][j]\n                for lhs, (B, C) in binary_rules:\n                    if B in left_cell and C in right_cell:\n                        table[i][j][lhs] = f'({lhs} {left_cell[B]} {right_cell[C]})'\n\n    is_valid = start in table[0][n - 1]\n    tree = table[0][n - 1].get(start, None)\n    return is_valid, tree, table\n\n# Kiểm chứng Bài 4c Đề cương NLP\nterm_rules = [('N', 'mèo'), ('N', 'chuột'), ('V', 'bắt')]\nbin_rules = [('S', ('NP', 'VP')), ('VP', ('V', 'NP'))]\nunary = [('NP', 'N')]\nvalid, tree, tbl = cky_parse(['mèo', 'bắt', 'chuột'], term_rules, bin_rules, unary)\nprint('Đúng ngữ pháp:', valid)\nprint('Cây cú pháp:', tree)",
        edgeCases: [
          "Nếu câu có nhiều cây hợp lệ (nhập nhằng cú pháp), đổi mỗi ô từ 1 cây sang danh sách cây `list` (hoặc lưu xác suất cực đại nếu dùng Probabilistic CKY / PCFG).",
          "Nếu câu chứa từ không có trong `terminal_rules`, ô `[i][i]` sẽ rỗng và toàn bộ bảng kết luận `False`."
        ]
      }
    ]
  },
  flashcards: [
    { id: "fc-1", category: "Khái niệm", front: "NLP gồm hai nhánh chính nào? Phân biệt ngắn gọn.", back: "**NLU** (Natural Language Understanding — hiểu & rút ý nghĩa từ văn bản) và **NLG** (Natural Language Generation — sinh văn bản tự nhiên như dịch, tóm tắt, chatbot)." },
    { id: "fc-2", category: "Khái niệm", front: "Tại sao Nhập nhằng (Ambiguity) là thách thức lớn nhất của NLP?", back: "Vì một từ/câu có thể mang nhiều nghĩa hoặc cấu trúc hợp lệ tùy ngữ cảnh, trong khi máy tính thiếu tri thức nền thế giới thực và trực giác ngữ dụng như con người." },
    { id: "fc-3", category: "Khái niệm", front: "Nêu 6 cấp độ phân tích ngôn ngữ học từ thấp lên cao.", back: "1. Ngữ âm (Phonology) $\\rightarrow$ 2. Hình thái (Morphology) $\\rightarrow$ 3. Cú pháp (Syntax) $\\rightarrow$ 4. Ngữ nghĩa (Semantics) $\\rightarrow$ 5. Ngữ dụng (Pragmatics) $\\rightarrow$ 6. Diễn ngôn (Discourse)." },
    { id: "fc-4", category: "Công thức", front: "Công thức xác suất câu theo Bigram và Trigram (Giả thuyết Markov).", back: "Bigram (Markov bậc 1): $P(w_1^m) \\approx \\prod_{i=1}^m P(w_i \\mid w_{i-1})$. Trigram (Markov bậc 2): $P(w_1^m) \\approx \\prod_{i=1}^m P(w_i \\mid w_{i-2}, w_{i-1})$." },
    { id: "fc-5", category: "Công thức", front: "Công thức làm trơn Laplace (Add-1) cho Unigram và Bigram.", back: "$P_{\\text{Lap}}(w) = \\frac{C(w)+1}{N+|V|}$ và $P_{\\text{Lap}}(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)+1}{C(w_{i-1})+|V|}$." },
    { id: "fc-6", category: "Khái niệm", front: "Tại sao Laplace smoothing bị coi là “quá tay” với dữ liệu và từ vựng lớn?", back: "Vì $|V|$ lớn khiến số n-gram tần suất 0 cực nhiều $\\Rightarrow$ cộng $+1$ cho tất cả chúng sẽ cướp quá nhiều khối lượng xác suất từ các n-gram phổ biến thật sự." },
    { id: "fc-7", category: "Công thức", front: "Định nghĩa Perplexity (PP) và mối quan hệ với xác suất tập kiểm tra.", back: "$PP(W) = P(W)^{-1/N} = \\sqrt[N]{1/P(W)}$. Xác suất tập kiểm tra càng **cao** $\\iff$ Perplexity càng **thấp** $\\iff$ mô hình càng **tốt**." },
    { id: "fc-8", category: "So sánh", front: "Phân biệt Intrinsic Evaluation và Extrinsic Evaluation cho mô hình ngôn ngữ.", back: "**Intrinsic**: đo trực tiếp bằng Perplexity (nhanh, rẻ, chưa chắc phản ánh hiệu quả thực tế). **Extrinsic**: đo qua hiệu năng ứng dụng thật như Dịch máy/ASR (sát thực tế nhưng chậm, tốn kém)." },
    { id: "fc-9", category: "Khái niệm", front: "Tại sao dùng Log-probability thay vì xác suất thô trong NLP?", back: "(1) Tránh tràn số dưới (**underflow**) khi nhân nhiều số nhỏ; (2) Chuyển phép nhân thành phép cộng nhanh & ổn định; (3) Hàm log đồng biến nên bảo toàn cực đại." },
    { id: "fc-10", category: "So sánh", front: "Phân biệt Từ lớp mở (Open Class) và Từ lớp đóng (Closed Class) trong POS Tagging.", back: "**Lớp mở** (N, V, Adj, Adv): liên tục thêm từ mới, nguồn sinh OOV chính. **Lớp đóng** (Prep, Pron, Det, Conj): số lượng cố định, tần suất cao làm mỏ neo ngữ cảnh." },
    { id: "fc-11", category: "Khái niệm", front: "Liệt kê 5 thành phần của HMM khi áp dụng cho POS Tagging.", back: "(1) Tập trạng thái ẩn $Q$ (nhãn POS), (2) Tập quan sát $O$ (từ), (3) Xác suất khởi tạo $\\pi$, (4) Ma trận chuyển trạng thái $A_{ij}=P(t_j\\mid t_i)$, (5) Ma trận phát xạ $B_j(w)=P(w\\mid t_j)$." },
    { id: "fc-12", category: "Công thức", front: "Công thức quy hoạch động Viterbi và độ phức tạp thời gian.", back: "$v_t(j) = \\max_i [v_{t-1}(i) \\cdot A_{ij} \\cdot B_j(o_t)]$, $bp_t(j) = \\arg\\max_i [\\dots]$. Độ phức tạp: $O(T \\cdot |Q|^2)$." },
    { id: "fc-13", category: "Thuật toán", front: "Nếu bỏ backpointer trong Viterbi thì còn tính được xác suất lớn nhất không?", back: "**Vẫn tính được** xác suất lớn nhất ở cột cuối, **nhưng KHÔNG thể truy vết ngược** để lấy ra chuỗi nhãn POS tối ưu." },
    { id: "fc-14", category: "Khái niệm", front: "Unknown words (OOV) gây lỗi gì trong HMM và nêu 4 cách khắc phục?", back: "Gây $P(w\\mid t_j)=0$ với mọi $t_j \\Rightarrow$ sụp đổ cả cột Viterbi. Khắc phục: (1) Smoothing $B$, (2) Thay từ hiếm bằng `` `<UNK>` ``, (3) Đặc trưng hình thái (viết hoa, hậu tố, số), (4) CRF/BiLSTM-CRF/BERT." },
    { id: "fc-15", category: "Khái niệm", front: "Liệt kê đầy đủ 5 thành phần của Văn phạm phi ngữ cảnh CFG (theo slide Tuần 4).", back: "$G = (T, N, P, S, R)$: $T$ (Terminals), $N$ (Non-terminals), **$P$ (Preterminals $\\subset N$)**, $S$ (Start symbol), $R$ (Rules)." },
    { id: "fc-16", category: "So sánh", front: "Phân biệt Constituency Parsing và Dependency Parsing.", back: "**Constituency**: đầu ra là **cây cụm từ lồng nhau** (`NP, VP, PP`) theo CFG. **Dependency**: đầu ra là **cây quan hệ trực tiếp giữa các từ** (`head -> dependent`), không có nút cụm trung gian." },
    { id: "fc-17", category: "So sánh", front: "So sánh Top-down và Bottom-up Parsing về khả năng xử lý đệ quy trái.", back: "**Top-down** (từ `S` xuống từ) bị **lặp vô hạn** khi gặp đệ quy trái (`NP -> NP PP`). **Bottom-up** (từ từ lên `S`) không bị lặp đệ quy trái; **CKY** kết hợp Bottom-up + Quy hoạch động trên CNF ($O(n^3|G|)$)." },
    { id: "fc-18", category: "Thuật toán", front: "4 bước chuyển một văn phạm CFG sang dạng chuẩn Chomsky (CNF) — mẹo S-E-U-B.", back: "1. **S**tart ($S_0 \\to S$); 2. **E**psilon (khử luật $\\varepsilon$); 3. **U**nit (khử luật đơn vị $A \\to B$); 4. **B**inarize (nhị phân hóa luật $\\ge 3$ ký hiệu thành $A \\to B\\;C$ & tách terminal)." },
    { id: "fc-19", category: "So sánh", front: "Phân biệt CKY Recognition và CKY Parsing.", back: "**Recognition**: chỉ lưu tập non-terminal, trả về Đúng/Sai (`S` $\\in$ `table[1,n]`). **Parsing**: lưu thêm **backpointers** để truy vết dựng toàn bộ cây cú pháp." },
    { id: "fc-20", category: "Công thức", front: "Xác suất của một cây cú pháp trong PCFG được tính như thế nào?", back: "$P(T, S) = \\prod_{r \\in T} P(r)$ (tích xác suất mọi luật sinh xuất hiện trong cây). Parser chọn cây có xác suất lớn nhất để khử nhập nhằng (như PP-attachment)." },
    { id: "fc-21", category: "So sánh", front: "Phân biệt Stemming và Lemmatization trong tiền xử lý văn bản.", back: "**Stemming**: cắt hậu tố theo luật cứng (nhanh, có thể ra từ sai nghĩa như *studies* $\\to$ *studi*). **Lemmatization**: dùng từ điển + POS đưa về nguyên thể chuẩn (*better* $\\to$ *good*, chính xác hơn nhưng chậm hơn)." },
    { id: "fc-22", category: "Công thức", front: "Công thức TF-IDF chuẩn slide và biến thể làm trơn sklearn.", back: "$\\text{TF}(t,d) = \\frac{\\text{count}(t,d)}{|d|}$; Slide: $\\text{IDF}(t) = \\log(N/\\text{df}(t))$; Sklearn: $\\text{IDF}_{\\text{sm}}(t) = \\ln\\frac{N+1}{\\text{df}(t)+1} + 1$; $\\text{TF-IDF} = \\text{TF} \\times \\text{IDF}$." },
    { id: "fc-23", category: "So sánh", front: "Khi nào nên dùng TF-IDF thay cho Count Vectorization (BoW)?", back: "Khi corpus có nhiều từ phổ biến gây nhiễu, cần nổi bật từ khóa đặc trưng từng văn bản, làm bài toán IR, đo độ tương đồng hoặc phân loại bằng SVM/Logistic Regression." },
    { id: "fc-24", category: "Công thức", front: "Công thức Multinomial Naive Bayes (Laplace) & cách xử lý từ OOV ở câu test.", back: "$\\hat{c} = \\arg\\max_c P(c) \\prod_{w \\in d \\cap V} \\frac{\\text{count}(w,c)+1}{N_c + |V|}$. Nếu từ trong câu test không thuộc $V$ (OOV) thì **bỏ qua**." },
    { id: "fc-25", category: "Khái niệm", front: "Tại sao Naive Bayes dễ phân loại sai câu phủ định “not a great quality product” và cách sửa?", back: "Do giả thuyết BoW độc lập các từ và thường bỏ qua `not` (OOV/stopword). Sửa bằng: giữ từ phủ định, gắn tiền tố `NOT_` (`NOT_great`), dùng Bigram (`not great`) hoặc mô hình ngữ cảnh (BERT)." },
    { id: "fc-26", category: "So sánh", front: "So sánh Micro-average và Macro-average trong đánh giá đa lớp / NER.", back: "**Micro**: cộng tổng TP, FP, FN mọi lớp rồi mới chia $\\rightarrow$ phản ánh hiệu năng tổng thể (ưu tiên lớp lớn). **Macro**: tính riêng từng lớp rồi trung bình cộng $\\rightarrow$ công bằng mọi lớp." },
    { id: "fc-27", category: "Khái niệm", front: "Hai nhược điểm chí mạng của mạng RNN thuần là gì?", back: "(1) **Vanishing/Exploding Gradient** khiến khó học phụ thuộc khoảng cách xa; (2) **Xử lý tuần tự $O(n)$ bước** không thể song song hóa trên GPU." },
    { id: "fc-28", category: "Khái niệm", front: "3 cổng của LSTM và vai trò của từng cổng.", back: "**Forget gate $f^{(t)}$** (quên bớt thông tin cũ ở cell), **Input gate $i^{(t)}$** (ghi thông tin mới vào cell), **Output gate $o^{(t)}$** (xuất thông tin từ cell ra hidden state $h^{(t)}$)." },
    { id: "fc-29", category: "Khái niệm", front: "Cơ chế Attention trong Seq2Seq giải quyết vấn đề gì?", back: "Giải quyết **cổ chai thông tin (Information Bottleneck)** của vector ngữ cảnh kích thước cố định bằng cách cho Decoder chú ý động trực tiếp tới mọi trạng thái $h_1 \\dots h_T$ của Encoder." },
    { id: "fc-30", category: "Công thức", front: "Công thức Scaled Dot-Product Self-Attention trong Transformer và lý do chia $\\sqrt{d_k}$.", back: "$\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$. Chia $\\sqrt{d_k}$ đưa phương sai tích vô hướng về $1$, tránh đẩy Softmax vào vùng bão hòa (gradient $\\approx 0$)." },
    { id: "fc-31", category: "Khái niệm", front: "Tại sao Transformer cần Positional Encoding và nhược điểm chi phí của Transformer là gì?", back: "Vì Self-Attention bất biến với hoán vị thứ tự từ nên cần cộng vector vị trí (sin/cos hoặc RoPE). Nhược điểm: chi phí tính toán & bộ nhớ **bình phương $O(n^2)$** theo độ dài chuỗi." },
    { id: "fc-32", category: "So sánh", front: "Phân biệt Word Form (Từ) và Word Sense (Nghĩa của từ).", back: "**Word Form**: vỏ bề mặt (chuỗi ký tự/âm thanh, VD *\"đá\"*). **Word Sense**: nghĩa cụ thể trong ngữ cảnh (hành động sút bóng vs hòn đá)." },
    { id: "fc-33", category: "So sánh", front: "Định nghĩa 4 quan hệ nghĩa cơ bản: Đồng âm, Đa nghĩa, Đồng nghĩa, Trái nghĩa.", back: "**Đồng âm** (trùng vỏ, nghĩa không liên quan); **Đa nghĩa** (1 từ nhiều nghĩa liên hệ nhau); **Đồng nghĩa** (khác vỏ, nghĩa gần nhau); **Trái nghĩa** (nghĩa đối lập nhau)." },
    { id: "fc-34", category: "So sánh", front: "So sánh nhanh Word2Vec và BERT Embedding.", back: "**Word2Vec** (CBOW/Skip-gram): **1 từ = 1 vector tĩnh**, cửa sổ cục bộ, yếu với từ đa nghĩa. **BERT** (Transformer Encoder 2 chiều, MLM+NSP): **vector động theo ngữ cảnh**, xử lý nhập nhằng rất tốt." },
    { id: "fc-35", category: "Công thức", front: "Công thức Cosine Similarity và Word Analogy $A_1 : A_2 :: B_1 : B_2$.", back: "$\\cos(\\vec{x},\\vec{y}) = \\frac{\\vec{x}\\cdot\\vec{y}}{\\|\\vec{x}\\|\\|\\vec{y}\\|}$; $\\vec{v}(B_2) \\approx \\vec{v}(A_2) - \\vec{v}(A_1) + \\vec{v}(B_1)$." },
    { id: "fc-36", category: "So sánh", front: "So sánh WordNet và BERT trong biểu diễn ngữ nghĩa.", back: "**WordNet**: synsets thủ công $\\rightarrow$ dễ giải thích nhưng thiếu từ mới, thiếu sắc thái, tốn công. **BERT**: học tự động theo ngữ cảnh $\\rightarrow$ mạnh đa nghĩa nhưng khó giải thích & tốn GPU." },
    { id: "fc-37", category: "So sánh", front: "Phân biệt Trích xuất thông tin (IE) và Truy xuất thông tin (IR).", back: "**IE**: rút trích **thông tin cụ thể có cấu trúc** (bảng, bộ ba thực thể–quan hệ) từ văn bản phi cấu trúc. **IR**: tìm và trả về **danh sách tài liệu liên quan** (như Google Search)." },
    { id: "fc-38", category: "Khái niệm", front: "Lược đồ gán nhãn BIO trong NER và quy tắc đánh giá nghiêm ngặt (Strict Evaluation).", back: "`B-X` (đầu thực thể), `I-X` (bên trong thực thể), `O` (ngoài thực thể). Đánh giá Strict đòi hỏi đúng cả **ranh giới + nhãn**; lỗi ranh giới bị **phạt kép cả FP lẫn FN**." },
    { id: "fc-39", category: "Khái niệm", front: "Kiến trúc Retriever–Reader cho Open-Domain QA và 4 đặc điểm của SQuAD.", back: "**Retriever** lọc kho tài liệu lấy Top-$K$ đoạn liên quan (TF-IDF/DPR) $\\rightarrow$ **Reader** đọc hiểu trích đáp án (BiDAF/BERT). **SQuAD**: >100k mẫu từ English Wikipedia, đáp án là span liên tục, 3 ref/câu (v2.0 thêm câu không đáp án)." },
    { id: "fc-40", category: "Khái niệm", front: "3 bước của Naive RAG và 3 chỉ số đánh giá hiệu quả RAG.", back: "3 bước: **Indexing** (chunk + embedding lưu Vector DB) $\\rightarrow$ **Retrieval** (tìm Top-$K$ chunks) $\\rightarrow$ **Generation** (LLM sinh đáp án theo ngữ cảnh). 3 chỉ số: **Context Relevance**, **Answer Faithfulness**, **Answer Relevance**." }
  ]
};
