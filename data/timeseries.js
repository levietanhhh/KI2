/* ==========================================================================
   Subject 4: Phân tích dữ liệu chuỗi thời gian (Time Series Data Analysis)
   Nguồn: 6 slide bài giảng PTIT + 2 tài liệu ôn tập (.docx)
   ========================================================================== */
window.STUDY_SUBJECTS = window.STUDY_SUBJECTS || {};
window.STUDY_SUBJECTS["timeseries"] = {
  id: "timeseries",
  code: "",
  name: "Phân tích dữ liệu chuỗi thời gian",
  shortName: "Chuỗi thời gian",
  englishName: "Time Series Data Analysis",
  instructor: "Học viện Công nghệ Bưu chính Viễn thông (PTIT) — Giáo trình 6 chương & Bộ ôn tập",
  accent: "#7c3aed",
  accentSoft: "rgba(124, 58, 237, 0.10)",
  icon: "trending",
  folderPath: "../Phân tích dữ liệu chuỗi thời gian",
  description:
    "Nghiên cứu bản chất quá trình ngẫu nhiên theo thời gian, kỹ thuật tiền xử lý & trích chọn đặc trưng (miền thời gian và miền tần số), các mô hình thống kê kinh điển (AR, MA, ARMA, ARIMA, SARIMA, VAR, Kalman, HMM, BSTS), học máy/học sâu (DTW, XGBoost, Causal CNN, LSTM/GRU) và các ứng dụng thực tế trong Y tế, Tài chính, Phát hiện bất thường và Dự báo quy mô lớn.",

  sourceFiles: [
    {
      label: "Chương 1: Giới thiệu chuỗi thời gian",
      path: "../Phân tích dữ liệu chuỗi thời gian/01. Giới thiệu.pptx",
      type: "pptx"
    },
    {
      label: "Chương 2: Kỹ thuật xử lý dữ liệu",
      path: "../Phân tích dữ liệu chuỗi thời gian/02. Kỹ thuật xử lý.pptx",
      type: "pptx"
    },
    {
      label: "Chương 3: Trích chọn đặc trưng",
      path: "../Phân tích dữ liệu chuỗi thời gian/03. Trích chọn đặc trưng.pptx",
      type: "pptx"
    },
    {
      label: "Chương 4: Mô hình thống kê",
      path: "../Phân tích dữ liệu chuỗi thời gian/04. Mô hình thống kê.pptx",
      type: "pptx"
    },
    {
      label: "Chương 5: Học máy và Học sâu",
      path: "../Phân tích dữ liệu chuỗi thời gian/05. Học máy và học sâu.pptx",
      type: "pptx"
    },
    {
      label: "Chương 6: Một số ứng dụng thực tế",
      path: "../Phân tích dữ liệu chuỗi thời gian/06. Một số ứng dụng.pptx",
      type: "pptx"
    },
    {
      label: "Đáp án chi tiết Ôn tập (31 câu LT + 19 bài tập)",
      path: "../Phân tích dữ liệu chuỗi thời gian/[TimeSeries] Ôn tập.docx",
      type: "docx"
    },
    {
      label: "Tổng hợp Lý thuyết & Bộ câu hỏi Ôn tập",
      path: "../Phân tích dữ liệu chuỗi thời gian/[TimeSeries] Ôn tập_lý thuyết.docx",
      type: "docx"
    }
  ],

  examProfile: {
    assessmentBreakdown: [
      {
        component: "Chuyên cần & Quá trình",
        weight: "10% – 20% (tham khảo)",
        note: "Các slide bài giảng không ghi rõ tỷ trọng điểm chính thức; đối chiếu đề cương học phần của giảng viên phụ trách lớp."
      },
      {
        component: "Thực hành / Bài tập lớn",
        weight: "20% – 30% (tham khảo)",
        note: "Thường triển khai bài toán dự báo/phân loại chuỗi thời gian bằng Python (statsmodels, scikit-learn, tslearn, PyTorch/Keras, Prophet)."
      },
      {
        component: "Thi cuối kỳ",
        weight: "50% – 60% (tham khảo)",
        note: "Bám sát bộ 31 câu lý thuyết tự luận & 19 bài tập tính toán tay phủ đủ 6 chương trong tài liệu [TimeSeries] Ôn tập.docx."
      }
    ],
    finalExamFormat: "Tự luận (Lý thuyết + Bài tập tính toán & Phân tích ứng dụng)",
    duration: "90 phút (dự kiến — slide môn học không nêu chính thức)",
    examPlatform: "",
    structure:
      "Gồm hai phần trọng tâm phản ánh trực tiếp trong [TimeSeries] Ôn tập.docx: (1) Câu hỏi lý thuyết định nghĩa, công thức, so sánh & giải thích cơ chế (bao phủ 6 chương); (2) Bài tập tính toán tay (điền khuyết, làm mịn SMA/WMA/EMA, cửa sổ trượt, kiểm tra dừng & ACF, kiểm tra dừng AR(p)/khả nghịch MA(q), nhận diện ARIMA(p,d,q), giải hệ Yule-Walker, quy hoạch động DTW, tính MAE/RMSE/MAPE & Confusion Matrix, Daily Return & chống Lookahead).",
    keyRules: [
      "Quy tắc trình bày Lý thuyết (theo hướng dẫn tài liệu Ôn tập): luôn tuân theo 4 bước chuẩn: Khái niệm → Công thức toán học → Ý nghĩa → Ví dụ / Nhận xét.",
      "Quy tắc trình bày Bài tập tính toán: luôn viết rõ Công thức áp dụng → Các bước thay số tường minh (lập bảng với SMA/WMA/EMA, cửa sổ trượt, DTW, MAE/RMSE/MAPE) → Kết luận.",
      "Chú ý quy ước phương sai (chia $W$ trong cửa sổ trượt hoặc $n-1$ trong phương sai mẫu $S^2$ ở Yule-Walker) và luôn nêu rõ quy ước sử dụng trong bài làm.",
      "Tuyệt đối tránh nhầm lẫn giữa hai tiêu chuẩn vòng tròn đơn vị: nghiệm đa thức đặc trưng $\\phi(B)=0$ của AR(p) và $\\theta(B)=0$ của MA(q) phải nằm NGOÀI vòng tròn đơn vị ($|B|>1$), trong khi trị riêng ma trận đồng hành (Companion Matrix) của VAR(p) phải nằm TRONG vòng tròn đơn vị ($|\\lambda|<1$)."
    ],
    studyStrategy: [
      "Học thuộc lòng bảng công thức cốt lõi 4 nhóm (Xử lý dữ liệu, Trích chọn đặc trưng, Mô hình thống kê, Đánh giá mô hình) và quy tắc cắt cụt ACF/PACF để ăn trọn điểm phần nhận diện mô hình.",
      "Luyện giải tay trơn tru 10 dạng bài tập chuẩn trong tài liệu ôn tập, đặc biệt các bài dễ sai dấu/sai thứ tự: WMA (trọng số lớn nhất cho điểm mới nhất), EMA (làm tròn cẩn thận ở bước trung gian), Yule-Walker cho AR(2), và bảng quy hoạch động DTW.",
      "Nắm chắc các câu hỏi 'Tại sao?' có tính phân loại cao: tại sao MA(q) luôn dừng, tại sao không xáo trộn (shuffle) hay dùng MinMaxScaler toàn tập (lỗi Lookahead), tại sao CNN cần Causal Convolution, tại sao SARIMA dự báo số ca cúm âm và cách xử lý bằng biến đổi logarit.",
      "Với mỗi chương, tự tập trình bày 1 trang tóm tắt theo khung Khái niệm – Công thức – Ý nghĩa – Ví dụ để phản xạ nhanh trong phòng thi."
    ]
  },

  theoryChapters: [
    /* ===================== CHƯƠNG 1 ===================== */
    {
      id: "ch1",
      number: "Chương 1",
      title: "Giới thiệu dữ liệu chuỗi thời gian",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/01. Giới thiệu.pptx",
      sourceLabel: "01. Giới thiệu.pptx",
      overview:
        "Thiết lập nền tảng khái niệm chuỗi thời gian, phân biệt chuỗi liên tục và rời rạc, các đặc điểm cốt lõi khác biệt với dữ liệu bảng, 4 thành phần cấu thành ($T_t, S_t, C_t, I_t$), mục tiêu phân tích, 5 bài toán tiêu biểu và tiến trình lịch sử phát triển từ Yule (1927) đến Transformer (2017).",
      keyPoints: [
        {
          id: "ch1-1",
          title: "1.1 Khái niệm cơ bản, chuỗi liên tục và chuỗi rời rạc",
          blocks: [
            {
              type: "definition",
              term: "Chuỗi thời gian (Time Series)",
              content:
                "Là tập hợp các quan sát về một hiện tượng nào đó được thu thập **theo trình tự thời gian** (time-ordered) trong một khoảng thời gian nhất định, thường tại các thời điểm cách đều nhau (hàng giây, phút, ngày, tháng, năm...)."
            },
            {
              type: "formula",
              title: "Ký hiệu toán học của chuỗi thời gian",
              latex: "\\{Y_t\\}_{t=1}^{T} = (Y_1, Y_2, \\dots, Y_T)",
              legend: [
                "$Y_t$: giá trị quan sát được tại thời điểm $t$.",
                "$t = 1, 2, \\dots, T$: chỉ số thời gian xác định thứ tự quan sát; $T$ là độ dài chuỗi."
              ]
            },
            {
              type: "table",
              caption: "So sánh chuỗi thời gian liên tục và chuỗi thời gian rời rạc",
              headers: ["Tiêu chí", "Chuỗi liên tục (Continuous)", "Chuỗi rời rạc (Discrete)"],
              rows: [
                [
                  "Định nghĩa",
                  "Các quan sát được thực hiện liên tục theo thời gian tại mọi thời điểm trong một khoảng.",
                  "Các quan sát chỉ được ghi nhận tại những thời điểm cụ thể, thường cách đều nhau."
                ],
                [
                  "Bản chất giá trị đo",
                  "Vẫn gọi là chuỗi liên tục ngay cả khi biến đo chỉ nhận tập giá trị rời rạc (ví dụ xung nhị phân 0/1 theo thời gian thực).",
                  "Vẫn gọi là chuỗi rời rạc ngay cả khi biến đo là biến số liên tục (ví dụ nhiệt độ ghi mỗi 10 phút)."
                ],
                [
                  "Ví dụ điển hình",
                  "Điện tâm đồ (ECG), tín hiệu âm thanh từ micro, tín hiệu rung động động cơ, cảm biến gia tốc.",
                  "Doanh số bán hàng theo ngày/tháng, nhiệt độ ghi mỗi 10 phút, giá đóng cửa cổ phiếu, cổ tức hàng năm."
                ]
              ]
            },
            {
              type: "bullets",
              title: "3 cách phát sinh chuỗi thời gian rời rạc",
              items: [
                "**Lấy mẫu (Sampling)** từ một chuỗi liên tục tại các khoảng thời gian bằng nhau (cần chọn chu kỳ lấy mẫu cẩn thận để tránh mất thông tin).",
                "**Tổng hợp / Tích lũy (Aggregation)** các giá trị trong khoảng thời gian bằng nhau (ví dụ: tổng sản lượng hàng tháng, tổng lượng mưa hàng ngày).",
                "**Vốn dĩ rời rạc (Intrinsically discrete)**: bản chất hiện tượng chỉ xảy ra ở các mốc rời rạc (ví dụ: cổ tức công ty trả hằng năm)."
              ]
            }
          ]
        },
        {
          id: "ch1-2",
          title: "1.2 Đặc điểm cốt lõi của dữ liệu chuỗi thời gian",
          blocks: [
            {
              type: "bullets",
              title: "Các tính chất phân biệt chuỗi thời gian với dữ liệu bảng (Tabular Data)",
              items: [
                "**Thứ tự thời gian cực kỳ quan trọng (Time-ordered)**: Không thể xáo trộn (shuffle) hay hoán vị thứ tự quan sát mà không làm mất ý nghĩa nhân quả.",
                "**Phụ thuộc lẫn nhau theo thời gian (Autocorrelation / Temporal Dependence)**: Giá trị hiện tại $Y_t$ thường có tương quan với các giá trị quá khứ $Y_{t-1}, Y_{t-2}, \\dots$",
                "**Không độc lập và đồng phân phối (Non-i.i.d)**: Vi phạm giả định i.i.d cốt lõi của thống kê cổ điển và nhiều thuật toán học máy thông thường.",
                "**Tính ngẫu nhiên thống kê (Stochastic Process)**: Khác với chuỗi xác định (dự đoán chính xác 100%), đa số chuỗi thực tế là ngẫu nhiên — chuỗi quan sát $(y_1, \\dots, y_n)$ là một hiện thực hóa (realization) rút ra từ vectơ ngẫu nhiên đa biến $(Y_1, \\dots, Y_n)$ có hàm phân phối tích lũy $F(y_1, \\dots, y_n)$.",
                "**Các đặc trưng phụ trợ thường gặp**: Độ trễ (**Lag** — ảnh hưởng quá khứ tới hiện tại), Biến động (**Volatility** — biên độ dao động thay đổi theo thời gian), và Dữ liệu thiếu/Ngoại lai (**Missing/Outliers**) rất phổ biến trong đo đạc thực tế."
              ]
            },
            {
              type: "callout",
              variant: "exam",
              title: "Lưu ý trọng tâm thi",
              content:
                "Khi được hỏi 'Tại sao không dùng trực tiếp ML truyền thống hoặc K-Fold ngẫu nhiên cho chuỗi thời gian?', luôn nhấn mạnh **3 trụ cột**: (1) Thứ tự thời gian không được phép xáo trộn, (2) Quan sát phụ thuộc lẫn nhau theo độ trễ (Autocorrelation), (3) Không thỏa mãn giả định i.i.d — trộn ngẫu nhiên gây rò rỉ dữ liệu tương lai (**Lookahead bias**)."
            }
          ]
        },
        {
          id: "ch1-3",
          title: "1.3 Bốn thành phần cấu thành & Mô hình phân rã",
          blocks: [
            {
              type: "table",
              caption: "Bốn thành phần truyền thống của chuỗi thời gian",
              headers: ["Thành phần", "Ký hiệu", "Bản chất", "Ví dụ"],
              rows: [
                [
                  "Xu hướng (Trend)",
                  "$T_t$",
                  "Sự thay đổi chung tăng hoặc giảm kéo dài trong dài hạn.",
                  "Số lượng ca sinh, tăng trưởng doanh thu nhiều năm, lượng dự trữ dầu mỏ."
                ],
                [
                  "Tính mùa vụ (Seasonality)",
                  "$S_t$",
                  "Biến động lặp đi lặp lại theo **chu kỳ cố định**, thường ngắn hơn 1 năm (giờ, ngày, tuần, tháng, quý).",
                  "Nhu cầu điện tăng vào mùa hè, doanh số tăng dịp Tết, giờ cao điểm giao thông."
                ],
                [
                  "Chu kỳ (Cyclic)",
                  "$C_t$",
                  "Biến động lặp lại nhưng kéo dài **hơn 1 năm** và **không có chu kỳ cố định**; cần chuỗi rất dài để phát hiện (trong ngắn hạn hay gộp vào Trend).",
                  "Chu kỳ kinh tế (5–10 năm), biến đổi khí hậu (30+ năm)."
                ],
                [
                  "Ngẫu nhiên / Bất thường (Irregular)",
                  "$I_t$",
                  "Phần dư không dự đoán được, không theo quy luật sau khi đã loại bỏ $T_t, S_t, C_t$.",
                  "Nhiễu cảm biến, cú sốc bất ngờ do thiên tai/sự cố."
                ]
              ]
            },
            {
              type: "formula",
              title: "Mô hình phân rã Cộng (Additive) và Nhân (Multiplicative)",
              latex: "\\text{Mô hình cộng: } Y_t = T_t + S_t + C_t + I_t \\qquad\\qquad \\text{Mô hình nhân: } Y_t = T_t \\times S_t \\times C_t \\times I_t",
              legend: [
                "**Mô hình cộng**: dùng khi biên độ dao động mùa vụ ổn định, không thay đổi theo mức độ của xu hướng.",
                "**Mô hình nhân**: dùng khi biên độ mùa vụ tăng/giảm tỷ lệ thuận theo xu hướng (ví dụ doanh số công nghiệp tăng dần 15 năm với biên độ dao động ngày càng rộng). Lấy $\\log$ mô hình nhân sẽ chuyển về mô hình cộng!"
              ]
            },
            {
              type: "callout",
              variant: "note",
              title: "Tính dừng (Stationarity) — khái niệm mở đầu",
              content:
                "Một chuỗi thời gian được gọi là **dừng** khi các đặc tính thống kê (trung bình, phương sai, cấu trúc tự tương quan) không đổi theo thời gian. Chuỗi có xu hướng rõ rệt là chuỗi **không dừng**; chuỗi dao động quanh mức trung bình cố định với biên độ ổn định là chuỗi **dừng** (sẽ được định nghĩa chặt chẽ ở Chương 3)."
            }
          ]
        },
        {
          id: "ch1-4",
          title: "1.4 Mục tiêu, 5 bài toán tiêu biểu & Lịch sử phát triển",
          blocks: [
            {
              type: "bullets",
              title: "4 mục tiêu của phân tích chuỗi thời gian",
              items: [
                "**Mô tả (Description)**: Vẽ biểu đồ và thu thập đặc điểm mô tả sơ bộ để nhận diện xu hướng, mùa vụ và chọn mô hình toán học phù hợp (luôn là bước đầu tiên).",
                "**Giải thích (Explanation)**: Giải thích biến động của chuỗi bằng các chuỗi liên quan khác hoặc yếu tố môi trường (ví dụ: quảng cáo ảnh hưởng đến doanh số, nhiệt độ ảnh hưởng mực nước biển).",
                "**Dự đoán (Forecasting)**: Mục tiêu quan trọng nhất — ngoại suy mô hình vào tương lai gần và liên tục cập nhật khi có quan sát mới.",
                "**Kiểm soát (Control)**: Giám sát và giữ hệ thống vật lý/kinh tế (ví dụ chất lượng sản phẩm trong sản xuất) không lệch khỏi ngưỡng quy định."
              ]
            },
            {
              type: "table",
              caption: "5 bài toán cơ bản và phương pháp giải quyết điển hình",
              headers: ["Bài toán", "Mục tiêu", "Ví dụ ứng dụng", "Phương pháp phổ biến"],
              rows: [
                [
                  "Dự báo (Forecasting)",
                  "Dự đoán giá trị tương lai từ quá khứ",
                  "Lưu lượng web, nhu cầu điện, giá cổ phiếu",
                  "ARIMA, Exponential Smoothing, RNN/LSTM, Transformer"
                ],
                [
                  "Phát hiện bất thường (Anomaly Detection)",
                  "Tìm điểm hoặc khoảng hành vi dị thường",
                  "Xâm nhập mạng, lỗi cảm biến IoT, gian lận giao dịch",
                  "Ngưỡng thống kê, Seasonal Hybrid ESD, Autoencoder, Isolation Forest, GAN"
                ],
                [
                  "Phân loại chuỗi (Classification)",
                  "Gán nhãn rời rạc cho chuỗi hoặc đoạn chuỗi",
                  "Nhận diện hành động (đi bộ/chạy/ngồi), chẩn đoán bệnh lý ECG",
                  "k-NN + DTW, Random Forest/XGBoost, CNN, RNN, Transformer"
                ],
                [
                  "Phân cụm chuỗi (Clustering)",
                  "Nhóm các chuỗi có hình dạng/hành vi tương tự",
                  "Phân nhóm hành vi tiêu dùng, nhóm cảm biến tương đồng",
                  "k-means với DTW hoặc Feature Embedding, Hierarchical Clustering"
                ],
                [
                  "Tái tạo & Mô phỏng (Reconstruction & Simulation)",
                  "Sinh dữ liệu chuỗi thời gian mới từ mô hình",
                  "Sinh dữ liệu huấn luyện giả lập, tái tạo âm thanh/video",
                  "Mô hình ngẫu nhiên (ARIMA, GARCH), GANs, VAEs, Diffusion Models"
                ]
              ]
            },
            {
              type: "table",
              caption: "Các cột mốc lịch sử phát triển phân tích chuỗi thời gian",
              headers: ["Giai đoạn / Năm", "Tác giả & Đóng góp cốt lõi"],
              rows: [
                ["Thế kỷ 18–19", "Herschel (chu kỳ mặt trời); Gauss & Legendre (Bình phương nhỏ nhất); Galton & Pearson (Tương quan)."],
                ["1927 / 1937", "G.U. Yule giới thiệu mô hình **AR**; Slutsky phân tích mô hình **MA**."],
                ["1938", "H. Wold phát biểu **Định lý phân rã Wold**: mọi quá trình dừng tuyến tính đều biểu diễn được dưới dạng $MA(\\infty)$."],
                ["1960", "R. Kalman phát triển **Bộ lọc Kalman** mở ra hướng mô hình không gian trạng thái (State-Space)."],
                ["1970 / 1976", "Box & Jenkins hệ thống hóa **AR, MA, ARMA, ARIMA, SARIMA** cùng quy trình 4 bước Box–Jenkins."],
                ["1980 / 1982–1988", "Sims giới thiệu **VAR** (1980); Engle tạo **ARCH** (1982, Nobel 2003); Bollerslev mở rộng **GARCH** (1986); Johansen đề xuất **Đồng liên kết** (1988)."],
                ["1997 / 2017–nay", "Hochreiter & Schmidhuber tạo **LSTM** (1997); Vaswani et al. giới thiệu **Transformer** (2017); bùng nổ XGBoost, Prophet, DeepAR, TimeGPT & mô hình lai (Hybrid)."]
              ]
            },
            {
              type: "bullets",
              title: "Công cụ & thư viện phổ biến",
              items: [
                "**Python**: `statsmodels`, `scikit-learn`, `tslearn`, `keras`/`tensorflow`, `pytorch`, `prophet`, `kats`.",
                "**R**: `forecast`, `tseries`, `fable`."
              ]
            }
          ]
        }
      ]
    },

    /* ===================== CHƯƠNG 2 ===================== */
    {
      id: "ch2",
      number: "Chương 2",
      title: "Kỹ thuật xử lý dữ liệu chuỗi thời gian",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/02. Kỹ thuật xử lý.pptx",
      sourceLabel: "02. Kỹ thuật xử lý.pptx",
      overview:
        "Trang bị toàn bộ quy trình tiền xử lý dữ liệu chuỗi thời gian: chuẩn hóa nhãn thời gian, điền khuyết dữ liệu (FFill/BFill/SMA/CMA/WMA/Linear/Cubic Spline), thay đổi tần suất (Resampling), làm mịn (SMA/WMA/Gaussian/EMA), khử tính thời vụ, ngăn chặn rò rỉ tương lai (Lookahead), biến đổi ổn định phương sai (Log/Sqrt/Box-Cox), mô phỏng, lưu trữ TSDB và trực quan hóa.",
      keyPoints: [
        {
          id: "ch2-1",
          title: "2.1 Nhãn thời gian (Timestamp) & Chuẩn hóa định dạng",
          blocks: [
            {
              type: "definition",
              term: "Nhãn thời gian (Timestamp)",
              content:
                "Là giá trị hoặc tập giá trị biểu diễn thời điểm xảy ra của một quan sát trong chuỗi dữ liệu (ví dụ `2025-07-22 09:15:23`)."
            },
            {
              type: "bullets",
              title: "3 dạng nhãn thời gian & 5 vai trò cốt lõi",
              items: [
                "**3 dạng phổ biến**: Thời gian thực (`2025-07-22 09:15:23`), Khoảng thời gian (`Tháng 1/2025`, `Tuần 23`), và Số thứ tự (`1, 2, 3...` khi các mốc cách đều).",
                "**Vai trò**: (1) Duy trì thứ tự dữ liệu; (2) Xác định khoảng cách giữa các quan sát; (3) Hỗ trợ tính độ trễ $Y_{t-1}, \\dots, Y_{t-k}$; (4) Phân tích xu hướng & mùa vụ; (5) Ghép dữ liệu từ nhiều nguồn theo cùng trục thời gian.",
                "**4 bước chuẩn hóa bắt buộc**: Chuẩn định dạng **ISO 8601** (`YYYY-MM-DD HH:MM:SS`), chuẩn hóa múi giờ (**UTC**), chuẩn hóa tần suất cố định và lựa chọn độ phân giải (giây/phút/giờ/ngày/tháng) dựa trên tri thức chuyên môn."
              ]
            }
          ]
        },
        {
          id: "ch2-2",
          title: "2.2 Xử lý dữ liệu bị thiếu (Missing Data Imputation)",
          blocks: [
            {
              type: "text",
              content:
                "Thiếu dữ liệu xảy ra do lỗi cảm biến, gánh nặng lấy mẫu, mất kết nối hoặc bệnh nhân bỏ qua phép đo. Có 3 hướng tiếp cận: **Quy nạp (Imputation)**, **Nội suy (Interpolation)** và **Xóa đoạn thiếu**."
            },
            {
              type: "formula",
              title: "Các công thức điền khuyết chuẩn theo slide Chương 2",
              latex:
                "\\begin{aligned} &\\text{Forward Fill (Điền tiếp): } \\hat{x}_t = x_{t-1} \\qquad \\text{Backward Fill (Điền lùi): } \\hat{x}_t = x_{t+1} \\\\ &\\text{SMA (1 phía, không nhìn trước): } \\hat{x}_t = \\frac{1}{k}\\sum_{i=1}^{k} x_{t-i} \\\\ &\\text{CMA (Trung bình động 2 phía): } \\hat{x}_t = \\frac{1}{2k}\\left(\\sum_{i=1}^{k} x_{t-i} + \\sum_{i=1}^{k} x_{t+i}\\right) \\\\ &\\text{WMA (Có trọng số): } \\hat{x}_t = \\sum_{i=1}^{k} w_i x_{t-i}, \\quad \\sum_{i=1}^{k} w_i = 1 \\\\ &\\text{Nội suy tuyến tính } (a < t < b): \\hat{x}_t = x_a + \\frac{t - a}{b - a}(x_b - x_a) \\\\ &\\text{Cubic Spline trên } [t_i, t_{i+1}]: S_i(t) = a_i + b_i(t-t_i) + c_i(t-t_i)^2 + d_i(t-t_i)^3 \\end{aligned}",
              legend: [
                "**Cubic Spline**: ghép đa thức bậc 3 trên mỗi đoạn và đảm bảo liên tục cả giá trị hàm $S_i$, đạo hàm bậc 1 $S_i'$ và đạo hàm bậc 2 $S_i''$ tại các điểm nối (knot)."
              ]
            },
            {
              type: "table",
              caption: "So sánh phạm vi áp dụng và hạn chế của các kỹ thuật điền khuyết",
              headers: ["Phương pháp", "Phù hợp nhất khi", "Hạn chế / Bẫy cần tránh"],
              rows: [
                [
                  "Forward Fill (FFill)",
                  "Dữ liệu trạng thái rời rạc / hàm bậc thang (on/off máy bơm, số dư tài khoản, cảm biến đổi chậm).",
                  "Gây đường phẳng (flat-line) nếu thiếu dài; sai lệch lớn khi có trend mạnh; không điền được đầu chuỗi."
                ],
                [
                  "Backward Fill (BFill)",
                  "Điền các điểm thiếu ở đầu chuỗi trong bài toán phân tích lịch sử (offline).",
                  "Gây lỗi **nhìn trước (lookahead bias)** nếu dùng trong bài toán dự báo trực tuyến."
                ],
                [
                  "Moving Average (SMA/CMA/WMA)",
                  "Thiếu ít (1–2 điểm), chuỗi mượt, ít nhiễu lớn; SMA tránh nhìn trước.",
                  "Làm phẳng mất biến động tự nhiên và mùa vụ; không hợp khi mất nhiều điểm liên tiếp."
                ],
                [
                  "Nội suy tuyến tính",
                  "Thiếu rải rác, xu hướng thay đổi đều, cần giữ biên dạng tín hiệu.",
                  "Vô nghĩa với dữ liệu nhị phân 0/1 (tạo ra 0.667, 0.333); hỏng cấu trúc mùa vụ; dùng điểm sau nên có nguy cơ lookahead."
                ],
                [
                  "Nội suy bậc cao (Cubic Spline)",
                  "Tín hiệu vật lý/sinh học mượt cần bảo toàn độ cong tự nhiên, không gãy khúc.",
                  "Dễ dao động quá mức (overshoot) nếu chuỗi nhiễu mạnh hoặc có mùa vụ gắt."
                ]
              ]
            }
          ]
        },
        {
          id: "ch2-3",
          title: "2.3 Thay đổi tần suất (Resampling) & Làm mịn dữ liệu (Smoothing)",
          blocks: [
            {
              type: "table",
              caption: "So sánh Downsampling (giảm tần suất) và Upsampling (tăng tần suất)",
              headers: ["Tiêu chí", "Downsampling (Giảm độ phân giải)", "Upsampling (Tăng độ phân giải)"],
              rows: [
                ["Chiều biến đổi", "Tần suất cao → tần suất thấp (ví dụ: phút → giờ, ngày → tháng).", "Tần suất thấp → tần suất cao (ví dụ: giờ → phút, ngày → giờ)."],
                ["Cơ chế xử lý", "Gom nhiều điểm thành 1 điểm bằng `mean` (giảm nhiễu), `sum` (tích lũy), `min`/`max` (cực trị), `median` (kháng outlier).", "Sinh thêm các mốc thời gian mới chứa `NaN`, bắt buộc đi kèm bước điền khuyết (FFill, BFill, Linear/Spline)."],
                ["Thông tin & Tác dụng", "Giảm nhiễu, giảm kích thước dữ liệu, làm rõ xu hướng tổng quát.", "Giúp đồng bộ tần suất với nguồn khác nhưng **không tạo thêm thông tin thực**."]
              ]
            },
            {
              type: "formula",
              title: "Công thức làm mịn SMA, WMA, Gaussian Smoothing và EMA",
              latex:
                "\\begin{aligned} &\\text{SMA}_t = \\frac{x_t + x_{t-1} + \\dots + x_{t-k+1}}{k} \\\\ &\\text{WMA}_t = \\sum_{i=0}^{k-1} w_i x_{t-i} \\quad \\left(\\sum w_i = 1\\right), \\qquad \\text{Gaussian: } w_i = e^{-\\frac{i^2}{2\\sigma^2}} \\\\ &\\text{EMA}_t = \\alpha x_t + (1 - \\alpha)\\text{EMA}_{t-1}, \\quad 0 < \\alpha < 1, \\quad \\alpha = \\frac{2}{n+1} \\end{aligned}",
              legend: [
                "**SMA**: trọng số các điểm bằng nhau nên dễ tính nhưng phản ứng chậm (trễ pha nếu lấy trung bình quá khứ), dễ làm mất đỉnh.",
                "**WMA / Gaussian**: gán trọng số lớn hơn cho quan sát gần hiện tại; Gaussian làm mượt mềm mại và giữ biên tốt hơn SMA.",
                "**EMA**: $\\alpha$ càng lớn thì đường làm mịn càng bám sát dữ liệu gốc (phản ứng nhanh); $\\alpha$ càng nhỏ thì làm mượt càng mạnh. Rất phổ biến trong tài chính và cảm biến."
              ]
            }
          ]
        },
        {
          id: "ch2-4",
          title: "2.4 Xử lý tính thời vụ, Ngăn Lookahead Bias & Biến đổi ổn định phương sai",
          blocks: [
            {
              type: "formula",
              title: "Khử tính thời vụ (Deseasonalizing)",
              latex:
                "\\text{Mô hình cộng: } Y_t^{\\text{deseasonal}} = Y_t - S_t \\qquad\\qquad \\text{Mô hình nhân: } Y_t^{\\text{deseasonal}} = \\frac{Y_t}{S_t}",
              legend: [
                "Quy trình 4 bước: (1) Xác định chu kỳ mùa $m$ (7 ngày, 12 tháng...); (2) Ước lượng thành phần mùa vụ trung bình $S_t$ theo vị trí trong chu kỳ; (3) Trừ hoặc chia bỏ $S_t$; (4) Phân tích phần còn lại (xu hướng + nhiễu).",
                "Ngoài ra có thể làm mượt theo chu kỳ mùa (như $MA(12)$ cho dữ liệu tháng) và xử lý ngoại lai mùa vụ đặc biệt (như Black Friday)."
              ]
            },
            {
              type: "callout",
              variant: "warning",
              title: "Lỗi nhìn trước (Lookahead Bias) — Data Leakage nguy hiểm nhất",
              content:
                "**Lookahead** xảy ra khi dữ liệu tương lai vô tình được dùng để xử lý/tính đặc trưng cho quá khứ hoặc hiện tại (ví dụ: chuẩn hóa `MinMaxScaler`/`StandardScaler` trên toàn bộ tập dữ liệu trước khi chia train/test, nội suy 2 phía, hoặc xáo trộn train/test). **Cách phòng tránh**: luôn chia train (quá khứ) / test (tương lai) theo thứ tự thời gian; mọi rolling, lag, chuẩn hóa chỉ được tính trên quá khứ."
            },
            {
              type: "formula",
              title: "Các phép biến đổi ổn định phương sai trước khi trực quan hóa & mô hình hóa",
              latex:
                "\\text{Logarit: } Y_t^* = \\log(Y_t) \\text{ hoặc } \\log(Y_t + c) \\quad | \\quad \\text{Căn bậc hai: } Y_t^* = \\sqrt{Y_t} \\quad | \\quad \\text{Box-Cox: } Y_t^{(\\lambda)} = \\begin{cases} \\dfrac{Y_t^\\lambda - 1}{\\lambda}, & \\lambda \\ne 0 \\\\ \\ln(Y_t), & \\lambda = 0 \\end{cases}",
              legend: [
                "**Logarit** ($\\lambda = 0$): chuyển tăng trưởng cấp số nhân thành tuyến tính, chuyển mô hình nhân thành cộng ($\\log(T \\cdot S \\cdot I) = \\log T + \\log S + \\log I$), nén outlier và giảm lệch phải.",
                "**Căn bậc hai** ($\\lambda = 0.5$): nén nhẹ hơn log, phù hợp dữ liệu đếm (Poisson).",
                "**Box-Cox**: họ biến đổi tổng quát tự động chọn $\\lambda$ tối ưu để ổn định phương sai và đưa phân phối về gần chuẩn Gaussian ($\\lambda = -1$ là nghịch đảo, yêu cầu $Y_t > 0$)."
              ]
            }
          ]
        },
        {
          id: "ch2-5",
          title: "2.5 Mô phỏng, Lưu trữ (TSDB) & Trực quan hóa dữ liệu",
          blocks: [
            {
              type: "bullets",
              title: "Mô phỏng dữ liệu chuỗi thời gian (Data Simulation)",
              items: [
                "**Vai trò**: Kiểm thử thuật toán trước khi có dữ liệu thật, bổ sung dữ liệu khan hiếm/nhạy cảm (đặc biệt dữ liệu y tế bảo toàn quyền riêng tư), tái hiện sự cố hiếm gặp.",
                "**Thách thức**: Rất khó tái tạo đồng thời cấu trúc tự tương quan (autocorrelation), mùa vụ, phương sai thay đổi (heteroscedasticity) và các cú sốc ngoại lai.",
                "**3 nhóm phương pháp**: (1) *Thống kê* (White Noise, Random Walk, ARIMA, ARCH/GARCH — định lượng rõ sai số & phương sai); (2) *Học sâu* (GANs, VAEs — học động lực phi tuyến phức tạp nhưng khó giải thích); (3) *Dựa trên quy tắc / Vật lý* (heuristic, sự kiện rời rạc, định luật vật lý)."
              ]
            },
            {
              type: "bullets",
              title: "Lưu trữ dữ liệu chuỗi thời gian & TSDB",
              items: [
                "**Đặc thù**: Khối lượng cực lớn tăng liên tục, **ghi nhiều hơn đọc** (write-heavy), truy vấn chủ yếu theo khoảng/cửa sổ thời gian.",
                "**4 chiến lược**: Flat files (CSV, Parquet) → RDBMS (MySQL, PostgreSQL) → **Time Series Database — TSDB** (`InfluxDB`, `TimescaleDB`, `OpenTSDB`, `Prometheus`) → Kho phân tán (Hadoop, BigQuery).",
                "**Ưu điểm của TSDB**: Ghi cực nhanh, nén chuyên biệt, lập chỉ mục theo trường thời gian, hỗ trợ tự động **downsampling** và **chính sách lưu giữ (retention policy)**."
              ]
            },
            {
              type: "table",
              caption: "Các loại biểu đồ trực quan hóa chuỗi thời gian cốt lõi",
              headers: ["Biểu đồ", "Cấu trúc trục", "Công dụng phân tích"],
              rows: [
                [
                  "Biểu đồ đường (Line Plot)",
                  "Trục X = Thời gian; Trục Y = Giá trị",
                  "Luôn vẽ đầu tiên: nhận diện nhanh Trend, Seasonality, Volatility, Outliers và Change Points."
                ],
                [
                  "Biểu đồ tần suất (Histogram)",
                  "Bỏ qua thứ tự thời gian; hiển thị phân phối giá trị",
                  "Kiểm tra tính chuẩn/độ lệch (skewed → cần log), độ rộng phương sai, outlier ở rìa và kiểm tra tính dừng qua từng đoạn."
                ],
                [
                  "Biểu đồ phân tán trễ (Lag Scatter Plot)",
                  "Trục X = $Y_t$; Trục Y = $Y_{t-k}$",
                  "Kiểm tra trực quan **tự tương quan**: bám đường chéo → tương quan mạnh; phân tán ngẫu nhiên → nhiễu trắng; hình elip nghiêng → AR(1); hình vòng → chu kỳ mạnh."
                ]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== CHƯƠNG 3 ===================== */
    {
      id: "ch3",
      number: "Chương 3",
      title: "Trích chọn đặc trưng chuỗi thời gian",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/03. Trích chọn đặc trưng.pptx",
      sourceLabel: "03. Trích chọn đặc trưng.pptx",
      overview:
        "Chuyển hóa chuỗi thời gian thô dài và nhiễu thành biểu diễn đặc trưng súc tích: phân đoạn & cửa sổ trượt, 4 nhóm đặc trưng thống kê, lý thuyết tính dừng yếu/nghiêm ngặt, hàm ACF/PACF, toán tử Backshift $B$ và sai phân $\\nabla$, phân tích miền tần số (DFT/PSD/Spectral Entropy) và lựa chọn đặc trưng theo tri thức miền.",
      keyPoints: [
        {
          id: "ch3-1",
          title: "3.1 Phân đoạn chuỗi thời gian (Segmentation) & Cửa sổ trượt (Sliding Window)",
          blocks: [
            {
              type: "definition",
              term: "Phân đoạn chuỗi thời gian (Time Series Segmentation)",
              content:
                "Là quá trình chia chuỗi dài $X = (x_1, \\dots, x_T)$ thành các đoạn con $X^{(1)}, X^{(2)}, \\dots, X^{(m)}$ sao cho mỗi đoạn ổn định và đồng nhất hơn về trung bình, phương sai, xu hướng hoặc tần số."
            },
            {
              type: "bullets",
              title: "Mục đích & 3 kiểu phân đoạn phổ biến",
              items: [
                "**Mục đích**: Phát hiện điểm thay đổi cấu trúc (**Change Points**) hoặc giai đoạn bất thường; tóm tắt chuỗi bằng các đoạn có ý nghĩa (piecewise constant/linear); giảm nhiễu & giảm chiều dữ liệu; phân tích trước/sau sự kiện đặc biệt.",
                "**3 kiểu phân đoạn**: (1) Dựa trên mô hình đơn giản từng đoạn; (2) Dựa trên sự thay đổi thống kê (mean/variance/trend/distribution → sinh change point); (3) Dựa trên tín hiệu miền tần số (Fourier/Wavelet)."
              ]
            },
            {
              type: "formula",
              title: "Kỹ thuật Cửa sổ trượt (Sliding / Rolling Window)",
              latex: "\\text{Window}_i = \\left[ x_{1 + (i-1)S},\\; x_{2 + (i-1)S},\\; \\dots,\\; x_{W + (i-1)S} \\right], \\qquad N_{\\text{windows}} = \\left\\lfloor \\frac{T - W}{S} \\right\\rfloor + 1",
              legend: [
                "**Kích thước cửa sổ $W$ (Window Size)**: số quan sát trong mỗi đoạn con. $W$ nhỏ phản ứng nhanh nhưng dễ nhiễu; $W$ lớn mượt hơn nhưng có thể làm mờ biến động ngắn hạn.",
                "**Bước trượt $S$ (Step Size / Stride)**: khoảng dịch chuyển giữa hai cửa sổ liên tiếp. $S = 1$ cho độ chồng lấn tối đa (giữ chi tiết tốt); $S$ lớn giảm số cửa sổ và tăng tốc tính toán."
              ]
            }
          ]
        },
        {
          id: "ch3-2",
          title: "3.2 Bốn nhóm đặc trưng thống kê cơ bản",
          blocks: [
            {
              type: "formula",
              title: "Công thức các đặc trưng thống kê cốt lõi trên chuỗi / cửa sổ độ dài $T$",
              latex:
                "\\begin{aligned} &\\text{Trung bình: } \\bar{x} = \\frac{1}{T}\\sum_{t=1}^{T} x_t \\qquad \\text{Phương sai: } \\text{Var}(x) = \\frac{1}{T}\\sum_{t=1}^{T}(x_t - \\bar{x})^2 \\qquad \\text{Range} = \\max(x) - \\min(x) \\\\ &\\text{Độ lệch (Skewness): } \\text{Skewness} = \\frac{\\frac{1}{T}\\sum_{t=1}^{T}(x_t - \\bar{x})^3}{\\left(\\frac{1}{T}\\sum_{t=1}^{T}(x_t - \\bar{x})^2\\right)^{3/2}} \\\\ &\\text{Entropy: } H = -\\sum p(x)\\log p(x) \\qquad \\text{Năng lượng (Energy): } E = \\sum_{i=1}^{T} x_i^2 \\end{aligned}",
              legend: [
                "**4 nhóm thống kê**: (1) Mức độ trung tâm (Mean, Median); (2) Độ phân tán (Variance, Std, Max, Min, Range); (3) Hình dạng phân phối (Skewness: $=0$ đối xứng, $>0$ lệch phải có giá trị lớn đột biến, $<0$ lệch trái); (4) Phụ thuộc thời gian (Autocovariance, ACF).",
                "**Entropy** đo độ hỗn loạn (thấp = đơn điệu/lặp lại, cao = ngẫu nhiên/phức tạp); **Energy** đo tổng sức mạnh tín hiệu."
              ]
            }
          ]
        },
        {
          id: "ch3-3",
          title: "3.3 Tính dừng (Stationarity), Hàm ACF & Hàm PACF",
          blocks: [
            {
              type: "definition",
              term: "Tính dừng nghiêm ngặt (Strict Stationarity)",
              content:
                "Hàm phân phối tích lũy chung của mọi tập con biến không đổi khi dịch chuyển thời gian theo bất kỳ bước $k$ nào: $F(X_{t_1}, \\dots, X_{t_n}) = F(X_{t_1+k}, \\dots, X_{t_n+k})$."
            },
            {
              type: "formula",
              title: "Ba điều kiện của chuỗi dừng yếu (Weak Stationarity)",
              latex:
                "\\begin{cases} 1.\\; E[Y_t] = \\mu \\quad (\\text{hằng số, không phụ thuộc } t) \\\\ 2.\\; \\text{Var}(Y_t) = \\sigma^2 < \\infty \\quad (\\text{hữu hạn, không phụ thuộc } t) \\\\ 3.\\; \\text{Cov}(Y_t, Y_{t-k}) = \\gamma(k) \\quad (\\text{chỉ phụ thuộc độ trễ } k, \\text{ không phụ thuộc } t) \\end{cases}",
              legend: [
                "Trong thực hành phân tích chuỗi thời gian, khi nói 'chuỗi dừng' mặc định là **dừng yếu**.",
                "Dừng nghiêm ngặt (khi tồn tại mô-men bậc 1, 2) luôn kéo theo dừng yếu; chiều ngược lại chỉ đúng khi phân phối chung là **phân phối chuẩn đa biến (Multivariate Normal)**."
              ]
            },
            {
              type: "formula",
              title: "Hàm tự hiệp phương sai $\\gamma(k)$, ACF $\\rho(k)$ và PACF $\\phi_{kk}$",
              latex:
                "\\begin{aligned} &\\gamma(k) = \\text{Cov}(Y_t, Y_{t-k}) = E[(Y_t - \\mu)(Y_{t-k} - \\mu)], \\qquad \\gamma(0) = \\text{Var}(Y_t) = \\sigma^2 \\\\ &\\text{ACF: } \\rho(k) = \\frac{\\gamma(k)}{\\gamma(0)}, \\quad \\rho(0) = 1, \\quad -1 \\le \\rho(k) \\le 1, \\quad \\rho(-k) = \\rho(k) \\\\ &\\text{ACF mẫu: } r_k = \\frac{\\sum_{t=k+1}^{T}(y_t - \\bar{y})(y_{t-k} - \\bar{y})}{\\sum_{t=1}^{T}(y_t - \\bar{y})^2} \\\\ &\\text{PACF } \\phi_{kk} = \\text{Corr}\\Big(Y_t - E[Y_t \\mid Y_{t-1},\\dots,Y_{t-k+1}],\\; Y_{t-k} - E[Y_{t-k} \\mid Y_{t-1},\\dots,Y_{t-k+1}]\\Big) \\end{aligned}",
              legend: [
                "**Ý nghĩa ACF**: giảm chậm → có xu hướng/mùa vụ (không dừng); giảm nhanh về 0 → chuỗi khả dừng; **cắt cụt sau lag $q$** → gợi ý **MA(q)**.",
                "**Ý nghĩa PACF**: đo tương quan trực tiếp giữa $Y_t$ và $Y_{t-k}$ sau khi loại bỏ ảnh hưởng của các độ trễ trung gian $Y_{t-1}, \\dots, Y_{t-k+1}$ (tính qua hệ phương trình Yule-Walker); **cắt cụt sau lag $p$** → gợi ý **AR(p)**; luôn có $\\phi_{11} = \\rho_1$."
              ]
            }
          ]
        },
        {
          id: "ch3-4",
          title: "3.4 Toán tử chuỗi thời gian, Biến đổi chuỗi không dừng & Miền tần số",
          blocks: [
            {
              type: "formula",
              title: "Toán tử dịch ngược $B$ (Backshift) và Toán tử sai phân $\\nabla$ (Difference)",
              latex:
                "\\begin{aligned} &B y_t = y_{t-1}, \\qquad B^r y_t = y_{t-r} \\\\ &\\nabla y_t = y_t - y_{t-1} = (1 - B)y_t \\\\ &\\nabla^2 y_t = (1 - B)^2 y_t = y_t - 2y_{t-1} + y_{t-2}, \\qquad \\nabla^d y_t = (1 - B)^d y_t \\end{aligned}",
              legend: [
                "Chuỗi không dừng về trung bình (có xu hướng xác định $\\beta_0 + \\beta_1 t$ hoặc xu hướng ngẫu nhiên Random Walk) được làm dừng bằng **phép sai phân** $\\nabla^d y_t$.",
                "Chuỗi không dừng về phương sai được ổn định bằng **Logarit, Căn bậc hai, Nghịch đảo hoặc Box-Cox**."
              ]
            },
            {
              type: "formula",
              title: "Các đặc trưng Miền tần số (Frequency Domain)",
              latex:
                "\\begin{aligned} &\\text{DFT: } X(\\omega_k) = \\sum_{t=0}^{T-1} x_t e^{-i \\omega_k t}, \\qquad \\text{PSD: } S(\\omega_k) = \\frac{1}{T}|X(\\omega_k)|^2 \\\\ &\\text{Tần số chủ đạo: } f^* = \\arg\\max_f S(f) \\Rightarrow \\text{Chu kỳ } P = \\frac{1}{f^*} \\\\ &\\text{Band Power: } \\text{BP}(a,b) = \\int_a^b S(f)\\,df \\qquad \\text{Spectral Centroid: } f_c = \\frac{\\sum_k f_k S(f_k)}{\\sum_k S(f_k)} \\\\ &\\text{Spectral Entropy: } p_k = \\frac{S(\\omega_k)}{\\sum_j S(\\omega_j)}, \\quad H = -\\sum_k p_k \\log(p_k) \\\\ &\\text{Đáp ứng tần số ARIMA: } H(\\omega) = \\frac{\\theta(e^{-i\\omega})}{\\phi(e^{-i\\omega})(1 - e^{-i\\omega})^d}, \\quad S_X(\\omega) = |H(\\omega)|^2 \\sigma^2 \\end{aligned}",
              legend: [
                "**PSD sắc, đỉnh cao** → chu kỳ rõ ràng; **PSD rộng/phẳng** → tín hiệu nhiễu (Spectral Entropy cao → khó dự đoán).",
                "**Coherence**: đo mức độ tương quan theo từng tần số giữa 2 chuỗi thời gian.",
                "**Ý nghĩa lọc tần số của ARIMA**: **AR** là bộ lọc thông thấp (low-pass, giữ tần số thấp); **MA** làm mượt triệt bớt nhiễu cao tần; thành phần **I** tạo nhân tử $(1-e^{-i\\omega})^{-d}$ làm PSD vọt lên vô hạn khi $\\omega \\to 0$ (chính là xu hướng tần số thấp rất mạnh)."
              ]
            },
            {
              type: "table",
              caption: "So sánh Đặc trưng miền thời gian và Đặc trưng miền tần số",
              headers: ["Tiêu chí", "Miền thời gian (Time Domain)", "Miền tần số (Frequency Domain)"],
              rows: [
                ["Dữ liệu gốc", "Phân tích trực tiếp theo trình tự thời gian.", "Chuyển đổi sang biên độ & tần số (DFT/FFT, Wavelet)."],
                ["Thông tin nổi bật", "Mức độ trung tâm, xu hướng, biến động, hình dạng phân phối.", "Chu kỳ lặp lại, tần số ẩn, phân bố năng lượng theo dải tần."],
                ["Ưu & Nhược điểm", "Nhanh, đơn giản, trực quan; nhưng không thấy chu kỳ ẩn phức tạp.", "Phát hiện chu kỳ/mùa vụ ẩn xuất sắc; nhưng tính toán phức tạp & khó diễn giải hơn."],
                ["Khuyến nghị", "Dùng khi chuỗi dừng/gần dừng; **kết hợp cả hai miền** cho hiệu quả cao nhất.", "Dùng cho tín hiệu rung động, ECG, âm thanh, chuỗi đa chu kỳ."]
              ]
            }
          ]
        },
        {
          id: "ch3-5",
          title: "3.5 Lựa chọn đặc trưng theo Tri thức miền vs Phương pháp tự động",
          blocks: [
            {
              type: "table",
              caption: "So sánh lựa chọn đặc trưng theo Tri thức miền (Domain Knowledge) và Tự động",
              headers: ["Tiêu chí", "Dựa trên Tri thức miền (Domain Knowledge)", "Tự động (PCA, Tree-based, tsfresh, DL)"],
              rows: [
                ["Bản chất", "Chuyên gia chọn đặc trưng mang ý nghĩa vật lý/nghiệp vụ (ECG: khoảng R-R, QT; Động cơ: năng lượng 10–30 Hz; Cổ phiếu: MA7, Std30, Volume).", "Thuật toán tự sinh và sàng lọc hàng trăm/nghìn đặc trưng từ dữ liệu thô."],
                ["Ý nghĩa & Giải thích", "Rõ ràng, dễ giải thích, giảm nguy cơ học quan hệ giả và tránh nhiễu lỗi cảm biến.", "Khó diễn giải ý nghĩa thực tế, dễ chọn đặc trưng vô nghĩa nếu dữ liệu ít."],
                ["Tốc độ & Mở rộng", "Chậm hơn, phụ thuộc chuyên gia, khó mở rộng khi quá nhiều nguồn dữ liệu.", "Nhanh, mở rộng tốt trên tập dữ liệu lớn, phát hiện được mẫu ẩn con người bỏ sót."],
                ["Chiến lược tối ưu", "**Kết hợp cả hai**: bắt đầu bằng tri thức miền để thu hẹp không gian đặc trưng có nghĩa, sau đó dùng kỹ thuật tự động để tinh chỉnh và tối ưu.", ""]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== CHƯƠNG 4 ===================== */
    {
      id: "ch4",
      number: "Chương 4",
      title: "Mô hình thống kê cho chuỗi thời gian",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/04. Mô hình thống kê.pptx",
      sourceLabel: "04. Mô hình thống kê.pptx",
      overview:
        "Trọng tâm lý thuyết thống kê của môn học: Hồi quy tuyến tính (tĩnh vs động), Định lý Wold, White Noise & Random Walk, họ mô hình Box–Jenkins (AR, MA, ARMA, ARIMA), ước lượng tham số Yule-Walker/OLS/MLE, mô hình đa biến VAR(p) & ma trận đồng hành, cùng 3 mô hình không gian trạng thái (Kalman Filter, HMM, BSTS).",
      keyPoints: [
        {
          id: "ch4-1",
          title: "4.1 Hồi quy tuyến tính, Định lý Wold, Nhiễu trắng & Bước ngẫu nhiên",
          blocks: [
            {
              type: "bullets",
              title: "Hồi quy tuyến tính: Hệ thống Tĩnh vs Động",
              items: [
                "**Công thức**: $Y_t = \\beta_0 + \\beta_1 X_{1,t} + \\dots + \\beta_k X_{k,t} + \\varepsilon_t$. Có thể bổ sung chỉ số thời gian $t$ (trend), biến giả $D_t$ (mùa vụ) và biến trễ $Y_{t-1}$.",
                "**Hạn chế**: Giả định tuyến tính cứng nhắc, dễ bị tự tương quan phần dư, không xử lý tốt chuỗi không dừng.",
                "**Mô hình tĩnh (Static)** hoàn toàn 'quên' các nhiễu động quá khứ ($\\varepsilon_{t-1}$ không truyền sang $t$). **Mô hình động (Dynamic)** phụ thuộc lịch sử chuỗi $Y_{t-k}$ (AR), cú sốc quá khứ $\\varepsilon_{t-k}$ (MA) hoặc cả hai (ARMA)."
              ]
            },
            {
              type: "formula",
              title: "Định lý phân rã Wold (1938) — Quá trình ngẫu nhiên tuyến tính",
              latex: "y_t = \\mu + \\varepsilon_t + \\psi_1 \\varepsilon_{t-1} + \\psi_2 \\varepsilon_{t-2} + \\dots = \\mu + \\sum_{j=0}^{\\infty} \\psi_j \\varepsilon_{t-j}, \\qquad \\psi_0 = 1, \\quad \\sum_{j=0}^{\\infty} \\psi_j^2 < \\infty",
              legend: [
                "Mọi quá trình dừng tuyến tính đều biểu diễn được như tổ hợp tuyến tính của quá trình **Nhiễu trắng (White Noise)** $\\{\\varepsilon_t\\}$ với $E[\\varepsilon_t]=0$, $\\text{Var}(\\varepsilon_t)=\\sigma_\\varepsilon^2$, $\\text{Cov}(\\varepsilon_t, \\varepsilon_s)=0\\;(t\\ne s)$.",
                "Điều kiện $\\sum_{j=0}^{\\infty}\\psi_j^2 < \\infty$ đảm bảo phương sai của chuỗi là hữu hạn (dừng yếu)."
              ]
            },
            {
              type: "table",
              caption: "So sánh Nhiễu trắng (White Noise) và Bước ngẫu nhiên (Random Walk)",
              headers: ["Đặc trưng", "Nhiễu trắng (White Noise): $Y_t = \\varepsilon_t$", "Bước ngẫu nhiên (Random Walk): $Y_t = Y_{t-1} + \\varepsilon_t$"],
              rows: [
                ["Kỳ vọng $E[Y_t]$", "$0$ (hằng số)", "$Y_0$ (hằng số nếu không có trôi drift; tăng tuyến tính $Y_0 + c t$ nếu có drift $c$)"],
                ["Phương sai $\\text{Var}(Y_t)$", "$\\sigma^2$ (hằng số)", "$t\\sigma^2$ (tăng tuyến tính theo thời gian $t$ → **không dừng**)"],
                ["ACF $\\rho(k)$", "$\\rho(k) = 0$ với mọi $k \\ge 1$", "Giảm rất chậm gần $1$"],
                ["Tính dừng & Sai phân", "**Luôn dừng**; không thể dự báo tốt hơn trung bình 0.", "**Không dừng**, nhưng sai phân bậc 1 $\\nabla Y_t = Y_t - Y_{t-1} = \\varepsilon_t$ là nhiễu trắng (**dừng**)!"]
              ]
            }
          ]
        },
        {
          id: "ch4-2",
          title: "4.2 Mô hình Tự hồi quy AR(p) & Điều kiện dừng",
          blocks: [
            {
              type: "formula",
              title: "Phương trình tổng quát AR(p) và Đa thức đặc trưng",
              latex:
                "\\begin{aligned} &Y_t = c + \\phi_1 Y_{t-1} + \\phi_2 Y_{t-2} + \\dots + \\phi_p Y_{t-p} + \\varepsilon_t \\\\ &\\phi(B) Y_t = c + \\varepsilon_t, \\qquad \\text{với } \\phi(B) = 1 - \\phi_1 B - \\phi_2 B^2 - \\dots - \\phi_p B^p \\end{aligned}",
              legend: [
                "**Điều kiện dừng tổng quát của AR(p)**: mọi nghiệm (thực hoặc phức) của phương trình đặc trưng $\\phi(B) = 0$ phải nằm **ngoài vòng tròn đơn vị** ($|B_i| > 1$).",
                "**AR(1)**: $1 - \\phi_1 B = 0 \\Rightarrow |\\phi_1| < 1$. Khi dừng: $\\mu = \\frac{c}{1-\\phi_1}$, $\\gamma(0) = \\frac{\\sigma_\\varepsilon^2}{1-\\phi_1^2}$, $\\rho(k) = \\phi_1^k$, PACF cắt cụt sau lag 1 ($\\phi_{11}=\\phi_1$, $\\phi_{kk}=0$ với $k \\ge 2$).",
                "**AR(2)** — 3 điều kiện tam giác dừng tương đương $|B_1|>1, |B_2|>1$: $\\phi_1 + \\phi_2 < 1$, $\\phi_2 - \\phi_1 < 1$, và $-1 < \\phi_2 < 1$."
              ]
            },
            {
              type: "formula",
              title: "Phương trình Yule-Walker cho AR(p) và nghiệm AR(2)",
              latex:
                "\\rho_k = \\phi_1 \\rho_{k-1} + \\phi_2 \\rho_{k-2} + \\dots + \\phi_p \\rho_{k-p} \\quad (k \\ge 1) \\qquad \\xrightarrow{\\text{AR(2)}} \\qquad \\rho_1 = \\frac{\\phi_1}{1 - \\phi_2}, \\quad \\rho_2 = \\frac{\\phi_1^2 + \\phi_2 - \\phi_2^2}{1 - \\phi_2}",
              legend: [
                "Với **AR(p)**: **ACF kéo dài vô hạn** (giảm theo hàm mũ nếu nghiệm đặc trưng thực, hoặc giảm theo dạng sóng sin tắt dần nếu nghiệm phức); **PACF cắt cụt sau lag $p$**."
              ]
            }
          ]
        },
        {
          id: "ch4-3",
          title: "4.3 Mô hình Trung bình động MA(q) & Tính khả nghịch (Invertibility)",
          blocks: [
            {
              type: "formula",
              title: "Phương trình MA(q), Tính dừng tự nhiên & Hàm ACF",
              latex:
                "\\begin{aligned} &Y_t = \\mu + \\varepsilon_t + \\theta_1 \\varepsilon_{t-1} + \\theta_2 \\varepsilon_{t-2} + \\dots + \\theta_q \\varepsilon_{t-q} = \\mu + \\theta(B)\\varepsilon_t \\\\ &E[Y_t] = \\mu, \\qquad \\gamma(0) = \\text{Var}(Y_t) = \\sigma_\\varepsilon^2\\left(1 + \\theta_1^2 + \\theta_2^2 + \\dots + \\theta_q^2\\right) \\\\ &\\rho(k) = \\begin{cases} 1, & k = 0 \\\\ \\dfrac{\\theta_k + \\theta_1\\theta_{k+1} + \\dots + \\theta_{q-k}\\theta_q}{1 + \\theta_1^2 + \\dots + \\theta_q^2}, & k = 1, 2, \\dots, q \\\\ 0, & k > q \\end{cases} \\end{aligned}",
              legend: [
                "**Tại sao MA(q) luôn dừng?**: Vì $Y_t$ là tổng hữu hạn của các biến nhiễu trắng độc lập; kỳ vọng $\\mu$ và phương sai $\\sigma_\\varepsilon^2(1 + \\sum \\theta_i^2)$ đều là hằng số hữu hạn không phụ thuộc $t$ bất kể giá trị $\\theta_i$.",
                "**Đặc điểm nhận diện**: **ACF cắt cụt (= 0) sau lag $q$**; **PACF kéo dài vô hạn**.",
                "**Tính khả nghịch (Invertibility)**: Cho phép biểu diễn MA(q) thành $AR(\\infty)$ duy nhất để ước lượng MLE hội tụ và dự báo ổn định. Điều kiện: mọi nghiệm của đa thức đặc trưng $\\theta(B) = 0$ phải nằm **ngoài vòng tròn đơn vị** (với MA(1): $|\\theta_1| < 1$)."
              ]
            },
            {
              type: "callout",
              variant: "tip",
              title: "Lưu ý ký hiệu dấu của $\\theta(B)$ giữa các tài liệu",
              content:
                "Trong giáo trình PTIT: một số slide viết MA(q) dạng cộng $Y_t = \\mu + \\varepsilon_t + \\theta_1 \\varepsilon_{t-1}$ (nên $\\rho(1) = \\frac{\\theta_1}{1+\\theta_1^2}$), còn phần ước lượng mô men & ARMA viết dạng trừ $\\theta(B) = 1 - \\theta_1 B$ (nên $\\rho(1) = \\frac{-\\theta_1}{1+\\theta_1^2}$). Khi làm bài thi, luôn kiểm tra kỹ dấu $+$ hay $-$ trong phương trình đề bài cho!"
            }
          ]
        },
        {
          id: "ch4-4",
          title: "4.4 ARMA(p,q), ARIMA(p,d,q), Ước lượng tham số & Quy trình Box–Jenkins",
          blocks: [
            {
              type: "formula",
              title: "Mô hình ARMA(p,q) và ARIMA(p,d,q)",
              latex:
                "\\begin{aligned} &\\text{ARMA}(p,q): \\; \\phi(B) Y_t = c + \\theta(B) \\varepsilon_t \\qquad (\\text{chỉ dùng cho chuỗi dừng}) \\\\ &\\text{ARIMA}(p,d,q): \\; \\phi(B)(1 - B)^d Y_t = c + \\theta(B)\\varepsilon_t \\quad \\Longleftrightarrow \\quad \\phi(B) Z_t = c + \\theta(B)\\varepsilon_t \\;\\text{ với } Z_t = \\nabla^d Y_t \\end{aligned}",
              legend: [
                "**$p$**: bậc tự hồi quy AR (số giá trị quá khứ $Y_{t-1}, \\dots, Y_{t-p}$).",
                "**$d$**: bậc sai phân tối thiểu cần thiết để biến chuỗi không dừng thành chuỗi dừng ($d=0 \\Rightarrow \\text{ARMA}$).",
                "**$q$**: bậc trung bình động MA (số cú sốc nhiễu trắng quá khứ $\\varepsilon_{t-1}, \\dots, \\varepsilon_{t-q}$).",
                "Ví dụ khai triển $\\text{ARIMA}(1,1,1)$: $(1-\\phi_1 B)(1-B)y_t = (1-\\theta_1 B)\\varepsilon_t \\iff y_t = (1+\\phi_1)y_{t-1} - \\phi_1 y_{t-2} + \\varepsilon_t - \\theta_1 \\varepsilon_{t-1}$."
              ]
            },
            {
              type: "formula",
              title: "Ước lượng tham số theo Phương pháp Mô men (Yule-Walker)",
              latex:
                "\\begin{aligned} &\\text{AR(1): } \\hat{\\phi}_1 = r_1, \\qquad \\hat{\\sigma}_\\varepsilon^2 = (1 - r_1^2)S^2 \\\\ &\\text{AR(2): } \\hat{\\phi}_1 = \\frac{r_1(1 - r_2)}{1 - r_1^2}, \\qquad \\hat{\\phi}_2 = \\frac{r_2 - r_1^2}{1 - r_1^2}, \\qquad \\hat{\\sigma}_\\varepsilon^2 = (1 - \\hat{\\phi}_1 r_1 - \\hat{\\phi}_2 r_2)S^2 \\\\ &\\text{MA(1) dạng trừ } (y_t = \\varepsilon_t - \\theta\\varepsilon_{t-1}): \\; r_1 = \\frac{-\\theta}{1+\\theta^2} \\Rightarrow \\hat{\\theta} = \\frac{-1 + \\sqrt{1 - 4r_1^2}}{2r_1}, \\quad \\hat{\\sigma}_\\varepsilon^2 = \\frac{S^2}{1 + \\hat{\\theta}^2} \\end{aligned}",
              legend: [
                "Phương sai mẫu của chuỗi: $S^2 = \\frac{1}{n-1}\\sum_{t=1}^{n}(y_t - \\bar{y})^2$ (hoặc $\\gamma(0)$ đã cho trong đề bài).",
                "Ngoài Phương pháp Mô men, thực tế còn dùng **Bình phương nhỏ nhất (OLS/NLS)** và **Ước lượng hợp lý cực đại (MLE)**.",
                "Để chọn bậc $(p,d,q)$ tối ưu và kiểm định: dùng kiểm định dừng **ADF** ($H_0$: có nghiệm đơn vị / không dừng) & **KPSS** ($H_0$: dừng), chọn mô hình có **AIC** $= 2k - 2\\ln(\\hat{L})$ hoặc **BIC** $= k\\ln(n) - 2\\ln(\\hat{L})$ nhỏ nhất."
              ]
            },
            {
              type: "diagram",
              title: "Quy trình 4 bước kinh điển Box–Jenkins",
              content:
                "[1. Nhận dạng mô hình]\n" +
                "  Vẽ chuỗi -> Kiểm tra dừng (ADF/ACF) -> Lấy sai phân d -> Đọc ACF/PACF chọn (p, q)\n" +
                "          |\n" +
                "          v\n" +
                "[2. Ước lượng tham số]\n" +
                "  Yule-Walker / OLS / MLE ước lượng phi, theta, sigma^2\n" +
                "          |\n" +
                "          v\n" +
                "[3. Kiểm định chẩn đoán]\n" +
                "  Kiểm tra phần dư là nhiễu trắng (ACF phần dư, Ljung-Box) & so sánh AIC/BIC\n" +
                "          |\n" +
                "          v\n" +
                "[4. Dự báo (Forecasting)]\n" +
                "  Tính dự báo điểm & khoảng tin cậy -> Đổi ngược sai phân/log (nếu có)"
            }
          ]
        },
        {
          id: "ch4-5",
          title: "4.5 Mô hình Tự hồi quy Vector VAR(p)",
          blocks: [
            {
              type: "definition",
              term: "VAR(p) — Vector Autoregression",
              content:
                "Là mở rộng đa biến của AR(p) cho một vector gồm $k$ chuỗi thời gian tương tác qua lại lẫn nhau $\\mathbf{Y}_t = [Y_{1,t}, Y_{2,t}, \\dots, Y_{k,t}]^\\top$ mà không cần giả định cứng nhắc biến nào là nguyên nhân, biến nào là kết quả (ví dụ: GDP, lạm phát, lãi suất; giá cả và nhu cầu tiêu thụ)."
            },
            {
              type: "formula",
              title: "Phương trình VAR(p) và Điều kiện ổn định qua Ma trận đồng hành",
              latex:
                "\\mathbf{Y}_t = \\mathbf{c} + A_1 \\mathbf{Y}_{t-1} + A_2 \\mathbf{Y}_{t-2} + \\dots + A_p \\mathbf{Y}_{t-p} + \\boldsymbol{\\varepsilon}_t \\qquad \\Longrightarrow \\qquad \\mathbf{Z}_t = \\mathbf{F}\\mathbf{Z}_{t-1} + \\mathbf{v}_t",
              legend: [
                "$A_i$ là ma trận hệ số $k \\times k$ mô tả tác động chéo giữa các biến ở độ trễ $i$.",
                "**5 bước xây dựng VAR**: (1) Kiểm tra & làm dừng tất cả các chuỗi; (2) Chọn độ trễ $p$ (AIC/BIC); (3) Ước lượng $A_i$ bằng OLS từng phương trình; (4) Kiểm tra ổn định; (5) Dự báo.",
                "**Điều kiện ổn định VAR(p)**: Đưa VAR(p) về VAR(1) qua **Ma trận đồng hành (Companion Matrix) $\\mathbf{F}$**; mô hình ổn định khi **tất cả các trị riêng (eigenvalues) của $\\mathbf{F}$ nằm TRONG vòng tròn đơn vị** ($|\\lambda_i| < 1$)."
              ]
            }
          ]
        },
        {
          id: "ch4-6",
          title: "4.6 Mô hình Không gian trạng thái: Kalman Filter, HMM & BSTS",
          blocks: [
            {
              type: "text",
              content:
                "Mô hình không gian trạng thái (**State-Space Model**) tách hệ thống thành **trạng thái ẩn** (không đo trực tiếp được) và **quan sát đo được** có nhiễu. Ưu điểm lớn: **không yêu cầu chuỗi dừng**, cho phép tham số biến đổi theo thời gian và xử lý tự nhiên dữ liệu thiếu."
            },
            {
              type: "formula",
              title: "1. Bộ lọc Kalman (Kalman Filter) — Ước lượng Bayes đệ quy cho hệ tuyến tính Gaussian",
              latex:
                "\\begin{aligned} &\\text{Phương trình trạng thái: } x_t = F_t x_{t-1} + B_t u_t + w_t, \\quad w_t \\sim \\mathcal{N}(0, Q_t) \\\\ &\\text{Phương trình quan sát: } y_t = H_t x_t + v_t, \\quad v_t \\sim \\mathcal{N}(0, R_t) \\\\ &\\text{Bước 1 (Predict): } \\hat{x}_{t|t-1} = F_t \\hat{x}_{t-1|t-1} + B_t u_t, \\qquad P_{t|t-1} = F_t P_{t-1|t-1} F_t^\\top + Q_t \\\\ &\\text{Bước 2 (Update): } K_t = P_{t|t-1} H_t^\\top (H_t P_{t|t-1} H_t^\\top + R_t)^{-1} \\\\ &\\qquad\\qquad\\qquad\\; \\hat{x}_{t|t} = \\hat{x}_{t|t-1} + K_t(y_t - H_t \\hat{x}_{t|t-1}), \\qquad P_{t|t} = (I - K_t H_t)P_{t|t-1} \\end{aligned}",
              legend: [
                "**Kalman Gain $K_t$** cân bằng niềm tin giữa mô hình dự đoán ($K_t$ nhỏ khi nhiễu đo $R_t$ lớn) và dữ liệu đo thực tế ($K_t$ lớn khi $R_t$ nhỏ).",
                "Khái quát được ARIMA (ví dụ AR(1), Local Level Model = ARIMA(0,1,1)), xử lý missing data không cần nội suy, và có phiên bản làm mượt toàn chuỗi (Kalman Smoother RTS)."
              ]
            },
            {
              type: "table",
              caption: "2. Mô hình Markov ẩn (HMM) — 3 thành phần $(A, B, \\pi)$ và 3 bài toán kinh điển",
              headers: ["Bài toán kinh điển", "Mục tiêu toán học", "Thuật toán giải quyết"],
              rows: [
                [
                  "1. Đánh giá (Evaluation)",
                  "Biết mô hình $\\lambda=(A,B,\\pi)$ và chuỗi quan sát $O$, tính xác suất $P(O \\mid \\lambda)$.",
                  "**Forward** hoặc **Forward–Backward** (tính biến $\\alpha_t(i), \\beta_t(i)$)."
                ],
                [
                  "2. Giải mã (Decoding)",
                  "Tìm chuỗi trạng thái ẩn có xác suất cao nhất: $Q^* = \\arg\\max_Q P(Q \\mid O, \\lambda)$.",
                  "**Thuật toán Viterbi** (Quy hoạch động + truy vết ngược)."
                ],
                [
                  "3. Học tham số (Learning)",
                  "Từ chuỗi quan sát $O$, ước lượng tối ưu ma trận chuyển $A$, ma trận phát xạ $B$ và phân phối đầu $\\pi$.",
                  "**Thuật toán Baum–Welch** (trường hợp riêng của thuật toán EM: E-step tính $\\gamma_t(i), \\xi_t(i,j)$; M-step cập nhật $\\pi, A, B$)."
                ]
              ]
            },
            {
              type: "bullets",
              title: "3. Chuỗi thời gian cấu trúc Bayes (BSTS — Bayesian Structural Time Series)",
              items: [
                "**Tư tưởng Bayes**: Cập nhật phân phối hậu nghiệm liên tục khi có dữ liệu mới ($\\text{Posterior} \\propto \\text{Likelihood} \\times \\text{Prior}$).",
                "**4 bước xây dựng BSTS**: (1) Xác định mô hình cấu trúc & phân phối tiên nghiệm (prior); (2) Dùng **Kalman Filter** cập nhật ước lượng trạng thái ẩn; (3) Dùng tiên nghiệm **Spike-and-Slab** để chọn biến hồi quy quan trọng; (4) Áp dụng **Trung bình mô hình Bayes (Bayesian Model Averaging)** để tổng hợp dự báo kèm độ bất định."
              ]
            }
          ]
        }
      ]
    },

    /* ===================== CHƯƠNG 5 ===================== */
    {
      id: "ch5",
      number: "Chương 5",
      title: "Học máy và Học sâu cho chuỗi thời gian",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/05. Học máy và học sâu.pptx",
      sourceLabel: "05. Học máy và học sâu.pptx",
      overview:
        "Chuyển sang hướng tiếp cận hướng dữ liệu (data-driven) phi tham số: 3 khác biệt cốt lõi và cách biến đổi thành bài toán Supervised Learning, phân loại bằng cây (Decision Tree, Random Forest, XGBoost), phân cụm bằng thước đo DTW, các kiến trúc học sâu (FFN, Attention, Causal/Dilated CNN, Recurrence Plots, RNN, LSTM, GRU, Seq2Seq) và hệ thống đánh giá (Walk-forward, MAE/RMSE/MAPE, Confusion Matrix, Huber & Quantile Loss).",
      keyPoints: [
        {
          id: "ch5-1",
          title: "5.1 Đặc thù chuỗi thời gian trong Học máy & Chuyển về Học có giám sát",
          blocks: [
            {
              type: "bullets",
              title: "3 khác biệt cốt lõi so với dữ liệu bảng & Cách xử lý",
              items: [
                "**Phụ thuộc theo thời gian (Temporal Dependence)**: $Y_t = f(Y_{t-1}, Y_{t-2}, \\dots) + \\varepsilon_t$.",
                "**Không độc lập & đồng phân phối (Non-i.i.d)**: Vi phạm giả định của nhiều thuật toán ML chuẩn.",
                "**Trật tự thời gian cực kỳ quan trọng**: Xáo trộn (shuffle) dữ liệu làm hỏng hoàn toàn quan hệ nhân quả và gây lỗi nhìn trước.",
                "**Chuyển sang Supervised Learning (Lag Features / Sliding Window)**: Với kích thước cửa sổ $W$, tạo cặp huấn luyện $X_i = [x_i, x_{i+1}, \\dots, x_{i+W-1}] \\to y_i = x_{i+W}$ (dự báo 1 bước) hoặc vector $[x_{i+W}, \\dots, x_{i+W+h-1}]$ (nhiều bước).",
                "**Đặc trưng Ergodic**: Khi trích chọn đặc trưng cho ML, cần ưu tiên đặc trưng có tính ergodic (hội tụ về giá trị ổn định khi thu thập thêm dữ liệu từ cùng quá trình)."
              ]
            }
          ]
        },
        {
          id: "ch5-2",
          title: "5.2 Phân loại (Tree-based) & Phân cụm chuỗi thời gian (DTW)",
          blocks: [
            {
              type: "table",
              caption: "Các mô hình cây cho phân loại và dự báo chuỗi thời gian",
              headers: ["Mô hình", "Cơ chế hoạt động", "Ưu điểm & Lưu ý với chuỗi thời gian"],
              rows: [
                [
                  "Cây quyết định (Decision Tree)",
                  "Phân chia miền giá trị theo các ngưỡng tuần tự phi tuyến.",
                  "Trực quan giống tư duy chuyên gia (chứng khoán, đọc ECG), nhưng một cây đơn dễ quá khớp."
                ],
                [
                  "Rừng ngẫu nhiên (Random Forest)",
                  "Huấn luyện nhiều cây độc lập trên mẫu ngẫu nhiên rồi lấy trung bình/bỏ phiếu.",
                  "**Không hợp với chuỗi thô**; rất hiệu quả khi áp dụng lên các **đặc trưng tóm tắt** (đặc biệt cho phân loại chuỗi), giảm rủi ro overfitting."
                ],
                [
                  "Gradient Boosting (XGBoost, LightGBM, CatBoost)",
                  "Xây cây tuần tự $F_m(x) = F_{m-1}(x) + \\eta h_m(x)$ để sửa sai số phần dư của các cây trước, kèm số hạng phạt độ phức tạp.",
                  "Cực mạnh với quan hệ phi tuyến phức tạp, tự động chọn lọc đặc trưng quan trọng, thường vượt trội mô hình thống kê khi dữ liệu đủ lớn."
                ]
              ]
            },
            {
              type: "formula",
              title: "Độ xoắn thời gian động (DTW — Dynamic Time Warping)",
              latex:
                "D(i, j) = d(x_i, y_j) + \\min\\Big(D(i-1, j),\\; D(i, j-1),\\; D(i-1, j-1)\\Big), \\qquad \\text{DTW}(X, Y) = D(n, m)",
              legend: [
                "Khoảng cách cục bộ thường dùng: $d(x_i, y_j) = |x_i - y_j|$ hoặc $(x_i - y_j)^2$.",
                "**3 quy tắc ràng buộc của DTW**: (1) Mỗi điểm của chuỗi này phải khớp với ít nhất 1 điểm chuỗi kia; (2) Điểm đầu khớp điểm đầu $(1,1)$, điểm cuối khớp điểm cuối $(n,m)$; (3) Tính đơn điệu — ánh xạ chỉ đi tới theo thời gian, không đi lùi.",
                "**Ưu điểm**: Cho phép co giãn trục thời gian để so sánh 2 chuỗi **lệch pha, khác tốc độ hoặc khác độ dài** (vượt trội khoảng cách Euclid và Pearson vốn yêu cầu cùng độ dài).",
                "**Các thước đo khác**: Khoảng cách **Fréchet**, Hệ số **Pearson**, và **Dãy con chung dài nhất (LCS)**."
              ]
            }
          ]
        },
        {
          id: "ch5-3",
          title: "5.3 Mạng Nơ-ron: FFN, Attention, Causal/Dilated CNN & Recurrence Plots",
          blocks: [
            {
              type: "bullets",
              title: "Ưu thế & Lưu ý của Học sâu cho chuỗi thời gian",
              items: [
                "Học được các động lực phi tuyến cực kỳ phức tạp từ dữ liệu không đồng nhất mà không cần giả định dạng hàm tham số.",
                "**Không bắt buộc chuỗi dừng**, nhưng thực tế các mạng học sâu chuẩn gặp khó khăn khi ngoại suy xu hướng (trend) mạnh → vẫn nên tiền xử lý/khử xu hướng hoặc dùng kiến trúc kết hợp.",
                "**Feed Forward Network (FFN)**: Song song hóa cao, chạy rất nhanh, là phép thử nền (baseline) kiểm tra xem chuỗi có động lực thời gian phức tạp hay không.",
                "**Cơ chế Chú ý (Attention)**: Bổ sung trọng số chú ý cho từng bước thời gian giúp mạng (FFN/RNN/Transformer) tự học thời điểm quá khứ nào quan trọng nhất đối với đầu ra cần dự báo."
              ]
            },
            {
              type: "formula",
              title: "Tích chập nhân quả (Causal Convolution) cho CNN chuỗi thời gian",
              latex: "y_t = \\sum_{i=0}^{K-1} w_i x_{t-i}",
              legend: [
                "**Tại sao bắt buộc dùng Causal Convolution?** CNN 2D truyền thống nhìn cả hai phía trái và phải; với chuỗi thời gian điều này sẽ dùng $x_{t+1}, x_{t+2}$ để dự báo $y_t$, gây **Lookahead Bias / Data Leakage**. Tích chập nhân quả chỉ lấy dữ liệu từ thời điểm $t$ trở về quá khứ.",
                "**Tích chập giãn nở (Dilated Convolution)**: Bỏ cách các điểm theo hệ số giãn nở ở các tầng sâu để mở rộng tầm nhìn quá khứ (receptive field) theo cấp số nhân mà không làm bùng nổ số tham số.",
                "**Biểu đồ hồi quy (Recurrence Plot)**: Chuyển chuỗi đơn biến thành ảnh nhị phân 2D để đưa vào CNN bằng hàm $R(i,j) = 1$ nếu $|f(i) - f(j)| \\le \\epsilon$, ngược lại $= 0$."
              ]
            }
          ]
        },
        {
          id: "ch5-4",
          title: "5.4 Mạng Hồi quy: RNN, LSTM, GRU & Autoencoder (Seq2Seq)",
          blocks: [
            {
              type: "formula",
              title: "Kiến trúc LSTM (Long Short-Term Memory) — 6 phương trình lõi",
              latex:
                "\\begin{aligned} &\\text{Cổng quên (Forget gate): } && f_t = \\sigma\\left(W_f [h_{t-1}, x_t] + b_f\\right) \\\\ &\\text{Cổng đầu vào (Input gate): } && i_t = \\sigma\\left(W_i [h_{t-1}, x_t] + b_i\\right) \\\\ &\\text{Ứng viên trí nhớ mới: } && \\tilde{C}_t = \\tanh\\left(W_C [h_{t-1}, x_t] + b_C\\right) \\\\ &\\text{Cập nhật Cell State: } && C_t = f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t \\\\ &\\text{Cổng đầu ra (Output gate): } && o_t = \\sigma\\left(W_o [h_{t-1}, x_t] + b_o\\right) \\\\ &\\text{Trạng thái ẩn mới: } && h_t = o_t \\odot \\tanh(C_t) \\end{aligned}",
              legend: [
                "RNN chuẩn cập nhật $h_t = f(W_x x_t + W_h h_{t-1} + b)$ nên dễ bị **triệt tiêu đạo hàm (Vanishing Gradient)**, nhanh quên thông tin xa trong quá khứ.",
                "LSTM giải quyết bằng **'băng chuyền trí nhớ' Cell State $C_t$** chạy xuyên suốt thời gian và **3 cổng điều khiển** (Forget, Input, Output)."
              ]
            },
            {
              type: "table",
              caption: "So sánh RNN, LSTM, GRU và Autoencoder (Seq2Seq)",
              headers: ["Kiến trúc", "Cơ chế bộ nhớ / Cổng", "Ưu điểm & Nhược điểm"],
              rows: [
                ["RNN chuẩn", "1 trạng thái ẩn $h_t$, không cổng.", "Đơn giản, ít tham số nhưng dễ bị Vanishing Gradient (quên phụ thuộc dài hạn)."],
                ["LSTM", "Cell state $C_t$ + **3 cổng** (Forget, Input, Output).", "Ghi nhớ phụ thuộc dài hạn vượt trội; nhiều tham số hơn nên huấn luyện chậm hơn GRU."],
                ["GRU", "Gộp $C_t, h_t$; chỉ còn **2 cổng** (Reset và Update).", "Ít tham số hơn, huấn luyện nhanh hơn LSTM; thường đạt hiệu quả tương đương hoặc vượt LSTM ở nhiều tác vụ phi ngôn ngữ."],
                ["Autoencoder (Seq2Seq)", "Encoder đọc trọn chuỗi nén thành vector ẩn → Decoder sinh chuỗi đầu ra.", "Rất phù hợp dự báo đa bước (multi-step), dự báo đa biến và phát hiện bất thường theo lỗi tái tạo."]
              ]
            }
          ]
        },
        {
          id: "ch5-5",
          title: "5.5 Đánh giá mô hình chuỗi thời gian & Hàm mất mát đặc biệt",
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "4 nguyên tắc vàng khi đánh giá mô hình chuỗi thời gian",
              content:
                "(1) **Không bao giờ xáo trộn (No shuffling)** — không dùng K-Fold ngẫu nhiên vì gây Data Leakage; phải dùng **Time-Series Split / Walk-forward Validation**. (2) Sai số có tự tương quan (không độc lập). (3) Đánh giá theo nhiều tầm nhìn dự báo (**multi-horizon**: ngắn hạn vs dài hạn). (4) Dữ liệu có thể trôi dạt (**drift**) theo thời gian nên cần đánh giá lặp trên nhiều cửa sổ (rolling windows)."
            },
            {
              type: "formula",
              title: "Các chỉ số dự báo (Regression), Phân loại (Classification) & Hàm mất mát đặc biệt",
              latex:
                "\\begin{aligned} &\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i - \\hat{y}_i|, \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}, \\qquad \\text{MAPE} = \\frac{100\\%}{n}\\sum_{i=1}^{n}\\left|\\frac{y_i - \\hat{y}_i}{y_i}\\right| \\\\ &\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}, \\quad \\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}, \\quad F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}} \\\\ &\\text{Huber Loss } (e = y - \\hat{y}): \\; L_\\delta(e) = \\begin{cases} \\frac{1}{2}e^2, & |e| \\le \\delta \\\\ \\delta\\left(|e| - \\frac{1}{2}\\delta\\right), & |e| > \\delta \\end{cases} \\\\ &\\text{Quantile (Pinball) Loss } (q \\in (0,1)): \\; L_q(e) = \\max\\big(q e,\\; (q - 1)e\\big) \\end{aligned}",
              legend: [
                "**MAE** ít nhạy với outlier hơn RMSE; **RMSE** phạt rất nặng sai số lớn do bình phương; **MAPE** trực quan theo % nhưng **không dùng được khi $y_i = 0$** hoặc rất gần 0.",
                "**Huber Loss**: lai giữa MSE (mượt, dễ tối ưu khi lỗi nhỏ $|e| \\le \\delta$) và MAE (kháng outlier khi lỗi lớn $|e| > \\delta$).",
                "**Quantile Loss**: dùng trong dự báo khoảng/phân vị (ví dụ $q=0.1$ cận dưới, $q=0.5$ trung vị, $q=0.9$ cận trên)."
              ]
            }
          ]
        }
      ]
    },

    /* ===================== CHƯƠNG 6 ===================== */
    {
      id: "ch6",
      number: "Chương 6",
      title: "Một số ứng dụng thực tế",
      sourceFile: "../Phân tích dữ liệu chuỗi thời gian/06. Một số ứng dụng.pptx",
      sourceLabel: "06. Một số ứng dụng.pptx",
      overview:
        "Phân tích chuyên sâu 4 nhóm ứng dụng thực tế có tính điển hình cao: Chăm sóc sức khỏe (Dự báo cúm bằng SARIMA vs Hồi quy điều hòa ngoại sinh; Dự báo đường huyết CGM bằng XGBoost), Phát hiện bất thường (Twitter Seasonal Hybrid ESD), Phân tích tài chính (Daily Return/Volatility & EWMA chống Lookahead), và Dự báo quy mô lớn tự động hóa (Google Forecasting & Facebook Prophet).",
      keyPoints: [
        {
          id: "ch6-1",
          title: "6.1 Chăm sóc & Theo dõi sức khỏe: Dự báo Cúm & Dự báo Đường huyết",
          blocks: [
            {
              type: "formula",
              title: "Mô hình SARIMA$(p,d,q)(P,D,Q)_s$ trong dự báo Cúm ($s = 52$ tuần)",
              latex: "\\Phi_P(B^s)\\,\\phi_p(B)\\,(1 - B)^d (1 - B^s)^D y_t = \\Theta_Q(B^s)\\,\\theta_q(B)\\,\\varepsilon_t",
              legend: [
                "Trong bài toán dự báo cúm theo tuần ($s = 52$, loại bỏ tuần 53), phân tích ACF/PACF chuỗi sai phân dẫn tới mô hình $\\text{SARIMA}(2,1,0)(0,1,0)_{52}$.",
                "**2 hạn chế lớn của SARIMA cơ bản**: (1) **Dự báo ra tỷ lệ cúm âm** vì ARIMA tuyến tính trên toàn trục thực $\\mathbb{R}$ không có ràng buộc $Y_t \\ge 0$; (2) **Nhạy cảm với điểm ngoại lai**, dễ đánh giá quá cao đỉnh dịch gây lãng phí nguồn lực y tế."
              ]
            },
            {
              type: "bullets",
              title: "Giải pháp thay thế & Hướng tiên tiến trong Dự báo Cúm",
              items: [
                "**Biến đổi Logarit**: $Z_t = \\log(Y_t + c)$ ($c > 0$), dự báo $\\hat{Z}_{t+h}$ rồi đổi ngược $\\hat{Y}_{t+h} = \\exp(\\hat{Z}_{t+h}) - c$ để đảm bảo dự báo không âm.",
                "**Hồi quy Điều hòa Ngoại sinh (Dynamic Harmonic Regression)**: Kết hợp Log transform + Chuỗi Fourier (biến ngoại sinh mô tả chu kỳ) + ARIMA. Khắc phục được dự báo âm nhưng **kém ở việc bắt đỉnh dịch** vì Fourier áp đặt chu kỳ quá cứng nhắc trong khi mùa cúm thực tế thay đổi linh hoạt.",
                "**Hướng hiện đại**: Nhóm Delphi (CMU — Empirical Bayes + crowdsourcing + nowcasting từ Wikipedia/Twitter), CNN + dữ liệu mạng xã hội (Instagram/Twitter + XGBoost), và tích hợp Hồ sơ Y tế Điện tử (EHR)."
              ]
            },
            {
              type: "bullets",
              title: "Case study 2: Dự báo Mức Đường Huyết (Blood Glucose — CGM) trước 30 phút",
              items: [
                "**Tiền xử lý theo tri thức miền**: Xóa bản ghi trùng lặp (kể cả trùng timestamp nhưng giá trị hơi khác); phát hiện tần suất ghi CGM dày đặc bất thường quanh nửa đêm.",
                "**Đặc trưng sinh ra**: Thời gian trong ngày (rút gọn thành khung giờ) & mùa (đông/không đông); Nhãn xu hướng của thiết bị CGM (`Flat`, `FortyFiveUp`...); Độ lệch chuẩn (volatility) trong cửa sổ quá khứ (xử lý cẩn thận đoạn dữ liệu gián đoạn).",
                "**Mô hình XGBoost & Hạn chế thực tế**: Dự báo xu hướng chung 30 phút khá tốt dù thiếu dữ liệu bữa ăn/tập thể dục, nhưng **hiệu suất kém ở vùng đường huyết thấp nguy hiểm** do các ca hạ đường huyết hiếm gặp nên mô hình thiếu mẫu huấn luyện."
              ]
            }
          ]
        },
        {
          id: "ch6-2",
          title: "6.2 Phát hiện bất thường: Twitter Seasonal Hybrid ESD",
          blocks: [
            {
              type: "bullets",
              title: "Thuật toán Seasonal Hybrid ESD (Extreme Studentized Deviant) của Twitter",
              items: [
                "**Hai mục đích của phát hiện bất thường**: (1) Loại bỏ điểm ngoại lai để làm sạch dữ liệu trước khi huấn luyện mô hình nhạy outlier; (2) Phát hiện đỉnh tăng đột biến (spikes — ví dụ lưu lượng web) để cảnh báo và cấp phát thêm tài nguyên.",
                "**Cơ chế 3 bước của Seasonal Hybrid ESD**: (1) Phân rã chuỗi thành mùa vụ, xu hướng và phần dư; (2) Loại bỏ thành phần mùa vụ để thu được phần dư; (3) Áp dụng kiểm định **Generalized ESD** lặp lại trên phần dư.",
                "**Ưu điểm**: Tránh nhầm lẫn các đỉnh mùa vụ bình thường (như giờ cao điểm hằng ngày) là điểm bất thường."
              ]
            },
            {
              type: "formula",
              title: "Thống kê kiểm định Generalized ESD (mở rộng lặp của kiểm định Grubbs)",
              latex: "R_i = \\max_j \\frac{|x_j - \\bar{x}|}{s}",
              legend: [
                "Ở mỗi vòng lặp $i = 1, \\dots, k_{\\max}$, tìm điểm lệch chuẩn hóa lớn nhất $R_i$, so sánh với giá trị tới hạn $\\lambda_i$, tạm loại bỏ điểm đó và lặp lại để phát hiện đồng thời nhiều bất thường (cả 2 phía hoặc chỉ phía dương)."
              ]
            }
          ]
        },
        {
          id: "ch6-3",
          title: "6.3 Phân tích tài chính: Daily Return, Volatility & EWMA chống Lookahead",
          blocks: [
            {
              type: "bullets",
              title: "Đặc thù dữ liệu tài chính & Quy trình 3 bước tiền xử lý cho Deep Learning",
              items: [
                "**Bản chất**: Khối lượng khổng lồ (tới cấp micro giây), **phi ổn định (Non-Stationary)** với các chuyển đổi chế độ (**Regime Shifts**), và hành xử gần giống **Random Walk** (dự báo giá ngày mai ≈ giá hôm nay dễ tạo biểu đồ trông 'đẹp ảo' nhưng vô giá trị giao dịch).",
                "**Bước 1 — Tạo Đại lượng Quan tâm**: Thay vì dự báo trực tiếp giá $P_t$, dùng **Lợi nhuận hàng ngày (Daily Return)**, **Biến động hàng ngày (Daily Volatility = High − Low hoặc độ lệch chuẩn lợi nhuận)** và **Khối lượng giao dịch trước đó**.",
                "**Bước 2 — Chuẩn hóa không Lookahead bằng EWMA**: Tuyệt đối không dùng `MinMaxScaler` của scikit-learn trên toàn bộ chuỗi (sử dụng $x_{\\min}, x_{\\max}$ của tương lai gây Lookahead Bias làm ảo hiệu suất).",
                "**Bước 3 — Định dạng cho LSTM**: Đưa về tensor 3 chiều dạng **TNC** (`Time × Number of samples × Channels`); lưu ý cảnh báo tác vụ bị 'làm loãng' (diluted) nếu dự đoán lợi nhuận đã chuẩn hóa thay vì lợi nhuận thực tế."
              ]
            },
            {
              type: "formula",
              title: "Daily Return & Chuẩn hóa trực tuyến không nhìn trước bằng EWMA",
              latex:
                "\\begin{aligned} &\\text{Daily Return: } r_t = \\frac{P_t - P_{t-1}}{P_{t-1}} \\quad \\left(\\text{hoặc Log-return: } r_t = \\ln\\frac{P_t}{P_{t-1}}\\right) \\\\ &\\text{EWMA Mean và Var: } \\mu_t = \\lambda x_t + (1 - \\lambda)\\mu_{t-1}, \\qquad v_t = \\lambda(x_t - \\mu_t)^2 + (1 - \\lambda)v_{t-1} \\\\ &\\text{Chuẩn hóa tại } t \\text{ (chỉ dùng quá khứ } t-1\\text{): } z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}} \\end{aligned}",
              legend: [
                "Dùng thống kê $(\\mu_{t-1}, v_{t-1})$ đã biết trước thời điểm $t$ đảm bảo **100% không rò rỉ dữ liệu tương lai**."
              ]
            }
          ]
        },
        {
          id: "ch6-4",
          title: "6.4 Dự báo quy mô lớn: Hệ thống Google & Facebook Prophet",
          blocks: [
            {
              type: "text",
              content:
                "Triết lý của các nền tảng dự báo tự động quy mô lớn: **một dự báo 'đủ tốt' (good enough) và tự động tốt hơn nhiều so với chờ đợi một dự báo hoàn hảo làm thủ công bởi chuyên gia**."
            },
            {
              type: "table",
              caption: "So sánh Hệ thống dự báo nội bộ của Google và Facebook Prophet",
              headers: ["Khía cạnh", "Hệ thống dự báo nội bộ của Google", "Facebook Prophet (Mã nguồn mở)"],
              rows: [
                [
                  "Kiến trúc / Quy trình",
                  "3 bước: (1) Làm sạch & làm mịn tự động (xử lý missing, outlier, level changes, đa lịch Gregorian/Hồi giáo); (2) Tổng hợp theo tuần & phân rã địa lý/thiết bị rồi đối chiếu tổng thể; (3) **Ensemble** (kết hợp Exponential Smoothing, ARIMA...) + mô phỏng lan truyền lỗi để ước lượng độ bất định.",
                  "Mô hình **hồi quy cộng tính phi tham số** gồm 3 thành phần dễ diễn giải: Xu hướng + Mùa vụ + Ngày lễ."
                ],
                [
                  "Thế mạnh nổi bật",
                  "An toàn, song song hóa quy mô khổng lồ, định lượng chặt chẽ phân phối độ bất định.",
                  "API đơn giản (Python/R), xử lý tốt xu hướng bão hòa (logistic) & điểm gãy xu hướng, xử lý được missing/outlier vừa phải và đa độ phân giải."
                ],
                [
                  "Lưu ý quan trọng",
                  "Phù hợp hạ tầng tính toán khổng lồ, dữ liệu tổng hợp theo tuần hoạt động tốt nhất.",
                  "Phát triển và hoạt động **tốt nhất cho dữ liệu hàng ngày (daily data)**; dùng ở thang thời gian khác có thể kém tin cậy hơn."
                ]
              ]
            },
            {
              type: "formula",
              title: "Phương trình hồi quy cộng tính của Facebook Prophet",
              latex: "y(t) = g(t) + s(t) + h(t) + \\varepsilon_t",
              legend: [
                "$g(t)$: **Thành phần xu hướng (Trend)** — tuyến tính từng đoạn (piecewise linear) hoặc đường cong tăng trưởng logistic có điểm bão hòa (saturation point).",
                "$s(t)$: **Thành phần mùa vụ (Seasonality)** — mô hình hóa chu kỳ năm/tuần bằng chuỗi Fourier.",
                "$h(t)$: **Thành phần ngày lễ / sự kiện (Holidays)** — danh sách ngày lễ tùy chỉnh (Tết, Black Friday, lễ quốc gia).",
                "$\\varepsilon_t$: **Phần dư ngẫu nhiên** (sai số không giải thích được)."
              ]
            }
          ]
        }
      ]
    }
  ],

  exerciseGuides: [
    /* ===================== DẠNG 1 ===================== */
    {
      id: "ex1",
      tag: "Dạng 1",
      difficulty: "Trọng tâm thi",
      title: "Xử lý dữ liệu bị thiếu (FFill, BFill, SMA, CMA, Nội suy tuyến tính)",
      relatedChapter: "Chương 2",
      recognition:
        "Đề cho một dãy số theo thời gian có các vị trí `NaN` (hoặc ô trống) và yêu cầu điền khuyết bằng Forward Fill, Backward Fill, Trung bình động 1 phía (SMA) / 2 phía (CMA), Nội suy tuyến tính hoặc hỏi tại sao một phương pháp không phù hợp (như dữ liệu nhị phân 0/1).",
      coreFormulas: [
        {
          name: "Forward Fill & Backward Fill",
          latex: "\\hat{x}_t^{\\text{FFill}} = x_{t-1}, \\qquad \\hat{x}_t^{\\text{BFill}} = x_{t+1}",
          note: "Nếu thiếu nhiều điểm liên tiếp, kéo dài giá trị hợp lệ gần nhất phía trước (FFill) hoặc phía sau (BFill)."
        },
        {
          name: "Trung bình động 1 phía (SMA không nhìn trước)",
          latex: "\\hat{x}_t = \\frac{1}{k}\\sum_{i=1}^{k} x_{t-i}",
          note: "Lấy trung bình $k$ giá trị hợp lệ gần nhất ngay trước điểm thiếu — an toàn cho bài toán dự báo."
        },
        {
          name: "Trung bình động 2 phía (CMA)",
          latex: "\\hat{x}_t = \\frac{1}{2k}\\left(\\sum_{i=1}^{k} x_{t-i} + \\sum_{i=1}^{k} x_{t+i}\\right)",
          note: "Dùng $k$ điểm trước và $k$ điểm sau (khi $k=1$: $\\hat{x}_t = \\frac{x_{t-1}+x_{t+1}}{2}$)."
        },
        {
          name: "Nội suy tuyến tính (Linear Interpolation)",
          latex: "\\hat{x}_t = x_a + \\frac{t - a}{b - a}(x_b - x_a), \\qquad a < t < b",
          note: "$(a, x_a)$ và $(b, x_b)$ là hai điểm hợp lệ bao quanh đoạn thiếu."
        }
      ],
      steps: [
        {
          step: "Bước 1: Đánh chỉ số thời gian $t = 1, 2, \\dots, n$",
          detail: "Xác định rõ vị trí chính xác của từng điểm `NaN` và hai điểm hợp lệ gần nhất bên trái $(a, x_a)$ và bên phải $(b, x_b)$."
        },
        {
          step: "Bước 2: Ghi rõ công thức từng phương pháp",
          detail: "Tránh viết ngay đáp số; nêu công thức tổng quát trước khi thay số."
        },
        {
          step: "Bước 3: Thay số và tính từng vị trí thiếu",
          detail: "Nếu có 2 điểm thiếu liên tiếp ở $t=4, 5$ giữa $(3, x_3)$ và $(6, x_6)$, khoảng cách biên là $b - a = 6 - 3 = 3$ (không phải $2$!)."
        },
        {
          step: "Bước 4: Kết luận chuỗi sau điền khuyết & nhận xét ngắn",
          detail: "Viết lại toàn bộ chuỗi hoàn chỉnh và nhận xét phương pháp nào phù hợp nhất với bản chất dữ liệu (liên tục vs trạng thái 0/1)."
        }
      ],
      presentationTemplate:
        "**1. Xác định vị trí thiếu:** Đánh chỉ số $t = 1, \\dots, n$, liệt kê các vị trí `NaN`.\n**2. Công thức áp dụng:** Viết công thức FFill / SMA / CMA / Nội suy tuyến tính.\n**3. Tính toán từng vị trí:** Thay số tường minh từng $\\hat{x}_t$.\n**4. Kết luận:** Ghi lại chuỗi kết quả hoàn chỉnh và nhận xét ngắn.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.2 — Bài 1): Chuỗi nhiệt độ theo giờ",
          problem:
            "Cho chuỗi nhiệt độ theo giờ: $[30, 31, \\text{NaN}, 33, 34, \\text{NaN}, 36]$. Hãy điền các giá trị `NaN` bằng Forward Fill, SMA với $k=2$ và Nội suy tuyến tính.",
          solutionSteps: [
            "**Xác định vị trí thiếu** (đánh chỉ số $t = 1, \\dots, 7$): thiếu tại $t = 3$ và $t = 6$.",
            "**1. Forward Fill** ($\\hat{x}_t = x_{t-1}$): $\\hat{x}_3 = x_2 = 31$; $\\hat{x}_6 = x_5 = 34 \\Rightarrow [30, 31, 31, 33, 34, 34, 36]$.",
            "**2. SMA với $k = 2$ (không nhìn trước)** ($\\hat{x}_t = \\frac{x_{t-1}+x_{t-2}}{2}$): $\\hat{x}_3 = \\frac{31 + 30}{2} = 30.5$; $\\hat{x}_6 = \\frac{34 + 33}{2} = 33.5 \\Rightarrow [30, 31, 30.5, 33, 34, 33.5, 36]$.",
            "**3. Nội suy tuyến tính**:\n- Tại $t = 3$, hai điểm biên là $(2, 31)$ và $(4, 33)$: $\\hat{x}_3 = 31 + \\frac{3-2}{4-2}(33 - 31) = 32$.\n- Tại $t = 6$, hai điểm biên là $(5, 34)$ và $(7, 36)$: $\\hat{x}_6 = 34 + \\frac{6-5}{7-5}(36 - 34) = 35$.\n- Kết quả: $[30, 31, 32, 33, 34, 35, 36]$."
          ],
          finalAnswer:
            "FFill: $[30, 31, 31, 33, 34, 34, 36]$ | SMA($k=2$): $[30, 31, 30.5, 33, 34, 33.5, 36]$ | Linear: $[30, 31, 32, 33, 34, 35, 36]$. Nội suy tuyến tính mượt nhất vì chuỗi tăng đều; SMA an toàn nhất cho dự báo trực tuyến."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.2 — Bài 2): Chuỗi trạng thái máy bơm 0/1",
          problem:
            "Cho chuỗi trạng thái bật/tắt của máy bơm: $[0, 1, 1, \\text{NaN}, \\text{NaN}, 0, 1]$. Điền khuyết bằng Forward Fill, Backward Fill và giải thích vì sao nội suy tuyến tính không phù hợp.",
          solutionSteps: [
            "Hai vị trí thiếu là $t = 4$ và $t = 5$, nằm giữa điểm biên trái $(3, 1)$ và biên phải $(6, 0)$.",
            "**1. Forward Fill**: Lấy giá trị hợp lệ gần nhất phía trước ($x_3 = 1$) cho cả $t=4, 5 \\Rightarrow [0, 1, 1, 1, 1, 0, 1]$.",
            "**2. Backward Fill**: Lấy giá trị hợp lệ gần nhất phía sau ($x_6 = 0$) cho cả $t=4, 5 \\Rightarrow [0, 1, 1, 0, 0, 0, 1]$.",
            "**3. Tại sao không dùng nội suy tuyến tính?**: Nếu nội suy giữa $(3, 1)$ và $(6, 0)$ ta thu được $\\hat{x}_4 = 1 + \\frac{4-3}{6-3}(0-1) = 0.667$ và $\\hat{x}_5 = 1 + \\frac{5-3}{6-3}(0-1) = 0.333$. Các số thập phân này **vô nghĩa** với dữ liệu trạng thái nhị phân bật/tắt (chỉ nhận $0$ hoặc $1$)."
          ],
          finalAnswer:
            "FFill: $[0, 1, 1, 1, 1, 0, 1]$ | BFill: $[0, 1, 1, 0, 0, 0, 1]$. Không dùng nội suy tuyến tính vì tạo ra giá trị trung gian $0.667, 0.333$ không hợp lệ về mặt vật lý."
        },
        {
          title: "Ví dụ 3 (Đề cương Ch.2 — Bài 3): So sánh CMA và Nội suy tuyến tính",
          problem: "Cho chuỗi $[10, 12, \\text{NaN}, 18, 22]$. Khôi phục giá trị thiếu tại $t=3$ bằng CMA với $k=1$ và Nội suy tuyến tính.",
          solutionSteps: [
            "**1. CMA ($k=1$)**: $\\hat{x}_3 = \\frac{x_2 + x_4}{2} = \\frac{12 + 18}{2} = 15$.",
            "**2. Nội suy tuyến tính** giữa $(2, 12)$ và $(4, 18)$: $\\hat{x}_3 = 12 + \\frac{3-2}{4-2}(18 - 12) = 12 + 3 = 15$."
          ],
          finalAnswer: "Cả hai phương pháp đều cho cùng kết quả $\\hat{x}_3 = 15$, chuỗi sau khôi phục: $[10, 12, 15, 18, 22]$."
        }
      ],
      mnemonics: [
        "**F**orward lấy **trước** (quá khứ đẩy tới — an toàn), **B**ackward lấy **sau** (tương lai kéo lùi — coi chừng Lookahead).",
        "Dữ liệu **nhị phân / trạng thái (0/1)** → luôn chọn **FFill/BFill**, tuyệt đối tránh Linear Interpolation."
      ],
      commonTraps: [
        "Quên tính đúng mẫu số $b - a$ khi có nhiều hơn 1 điểm `NaN` liên tiếp (ví dụ thiếu $t=4, 5$ giữa $t=3$ và $t=6$ thì mẫu số là $6 - 3 = 3$, không phải $2$).",
        "Dùng CMA hoặc Nội suy tuyến tính trong bài toán dự báo trực tuyến mà quên ghi chú nguy cơ **Lookahead Bias**."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 2 ===================== */
    {
      id: "ex2",
      tag: "Dạng 2",
      difficulty: "Trọng tâm thi",
      title: "Làm mịn & Khử nhiễu chuỗi thời gian (SMA, WMA, EMA)",
      relatedChapter: "Chương 2",
      recognition:
        "Đề cho một dãy giá trị $x_1, x_2, \\dots, x_n$ và yêu cầu tính đường làm mịn bằng SMA-$k$, WMA với vector trọng số $w$, hoặc EMA với hệ số làm mịn $\\alpha$ (hoặc chu kỳ $n$ để tính $\\alpha = \\frac{2}{n+1}$).",
      coreFormulas: [
        {
          name: "Trung bình trượt đơn giản (SMA-$k$)",
          latex: "\\text{SMA}_t = \\frac{x_t + x_{t-1} + \\dots + x_{t-k+1}}{k}, \\qquad t \\ge k",
          note: "Các điểm từ $t = 1$ đến $k - 1$ chưa đủ cửa sổ nên ghi dấu `-`."
        },
        {
          name: "Trung bình trượt có trọng số (WMA)",
          latex: "\\text{WMA}_t = w_0 x_t + w_1 x_{t-1} + \\dots + w_{k-1} x_{t-k+1}, \\qquad \\sum_{i=0}^{k-1} w_i = 1",
          note: "Trọng số lớn nhất gán cho quan sát mới nhất $x_t$."
        },
        {
          name: "Trung bình động hàm mũ (EMA)",
          latex: "\\text{EMA}_t = \\alpha x_t + (1 - \\alpha)\\text{EMA}_{t-1}, \\qquad 0 < \\alpha < 1, \\quad \\alpha = \\frac{2}{n+1}",
          note: "Thường khởi tạo $\\text{EMA}_1 = x_1$."
        }
      ],
      steps: [
        {
          step: "Bước 1: Ghi rõ công thức & quy ước thứ tự trọng số",
          detail: "Với WMA, nêu rõ: trọng số lớn nhất gán cho $x_t$ (mới nhất), giảm dần về quá khứ $x_{t-1}, x_{t-2}$."
        },
        {
          step: "Bước 2: Xác định điểm bắt đầu tính",
          detail: "SMA-$k$ và WMA-$k$ bắt đầu từ $t = k$; EMA bắt đầu khởi tạo từ $t = 1$ ($\\text{EMA}_1 = x_1$)."
        },
        {
          step: "Bước 3: Tính tuần tự từng mốc thời gian",
          detail: "Với EMA, giữ 3–4 chữ số thập phân ở bước trung gian rồi mới làm tròn 2 chữ số cuối cùng để tránh sai số tích lũy."
        },
        {
          step: "Bước 4: Lập bảng kết quả so sánh",
          detail: "Kẻ bảng cột $t, x_t, \\text{SMA}, \\text{WMA}, \\text{EMA}$ để giảng viên chấm điểm cực nhanh và rõ ràng."
        }
      ],
      presentationTemplate:
        "**1. Công thức:** Viết rõ công thức SMA / WMA (ghi rõ thứ tự trọng số) / EMA.\n**2. Tính toán từng mốc $t$:** Trình bày từng phép tính rõ ràng.\n**3. Bảng tổng hợp kết quả:** Kẻ bảng $(t, x_t, \\text{kết quả làm mịn})$ và kết luận.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.2 — Dạng 2, Bài 1): Làm mịn doanh thu bằng SMA-3 và WMA",
          problem:
            "Cho chuỗi doanh thu 6 tháng đầu năm: $[10, 15, 12, 18, 20, 19]$. Hãy làm mịn bằng SMA-3 và WMA với bộ trọng số $w = [0.5, 0.3, 0.2]$ (ưu tiên quan sát mới nhất).",
          solutionSteps: [
            "**1. Tính SMA-3** ($\\text{SMA}_t = \\frac{x_t + x_{t-1} + x_{t-2}}{3}$, bắt đầu từ $t=3$):\n- $\\text{SMA}_3 = \\frac{10 + 15 + 12}{3} = 12.33$\n- $\\text{SMA}_4 = \\frac{15 + 12 + 18}{3} = 15.00$\n- $\\text{SMA}_5 = \\frac{12 + 18 + 20}{3} = 16.67$\n- $\\text{SMA}_6 = \\frac{18 + 20 + 19}{3} = 19.00$",
            "**2. Tính WMA** ($\\text{WMA}_t = 0.5 x_t + 0.3 x_{t-1} + 0.2 x_{t-2}$):\n- $\\text{WMA}_3 = 0.5(12) + 0.3(15) + 0.2(10) = 6 + 4.5 + 2 = 12.50$\n- $\\text{WMA}_4 = 0.5(18) + 0.3(12) + 0.2(15) = 9 + 3.6 + 3 = 15.60$\n- $\\text{WMA}_5 = 0.5(20) + 0.3(18) + 0.2(12) = 10 + 5.4 + 2.4 = 17.80$\n- $\\text{WMA}_6 = 0.5(19) + 0.3(20) + 0.2(18) = 9.5 + 6 + 3.6 = 19.10$"
          ],
          finalAnswer:
            "SMA-3: $[-, -, 12.33, 15.00, 16.67, 19.00]$ | WMA: $[-, -, 12.50, 15.60, 17.80, 19.10]$. WMA phản ứng nhanh hơn với đà tăng vì đặt trọng số lớn ($0.5$) cho quan sát gần nhất."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.2 — Dạng 2, Bài 2): Làm mịn chuỗi bằng EMA",
          problem: "Cho giá trị $x_t = [5, 8, 9, 12, 11, 14]$. Làm mịn bằng EMA với $\\alpha = 0.4$, biết $\\text{EMA}_1 = x_1$.",
          solutionSteps: [
            "Công thức: $\\text{EMA}_t = 0.4 x_t + 0.6 \\text{EMA}_{t-1}$.",
            "$\\text{EMA}_1 = x_1 = 5.00$",
            "$\\text{EMA}_2 = 0.4(8) + 0.6(5.00) = 3.2 + 3.0 = 6.20$",
            "$\\text{EMA}_3 = 0.4(9) + 0.6(6.20) = 3.6 + 3.72 = 7.32$",
            "$\\text{EMA}_4 = 0.4(12) + 0.6(7.32) = 4.8 + 4.392 = 9.192 \\approx 9.19$",
            "$\\text{EMA}_5 = 0.4(11) + 0.6(9.192) = 4.4 + 5.5152 = 9.9152 \\approx 9.92$",
            "$\\text{EMA}_6 = 0.4(14) + 0.6(9.9152) = 5.6 + 5.9491 = 11.5491 \\approx 11.55$"
          ],
          finalAnswer: "Chuỗi sau làm mịn EMA($\\alpha = 0.4$): $[5.00, 6.20, 7.32, 9.19, 9.92, 11.55]$."
        }
      ],
      mnemonics: [
        "**EMA**: 'Mới nhân $\\alpha$, cũ nhân bù $(1-\\alpha)$'. $\\alpha$ lớn → bám sát hiện tại; $\\alpha$ nhỏ → mịn màng, nhớ lâu.",
        "Chu kỳ $n \\Rightarrow \\alpha = \\frac{2}{n+1}$ (ví dụ $n=3 \\Rightarrow \\alpha = 0.5$)."
      ],
      commonTraps: [
        "Nhân ngược trọng số trong WMA (lấy $0.5 \\cdot x_{t-2}$ thay vì $0.5 \\cdot x_t$) — phải nhớ điểm **mới nhất** mang trọng số **lớn nhất**!",
        "Quên dùng $\\text{EMA}_{t-1}$ mà lại thay $x_{t-1}$ vào công thức đệ quy của EMA."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 3 ===================== */
    {
      id: "ex3",
      tag: "Dạng 3",
      difficulty: "Trung bình",
      title: "Resampling (Down/Upsampling), Khử tính thời vụ & Biến đổi (Log, Sqrt, Box-Cox)",
      relatedChapter: "Chương 2",
      recognition:
        "Đề cho chuỗi theo phút/giờ cần gom cụm (Downsampling) hoặc nâng tần suất (Upsampling); hoặc chuỗi có chu kỳ mùa vụ $m$ yêu cầu khử mùa vụ theo mô hình cộng/nhân; hoặc yêu cầu biến đổi Logarit, Căn bậc hai, Box-Cox với tham số $\\lambda$.",
      coreFormulas: [
        {
          name: "Khử mùa vụ (Mô hình cộng & Mô hình nhân)",
          latex: "Y_t^{\\text{deseasonal}} = Y_t - S_t \\quad (\\text{cộng}), \\qquad Y_t^{\\text{deseasonal}} = \\frac{Y_t}{S_t} \\quad (\\text{nhân})",
          note: "Trong đó $S_t$ là hiệu ứng/chỉ số mùa vụ ước lượng theo cùng vị trí trong chu kỳ $m$."
        },
        {
          name: "Biến đổi Box-Cox",
          latex: "g(x) = \\begin{cases} \\dfrac{x^\\lambda - 1}{\\lambda}, & \\lambda \\ne 0 \\\\ \\ln(x), & \\lambda = 0 \\end{cases}",
          note: "$\\lambda = 0$: Logarit; $\\lambda = 0.5$: biến đổi dạng căn bậc hai; $\\lambda = -1$: nghịch đảo."
        }
      ],
      steps: [
        {
          step: "Bước 1: Với Downsampling",
          detail: "Chia chuỗi thành các khung thời gian không chồng lấn (ví dụ 5 phút/khung), tính Mean, Sum, Max, Min, Median của từng khung."
        },
        {
          step: "Bước 2: Với Khử mùa vụ chu kỳ $m$",
          detail: "Tính trung bình theo từng vị trí mùa $\\bar{Y}_{(j)}$ ($j = 1, \\dots, m$) và trung bình toàn chuỗi $\\bar{Y}$. Mô hình cộng: $S_j = \\bar{Y}_{(j)} - \\bar{Y}$, rồi tính $Y_t - S_j$. Mô hình nhân: $S_j = \\bar{Y}_{(j)} / \\bar{Y}$, rồi tính $Y_t / S_j$."
        },
        {
          step: "Bước 3: Với Biến đổi dữ liệu",
          detail: "Kiểm tra điều kiện $x_t > 0$ (nếu có $0$ dùng $\\log(x_t + c)$), thay từng giá trị vào công thức Log / Sqrt / Box-Cox và nhận xét độ nén phương sai."
        }
      ],
      presentationTemplate:
        "**1. Xác định tham số** (khung resampling / chu kỳ mùa $m$ / tham số $\\lambda$).\n**2. Tính thành phần trung gian** (các khung gom nhóm hoặc chỉ số mùa $S_1, \\dots, S_m$).\n**3. Áp dụng công thức biến đổi** cho từng quan sát.\n**4. Kết luận** chuỗi kết quả và ý nghĩa (ổn định phương sai / làm rõ xu hướng).",
      workedExamples: [
        {
          title: "Ví dụ 1 (Slide Ch.2 — Trang 44): Downsampling từ 1 phút sang 5 phút",
          problem:
            "Cho chuỗi đo mỗi phút từ 10:00 đến 10:09: `[5, 7, 6, 9, 11, 10, 8, 12, 15, 14]`. Hãy thực hiện Downsampling về tần suất 5 phút bằng các phép gom: Mean, Sum, Max, Min, Median.",
          solutionSteps: [
            "**Khung 1 (10:00–10:04)**: $[5, 7, 6, 9, 11]$ (sắp xếp: $[5, 6, 7, 9, 11]$)\n- $\\text{Sum} = 38$, $\\text{Mean} = 38/5 = 7.6$, $\\text{Max} = 11$, $\\text{Min} = 5$, $\\text{Median} = 7$.",
            "**Khung 2 (10:05–10:09)**: $[10, 8, 12, 15, 14]$ (sắp xếp: $[8, 10, 12, 14, 15]$)\n- $\\text{Sum} = 59$, $\\text{Mean} = 59/5 = 11.8$, $\\text{Max} = 15$, $\\text{Min} = 8$, $\\text{Median} = 12$."
          ],
          finalAnswer: "Khung 10:00: Mean=7.6, Sum=38, Max=11, Min=5, Median=7 | Khung 10:05: Mean=11.8, Sum=59, Max=15, Min=8, Median=12."
        },
        {
          title: "Ví dụ 2: Khử mùa vụ (Mô hình cộng & nhân) và Biến đổi Box-Cox",
          problem:
            "(a) Cho chuỗi $Y = [100, 120, 80, 110, 130, 90]$ có chu kỳ mùa vụ $m = 3$. Khử mùa vụ theo mô hình cộng và mô hình nhân.\n(b) Cho chuỗi $X = [1, 4, 9, 16]$. Tính biến đổi Căn bậc hai và Box-Cox với $\\lambda = 0.5$.",
          solutionSteps: [
            "**(a) Ước lượng chỉ số mùa vụ ($m = 3$)**:\n- Trung bình toàn chuỗi: $\\bar{Y} = \\frac{100+120+80+110+130+90}{6} = \\frac{630}{6} = 105$.\n- Trung bình theo từng vị trí mùa: $\\bar{Y}_{(1)} = \\frac{100+110}{2} = 105$; $\\bar{Y}_{(2)} = \\frac{120+130}{2} = 125$; $\\bar{Y}_{(3)} = \\frac{80+90}{2} = 85$.",
            "**Mô hình cộng**: $S_1 = 105 - 105 = 0$, $S_2 = 125 - 105 = +20$, $S_3 = 85 - 105 = -20$.\nTrừ $S_j$: $Y^{\\text{deseas}} = [100-0,\\; 120-20,\\; 80-(-20),\\; 110-0,\\; 130-20,\\; 90-(-20)] = [100, 100, 100, 110, 110, 110]$ (xu hướng tăng +10 hiện ra cực rõ!).",
            "**Mô hình nhân**: $S_1 = \\frac{105}{105} = 1.000$, $S_2 = \\frac{125}{105} \\approx 1.1905$, $S_3 = \\frac{85}{105} \\approx 0.8095$.\nChia $S_j$: $Y^{\\text{deseas}} \\approx [100.00,\\; 100.80,\\; 98.82,\\; 110.00,\\; 109.20,\\; 111.18]$.",
            "**(b) Biến đổi trên $X = [1, 4, 9, 16]$**:\n- Căn bậc hai: $\\sqrt{X} = [1, 2, 3, 4]$.\n- Box-Cox ($\\lambda = 0.5$): $g(x) = \\frac{x^{0.5} - 1}{0.5} = 2(\\sqrt{x} - 1) \\Rightarrow [0, 2, 4, 6]$."
          ],
          finalAnswer:
            "(a) Cộng: $[100, 100, 100, 110, 110, 110]$; Nhân: $[100.00, 100.80, 98.82, 110.00, 109.20, 111.18]$. (b) Sqrt: $[1, 2, 3, 4]$; Box-Cox($\\lambda=0.5$): $[0, 2, 4, 6]$."
        }
      ],
      mnemonics: [
        "Cộng thì **trừ** ($Y - S$), Nhân thì **chia** ($Y / S$). Tổng các $S_j$ (cộng) $= 0$; trung bình các $S_j$ (nhân) $= 1$.",
        "Box-Cox: $\\lambda = 0 \\to \\ln$, $\\lambda = 0.5 \\to \\sqrt{x}$, $\\lambda = 1 \\to$ tuyến tính, $\\lambda = -1 \\to 1/x$."
      ],
      commonTraps: [
        "Quên sắp xếp dãy tăng dần trước khi lấy Median khi Downsampling.",
        "Áp dụng $\\ln(x)$ hoặc Box-Cox trực tiếp khi chuỗi có số $0$ hoặc số âm (cần cộng hằng số dịch $c > 0$ trước)."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 4 ===================== */
    {
      id: "ex4",
      tag: "Dạng 4",
      difficulty: "Trọng tâm thi",
      title: "Phân tích Cửa sổ trượt (Sliding Window W, S) & Tạo tập Train Supervised",
      relatedChapter: "Chương 3 & Chương 5",
      recognition:
        "Đề cho chuỗi $X$, kích thước cửa sổ $W$, bước trượt $S$ và yêu cầu: (a) Liệt kê các cửa sổ con và tính Mean, Variance, Max, Min, Range; hoặc (b) Tạo ma trận đầu vào $X_{\\text{train}}$ và nhãn $y_{\\text{train}}$ cho bài toán dự báo 1 bước của mạng nơ-ron / học máy.",
      coreFormulas: [
        {
          name: "Số lượng cửa sổ hợp lệ (đủ độ dài $W$)",
          latex: "N_{\\text{win}} = \\left\\lfloor \\frac{T - W}{S} \\right\\rfloor + 1",
          note: "Chỉ giữ các cửa sổ đủ $W$ phần tử (bỏ phần thiếu ở cuối)."
        },
        {
          name: "Mean, Population Variance & Range trong cửa sổ",
          latex: "\\bar{x} = \\frac{1}{W}\\sum_{i=1}^{W} x_i, \\qquad \\text{Var} = \\frac{1}{W}\\sum_{i=1}^{W}(x_i - \\bar{x})^2, \\qquad \\text{Range} = \\max - \\min",
          note: "Theo đáp án chuẩn đề cương PTIT, phương sai trong cửa sổ chia cho $W$ (phương sai tổng thể của cửa sổ)."
        },
        {
          name: "Tạo tập huấn luyện Supervised dự báo 1 bước",
          latex: "X_i = [x_i, x_{i+1}, \\dots, x_{i+W-1}], \\qquad y_i = x_{i+W} \\qquad (i = 1, \\dots, T - W)",
          note: "Số mẫu huấn luyện tạo được từ chuỗi độ dài $T$ là $T - W$."
        }
      ],
      steps: [
        {
          step: "Bước 1: Kiểm tra $T, W, S$ và tính số cửa sổ",
          detail: "Xác định vị trí bắt đầu của từng cửa sổ: $1,\\; 1+S,\\; 1+2S,\\; \\dots$ miễn là chỉ số kết thúc $\\le T$."
        },
        {
          step: "Bước 2: Liệt kê từng cửa sổ con",
          detail: "Với bài tạo tập train, ghép $W$ điểm làm hàng $X_i$ và điểm ngay sau nó làm nhãn $y_i$."
        },
        {
          step: "Bước 3: Tính đặc trưng thống kê & kẻ bảng kết quả",
          detail: "Trình bày ít nhất 1 phép tính mẫu chi tiết cho cửa sổ đầu tiên, sau đó lập bảng đầy đủ cho các cửa sổ còn lại."
        }
      ],
      presentationTemplate:
        "**1. Công thức đặc trưng / Quy tắc tạo cửa sổ.**\n**2. Tính mẫu cửa sổ 1** (ghi đầy đủ bước thay số).\n**3. Bảng tổng hợp toàn bộ cửa sổ** (hoặc viết ma trận $X_{\\text{train}}, y_{\\text{train}}$).\n**4. Kết luận** ảnh hưởng của $W, S$.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.3 — Dạng 1, Bài 1): Sliding Window với Mean & Variance",
          problem: "Cho $X = [2, 4, 6, 8, 10, 12]$. Tạo các đoạn cửa sổ con và tính Mean, Variance với: (a) $W=3, S=1$; (b) $W=3, S=2$.",
          solutionSteps: [
            "Độ dài chuỗi $T = 6$. Công thức: $\\bar{x} = \\frac{1}{W}\\sum x_i$, $\\text{Var} = \\frac{1}{W}\\sum (x_i - \\bar{x})^2$.",
            "**(a) Trường hợp $W = 3, S = 1$** ($N = (6-3)/1 + 1 = 4$ cửa sổ):\n- Cửa sổ 1: $[2, 4, 6] \\Rightarrow \\bar{x} = 4$, $\\text{Var} = \\frac{(2-4)^2+(4-4)^2+(6-4)^2}{3} = \\frac{8}{3} \\approx 2.67$.\n- Cửa sổ 2: $[4, 6, 8] \\Rightarrow \\bar{x} = 6$, $\\text{Var} = \\frac{8}{3} \\approx 2.67$.\n- Cửa sổ 3: $[6, 8, 10] \\Rightarrow \\bar{x} = 8$, $\\text{Var} = \\frac{8}{3} \\approx 2.67$.\n- Cửa sổ 4: $[8, 10, 12] \\Rightarrow \\bar{x} = 10$, $\\text{Var} = \\frac{8}{3} \\approx 2.67$.",
            "**(b) Trường hợp $W = 3, S = 2$** ($N = \\lfloor (6-3)/2 \\rfloor + 1 = 2$ cửa sổ đủ 3 phần tử, bỏ phần thiếu ở cuối):\n- Cửa sổ 1: $[2, 4, 6] \\Rightarrow \\bar{x} = 4$, $\\text{Var} = 2.67$.\n- Cửa sổ 2: $[6, 8, 10] \\Rightarrow \\bar{x} = 8$, $\\text{Var} = 2.67$."
          ],
          finalAnswer:
            "(a) 4 cửa sổ với Mean $= [4, 6, 8, 10]$, Var đều $= 8/3 \\approx 2.67$. (b) 2 cửa sổ $[2,4,6]$ và $[6,8,10]$ với Mean $= [4, 8]$, Var $= 2.67$."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.3 — Dạng 1, Bài 2): Trích xuất Max, Min, Range",
          problem: "Cho chuỗi biên độ rung động $Y = [1, 5, 2, 8, 9, 4]$. Với $W = 4, S = 1$, trích xuất Max, Min và Range cho mỗi cửa sổ.",
          solutionSteps: [
            "Số cửa sổ: $N = 6 - 4 + 1 = 3$. Công thức $\\text{Range} = \\text{Max} - \\text{Min}$.",
            "- Cửa sổ 1: $[1, 5, 2, 8] \\Rightarrow \\text{Max} = 8,\\; \\text{Min} = 1,\\; \\text{Range} = 7$.",
            "- Cửa sổ 2: $[5, 2, 8, 9] \\Rightarrow \\text{Max} = 9,\\; \\text{Min} = 2,\\; \\text{Range} = 7$.",
            "- Cửa sổ 3: $[2, 8, 9, 4] \\Rightarrow \\text{Max} = 9,\\; \\text{Min} = 2,\\; \\text{Range} = 7$."
          ],
          finalAnswer: "3 cửa sổ có (Max, Min, Range) lần lượt là $(8, 1, 7)$, $(9, 2, 7)$ và $(9, 2, 7)$."
        },
        {
          title: "Ví dụ 3 (Đề cương Ch.5 — Dạng 2, Bài 3): Tạo tập Train dự báo 1 bước",
          problem: "Cho chuỗi nhiệt độ `temps = [30, 31, 29, 32, 33, 34]`. Tạo tập dữ liệu huấn luyện $(X_{\\text{train}}, y_{\\text{train}})$ dự báo 1 bước với `window_size = 3`.",
          solutionSteps: [
            "Số mẫu huấn luyện tạo được: $T - W = 6 - 3 = 3$ mẫu.",
            "- Mẫu 1: $X_1 = [30, 31, 29] \\longrightarrow y_1 = 32$.",
            "- Mẫu 2: $X_2 = [31, 29, 32] \\longrightarrow y_2 = 33$.",
            "- Mẫu 3: $X_3 = [29, 32, 33] \\longrightarrow y_3 = 34$."
          ],
          finalAnswer:
            "$X_{\\text{train}} = [[30, 31, 29],\\; [31, 29, 32],\\; [29, 32, 33]]$ (kích thước $3 \\times 3$), $y_{\\text{train}} = [32, 33, 34]^\\top$."
        }
      ],
      mnemonics: [
        "Cửa sổ trích đặc trưng: $N = \\lfloor(T-W)/S\\rfloor + 1$; Cửa sổ Supervised dự báo 1 bước ($S=1$): cần thêm 1 ô cho nhãn $y$ nên chỉ có $T - W$ mẫu!"
      ],
      commonTraps: [
        "Cố lấy thêm cửa sổ thiếu phần tử ở cuối chuỗi (ví dụ $[10, 12]$ khi $W=3, S=2$).",
        "Trong bài tạo tập Supervised dự báo 1 bước, lấy nhầm mẫu cuối `[32, 33, 34]` dù không có nhãn $y$ phía sau."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 5 ===================== */
    {
      id: "ex5",
      tag: "Dạng 5",
      difficulty: "Trọng tâm thi",
      title: "Chứng minh tính dừng, Sai phân bậc 1 & Tính Tự hiệp phương sai $\\gamma(k)$, ACF $\\rho(k)$",
      relatedChapter: "Chương 3",
      recognition:
        "Đề cho một phương trình quá trình ngẫu nhiên (xu hướng tuyến tính $x_t = \\beta_0 + \\beta_1 t + \\varepsilon_t$, Random Walk $x_t = x_{t-1} + \\varepsilon_t$, hoặc MA(1)/MA(2)) yêu cầu chứng minh dừng/không dừng, chứng minh sai phân bậc 1 dừng, hoặc tính $\\gamma(0), \\gamma(k), \\rho(k)$.",
      coreFormulas: [
        {
          name: "3 điều kiện dừng yếu",
          latex: "E[x_t] = \\mu, \\qquad \\text{Var}(x_t) = \\sigma^2 < \\infty, \\qquad \\text{Cov}(x_t, x_{t-k}) = \\gamma(k)",
          note: "Chỉ cần **1 trong 3 điều kiện phụ thuộc $t$** là kết luận ngay chuỗi KHÔNG dừng!"
        },
        {
          name: "Sai phân bậc 1",
          latex: "\\nabla x_t = x_t - x_{t-1} = (1 - B)x_t",
          note: "Khử được xu hướng tuyến tính và Random Walk."
        },
        {
          name: "Tự hiệp phương sai & Tự tương quan (ACF)",
          latex: "\\gamma(k) = \\text{Cov}(x_t, x_{t-k}), \\qquad \\rho(k) = \\frac{\\gamma(k)}{\\gamma(0)}",
          note: "Luôn nhớ: với nhiễu trắng $\\{\\varepsilon_t\\}$ thì $E[\\varepsilon_t] = 0$, $\\text{Var}(\\varepsilon_t) = \\sigma^2$, $\\text{Cov}(\\varepsilon_t, \\varepsilon_s) = 0$ khi $t \\ne s$."
        }
      ],
      steps: [
        {
          step: "Bước 1: Nêu rõ giả thiết nhiễu trắng",
          detail: "Viết rõ $E[\\varepsilon_t] = 0$, $\\text{Var}(\\varepsilon_t) = \\sigma^2$, $\\text{Cov}(\\varepsilon_t, \\varepsilon_s) = 0\\;(t \\ne s)$."
        },
        {
          step: "Bước 2: Tính lần lượt $E[x_t]$, $\\text{Var}(x_t)$ và $\\text{Cov}(x_t, x_{t-k})$",
          detail: "Với Random Walk, triển khai đệ quy $x_t = x_0 + \\sum_{i=1}^{t} \\varepsilon_i$ trước khi tính phương sai."
        },
        {
          step: "Bước 3: Đối chiếu 3 điều kiện dừng yếu và tính $\\rho(k) = \\gamma(k)/\\gamma(0)$",
          detail: "Nếu đề yêu cầu kiểm tra sau sai phân, lập $\\nabla x_t = x_t - x_{t-1}$ rồi lặp lại Bước 2 cho $\\nabla x_t$."
        }
      ],
      presentationTemplate:
        "**Giả thiết:** $\\varepsilon_t$ là nhiễu trắng ($E[\\varepsilon_t]=0, \\text{Var}(\\varepsilon_t)=\\sigma^2$).\n**Bước 1:** Tính $E[x_t]$.\n**Bước 2:** Tính $\\text{Var}(x_t) = \\gamma(0)$.\n**Bước 3:** Tính $\\gamma(k) = \\text{Cov}(x_t, x_{t-k})$ và $\\rho(k) = \\gamma(k)/\\gamma(0)$.\n**Kết luận:** Dừng / Không dừng (kèm xét trường hợp đặc biệt nếu có tham số).",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.3 — Dạng 2, Bài 1): Quá trình có xu hướng tuyến tính",
          problem: "Với $x_t = \\beta_0 + \\beta_1 t + \\varepsilon_t$ ($\\varepsilon_t$ là nhiễu trắng phương sai $\\sigma^2$), chứng minh quá trình có dừng hay không.",
          solutionSteps: [
            "**Bước 1 — Kỳ vọng**: $E[x_t] = E[\\beta_0 + \\beta_1 t + \\varepsilon_t] = \\beta_0 + \\beta_1 t$. Khi $\\beta_1 \\ne 0$, kỳ vọng **phụ thuộc vào thời gian $t$**.",
            "**Bước 2 — Phương sai**: $\\text{Var}(x_t) = \\text{Var}(\\varepsilon_t) = \\sigma^2$ (hằng số).",
            "**Bước 3 — Kết luận**: Vì vi phạm điều kiện 1 của chuỗi dừng yếu ($E[x_t]$ không hằng số) khi $\\beta_1 \\ne 0$, quá trình **không dừng**. (Trường hợp đặc biệt $\\beta_1 = 0$ thì $x_t = \\beta_0 + \\varepsilon_t$ là chuỗi dừng)."
          ],
          finalAnswer: "Quá trình **không dừng** khi $\\beta_1 \\ne 0$ (chỉ dừng trong trường hợp đặc biệt $\\beta_1 = 0$)."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.3 — Dạng 2, Bài 2): Tính $\\gamma(0)$ và $\\rho(k)$ cho MA(1)",
          problem: "Cho $x_t = \\varepsilon_t - 0.5\\varepsilon_{t-1}$ với $\\text{Var}(\\varepsilon_t) = \\sigma^2$. Tính $\\gamma(0)$ và $\\rho(k)$ tại $k = 1, 2, 3$.",
          solutionSteps: [
            "Đây là mô hình MA(1) dạng $x_t = \\varepsilon_t + \\theta\\varepsilon_{t-1}$ với $\\theta = -0.5$.",
            "**Phương sai ($k=0$)**: $\\gamma(0) = \\text{Var}(x_t) = (1 + \\theta^2)\\sigma^2 = (1 + (-0.5)^2)\\sigma^2 = 1.25\\sigma^2$.",
            "**Tự hiệp phương sai ($k=1$)**: $\\gamma(1) = \\text{Cov}(\\varepsilon_t - 0.5\\varepsilon_{t-1},\\; \\varepsilon_{t-1} - 0.5\\varepsilon_{t-2}) = -0.5\\text{Var}(\\varepsilon_{t-1}) = -0.5\\sigma^2$.",
            "**Với $k > 1$**: không còn thành phần $\\varepsilon$ chung nên $\\gamma(2) = \\gamma(3) = 0$.",
            "**ACF**: $\\rho(1) = \\frac{\\gamma(1)}{\\gamma(0)} = \\frac{-0.5\\sigma^2}{1.25\\sigma^2} = -0.4$; $\\rho(2) = 0$; $\\rho(3) = 0$."
          ],
          finalAnswer: "$\\gamma(0) = 1.25\\sigma^2$; $\\rho(1) = -0.4$; $\\rho(2) = 0$; $\\rho(3) = 0$ (ACF cắt cụt sau lag 1)."
        },
        {
          title: "Ví dụ 3 (Đề cương Ch.3 — Dạng 2, Bài 3): Random Walk không dừng nhưng sai phân bậc 1 dừng",
          problem: "Cho quá trình bước đi ngẫu nhiên (Random Walk) $x_t = x_{t-1} + \\varepsilon_t$. Chứng minh chuỗi không dừng nhưng sai phân bậc 1 $\\nabla x_t$ là chuỗi dừng.",
          solutionSteps: [
            "**Chứng minh $x_t$ không dừng**: Triển khai lặp từ $x_0$ (hằng số): $x_t = x_0 + \\sum_{i=1}^{t} \\varepsilon_i$.\n- Kỳ vọng: $E[x_t] = x_0$ (không đổi).\n- Phương sai: $\\text{Var}(x_t) = \\text{Var}\\left(\\sum_{i=1}^{t} \\varepsilon_i\\right) = t\\sigma^2$, **phụ thuộc vào thời gian $t$** → $x_t$ **không dừng**.",
            "**Chứng minh $\\nabla x_t$ dừng**: Lấy sai phân bậc 1: $\\nabla x_t = x_t - x_{t-1} = \\varepsilon_t$.\nVì $\\varepsilon_t$ là nhiễu trắng có $E[\\nabla x_t] = 0$, $\\text{Var}(\\nabla x_t) = \\sigma^2$ và $\\text{Cov}(\\nabla x_t, \\nabla x_{t-k}) = 0\\;(k \\ne 0)$ đều không phụ thuộc $t$, nên $\\nabla x_t$ là **chuỗi dừng**."
          ],
          finalAnswer: "$x_t$ không dừng vì $\\text{Var}(x_t) = t\\sigma^2$ tăng theo $t$; $\\nabla x_t = \\varepsilon_t$ là chuỗi dừng."
        }
      ],
      mnemonics: [
        "Kiểm tra dừng = kiểm tra **3 bất biến theo $t$**: Trung bình (Mean) – Phương sai (Var) – Hiệp phương sai (Cov chỉ theo lag $k$).",
        "Random Walk: **Mean ổn nhưng Var nổ** ($t\\sigma^2$) → lấy sai phân bậc 1 lập tức về Nhiễu trắng!"
      ],
      commonTraps: [
        "Thấy $E[x_t] = x_0$ không phụ thuộc $t$ ở Random Walk liền vội kết luận dừng mà quên tính $\\text{Var}(x_t) = t\\sigma^2$.",
        "Nhầm dấu $\\theta$ khi tính $\\gamma(1) = \\theta\\sigma^2$ của $x_t = \\varepsilon_t - 0.5\\varepsilon_{t-1}$ (phải mang dấu âm $-0.5$)."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 6 ===================== */
    {
      id: "ex6",
      tag: "Dạng 6",
      difficulty: "Trọng tâm thi",
      title: "Kiểm tra dừng AR(p), Khả nghịch MA(q) & Nhận diện bậc ARIMA(p,d,q)",
      relatedChapter: "Chương 4",
      recognition:
        "Đề cho phương trình AR(1)/AR(2) hỏi có dừng không; cho MA(1)/MA(2) hỏi có dừng và có khả nghịch không; hoặc mô tả tính dừng sau sai phân bậc $d$ kèm dáng điệu cắt cụt/giảm dần của ACF và PACF để xác định $(p, d, q)$.",
      coreFormulas: [
        {
          name: "Đa thức đặc trưng AR(p) & Điều kiện dừng",
          latex: "\\phi(B) = 1 - \\phi_1 B - \\phi_2 B^2 - \\dots - \\phi_p B^p = 0 \\implies |B_i| > 1 \\; \\forall i",
          note: "Với AR(2), điều kiện tương đương nhanh: $\\phi_1 + \\phi_2 < 1$, $\\phi_2 - \\phi_1 < 1$, $|\\phi_2| < 1$."
        },
        {
          name: "Đa thức đặc trưng MA(q) & Điều kiện khả nghịch",
          latex: "\\theta(B) = 1 + \\theta_1 B + \\dots + \\theta_q B^q = 0 \\implies |B_j| > 1 \\; \\forall j",
          note: "Với MA(1): luôn dừng với mọi $\\theta_1$; khả nghịch khi và chỉ khi $|\\theta_1| < 1$."
        }
      ],
      steps: [
        {
          step: "Bước 1: Đưa phương trình về dạng toán tử dịch ngược $B$",
          detail: "Chuyển toàn bộ các số hạng chứa $y_{t-k}$ sang vế trái để đọc đúng dấu của $\\phi(B) = 1 - \\phi_1 B - \\phi_2 B^2 - \\dots$"
        },
        {
          step: "Bước 2: Giải phương trình đặc trưng & so sánh mô-đun nghiệm với $1$",
          detail: "Nếu nghiệm phức $B = a + ib$ thì $|B| = \\sqrt{a^2 + b^2}$. Mọi nghiệm phải thỏa $|B| > 1$ (nằm **ngoài** vòng tròn đơn vị). Với AR(2), kiểm chứng chéo thêm bằng 3 bất đẳng thức tam giác dừng!"
        },
        {
          step: "Bước 3: Nhận diện $(p, d, q)$ từ sai phân & ACF/PACF",
          detail: "Số lần sai phân để dừng cho ra $d$. Trên chuỗi đã dừng: PACF cắt cụt sau lag $p$ + ACF giảm dần $\\Rightarrow \\text{AR}(p)$; ACF cắt cụt sau lag $q$ + PACF giảm dần $\\Rightarrow \\text{MA}(q)$; cả hai đều giảm dần $\\Rightarrow \\text{ARMA}(p,q)$."
        }
      ],
      presentationTemplate:
        "**1. Xác định hệ số** $\\phi_i$ (hoặc $\\theta_j$).\n**2. Lập phương trình đặc trưng** $\\phi(B) = 0$ (hoặc $\\theta(B) = 0$) và giải tìm nghiệm $B_i$.\n**3. So sánh $|B_i|$ với $1$** (và kiểm chứng nhanh bằng điều kiện AR(2) nếu có).\n**4. Kết luận** rõ ràng Dừng / Không dừng / Khả nghịch / Bậc $\\text{ARIMA}(p,d,q)$.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.4 — Dạng 1, Bài 1): Kiểm tra tính dừng của AR(2)",
          problem: "Cho AR(2): $y_t = \\delta + 0.5 y_{t-1} + 0.3 y_{t-2} + \\varepsilon_t$. Thiết lập phương trình đặc trưng và kiểm tra tính dừng.",
          solutionSteps: [
            "Hệ số mô hình: $\\phi_1 = 0.5$, $\\phi_2 = 0.3$.",
            "**Phương trình đặc trưng**: $1 - 0.5 B - 0.3 B^2 = 0 \\iff 0.3 B^2 + 0.5 B - 1 = 0$.",
            "**Giải nghiệm**: $B = \\frac{-0.5 \\pm \\sqrt{0.5^2 + 4(0.3)(1)}}{2(0.3)} = \\frac{-0.5 \\pm \\sqrt{1.45}}{0.6} \\Rightarrow B_1 \\approx 1.17$, $B_2 \\approx -2.84$.",
            "**Kiểm tra vòng tròn đơn vị**: $|B_1| = 1.17 > 1$ và $|B_2| = 2.84 > 1$ (cả hai nghiệm nằm ngoài vòng tròn đơn vị) → mô hình **dừng**.",
            "**Kiểm tra nhanh bằng điều kiện AR(2)**: $\\phi_1 + \\phi_2 = 0.8 < 1$ (đúng); $\\phi_2 - \\phi_1 = -0.2 < 1$ (đúng); $|\\phi_2| = 0.3 < 1$ (đúng) → khớp kết luận!"
          ],
          finalAnswer: "Mô hình AR(2) đã cho là **dừng** vì cả hai nghiệm $B_1 \\approx 1.17$ và $B_2 \\approx -2.84$ đều có $|B| > 1$."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.4 — Dạng 1, Bài 2): Kiểm tra dừng & khả nghịch của MA(1)",
          problem: "Cho MA(1): $y_t = \\mu + \\varepsilon_t + 1.5 \\varepsilon_{t-1}$. Mô hình có dừng không? Có khả nghịch không?",
          solutionSteps: [
            "**1. Tính dừng**: MA(q) là tổ hợp tuyến tính hữu hạn của các nhiễu trắng nên **luôn dừng** với mọi giá trị $\\theta$. Vậy mô hình này **dừng**.",
            "**2. Tính khả nghịch**: Phương trình đặc trưng $\\theta(B) = 1 + 1.5 B = 0 \\Rightarrow B = -\\frac{1}{1.5} \\approx -0.667$.",
            "Vì $|B| = 0.667 < 1$ (nghiệm nằm **trong** vòng tròn đơn vị, tương đương $|\\theta| = 1.5 > 1$) nên mô hình **không khả nghịch**."
          ],
          finalAnswer: "Mô hình **dừng** nhưng **không khả nghịch** (do $|\\theta| = 1.5 > 1$, nghiệm $B \\approx -0.667$ nằm trong vòng tròn đơn vị)."
        },
        {
          title: "Ví dụ 3 (Đề cương Ch.4 — Dạng 1, Bài 3): Xác định bậc ARIMA$(p, d, q)$",
          problem: "Xác định bậc $(p, d, q)$ của ARIMA biết: chuỗi gốc không dừng, sai phân bậc 1 dừng, PACF của chuỗi sai phân cắt cụt sau lag 2, ACF giảm dần theo hàm mũ.",
          solutionSteps: [
            "**Bước 1 (Xác định $d$)**: Chuỗi gốc không dừng, sau sai phân bậc 1 thì dừng $\\Rightarrow d = 1$.",
            "**Bước 2 (Xác định $p, q$)**: Trên chuỗi đã dừng, PACF cắt cụt sau lag 2 và ACF giảm dần hàm mũ là dấu hiệu kinh điển của $\\text{AR}(2) \\Rightarrow p = 2, q = 0$."
          ],
          finalAnswer: "Mô hình phù hợp là $\\text{ARIMA}(2, 1, 0)$."
        }
      ],
      mnemonics: [
        "**AR** nhìn **P**ACF (**A-P**: AR → PACF cắt cụt ở $p$); **MA** nhìn **A**CF (**M-A**: MA → ACF cắt cụt ở $q$).",
        "Đa thức đặc trưng theo $B$: nghiệm phải **vượt ra NGOÀI** vòng tròn đơn vị ($|B| > 1$) mới an toàn (dừng/khả nghịch)!"
      ],
      commonTraps: [
        "Viết sai dấu phương trình đặc trưng AR(2): $y_t = 0.5y_{t-1} + 0.3y_{t-2} + \\varepsilon_t$ phải chuyển vế thành $1 - 0.5B - 0.3B^2 = 0$, tuyệt đối không viết $1 + 0.5B + 0.3B^2 = 0$.",
        "Nhầm giữa điều kiện dừng của MA (luôn dừng!) và điều kiện khả nghịch của MA ($|\\theta|<1$)."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 7 ===================== */
    {
      id: "ex7",
      tag: "Dạng 7",
      difficulty: "Trọng tâm thi",
      title: "Ước lượng tham số Yule-Walker & Dự báo tay AR / MA / ARMA / ARIMA",
      relatedChapter: "Chương 4",
      recognition:
        "Đề cho các hệ số tự tương quan mẫu $r_1, r_2$ và phương sai $\\gamma(0)$ (hoặc $S^2$) yêu cầu ước lượng $\\hat{\\phi}_1, \\hat{\\phi}_2, \\hat{\\sigma}^2$ bằng hệ Yule-Walker; hoặc cho sẵn phương trình AR/MA/ARMA/ARIMA cùng giá trị khởi tạo & nhiễu $\\varepsilon_t$ yêu cầu tính tay các giá trị $y_t$ hoặc dự báo kỳ vọng $\\hat{y}_{t+1}$.",
      coreFormulas: [
        {
          name: "Yule-Walker cho AR(1)",
          latex: "\\hat{\\phi}_1 = r_1, \\qquad \\hat{\\sigma}^2 = \\gamma(0)(1 - \\hat{\\phi}_1^2)",
          note: "Từ phương trình $\\rho(1) = \\phi_1$ và $\\gamma(0) = \\frac{\\sigma^2}{1 - \\phi_1^2}$."
        },
        {
          name: "Hệ Yule-Walker cho AR(2)",
          latex: "\\begin{cases} \\rho_1 = \\phi_1 + \\phi_2 \\rho_1 \\\\ \\rho_2 = \\phi_1 \\rho_1 + \\phi_2 \\end{cases} \\implies \\hat{\\phi}_1 = \\frac{r_1(1 - r_2)}{1 - r_1^2}, \\quad \\hat{\\phi}_2 = \\frac{r_2 - r_1^2}{1 - r_1^2}",
          note: "Phương sai nhiễu trắng AR(2): $\\hat{\\sigma}^2 = (1 - \\hat{\\phi}_1 r_1 - \\hat{\\phi}_2 r_2)\\gamma(0)$."
        },
        {
          name: "Dự báo kỳ vọng 1 bước & Đổi ngược sai phân",
          latex: "\\hat{y}_{t+1} = E[y_{t+1} \\mid \\mathcal{F}_t] \\;\\;(\\text{thay } E[\\varepsilon_{t+1}] = 0), \\qquad y_t = y_{t-1} + \\nabla y_t",
          note: "Nhiễu tương lai chưa quan sát có kỳ vọng bằng $0$; nhiễu quá khứ đã biết giữ nguyên giá trị."
        }
      ],
      steps: [
        {
          step: "Bước 1: Thiết lập hệ phương trình Yule-Walker theo bậc $p$",
          detail: "Thay các giá trị mẫu $r_1, r_2$ vào hệ 2 ẩn $(\\phi_1, \\phi_2)$ và giải bằng phương pháp thế hoặc công thức đóng."
        },
        {
          step: "Bước 2: Kiểm tra chéo nghiệm",
          detail: "Thay ngược $\\hat{\\phi}_1, \\hat{\\phi}_2$ vào hệ Yule-Walker ban đầu và kiểm tra xem mô hình ước lượng có thỏa điều kiện dừng không."
        },
        {
          step: "Bước 3: Tính dự báo tay từng bước (nếu là bài dự báo)",
          detail: "Với ARIMA$(p,1,q)$, tính sai phân $\\nabla y_t$ trước rồi cộng dồn $y_t = y_{t-1} + \\nabla y_t$ để quay về thang đo gốc."
        }
      ],
      presentationTemplate:
        "**1. Viết hệ Yule-Walker** (hoặc phương trình mô hình).\n**2. Thay số & giải từng bước** tìm $\\hat{\\phi}_1, \\hat{\\phi}_2, \\hat{\\sigma}^2$ (hoặc $y_2, y_3, \\dots$).\n**3. Kết luận** bộ tham số ước lượng / giá trị dự báo cuối cùng.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.4 — Dạng 2, Bài 1): Ước lượng Yule-Walker cho AR(1)",
          problem: "Một chuỗi AR(1) có $r_1 = 0.6$ và $\\gamma(0) = 4$. Hãy ước lượng $\\hat{\\phi}_1$ và phương sai nhiễu trắng $\\hat{\\sigma}^2$.",
          solutionSteps: [
            "Phương trình Yule-Walker của AR(1): $\\rho(1) = \\phi_1 \\Rightarrow \\hat{\\phi}_1 = r_1 = 0.6$.",
            "Phương sai chuỗi AR(1): $\\gamma(0) = \\frac{\\sigma^2}{1 - \\phi_1^2} \\Rightarrow \\hat{\\sigma}^2 = \\gamma(0)(1 - \\hat{\\phi}_1^2)$.",
            "Thay số: $\\hat{\\sigma}^2 = 4(1 - 0.6^2) = 4(1 - 0.36) = 4 \\times 0.64 = 2.56$."
          ],
          finalAnswer: "$\\hat{\\phi}_1 = 0.6$ và $\\hat{\\sigma}^2 = 2.56$."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.4 — Dạng 2, Bài 2): Giải hệ Yule-Walker cho AR(2)",
          problem: "Một quá trình AR(2) có $r_1 = 0.5$ và $r_2 = 0.2$. Giải hệ phương trình Yule-Walker để tìm $\\hat{\\phi}_1, \\hat{\\phi}_2$.",
          solutionSteps: [
            "Hệ phương trình Yule-Walker: $\\begin{cases} \\rho_1 = \\phi_1 + \\phi_2 \\rho_1 \\\\ \\rho_2 = \\phi_1 \\rho_1 + \\phi_2 \\end{cases}$.",
            "Thay $r_1 = 0.5, r_2 = 0.2$: $\\begin{cases} 0.5 = \\phi_1 + 0.5\\phi_2 \\\\ 0.2 = 0.5\\phi_1 + \\phi_2 \\end{cases}$.",
            "Từ phương trình (1): $\\phi_1 = 0.5 - 0.5\\phi_2$. Thế vào phương trình (2):\n$0.2 = 0.5(0.5 - 0.5\\phi_2) + \\phi_2 = 0.25 - 0.25\\phi_2 + \\phi_2 = 0.25 + 0.75\\phi_2$.",
            "Suy ra: $\\hat{\\phi}_2 = \\frac{0.2 - 0.25}{0.75} = \\frac{-0.05}{0.75} = -\\frac{1}{15} \\approx -0.0667$.",
            "Thay lại tìm $\\hat{\\phi}_1$: $\\hat{\\phi}_1 = 0.5 - 0.5(-0.0667) = 0.5333$ (chính xác $8/15$)."
          ],
          finalAnswer: "$\\hat{\\phi}_1 \\approx 0.5333$, $\\hat{\\phi}_2 \\approx -0.0667$."
        },
        {
          title: "Ví dụ 3 (Mở rộng tính dự báo tay): Tính giá trị & dự báo AR(1) và ARIMA(1,1,0)",
          problem:
            "(a) Cho AR(1): $y_t = 0.6 y_{t-1} + \\varepsilon_t$, biết $y_1 = 10, \\varepsilon_2 = 1, \\varepsilon_3 = -0.5$. Tính $y_2, y_3$ và dự báo kỳ vọng $\\hat{y}_4$.\n(b) Cho ARIMA(1,1,0): $\\nabla y_t = 0.5\\nabla y_{t-1} + \\varepsilon_t$, biết $y_1 = 10, y_2 = 12, \\varepsilon_3 = 1$. Tính $\\nabla y_2, \\nabla y_3, y_3$.",
          solutionSteps: [
            "**(a) AR(1)**:\n- $y_2 = 0.6(10) + 1 = 7.0$.\n- $y_3 = 0.6(7.0) + (-0.5) = 4.2 - 0.5 = 3.7$.\n- Dự báo kỳ vọng tại $t=4$ (dùng $E[\\varepsilon_4] = 0$): $\\hat{y}_4 = 0.6(3.7) + 0 = 2.22$.",
            "**(b) ARIMA(1,1,0)**:\n- $\\nabla y_2 = y_2 - y_1 = 12 - 10 = 2$.\n- $\\nabla y_3 = 0.5\\nabla y_2 + \\varepsilon_3 = 0.5(2) + 1 = 2$.\n- Đổi ngược sai phân: $y_3 = y_2 + \\nabla y_3 = 12 + 2 = 14$."
          ],
          finalAnswer: "(a) $y_2 = 7.0$, $y_3 = 3.7$, $\\hat{y}_4 = 2.22$. (b) $\\nabla y_2 = 2$, $\\nabla y_3 = 2$, $y_3 = 14$."
        }
      ],
      mnemonics: [
        "Yule-Walker AR(2): mẫu số chung luôn là $1 - r_1^2$; tử số $\\hat{\\phi}_1$ là $r_1(1-r_2)$, tử số $\\hat{\\phi}_2$ là $r_2 - r_1^2$ (chú ý $\\hat{\\phi}_2$ chính là PACF $\\phi_{22}$!)."
      ],
      commonTraps: [
        "Quên cộng ngược $y_{t-1}$ khi hoàn nguyên từ $\\nabla y_t$ trong ARIMA.",
        "Thay nhầm $\\sigma^2 = \\gamma(0)/(1-\\phi_1^2)$ (chia thay vì nhân!) — phải nhớ phương sai chuỗi $\\gamma(0)$ luôn **lớn hơn** phương sai nhiễu $\\sigma^2$ nên $\\sigma^2 = \\gamma(0)(1-\\phi_1^2) < \\gamma(0)$."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 8 ===================== */
    {
      id: "ex8",
      tag: "Dạng 8",
      difficulty: "Trọng tâm thi",
      title: "Tính khoảng cách Dynamic Time Warping (DTW) bằng Quy hoạch động",
      relatedChapter: "Chương 5",
      recognition:
        "Đề cho hai chuỗi thời gian ngắn $A, B$ (có thể cùng độ dài hoặc khác độ dài) và yêu cầu lập ma trận chi phí cục bộ $d(i,j)$, ma trận chi phí tích lũy $D(i,j)$ và tìm khoảng cách $\\text{DTW}(A, B)$.",
      coreFormulas: [
        {
          name: "Khoảng cách cục bộ",
          latex: "d(A_i, B_j) = |A_i - B_j|",
          note: "Hoặc dùng $(A_i - B_j)^2$ nếu đề chỉ định bình phương."
        },
        {
          name: "Công thức Quy hoạch động DTW",
          latex: "D(i, j) = d(A_i, B_j) + \\min\\big(D(i-1, j),\\; D(i, j-1),\\; D(i-1, j-1)\\big)",
          note: "Biên: $D(1,1) = d(A_1, B_1)$; hàng 1: $D(1,j) = d(A_1,B_j) + D(1,j-1)$; cột 1: $D(i,1) = d(A_i,B_1) + D(i-1,1)$. Đáp số: $\\text{DTW}(A,B) = D(n,m)$."
        }
      ],
      steps: [
        {
          step: "Bước 1: Lập ma trận chi phí cục bộ $d(A_i, B_j)$",
          detail: "Hàng tương ứng các phần tử chuỗi thứ nhất ($i = 1..n$), cột tương ứng các phần tử chuỗi thứ hai ($j = 1..m$)."
        },
        {
          step: "Bước 2: Điền hàng đầu và cột đầu của ma trận tích lũy $D$",
          detail: "Ô $(1,1)$ bằng $d(A_1,B_1)$; cộng dồn sang phải cho hàng 1 và cộng dồn xuống dưới cho cột 1."
        },
        {
          step: "Bước 3: Điền các ô bên trong theo công thức $\\min$ của 3 ô lân cận",
          detail: "Với mỗi ô $(i,j)$, lấy giá trị nhỏ nhất trong 3 ô: **trên** $(i-1,j)$, **trái** $(i,j-1)$, **chéo trên-trái** $(i-1,j-1)$, rồi cộng $d(A_i,B_j)$."
        },
        {
          step: "Bước 4: Đọc kết quả ở góc dưới-phải $D(n, m)$",
          detail: "Ghi rõ 2–3 phép tính mẫu minh họa và kết luận $\\text{DTW}(A, B) = D(n, m)$."
        }
      ],
      presentationTemplate:
        "**1. Công thức quy hoạch động DTW.**\n**2. Bảng 1:** Ma trận chi phí cục bộ $d(A_i, B_j)$.\n**3. Bảng 2:** Ma trận chi phí tích lũy $D(i, j)$ kèm giải thích chi tiết các ô bên trong.\n**4. Kết luận:** $\\text{DTW}(A, B) = D(n, m)$.",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.5 — Dạng 1, Bài 1): Tính DTW cho $A=[1,3,4], B=[1,2,4]$",
          problem: "Cho hai chuỗi $A = [1, 3, 4]$ và $B = [1, 2, 4]$. Lập ma trận chi phí cục bộ, ma trận chi phí tích lũy và tính $\\text{DTW}(A, B)$.",
          solutionSteps: [
            "**Bước 1 — Ma trận chi phí cục bộ $d(A_i, B_j) = |A_i - B_j|$**:\n| $d(A_i, B_j)$ | $B_1=1$ | $B_2=2$ | $B_3=4$ |\n|---|---|---|---|\n| $A_1=1$ | 0 | 1 | 3 |\n| $A_2=3$ | 2 | 1 | 1 |\n| $A_3=4$ | 3 | 2 | 0 |",
            "**Bước 2 — Tính ma trận chi phí tích lũy $D(i, j)$**:\n- Hàng 1: $D(1,1)=0$, $D(1,2)=1+0=1$, $D(1,3)=3+1=4$.\n- Cột 1: $D(2,1)=2+0=2$, $D(3,1)=3+2=5$.\n- Các ô trong:\n  - $D(2,2) = 1 + \\min(1, 2, 0) = 1$\n  - $D(2,3) = 1 + \\min(4, 1, 1) = 2$\n  - $D(3,2) = 2 + \\min(1, 5, 2) = 3$\n  - $D(3,3) = 0 + \\min(2, 3, 1) = 1$",
            "**Bảng ma trận tích lũy $D(i,j)$**:\n| $D(i,j)$ | $B_1=1$ | $B_2=2$ | $B_3=4$ |\n|---|---|---|---|\n| $A_1=1$ | 0 | 1 | 4 |\n| $A_2=3$ | 2 | 1 | 2 |\n| $A_3=4$ | 5 | 3 | **1** |"
          ],
          finalAnswer: "$\\text{DTW}(A, B) = D(3, 3) = 1$ (đường đi tối ưu: $(1,1) \\to (2,2) \\to (3,3)$)."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.5 — Dạng 1, Bài 2): Tính DTW cho hai chuỗi khác độ dài",
          problem: "Tính khoảng cách DTW giữa $X = [2, 5]$ và $Y = [2, 4, 5]$. Vẽ bảng ma trận chi phí tích lũy $D(i,j)$ qua từng bước.",
          solutionSteps: [
            "**Ma trận cục bộ $d(X_i, Y_j)$**: Hàng $X_1=2$: $[0, 2, 3]$; Hàng $X_2=5$: $[3, 1, 0]$.",
            "**Ma trận tích lũy $D(i,j)$**:\n- $D(1,1) = 0$, $D(1,2) = 2 + 0 = 2$, $D(1,3) = 3 + 2 = 5$.\n- $D(2,1) = 3 + 0 = 3$.\n- $D(2,2) = 1 + \\min(D(1,2), D(2,1), D(1,1)) = 1 + \\min(2, 3, 0) = 1$.\n- $D(2,3) = 0 + \\min(D(1,3), D(2,2), D(1,2)) = 0 + \\min(5, 1, 2) = 1$.",
            "**Bảng $D(i,j)$**:\n| $D(i,j)$ | $Y_1=2$ | $Y_2=4$ | $Y_3=5$ |\n|---|---|---|---|\n| $X_1=2$ | 0 | 2 | 5 |\n| $X_2=5$ | 3 | 1 | **1** |"
          ],
          finalAnswer: "$\\text{DTW}(X, Y) = D(2, 3) = 1$ (điểm $X_2=5$ co giãn khớp với cả $Y_2=4$ và $Y_3=5$)."
        }
      ],
      mnemonics: [
        "Mỗi ô $D(i,j)$ = **chính nó** + **bé nhất trong 3 hướng (Trên, Trái, Chéo)**!",
        "Không bao giờ quên **cộng dồn** ở hàng 1 và cột 1 (đừng chép nguyên hàng 1/cột 1 của ma trận $d$ sang $D$!)."
      ],
      commonTraps: [
        "Quên cộng dồn biên (ví dụ ghi $D(1,3) = 3$ thay vì $3 + 1 = 4$).",
        "Chỉ lấy 2 hướng Trên/Trái mà quên hướng **Chéo trên-trái** $(i-1, j-1)$."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 9 ===================== */
    {
      id: "ex9",
      tag: "Dạng 9",
      difficulty: "Trọng tâm thi",
      title: "Tính chỉ số Đánh giá Dự báo (MAE, MSE, RMSE, MAPE) & Phân loại (Confusion Matrix, F1)",
      relatedChapter: "Chương 5",
      recognition:
        "Đề cho vector thực tế $y$ và dự báo $\\hat{y}$ (giá trị thực) yêu cầu tính MAE, MSE, RMSE, MAPE; hoặc cho nhãn nhị phân thực tế và dự đoán yêu cầu lập Confusion Matrix (TP, TN, FP, FN) và tính Accuracy, Precision, Recall, F1-score.",
      coreFormulas: [
        {
          name: "Chỉ số hồi quy dự báo (MAE, RMSE, MAPE)",
          latex: "\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i - \\hat{y}_i|, \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}, \\qquad \\text{MAPE} = \\frac{100\\%}{n}\\sum_{i=1}^{n}\\left|\\frac{y_i - \\hat{y}_i}{y_i}\\right|",
          note: "Lưu ý mẫu số của MAPE là giá trị **thực tế $y_i$** (không phải $\\hat{y}_i$!), và không dùng khi $y_i = 0$."
        },
        {
          name: "Chỉ số phân loại chuỗi thời gian",
          latex: "\\text{Acc} = \\frac{TP+TN}{TP+TN+FP+FN}, \\quad P = \\frac{TP}{TP+FP}, \\quad R = \\frac{TP}{TP+FN}, \\quad F_1 = \\frac{2PR}{P+R}",
          note: "Quy ước: $1$ = Positive (có sự cố/bất thường), $0$ = Negative (bình thường)."
        }
      ],
      steps: [
        {
          step: "Bước 1: Lập bảng tính trung gian theo từng mẫu $i = 1..n$",
          detail: "Với hồi quy: cột $y_i, \\hat{y}_i, e_i = y_i - \\hat{y}_i, |e_i|, e_i^2, |e_i/y_i|$. Với phân loại: cột Vị trí, Thực tế, Dự đoán, Loại (TP/TN/FP/FN)."
        },
        {
          step: "Bước 2: Cộng tổng và thay vào công thức từng chỉ số",
          detail: "Kiểm tra lại tổng $TP + TN + FP + FN$ phải đúng bằng tổng số mẫu $n$."
        },
        {
          step: "Bước 3: Kết luận và diễn giải ý nghĩa",
          detail: "Ví dụ: MAPE $= 11.17\\%$ nghĩa là sai số tương đối trung bình khoảng $11.17\\%$; $F_1 = 0.667$ cân bằng Precision và Recall."
        }
      ],
      presentationTemplate:
        "**1. Bảng sai số / phân loại từng vị trí.**\n**2. Viết công thức và thay số cho từng chỉ số** (MAE, RMSE, MAPE hoặc Acc, Precision, Recall, F1).\n**3. Kết luận & nhận xét hiệu suất mô hình.**",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.5 — Dạng 2, Bài 1): Tính MAE, RMSE, MAPE",
          problem: "Cho chuỗi giá trị thực tế $y = [10, 15, 20, 25]$ và dự báo $\\hat{y} = [12, 14, 18, 27]$. Tính MAE, RMSE và MAPE.",
          solutionSteps: [
            "**Lập bảng tính sai số $e_i = y_i - \\hat{y}_i$**:\n| $i$ | $y_i$ | $\\hat{y}_i$ | $e_i$ | $\\lvert e_i \\rvert$ | $e_i^2$ | $\\lvert e_i / y_i \\rvert$ |\n|---|---|---|---|---|---|---|\n| 1 | 10 | 12 | -2 | 2 | 4 | 0.2000 |\n| 2 | 15 | 14 | 1 | 1 | 1 | 0.0667 |\n| 3 | 20 | 18 | 2 | 2 | 4 | 0.1000 |\n| 4 | 25 | 27 | -2 | 2 | 4 | 0.0800 |",
            "**MAE**: $\\text{MAE} = \\frac{2 + 1 + 2 + 2}{4} = \\frac{7}{4} = 1.75$.",
            "**MSE & RMSE**: $\\text{MSE} = \\frac{4 + 1 + 4 + 4}{4} = 3.25 \\Rightarrow \\text{RMSE} = \\sqrt{3.25} \\approx 1.80$.",
            "**MAPE**: $\\text{MAPE} = \\frac{100\\%}{4}(0.2000 + 0.0667 + 0.1000 + 0.0800) = 25\\% \\times 0.4467 \\approx 11.17\\%$."
          ],
          finalAnswer: "$\\text{MAE} = 1.75$, $\\text{RMSE} \\approx 1.80$, $\\text{MAPE} \\approx 11.17\\%$."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.5 — Dạng 2, Bài 2): Confusion Matrix & Accuracy, Precision, Recall, F1",
          problem: "Một mô hình phát hiện sự cố (1 = có sự cố, 0 = bình thường) cho dự đoán $[1, 0, 1, 0, 1]$ trên nhãn thực tế $[1, 0, 0, 1, 1]$. Lập Confusion Matrix và tính Accuracy, Precision, Recall, F1-score.",
          solutionSteps: [
            "**So sánh từng vị trí**:\n- Vị trí 1: Thực tế 1, Dự đoán 1 → **TP**\n- Vị trí 2: Thực tế 0, Dự đoán 0 → **TN**\n- Vị trí 3: Thực tế 0, Dự đoán 1 → **FP**\n- Vị trí 4: Thực tế 1, Dự đoán 0 → **FN**\n- Vị trí 5: Thực tế 1, Dự đoán 1 → **TP**\nSuy ra: $TP = 2,\\; TN = 1,\\; FP = 1,\\; FN = 1$ (tổng $5$ mẫu).",
            "**Tính các chỉ số**:\n- $\\text{Accuracy} = \\frac{2 + 1}{5} = 0.60$ (60%).\n- $\\text{Precision} = \\frac{2}{2 + 1} \\approx 0.667$.\n- $\\text{Recall} = \\frac{2}{2 + 1} \\approx 0.667$.\n- $F_1 = \\frac{2 \\times 0.667 \\times 0.667}{0.667 + 0.667} = 0.667$."
          ],
          finalAnswer: "$TP=2, TN=1, FP=1, FN=1$; Accuracy $= 0.60$, Precision $= 0.667$, Recall $= 0.667$, $F_1 = 0.667$."
        }
      ],
      mnemonics: [
        "**P**recision mẫu số có **FP** (dự đoán dương); **R**ecall mẫu số có **FN** (thực tế dương).",
        "Luôn kiểm tra: $\\text{RMSE} \\ge \\text{MAE}$ (dấu bằng chỉ khi mọi $|e_i|$ bằng nhau)."
      ],
      commonTraps: [
        "Đọc nhầm cột Thực tế và Dự đoán làm đảo ngược $FP$ và $FN$ (khiến Precision và Recall bị tráo nhau!).",
        "Trong MAPE chia nhầm cho $\\hat{y}_i$ thay vì giá trị thực $y_i$, hoặc quên nhân $100\\%$."
      ],
      pythonTemplate: ""
    },

    /* ===================== DẠNG 10 ===================== */
    {
      id: "ex10",
      tag: "Dạng 10",
      difficulty: "Trung bình",
      title: "Tiền xử lý theo Tri thức miền (Daily Return, Log cho SARIMA, EWMA chống Lookahead)",
      relatedChapter: "Chương 6",
      recognition:
        "Đề cho chuỗi giá cổ phiếu yêu cầu tính lợi nhuận hàng ngày (Daily Return), hoặc đặt câu hỏi phân tích tình huống thực tế: tại sao SARIMA dự báo số ca cúm âm & cách xử lý; tại sao `MinMaxScaler` bị lỗi Lookahead và cách dùng EWMA thay thế.",
      coreFormulas: [
        {
          name: "Lợi nhuận hàng ngày (Daily Return & Log-Return)",
          latex: "r_t = \\frac{P_t - P_{t-1}}{P_{t-1}}, \\qquad r_t^{\\log} = \\ln\\left(\\frac{P_t}{P_{t-1}}\\right)",
          note: "Chuỗi giá $P_t$ dài $n$ ngày tạo ra $n - 1$ giá trị lợi nhuận (từ $t = 2$ đến $n$)."
        },
        {
          name: "Biến đổi Log đảm bảo dự báo không âm cho SARIMA",
          latex: "Z_t = \\log(Y_t + c)\\;(c > 0) \\quad \\xrightarrow{\\text{dự báo } \\hat{Z}_{t+h}} \\quad \\hat{Y}_{t+h} = \\exp(\\hat{Z}_{t+h}) - c",
          note: "Vì hàm mũ $\\exp(\\cdot) > 0$, dự báo hoàn nguyên tránh được giá trị âm phi thực tế."
        },
        {
          name: "Chuẩn hóa trực tuyến không Lookahead bằng EWMA",
          latex: "\\mu_t = \\lambda x_t + (1-\\lambda)\\mu_{t-1}, \\quad v_t = \\lambda(x_t - \\mu_t)^2 + (1-\\lambda)v_{t-1}, \\quad z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}}",
          note: "Tại thời điểm $t$, chỉ dùng $(\\mu_{t-1}, v_{t-1})$ đã biết từ quá khứ!"
        }
      ],
      steps: [
        {
          step: "Bước 1: Nêu rõ bản chất tri thức miền (Domain Context)",
          detail: "Tài chính: giá không dừng, giống Random Walk → dùng Return/Volatility. Y tế: số ca/tỷ lệ cúm luôn $\\ge 0$."
        },
        {
          step: "Bước 2: Viết công thức toán học và thay số chính xác",
          detail: "Với Daily Return, bắt đầu từ ngày thứ 2 ($r_2$), đổi sang phần trăm ($\\times 100\\%$) để dễ đọc."
        },
        {
          step: "Bước 3: Kết luận ý nghĩa chống rò rỉ / đảm bảo ràng buộc vật lý",
          detail: "Nhấn mạnh rõ: chuẩn hóa bằng thống kê tại $t-1$ đảm bảo hoàn toàn không nhìn trước tương lai."
        }
      ],
      presentationTemplate:
        "**1. Vấn đề thực tế của miền ứng dụng.**\n**2. Công thức toán học giải quyết.**\n**3. Thay số / Giải thích cơ chế hoạt động.**\n**4. Kết luận hiệu quả đạt được.**",
      workedExamples: [
        {
          title: "Ví dụ 1 (Đề cương Ch.6 — Bài 1): Tính Daily Return từ giá đóng cửa",
          problem: "Cho giá đóng cửa 4 ngày liên tiếp của một cổ phiếu $P = [100, 102, 101, 105]$. Tính chuỗi Lợi nhuận hàng ngày (Daily Return).",
          solutionSteps: [
            "Công thức lợi nhuận đơn giản: $r_t = \\frac{P_t - P_{t-1}}{P_{t-1}}$.",
            "- $r_2 = \\frac{102 - 100}{100} = 0.0200 = 2.00\\%$.",
            "- $r_3 = \\frac{101 - 102}{102} = \\frac{-1}{102} \\approx -0.0098 = -0.98\\%$.",
            "- $r_4 = \\frac{105 - 101}{101} = \\frac{4}{101} \\approx 0.0396 = 3.96\\%$."
          ],
          finalAnswer: "Chuỗi Daily Return: $r = [2.00\\%,\\; -0.98\\%,\\; 3.96\\%]$."
        },
        {
          title: "Ví dụ 2 (Đề cương Ch.6 — Bài 2 & 3): Khắc phục SARIMA dự báo âm & EWMA chống Lookahead",
          problem:
            "(a) Tại sao SARIMA dự báo số ca cúm âm? Nêu phép biến đổi khắc phục.\n(b) Vì sao `MinMaxScaler` truyền thống bị lỗi Lookahead trong tài chính? EWMA khắc phục thế nào?",
          solutionSteps: [
            "**(a) SARIMA dự báo âm**: SARIMA là mô hình tuyến tính trên toàn trục thực $(-\\infty, +\\infty)$ với nhiễu Gaussian nên không có ràng buộc $Y_t \\ge 0$. Khi chuỗi ở mức thấp hoặc nhiễu mạnh, dự báo có thể rơi xuống $< 0$. **Khắc phục**: Biến đổi $Z_t = \\log(Y_t + c)\\;(c > 0)$, dự báo $\\hat{Z}_{t+h}$ rồi hoàn nguyên $\\hat{Y}_{t+h} = \\exp(\\hat{Z}_{t+h}) - c$ (kèm Dynamic Harmonic Regression bằng chuỗi Fourier nếu cần).",
            "**(b) Lookahead của MinMaxScaler vs EWMA**: `MinMaxScaler` dùng $x_t^{\\text{scaled}} = \\frac{x_t - x_{\\min}^{\\text{all}}}{x_{\\max}^{\\text{all}} - x_{\\min}^{\\text{all}}}$ tính trên toàn bộ dữ liệu → đỉnh/đáy ở tương lai đã bị dùng để chuẩn hóa quá khứ (Lookahead Bias). **Khắc phục bằng EWMA**: cập nhật trung bình động $\\mu_t = \\lambda x_t + (1-\\lambda)\\mu_{t-1}$ và phương sai động $v_t = \\lambda(x_t - \\mu_t)^2 + (1-\\lambda)v_{t-1}$, sau đó chuẩn hóa tại $t$ bằng **thống kê tại $t-1$**: $z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}}$."
          ],
          finalAnswer: "Log transform chặn dự báo âm qua $\\exp(\\cdot)$; EWMA dùng $(\\mu_{t-1}, v_{t-1})$ triệt tiêu hoàn toàn Lookahead Bias."
        }
      ],
      mnemonics: [
        "Return chia cho **giá hôm qua** $P_{t-1}$, không chia cho $P_t$!",
        "EWMA chống Lookahead: chuẩn hóa $x_t$ phải lấy $\\mu_{t-1}, v_{t-1}$ (trễ 1 bước!)."
      ],
      commonTraps: [
        "Tính $r_3 = (101 - 102)/101$ (chia nhầm cho giá hiện tại thay vì giá hôm trước $102$).",
        "Quên trừ $c$ khi đổi ngược $\\hat{Y}_{t+h} = \\exp(\\hat{Z}_{t+h}) - c$."
      ],
      pythonTemplate: ""
    }
  ],

  /* ===================== CHEAT SHEET 1 TRANG ===================== */
  cheatSheet: {
    formulaGroups: [
      {
        groupTitle: "1. Tiền xử lý, Điền khuyết, Làm mịn & Biến đổi (Ch.2)",
        items: [
          {
            name: "Forward Fill / Backward Fill",
            latex: "\\hat{x}_t = x_{t-1} \\quad (\\text{FFill}), \\qquad \\hat{x}_t = x_{t+1} \\quad (\\text{BFill})",
            whenToUse: "Dữ liệu trạng thái rời rạc (0/1), cảm biến đổi chậm",
            quickTip: "BFill gây Lookahead trong dự báo!"
          },
          {
            name: "Nội suy tuyến tính (Linear Interpolation)",
            latex: "\\hat{x}_t = x_a + \\frac{t-a}{b-a}(x_b - x_a), \\quad a < t < b",
            whenToUse: "Thiếu rải rác, xu hướng thay đổi đều",
            quickTip: "Không dùng cho dữ liệu nhị phân 0/1"
          },
          {
            name: "SMA / CMA / WMA / EMA",
            latex: "\\text{SMA}_t = \\frac{1}{k}\\sum_{i=0}^{k-1} x_{t-i}, \\qquad \\text{EMA}_t = \\alpha x_t + (1-\\alpha)\\text{EMA}_{t-1}, \\quad \\alpha = \\frac{2}{n+1}",
            whenToUse: "Khử nhiễu & làm rõ xu hướng",
            quickTip: "EMA phản ứng nhanh hơn SMA; WMA ưu tiên điểm gần nhất"
          },
          {
            name: "Khử mùa vụ & Biến đổi Box-Cox",
            latex: "Y_t^{\\text{des}} = Y_t - S_t \\;\\text{hoặc}\\; \\frac{Y_t}{S_t} \\qquad|\\qquad Y_t^{(\\lambda)} = \\begin{cases} \\frac{Y_t^\\lambda - 1}{\\lambda}, & \\lambda \\ne 0 \\\\ \\ln(Y_t), & \\lambda = 0 \\end{cases}",
            whenToUse: "Loại mùa vụ & ổn định phương sai trước khi mô hình hóa",
            quickTip: "$\\lambda=0$ là $\\ln$; $\\lambda=0.5$ là $\\sqrt{Y}$"
          }
        ]
      },
      {
        groupTitle: "2. Đặc trưng, Tính dừng, Toán tử & Miền tần số (Ch.3)",
        items: [
          {
            name: "3 điều kiện chuỗi dừng yếu",
            latex: "E[Y_t] = \\mu, \\qquad \\text{Var}(Y_t) = \\sigma^2 < \\infty, \\qquad \\text{Cov}(Y_t, Y_{t-k}) = \\gamma(k)",
            whenToUse: "Chứng minh quá trình dừng / không dừng",
            quickTip: "Cả 3 đều KHÔNG phụ thuộc thời gian $t$"
          },
          {
            name: "Tự hiệp phương sai & ACF",
            latex: "\\gamma(k) = \\text{Cov}(Y_t, Y_{t-k}), \\qquad \\rho(k) = \\frac{\\gamma(k)}{\\gamma(0)}, \\quad \\rho(0) = 1",
            whenToUse: "Đo phụ thuộc tuyến tính theo độ trễ $k$",
            quickTip: "$-1 \\le \\rho(k) \\le 1$, đối xứng $\\rho(-k) = \\rho(k)$"
          },
          {
            name: "Toán tử dịch ngược $B$ & Sai phân $\\nabla$",
            latex: "B^r y_t = y_{t-r}, \\qquad \\nabla y_t = (1-B)y_t = y_t - y_{t-1}, \\qquad \\nabla^d y_t = (1-B)^d y_t",
            whenToUse: "Viết gọn ARMA/ARIMA & khử xu hướng",
            quickTip: "$\\nabla^2 y_t = y_t - 2y_{t-1} + y_{t-2}$"
          },
          {
            name: "Phổ công suất (PSD) & Trọng tâm phổ",
            latex: "S(\\omega_k) = \\frac{1}{T}|X(\\omega_k)|^2, \\qquad f^* = \\arg\\max_f S(f), \\qquad f_c = \\frac{\\sum_k f_k S(f_k)}{\\sum_k S(f_k)}",
            whenToUse: "Tìm chu kỳ ẩn $P = 1/f^*$ và dải tần số",
            quickTip: "Spectral Entropy cao = nhiễu; thấp = chu kỳ rõ"
          }
        ]
      },
      {
        groupTitle: "3. Mô hình thống kê: AR, MA, ARMA, ARIMA, Yule-Walker, VAR, Kalman (Ch.4)",
        items: [
          {
            name: "AR(p) & Điều kiện dừng",
            latex: "\\phi(B)Y_t = c + \\varepsilon_t, \\quad \\phi(B) = 1 - \\sum_{i=1}^{p}\\phi_i B^i = 0 \\implies |B_i| > 1",
            whenToUse: "Giá trị hiện tại phụ thuộc quá khứ $Y_{t-1}, \\dots, Y_{t-p}$",
            quickTip: "AR(2) nhanh: $\\phi_1+\\phi_2<1,\\; \\phi_2-\\phi_1<1,\\; |\\phi_2|<1$"
          },
          {
            name: "MA(q) & Điều kiện khả nghịch",
            latex: "Y_t = \\mu + \\theta(B)\\varepsilon_t, \\quad \\text{Var}(Y_t) = \\sigma^2\\Big(1+\\sum_{i=1}^{q}\\theta_i^2\\Big), \\quad \\theta(B)=0 \\implies |B_j|>1",
            whenToUse: "Chuỗi chịu tác động các cú sốc quá khứ",
            quickTip: "MA(q) LUÔN dừng; MA(1) khả nghịch $\\iff |\\theta_1|<1$"
          },
          {
            name: "ARIMA$(p,d,q)$ & SARIMA$(p,d,q)(P,D,Q)_s$",
            latex: "\\Phi_P(B^s)\\phi_p(B)(1-B)^d(1-B^s)^D Y_t = \\Theta_Q(B^s)\\theta_q(B)\\varepsilon_t",
            whenToUse: "Chuỗi không dừng ($d>0$) và có mùa vụ chu kỳ $s$",
            quickTip: "$d=0 \\to$ ARMA; bỏ phần $(P,D,Q)_s \\to$ ARIMA"
          },
          {
            name: "Ước lượng Yule-Walker AR(1) & AR(2)",
            latex: "\\text{AR(1): } \\hat{\\phi}_1 = r_1,\\; \\hat{\\sigma}^2 = (1-r_1^2)\\gamma(0) \\quad|\\quad \\text{AR(2): } \\hat{\\phi}_1 = \\frac{r_1(1-r_2)}{1-r_1^2},\\; \\hat{\\phi}_2 = \\frac{r_2 - r_1^2}{1-r_1^2}",
            whenToUse: "Ước lượng tham số AR từ ACF mẫu $r_1, r_2$",
            quickTip: "$\\hat{\\sigma}_\\varepsilon^2 = (1 - \\hat{\\phi}_1 r_1 - \\hat{\\phi}_2 r_2)S^2$"
          },
          {
            name: "VAR(p) & Bộ lọc Kalman",
            latex: "\\mathbf{Y}_t = \\mathbf{c} + \\sum_{i=1}^{p}A_i\\mathbf{Y}_{t-i} + \\boldsymbol{\\varepsilon}_t \\quad|\\quad x_t = F_t x_{t-1} + B_t u_t + w_t, \\; y_t = H_t x_t + v_t",
            whenToUse: "VAR: đa biến tương tác chéo; Kalman: ước lượng trạng thái ẩn có nhiễu",
            quickTip: "VAR ổn định $\\iff$ trị riêng Companion Matrix $|\\lambda|<1$"
          }
        ]
      },
      {
        groupTitle: "4. Học máy, Học sâu, DTW & Ứng dụng (Ch.5 – Ch.6)",
        items: [
          {
            name: "Dynamic Time Warping (DTW)",
            latex: "D(i,j) = |x_i - y_j| + \\min\\big(D(i-1,j),\\; D(i,j-1),\\; D(i-1,j-1)\\big)",
            whenToUse: "So sánh / phân cụm 2 chuỗi lệch pha, khác tốc độ hoặc độ dài",
            quickTip: "Đáp án là ô góc dưới-phải $D(n,m)$"
          },
          {
            name: "Tích chập nhân quả (Causal CNN) & LSTM",
            latex: "y_t = \\sum_{i=0}^{K-1} w_i x_{t-i} \\qquad|\\qquad C_t = f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t, \\quad h_t = o_t \\odot \\tanh(C_t)",
            whenToUse: "Trích mẫu cục bộ không Lookahead (CNN) / nhớ phụ thuộc dài hạn (LSTM)",
            quickTip: "LSTM = 3 cổng (Forget, Input, Output); GRU = 2 cổng (Reset, Update)"
          },
          {
            name: "Daily Return, EWMA chống Lookahead & Prophet",
            latex: "r_t = \\frac{P_t - P_{t-1}}{P_{t-1}} \\quad|\\quad z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}} \\quad|\\quad y(t) = g(t) + s(t) + h(t) + \\varepsilon_t",
            whenToUse: "Tài chính (Ch.6) & Dự báo dữ liệu ngày quy mô lớn (Prophet)",
            quickTip: "Prophet = Trend + Seasonality + Holidays + Noise"
          }
        ]
      },
      {
        groupTitle: "5. Chỉ số Đánh giá & Hàm mất mát (Ch.4 – Ch.5)",
        items: [
          {
            name: "MAE, RMSE, MAPE",
            latex: "\\text{MAE} = \\frac{1}{n}\\sum|y_i - \\hat{y}_i|, \\quad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum(y_i - \\hat{y}_i)^2}, \\quad \\text{MAPE} = \\frac{100\\%}{n}\\sum\\left|\\frac{y_i - \\hat{y}_i}{y_i}\\right|",
            whenToUse: "Đánh giá dự báo giá trị thực (Regression)",
            quickTip: "RMSE phạt nặng outlier; MAPE hỏng nếu $y_i = 0$"
          },
          {
            name: "Accuracy, Precision, Recall, F1",
            latex: "\\text{Acc} = \\frac{TP+TN}{N}, \\quad P = \\frac{TP}{TP+FP}, \\quad R = \\frac{TP}{TP+FN}, \\quad F_1 = \\frac{2PR}{P+R}",
            whenToUse: "Phân loại chuỗi thời gian / Phát hiện sự cố bất thường",
            quickTip: "Dữ liệu mất cân bằng → nhìn F1, không chỉ nhìn Accuracy"
          },
          {
            name: "Huber Loss, Quantile Loss & AIC/BIC",
            latex: "L_q(e) = \\max(qe, (q-1)e) \\quad|\\quad \\text{AIC} = 2k - 2\\ln\\hat{L}, \\quad \\text{BIC} = k\\ln n - 2\\ln\\hat{L}",
            whenToUse: "Huber: kháng outlier; Quantile: dự báo phân vị; AIC/BIC: chọn bậc ARIMA",
            quickTip: "AIC/BIC càng nhỏ càng tốt (BIC phạt độ phức tạp mạnh hơn)"
          }
        ]
      }
    ],

    decisionMatrix: {
      title: "Bảng nhận diện mô hình từ ACF/PACF & Ma trận chọn kỹ thuật",
      headers: ["Dấu hiệu / Tình huống bài toán", "Mô hình / Kỹ thuật chọn", "Đặc trưng & Lý do cốt lõi"],
      rows: [
        [
          "ACF giảm dần (mũ/sóng sin), **PACF cắt cụt sau lag $p$**",
          "$\\text{AR}(p)$",
          "Tương quan trực tiếp chỉ tồn tại tới độ trễ $p$; kiểm tra dừng $|B_i| > 1$."
        ],
        [
          "**ACF cắt cụt sau lag $q$**, PACF giảm dần vô hạn",
          "$\\text{MA}(q)$",
          "Chuỗi chịu cú sốc trễ tối đa $q$ bước; luôn dừng; kiểm tra khả nghịch $|B_j| > 1$."
        ],
        [
          "Cả **ACF và PACF đều giảm dần** vô hạn (trên chuỗi dừng)",
          "$\\text{ARMA}(p, q)$",
          "Kết hợp cả tự hồi quy và trung bình động; dùng AIC/BIC tinh chọn $(p, q)$."
        ],
        [
          "ACF giảm rất chậm gần 1 (chuỗi có trend / Random Walk)",
          "Sai phân bậc $d$ → $\\text{ARIMA}(p, d, q)$",
          "Lấy sai phân $\\nabla^d Y_t$ cho đến khi dừng (kiểm định ADF) rồi đọc ACF/PACF."
        ],
        [
          "Chuỗi có mùa vụ cố định chu kỳ $s$ (ví dụ 12 tháng, 52 tuần)",
          "$\\text{SARIMA}(p,d,q)(P,D,Q)_s$ hoặc **Prophet**",
          "SARIMA thêm sai phân mùa $(1-B^s)^D$; dùng thêm $\\log(Y_t+c)$ nếu yêu cầu dự báo $\\ge 0$."
        ],
        [
          "Nhiều chuỗi thời gian tác động qua lại lẫn nhau (GDP, lãi suất, lạm phát)",
          "$\\text{VAR}(p)$",
          "Mỗi biến dự báo từ quá khứ của chính nó và các biến khác; ổn định khi trị riêng Companion Matrix $|\\lambda|<1$."
        ],
        [
          "Trạng thái ẩn không đo trực tiếp, nhiễu Gaussian / thiếu dữ liệu",
          "**Kalman Filter** (liên tục) / **HMM** (trạng thái rời rạc)",
          "State-Space không yêu cầu chuỗi dừng; HMM giải 3 bài toán: Forward-Backward, Viterbi, Baum-Welch."
        ],
        [
          "Phân loại / phân cụm 2 chuỗi lệch pha, khác tốc độ hoặc khác độ dài",
          "**DTW** (+ k-NN / k-means)",
          "Co giãn trục thời gian phi tuyến; vượt trội Euclid & Pearson."
        ],
        [
          "Dữ liệu lớn, quan hệ phi tuyến phức tạp, đa đặc trưng",
          "**XGBoost** (đặc trưng cửa sổ) / **Causal CNN, LSTM, GRU, Attention**",
          "Chuyển về Supervised Learning; đánh giá bằng **Walk-forward CV**, tuyệt đối không shuffle."
        ],
        [
          "Phát hiện ngoại lai trên chuỗi có tính mùa vụ mạnh",
          "**Seasonal Hybrid ESD** (Twitter)",
          "Phân rã khử mùa vụ trước, sau đó chạy Generalized ESD (Grubbs lặp) trên phần dư."
        ]
      ]
    },

    memoryTricks: [
      {
        title: "Quy tắc A-P / M-A (Đọc đồ thị ACF – PACF trong 3 giây)",
        content:
          "**AR** nhìn **P**ACF (**A-P**: **AR** thì **P**ACF cắt cụt ở $p$, ACF kéo đuôi). **MA** nhìn **A**CF (**M-A**: **MA** thì **A**CF cắt cụt ở $q$, PACF kéo đuôi). Cả hai cùng kéo đuôi = **ARMA**!"
      },
      {
        title: "Cặp đối ngẫu 'Ngoài vs Trong' vòng tròn đơn vị",
        content:
          "Đa thức đặc trưng theo $B$ của **AR** ($\\phi(B)=0$) và **MA** ($\\theta(B)=0$): nghiệm phải nằm **NGOÀI** vòng tròn đơn vị ($|B| > 1$). Ngược lại, trị riêng ma trận đồng hành (**Companion Matrix**) của **VAR(p)** phải nằm **TRONG** vòng tròn đơn vị ($|\\lambda| < 1$)!"
      },
      {
        title: "Tam giác dừng nhanh cho AR(2)",
        content:
          "Không cần bấm máy giải phương trình bậc hai nếu nhớ 3 dòng: **Tổng bé hơn 1** ($\\phi_1 + \\phi_2 < 1$), **Hiệu sau trừ trước bé hơn 1** ($\\phi_2 - \\phi_1 < 1$), và **Hệ số sau nằm trong $(-1, 1)$** ($|\\phi_2| < 1$)."
      },
      {
        title: "3 bài toán HMM: Đánh–F, Giải–V, Học–B",
        content:
          "**Đánh** giá xác suất $P(O|\\lambda)$ → **F**orward–Backward | **Giải** mã chuỗi trạng thái tối ưu $Q^*$ → **V**iterbi | **Học** tham số $(A, B, \\pi)$ → **B**aum–Welch (EM)."
      },
      {
        title: "3 cổng LSTM vs 2 cổng GRU",
        content:
          "LSTM có băng chuyền $C_t$ + 3 cổng **F-I-O** (**F**orget quên cũ, **I**nput nạp mới, **O**utput xuất ẩn). GRU gọn hơn chỉ còn 2 cổng **R-U** (**R**eset & **U**pdate), ít tham số, chạy nhanh."
      },
      {
        title: "4 cái bẫy 'Nhìn trước' (Lookahead Bias) hay bị hỏi vặn",
        content:
          "(1) Dùng **Backward Fill** hoặc **Nội suy tuyến tính** trong dự báo trực tuyến; (2) Xáo trộn (**Shuffle / K-Fold thường**) trước khi chia train/test; (3) Chuẩn hóa **MinMaxScaler** trên toàn bộ tập dữ liệu (sửa bằng **EWMA** dùng $\\mu_{t-1}, v_{t-1}$); (4) Dùng **CNN thường** thay vì **Causal Convolution**."
      },
      {
        title: "Prophet 3 thành phần = G-S-H",
        content:
          "$y(t) = g(t) + s(t) + h(t) + \\varepsilon_t$: **G**rowth (xu hướng tuyến tính từng đoạn / logistic), **S**easonality (mùa vụ Fourier), **H**olidays (ngày lễ tùy chỉnh). Chạy ngon nhất trên dữ liệu **hàng ngày (daily)**!"
      },
      {
        title: "Công thức vàng trình bày bài tự luận PTIT đạt điểm tối đa",
        content:
          "Lý thuyết: **Khái niệm → Công thức → Ý nghĩa → Ví dụ / Nhận xét**. Bài tập: **Công thức → Bảng / Bước thay số tường minh → Kết luận**."
      }
    ]
  },

  examBank: {
    mcqs: [
      {
        id: "mcq-1",
        topic: "Chương 1: Khái niệm & Thành phần",
        difficulty: "Dễ",
        question: "Thành phần nào của chuỗi thời gian biểu diễn các biến động lặp lại trong thời gian dài (hơn 1 năm) và KHÔNG có chu kỳ cố định?",
        options: [
          "Xu hướng (Trend — $T_t$)",
          "Tính mùa vụ (Seasonality — $S_t$)",
          "Chu kỳ (Cyclic — $C_t$)",
          "Ngẫu nhiên / Bất thường (Irregular — $I_t$)"
        ],
        correctIndex: 2,
        explanation:
          "Seasonality ($S_t$) lặp lại theo chu kỳ cố định ngắn hơn 1 năm (giờ, ngày, tuần, tháng), còn Cyclic ($C_t$) xuất hiện trong khoảng thời gian dài hơn 1 năm và không có chu kỳ cố định (như chu kỳ kinh tế 5–10 năm)."
      },
      {
        id: "mcq-2",
        topic: "Chương 1: Chuỗi liên tục vs Rời rạc",
        difficulty: "Dễ",
        question: "Nhận định nào sau đây là ĐÚNG theo giáo trình phân tích chuỗi thời gian?",
        options: [
          "Một chuỗi ghi nhận nhiệt độ mỗi 10 phút là chuỗi liên tục vì nhiệt độ là đại lượng liên tục.",
          "Một tín hiệu đo liên tục theo thời gian nhưng chỉ nhận giá trị 0 hoặc 1 vẫn được gọi là chuỗi thời gian liên tục.",
          "Có thể xáo trộn ngẫu nhiên các quan sát trong chuỗi thời gian trước khi chia tập huấn luyện.",
          "Mọi chuỗi thời gian đều thỏa mãn giả định độc lập và đồng phân phối (i.i.d)."
        ],
        correctIndex: 1,
        explanation:
          "Tính 'liên tục' hay 'rời rạc' của chuỗi thời gian được xác định bởi **trục thời gian quan sát**, không phải tập giá trị đo. Nhiệt độ ghi mỗi 10 phút là chuỗi rời rạc; xung 0/1 đo liên tục theo thời gian là chuỗi liên tục."
      },
      {
        id: "mcq-3",
        topic: "Chương 1: Mô hình phân rã",
        difficulty: "Trung bình",
        question: "Khi biên độ dao động mùa vụ của một chuỗi doanh số tăng tỷ lệ thuận theo xu hướng dài hạn, ta nên chọn mô hình phân rã nào?",
        options: [
          "Mô hình cộng $Y_t = T_t + S_t + I_t$",
          "Mô hình nhân $Y_t = T_t \\times S_t \\times I_t$ (hoặc lấy $\\log$ để chuyển về mô hình cộng)",
          "Mô hình nhiễu trắng $Y_t = \\varepsilon_t$",
          "Mô hình bước đi ngẫu nhiên $Y_t = Y_{t-1} + \\varepsilon_t$"
        ],
        correctIndex: 1,
        explanation:
          "Mô hình nhân phù hợp khi biên độ dao động mùa vụ thay đổi tỷ lệ theo mức độ của chuỗi; phép lấy logarit biến mô hình nhân thành mô hình cộng."
      },
      {
        id: "mcq-4",
        topic: "Chương 2: Xử lý dữ liệu thiếu",
        difficulty: "Dễ",
        question: "Đối với chuỗi trạng thái bật/tắt của máy bơm $[0, 1, 1, \\text{NaN}, \\text{NaN}, 0, 1]$, phương pháp điền khuyết nào phù hợp nhất và tránh tạo ra giá trị vô nghĩa?",
        options: [
          "Nội suy tuyến tính (Linear Interpolation)",
          "Nội suy bậc ba (Cubic Spline)",
          "Điền tiếp (Forward Fill)",
          "Biến đổi Box-Cox"
        ],
        correctIndex: 2,
        explanation:
          "Dữ liệu trạng thái rời rạc 0/1 có dạng hàm bậc thang; nội suy tuyến tính tạo ra các giá trị thập phân như $0.667, 0.333$ vô nghĩa. Forward Fill giữ nguyên trạng thái hợp lệ gần nhất trước đó và không nhìn trước tương lai."
      },
      {
        id: "mcq-5",
        topic: "Chương 2: Làm mịn EMA",
        difficulty: "Trung bình",
        question: "Trong công thức làm mịn $\\text{EMA}_t = \\alpha x_t + (1 - \\alpha)\\text{EMA}_{t-1}$ ($0 < \\alpha < 1$), điều gì xảy ra khi tăng $\\alpha$ tiến gần về $1$?",
        options: [
          "Đường EMA trở nên mượt hơn rất nhiều và ít phản ứng với thay đổi mới.",
          "Đường EMA bám sát dữ liệu gốc hơn và phản ứng nhanh hơn với quan sát mới nhất.",
          "EMA trở thành trung bình cộng đơn giản của toàn bộ chuỗi.",
          "EMA bị lỗi nhìn trước (Lookahead bias)."
        ],
        correctIndex: 1,
        explanation:
          "Hệ số $\\alpha$ là trọng số gán cho quan sát mới nhất $x_t$. $\\alpha$ càng lớn thì mô hình càng bám sát dữ liệu mới; $\\alpha$ càng nhỏ thì làm mượt càng mạnh."
      },
      {
        id: "mcq-6",
        topic: "Chương 2: Biến đổi Box-Cox",
        difficulty: "Trung bình",
        question: "Trong họ phép biến đổi Box-Cox $g(x) = \\frac{x^\\lambda - 1}{\\lambda}$ ($\\lambda \\ne 0$) và $g(x) = \\ln(x)$ ($\\lambda = 0$), trường hợp $\\lambda = 0.5$ tương ứng với phép biến đổi nào?",
        options: [
          "Phép biến đổi Logarit tự nhiên",
          "Phép biến đổi nghịch đảo $1/x$",
          "Phép biến đổi dạng căn bậc hai (hữu ích cho dữ liệu đếm Poisson)",
          "Phép lấy sai phân bậc nhất"
        ],
        correctIndex: 2,
        explanation:
          "Khi $\\lambda = 0.5$, $g(x) = 2(\\sqrt{x} - 1)$ là biến đổi tuyến tính của căn bậc hai $\\sqrt{x}$; khi $\\lambda = 0$ là $\\ln(x)$; khi $\\lambda = -1$ là dạng nghịch đảo."
      },
      {
        id: "mcq-7",
        topic: "Chương 2: Trực quan hóa",
        difficulty: "Trung bình",
        question: "Khi vẽ biểu đồ phân tán trễ (Lag Scatter Plot: $Y_t$ theo $Y_{t-1}$), nếu các điểm tập trung sát quanh đường chéo tăng dần thì điều này cho thấy điều gì?",
        options: [
          "Chuỗi là nhiễu trắng hoàn toàn không có tương quan.",
          "Chuỗi có tính tự tương quan dương mạnh ở độ trễ 1.",
          "Chuỗi chắc chắn có phương sai bằng 0.",
          "Chuỗi có phân phối chuẩn tắc."
        ],
        correctIndex: 1,
        explanation:
          "Trong Lag Scatter Plot, điểm bám sát đường chéo biểu thị tự tương quan mạnh; phân tán ngẫu nhiên là nhiễu trắng; tạo hình vòng biểu thị tính chu kỳ mạnh."
      },
      {
        id: "mcq-8",
        topic: "Chương 3: Cửa sổ trượt",
        difficulty: "Dễ",
        question: "Cho chuỗi thời gian có độ dài $T = 10$, kích thước cửa sổ $W = 4$ và bước trượt $S = 2$. Số cửa sổ đầy đủ (đủ $4$ phần tử) tạo được là bao nhiêu?",
        options: ["3 cửa sổ", "4 cửa sổ", "5 cửa sổ", "7 cửa sổ"],
        correctIndex: 1,
        explanation:
          "Số cửa sổ đủ $W$ phần tử là $\\lfloor (T - W)/S \\rfloor + 1 = \\lfloor (10 - 4)/2 \\rfloor + 1 = 3 + 1 = 4$ cửa sổ (bắt đầu tại chỉ số $1, 3, 5, 7$)."
      },
      {
        id: "mcq-9",
        topic: "Chương 3: Tính dừng yếu",
        difficulty: "Trung bình",
        question: "Vì sao quá trình Bước đi ngẫu nhiên (Random Walk) $x_t = x_{t-1} + \\varepsilon_t$ (với $x_0$ là hằng số và $\\text{Var}(\\varepsilon_t) = \\sigma^2$) KHÔNG phải chuỗi dừng?",
        options: [
          "Vì kỳ vọng $E[x_t]$ tăng theo thời gian $t$.",
          "Vì phương sai $\\text{Var}(x_t) = t\\sigma^2$ tăng tuyến tính theo thời gian $t$.",
          "Vì sai phân bậc 1 của nó không dừng.",
          "Vì $\\varepsilon_t$ không có trung bình bằng 0."
        ],
        correctIndex: 1,
        explanation:
          "Random Walk không có drift có $E[x_t] = x_0$ (không đổi), nhưng $x_t = x_0 + \\sum_{i=1}^{t} \\varepsilon_i \\Rightarrow \\text{Var}(x_t) = t\\sigma^2$ phụ thuộc thời gian $t$ nên vi phạm điều kiện dừng yếu."
      },
      {
        id: "mcq-10",
        topic: "Chương 3: Miền tần số & ARIMA",
        difficulty: "Khó",
        question: "Trong phân tích miền tần số của mô hình chuỗi thời gian, đặc trưng nào đo mức độ hỗn loạn của phân bố năng lượng theo tần số (giá trị cao biểu thị chuỗi nhiều nhiễu, khó dự đoán)?",
        options: [
          "Tần số chủ đạo (Dominant Frequency $f^*$)",
          "Trọng tâm phổ (Spectral Centroid $f_c$)",
          "Entropy phổ (Spectral Entropy $H$)",
          "Độ kết hợp (Coherence)"
        ],
        correctIndex: 2,
        explanation:
          "Spectral Entropy chuẩn hóa PSD thành phân phối xác suất $p_k$ rồi tính $H = -\\sum p_k \\log p_k$. Entropy cao nghĩa là năng lượng dàn trải đều (nhiễu, khó đoán); thấp nghĩa là tập trung vào vài tần số trội (chu kỳ rõ)."
      },
      {
        id: "mcq-11",
        topic: "Chương 4: Điều kiện dừng AR(2)",
        difficulty: "Khó",
        question: "Cho mô hình AR(2): $y_t = 1.5 y_{t-1} - 0.5 y_{t-2} + \\varepsilon_t$. Kết luận nào sau đây là ĐÚNG về tính dừng của mô hình?",
        options: [
          "Dừng, vì $|\\phi_2| = 0.5 < 1$.",
          "Không dừng, vì phương trình đặc trưng có nghiệm $B = 1$ nằm trên vòng tròn đơn vị ($\\phi_1 + \\phi_2 = 1$).",
          "Dừng, vì mọi nghiệm đều là số thực.",
          "Không dừng, vì $\\phi_2 < 0$."
        ],
        correctIndex: 1,
        explanation:
          "Đa thức đặc trưng $1 - 1.5B + 0.5B^2 = (1 - B)(1 - 0.5B) = 0$ có nghiệm $B_1 = 1$ (không thỏa $|B| > 1$) và $\\phi_1 + \\phi_2 = 1.5 - 0.5 = 1$ (vi phạm $\\phi_1 + \\phi_2 < 1$) → không dừng (ví dụ trực tiếp từ Slide 39 Ch.4)."
      },
      {
        id: "mcq-12",
        topic: "Chương 4: Mô hình MA(q)",
        difficulty: "Trung bình",
        question: "Phát biểu nào sau đây ĐÚNG về mô hình $y_t = \\mu + \\varepsilon_t + 1.5\\varepsilon_{t-1}$?",
        options: [
          "Không dừng và không khả nghịch.",
          "Dừng nhưng không khả nghịch.",
          "Không dừng nhưng khả nghịch.",
          "Vừa dừng vừa khả nghịch."
        ],
        correctIndex: 1,
        explanation:
          "Mọi mô hình MA(q) đều **luôn dừng** vì là tổ hợp hữu hạn của nhiễu trắng. Tuy nhiên, điều kiện khả nghịch của MA(1) là $|\\theta_1| < 1$; ở đây $|1.5| > 1$ (nghiệm $B = -1/1.5 = -0.667$ nằm trong vòng tròn đơn vị) nên **không khả nghịch**."
      },
      {
        id: "mcq-13",
        topic: "Chương 4: Nhận diện ACF / PACF",
        difficulty: "Dễ",
        question: "Sau khi lấy sai phân bậc 1, chuỗi đã dừng và có đồ thị ACF cắt cụt (= 0) sau độ trễ 2, trong khi PACF giảm dần vô hạn. Mô hình phù hợp nhất là:",
        options: [
          "$\\text{ARIMA}(2, 1, 0)$",
          "$\\text{ARIMA}(0, 1, 2)$",
          "$\\text{ARIMA}(2, 0, 1)$",
          "$\\text{ARIMA}(1, 2, 0)$"
        ],
        correctIndex: 1,
        explanation:
          "Sai phân bậc 1 dừng $\\Rightarrow d = 1$. ACF cắt cụt sau lag 2 và PACF giảm dần là đặc trưng của $\\text{MA}(2) \\Rightarrow p = 0, q = 2 \\Rightarrow \\text{ARIMA}(0, 1, 2)$."
      },
      {
        id: "mcq-14",
        topic: "Chương 4: VAR(p) & Ma trận đồng hành",
        difficulty: "Khó",
        question: "Mô hình Tự hồi quy Vector $\\text{VAR}(p)$ được coi là ổn định (dừng) khi và chỉ khi:",
        options: [
          "Tất cả các trị riêng (eigenvalues) của ma trận đồng hành (Companion Matrix) có mô-đun lớn hơn $1$.",
          "Tất cả các trị riêng (eigenvalues) của ma trận đồng hành có mô-đun nhỏ hơn $1$ (nằm TRONG vòng tròn đơn vị).",
          "Định thức của ma trận $A_1$ bằng $0$.",
          "Số biến $k$ nhỏ hơn độ trễ $p$."
        ],
        correctIndex: 1,
        explanation:
          "Khác với đa thức đặc trưng theo $B$ ($|B| > 1$), khi chuyển $\\text{VAR}(p)$ về dạng không gian trạng thái $\\mathbf{Z}_t = \\mathbf{F}\\mathbf{Z}_{t-1} + \\mathbf{v}_t$, hệ ổn định khi mọi trị riêng của ma trận đồng hành $\\mathbf{F}$ thỏa $|\\lambda_i| < 1$."
      },
      {
        id: "mcq-15",
        topic: "Chương 4: Mô hình Markov Ẩn (HMM)",
        difficulty: "Dễ",
        question: "Trong Mô hình Markov Ẩn (HMM), thuật toán nào được dùng để giải bài toán Giải mã (Decoding — tìm chuỗi trạng thái ẩn có xác suất cao nhất sinh ra chuỗi quan sát)?",
        options: [
          "Thuật toán Forward–Backward",
          "Thuật toán Viterbi",
          "Thuật toán Baum–Welch",
          "Phương trình Yule-Walker"
        ],
        correctIndex: 1,
        explanation:
          "3 bài toán HMM: Đánh giá $P(O|\\lambda)$ → Forward–Backward; **Giải mã $Q^*$ → Viterbi**; Học tham số $(A, B, \\pi)$ → Baum–Welch (EM)."
      },
      {
        id: "mcq-16",
        topic: "Chương 5: Dynamic Time Warping",
        difficulty: "Trung bình",
        question: "Ưu điểm vượt trội nhất của khoảng cách DTW (Dynamic Time Warping) so với khoảng cách Euclid và tương quan Pearson khi so sánh hai chuỗi thời gian là gì?",
        options: [
          "Độ phức tạp tính toán luôn nhỏ hơn khoảng cách Euclid.",
          "Cho phép co giãn phi tuyến trục thời gian để căn chỉnh hai chuỗi lệch pha, khác tốc độ hoặc khác độ dài.",
          "Chỉ áp dụng được cho chuỗi đã dừng yếu.",
          "Loại bỏ hoàn toàn nhu cầu tính ma trận chi phí."
        ],
        correctIndex: 1,
        explanation:
          "Euclid và Pearson so sánh điểm-với-điểm ở cùng chỉ số thời gian và yêu cầu hai chuỗi cùng độ dài; DTW dùng quy hoạch động cho phép bẻ cong trục thời gian để khớp hình dạng dù lệch pha hay khác độ dài."
      },
      {
        id: "mcq-17",
        topic: "Chương 5: CNN & LSTM/GRU",
        difficulty: "Trung bình",
        question: "Tại sao khi áp dụng Mạng Nơ-ron Tích chập (CNN) cho bài toán dự báo chuỗi thời gian, ta bắt buộc phải sử dụng Tích chập nhân quả (Causal Convolution)?",
        options: [
          "Để giảm số lượng hàm kích hoạt ReLU trong mạng.",
          "Để đảm bảo đầu ra tại thời điểm $t$ chỉ phụ thuộc đầu vào từ $t$ trở về quá khứ, tránh rò rỉ dữ liệu tương lai (Lookahead Bias).",
          "Vì tích chập nhân quả tự động làm dừng chuỗi thời gian.",
          "Để chuyển đổi chuỗi thời gian 1D thành biểu đồ hồi quy 2D."
        ],
        correctIndex: 1,
        explanation:
          "CNN thông thường lấy ngữ cảnh cả bên trái và bên phải; nếu dùng trong dự báo thời gian sẽ lấy $x_{t+1}, x_{t+2}$ để dự đoán $y_t$, vi phạm tính nhân quả và gây Lookahead Bias."
      },
      {
        id: "mcq-18",
        topic: "Chương 5: Đánh giá & Hàm mất mát",
        difficulty: "Trung bình",
        question: "Hàm mất mát nào kết hợp ưu điểm của MSE khi sai số nhỏ ($|e| \\le \\delta$, mượt và dễ tối ưu) và MAE khi sai số lớn ($|e| > \\delta$, ít nhạy cảm với ngoại lai)?",
        options: [
          "MAPE (Mean Absolute Percentage Error)",
          "Huber Loss",
          "Quantile Loss (Pinball Loss)",
          "Cross-Entropy Loss"
        ],
        correctIndex: 1,
        explanation:
          "Huber Loss hành xử như $\\frac{1}{2}e^2$ khi $|e| \\le \\delta$ và tuyến tính $\\delta(|e| - \\frac{1}{2}\\delta)$ khi $|e| > \\delta$, giúp kháng outlier tốt hơn MSE nhưng vẫn khả vi mượt quanh $0$."
      },
      {
        id: "mcq-19",
        topic: "Chương 6: Tài chính & Lookahead",
        difficulty: "Trung bình",
        question: "Tại sao việc áp dụng trực tiếp `MinMaxScaler` của scikit-learn lên toàn bộ chuỗi lợi nhuận cổ phiếu trước khi huấn luyện LSTM lại gây sai lệch kết quả đánh giá?",
        options: [
          "Vì `MinMaxScaler` làm âm giá trị lợi nhuận.",
          "Vì $x_{\\min}$ và $x_{\\max}$ được tính trên cả dữ liệu tương lai, gây lỗi nhìn trước (Lookahead Bias).",
          "Vì LSTM không chấp nhận đầu vào nằm trong đoạn $[0, 1]$.",
          "Vì `MinMaxScaler` làm tăng số chiều của chuỗi thời gian."
        ],
        correctIndex: 1,
        explanation:
          "Dùng $x_{\\min}, x_{\\max}$ toàn chuỗi đã lén đưa thông tin đỉnh/đáy tương lai vào chuẩn hóa quá khứ. Cách khắc phục chuẩn trong tài chính là chuẩn hóa trực tuyến bằng **EWMA** sử dụng thống kê $(\\mu_{t-1}, v_{t-1})$ chỉ tính từ quá khứ."
      },
      {
        id: "mcq-20",
        topic: "Chương 6: Dự báo quy mô lớn & Bất thường",
        difficulty: "Dễ",
        question: "Mô hình hồi quy cộng tính Facebook Prophet $y(t) = g(t) + s(t) + h(t) + \\varepsilon_t$ gồm 3 thành phần chính nào và hoạt động tốt nhất ở độ phân giải dữ liệu nào?",
        options: [
          "AR, I, MA — hoạt động tốt nhất cho dữ liệu theo giây.",
          "Xu hướng $g(t)$, Mùa vụ $s(t)$, Ngày lễ $h(t)$ — hoạt động tốt nhất cho dữ liệu hàng ngày (daily data).",
          "Trạng thái ẩn, Ma trận chuyển, Ma trận phát xạ — hoạt động tốt nhất cho dữ liệu theo phút.",
          "Fourier, Wavelet, Kalman — hoạt động tốt nhất cho dữ liệu theo năm."
        ],
        correctIndex: 1,
        explanation:
          "Prophet kết hợp xu hướng tuyến tính từng đoạn/logistic $g(t)$, mùa vụ Fourier $s(t)$ và ngày lễ $h(t)$; theo slide Chương 6, Prophet được thiết kế và hoạt động đáng tin cậy nhất trên dữ liệu hàng ngày (daily data)."
      }
    ],

    essayQuestions: [
      /* ========== 31 CÂU LÝ THUYẾT ĐỀ CƯƠNG (Ch.1 – Ch.6) ========== */
      {
        id: "eq-1",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 1 (Chương 1): Trình bày định nghĩa của chuỗi thời gian. Nêu các đặc điểm cơ bản của dữ liệu chuỗi thời gian.",
        keyPointsSummary: [
          "Định nghĩa chuỗi thời gian và ký hiệu $Y_1, Y_2, \\dots, Y_T$.",
          "5 đặc điểm: Thứ tự thời gian, Phụ thuộc thời gian, Không i.i.d, Có 4 thành phần $T_t, S_t, C_t, I_t$, Tính dừng / không dừng."
        ],
        answer:
          "**1. Định nghĩa:**\nChuỗi thời gian là tập hợp các quan sát về một hiện tượng được thu thập theo thứ tự thời gian, mỗi quan sát gắn với một thời điểm hoặc chỉ số thời gian cụ thể:\n$$Y_1, Y_2, \\dots, Y_T$$\ntrong đó $Y_t$ là giá trị quan sát tại thời điểm $t$, và $T$ là độ dài chuỗi.\n\n**2. Các đặc điểm cơ bản:**\n1. **Thứ tự thời gian rất quan trọng:** Không được xáo trộn (shuffle) dữ liệu như dữ liệu bảng thông thường vì giá trị sau thường phụ thuộc vào giá trị trước.\n2. **Có sự phụ thuộc theo thời gian (Autocorrelation):** Giá trị hiện tại $Y_t$ liên quan đến các giá trị quá khứ $Y_{t-1}, Y_{t-2}, \\dots$\n3. **Không độc lập và đồng phân phối (Non-i.i.d):** Vi phạm giả định i.i.d của nhiều phương pháp thống kê và học máy truyền thống.\n4. **Chứa cấu trúc thành phần đặc thù:** Thường có xu hướng ($T_t$), mùa vụ ($S_t$), chu kỳ ($C_t$) và nhiễu ngẫu nhiên ($I_t$), biểu diễn qua mô hình cộng $Y_t = T_t + S_t + C_t + I_t$ hoặc mô hình nhân $Y_t = T_t \\times S_t \\times C_t \\times I_t$.\n5. **Có thể có tính dừng hoặc không dừng:** Nhiều mô hình thống kê cổ điển đòi hỏi chuỗi phải dừng (trung bình, phương sai và cấu trúc hiệp phương sai không đổi theo thời gian)."
      },
      {
        id: "eq-2",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 2 (Chương 1): Phân biệt chuỗi thời gian liên tục và chuỗi thời gian rời rạc. Cho ví dụ minh họa.",
        keyPointsSummary: [
          "Định nghĩa chuỗi liên tục & ví dụ (ECG, âm thanh, rung động).",
          "Định nghĩa chuỗi rời rạc & ví dụ (doanh số ngày, nhiệt độ mỗi 10 phút, giá đóng cửa).",
          "Mối liên hệ lấy mẫu (sampling) chuyển từ liên tục sang rời rạc."
        ],
        answer:
          "**1. Chuỗi thời gian liên tục (Continuous Time Series):**\n- Là chuỗi mà hiện tượng được quan sát liên tục theo thời gian; giá trị có thể đo tại mọi thời điểm trong một khoảng thời gian (ngay cả khi biến đo chỉ nhận giá trị rời rạc như xung 0/1).\n- **Ví dụ:** Điện tâm đồ (ECG) đo liên tục nhịp tim; tín hiệu âm thanh thu từ micro; tín hiệu rung động máy trong hệ thống giám sát công nghiệp.\n\n**2. Chuỗi thời gian rời rạc (Discrete Time Series):**\n- Là chuỗi mà quan sát chỉ được ghi nhận tại những thời điểm cụ thể, thường cách đều nhau (ngay cả khi biến đo là liên tục).\n- **Ví dụ:** Doanh số bán hàng theo ngày/tháng; nhiệt độ ghi mỗi 10 phút; giá đóng cửa cổ phiếu từng phiên giao dịch.\n\n**3. Mối liên hệ:** Chuỗi rời rạc có thể phát sinh bằng cách **lấy mẫu** chuỗi liên tục theo chu kỳ cố định (ví dụ cảm biến đo nhiệt độ liên tục nhưng lưu mỗi 5 phút), bằng cách **tổng hợp/tích lũy** theo khoảng thời gian (lượng mưa ngày), hoặc **vốn dĩ rời rạc** (cổ tức hàng năm)."
      },
      {
        id: "eq-3",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 3 (Chương 1): Hãy kể tên 3 lĩnh vực ứng dụng của phân tích chuỗi thời gian và cho ví dụ minh họa trong từng lĩnh vực.",
        keyPointsSummary: [
          "Y tế & chăm sóc sức khỏe (ECG/EEG, dự báo đường huyết/cúm).",
          "Tài chính (giá cổ phiếu, lợi nhuận, rủi ro biến động).",
          "Công nghiệp & IoT (giám sát rung động, bảo trì dự đoán)."
        ],
        answer:
          "Ba lĩnh vực ứng dụng tiêu biểu của phân tích chuỗi thời gian:\n1. **Y tế và chăm sóc sức khỏe:** Phân tích tín hiệu sinh học ECG/EEG, theo dõi nhịp tim, dự báo dịch bệnh (tỷ lệ mắc cúm theo tuần) hoặc dự báo mức đường huyết trước 30 phút cho bệnh nhân tiểu đường từ thiết bị cảm biến liên tục (CGM).\n2. **Tài chính:** Phân tích giá cổ phiếu, lợi nhuận hàng ngày (daily return), đo lường rủi ro và biến động thị trường (volatility) để hỗ trợ dự báo và quản trị danh mục đầu tư.\n3. **Công nghiệp và IoT:** Giám sát tình trạng máy móc qua cảm biến rung động/nhiệt độ, phát hiện bất thường và bảo trì dự đoán (predictive maintenance) nhằm cảnh báo hỏng hóc động cơ sớm.\n\n*(Ngoài ra còn ứng dụng rộng rãi trong năng lượng/dự báo phụ tải điện, CNTT/lưu lượng mạng & log server, khí tượng, giao thông và xe tự lái.)*"
      },
      {
        id: "eq-4",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 4 (Chương 2): Nhãn thời gian (timestamp) là gì? Nêu tầm quan trọng của nhãn thời gian trong phân tích dữ liệu.",
        keyPointsSummary: [
          "Định nghĩa timestamp và 3 dạng (thời gian thực, khoảng thời gian, chỉ số).",
          "5 vai trò: duy trì thứ tự, xác định khoảng cách, tính độ trễ, phân tích trend/seasonality, ghép đa nguồn.",
          "Lưu ý chuẩn hóa ISO 8601, múi giờ UTC và độ phân giải."
        ],
        answer:
          "**1. Khái niệm:** Nhãn thời gian (timestamp) là giá trị biểu diễn thời điểm xảy ra của một quan sát trong chuỗi dữ liệu (ví dụ `2025-07-22 09:00:00`). Gồm 3 dạng: thời gian thực, khoảng thời gian (Tháng 1/2025) và chỉ số thứ tự (1, 2, 3).\n\n**2. Tầm quan trọng (5 vai trò cốt lõi):**\n1. **Duy trì thứ tự dữ liệu:** Xác định chính xác sự kiện nào xảy ra trước, sự kiện nào xảy ra sau.\n2. **Xác định khoảng cách giữa các quan sát:** Phân biệt dữ liệu đo mỗi phút hay mỗi ngày để tính toán đúng.\n3. **Hỗ trợ tính độ trễ (Lag):** Xây dựng các biến trễ $Y_{t-1}, Y_{t-2}, \\dots, Y_{t-k}$ cho mô hình dự báo.\n4. **Phân tích xu hướng và mùa vụ:** Nhận diện đúng chu kỳ theo giờ, ngày, tuần hay năm.\n5. **Ghép nối dữ liệu từ nhiều nguồn:** Đồng bộ giá cổ phiếu, khối lượng giao dịch và tin tức theo cùng trục thời gian.\n\n**3. Lưu ý xử lý:** Chuẩn hóa định dạng về **ISO 8601** (`YYYY-MM-DD HH:MM:SS`), thống nhất múi giờ (**UTC**), phát hiện mốc thiếu và chọn độ phân giải phù hợp bài toán."
      },
      {
        id: "eq-5",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 5 (Chương 2): Trình bày các phương pháp phổ biến để xử lý dữ liệu bị thiếu trong chuỗi thời gian.",
        keyPointsSummary: [
          "Forward Fill ($\\hat{x}_t = x_{t-1}$) và Backward Fill ($\\hat{x}_t = x_{t+1}$).",
          "Moving Average 1 phía (SMA) và 2 phía (CMA).",
          "Nội suy tuyến tính (Linear Interpolation) và Nội suy bậc cao (Cubic Spline).",
          "Nêu rõ ưu/nhược điểm và điều kiện áp dụng từng phương pháp."
        ],
        answer:
          "Dữ liệu thiếu phát sinh do lỗi cảm biến, mất kết nối hoặc lấy mẫu không đều. 5 phương pháp phổ biến:\n\n1. **Điền tiếp (Forward Fill):** $\\hat{x}_t = x_{t-1}$. Thay bằng giá trị hợp lệ gần nhất trước đó. Phù hợp dữ liệu trạng thái (bật/tắt thiết bị, số dư tài khoản); tránh dùng khi khoảng thiếu dài hoặc có xu hướng mạnh.\n2. **Điền lùi (Backward Fill):** $\\hat{x}_t = x_{t+1}$. Thay bằng giá trị hợp lệ gần nhất phía sau. Đơn giản nhưng **gây lỗi nhìn trước (lookahead)** nếu dùng cho dự báo.\n3. **Trung bình động (Moving Average):**\n   - Một phía (SMA, an toàn cho dự báo): $$\\hat{x}_t = \\frac{1}{k}\\sum_{i=1}^{k} x_{t-i}$$\n   - Hai phía (CMA, khi thiếu giữa chuỗi offline): $$\\hat{x}_t = \\frac{1}{2k}\\left(\\sum_{i=1}^{k} x_{t-i} + \\sum_{i=1}^{k} x_{t+i}\\right)$$\n   Phù hợp chuỗi mượt, thiếu ít (1–2 điểm); dễ làm phẳng biến động tự nhiên.\n4. **Nội suy tuyến tính (Linear Interpolation):** Dùng 2 điểm hợp lệ bao quanh $(a, x_a)$ và $(b, x_b)$ ($a < t < b$):\n   $$\\hat{x}_t = x_a + \\frac{t - a}{b - a}(x_b - x_a)$$\n   Phù hợp khi xu hướng biến thiên đều; không dùng cho dữ liệu nhị phân 0/1 hoặc mùa vụ mạnh.\n5. **Nội suy bậc cao (Cubic Spline):** Ghép đa thức bậc 3 từng đoạn đảm bảo liên tục hàm số, đạo hàm bậc 1 và bậc 2 tại điểm nối. Giữ độ cong tín hiệu mượt nhưng dễ sai lệch nếu chuỗi nhiều nhiễu."
      },
      {
        id: "eq-6",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 6 (Chương 2): Hãy phân biệt kỹ thuật giảm tần suất (Downsampling) và tăng tần suất (Upsampling) trong xử lý chuỗi thời gian.",
        keyPointsSummary: [
          "Downsampling: cao → thấp, dùng phép gom (mean, sum, min, max, median).",
          "Upsampling: thấp → cao, sinh NaN cần điền khuyết, không tạo thêm thông tin thực.",
          "Tác dụng và ví dụ minh họa cho mỗi loại."
        ],
        answer:
          "**1. Giảm tần suất (Downsampling):**\n- Chuyển chuỗi từ tần suất cao xuống tần suất thấp hơn (ví dụ: dữ liệu phút → dữ liệu giờ).\n- Gom nhiều quan sát nhỏ thành một quan sát lớn qua các phép toán tổng hợp như trung bình (`mean`), tổng (`sum`), cực trị (`min`/`max`) hoặc trung vị (`median`). Ví dụ trung bình giờ từ 60 phút:\n$$\\bar{x}_{\\text{hour}} = \\frac{1}{60}\\sum_{i=1}^{60} x_i$$\n- **Tác dụng:** Giảm kích thước dữ liệu, giảm nhiễu và làm rõ xu hướng tổng quát.\n\n**2. Tăng tần suất (Upsampling):**\n- Chuyển chuỗi từ tần suất thấp lên tần suất cao hơn (ví dụ: dữ liệu giờ → dữ liệu phút).\n- Sinh ra các mốc thời gian mới chưa có giá trị (`NaN`), bắt buộc phải kết hợp kỹ thuật điền khuyết (Forward Fill, Backward Fill hoặc Nội suy).\n- **Tác dụng & Lưu ý:** Giúp đồng bộ độ phân giải với các nguồn dữ liệu khác nhưng **không tạo thêm thông tin mới thực sự**."
      },
      {
        id: "eq-7",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 7 (Chương 2): Trình bày phương pháp làm mịn dữ liệu bằng Trung bình trượt đơn giản (SMA) và Trung bình động hàm mũ (EMA).",
        keyPointsSummary: [
          "Mục đích làm mịn (giảm dao động ngẫu nhiên, làm rõ xu hướng).",
          "Công thức SMA và ưu/nhược điểm (trọng số đều, trễ pha).",
          "Công thức EMA với $0<\\alpha<1$, $\\alpha=\\frac{2}{n+1}$ và ưu thế phản ứng nhanh."
        ],
        answer:
          "Làm mịn giúp giảm dao động ngẫu nhiên để làm nổi bật xu hướng thực của chuỗi.\n\n**1. Trung bình trượt đơn giản (SMA — Simple Moving Average):**\n- Tại thời điểm $t$, lấy trung bình cộng của $k$ quan sát gần nhất:\n$$\\text{SMA}_t = \\frac{x_t + x_{t-1} + \\dots + x_{t-k+1}}{k}$$\n- **Nhận xét:** Dễ hiểu, dễ tính, nhưng phản ứng chậm với thay đổi mới (trễ pha) vì mọi điểm trong cửa sổ có trọng số bằng nhau ($1/k$).\n\n**2. Trung bình động hàm mũ (EMA — Exponential Moving Average):**\n- Cập nhật đệ quy kết hợp giá trị hiện tại và giá trị làm mịn trước đó:\n$$\\text{EMA}_t = \\alpha x_t + (1 - \\alpha)\\text{EMA}_{t-1}, \\qquad 0 < \\alpha < 1$$\n- Với chu kỳ $n$, thường chọn $\\alpha = \\frac{2}{n+1}$.\n- **Nhận xét:** $\\alpha$ càng lớn thì mô hình bám dữ liệu mới càng nhanh; $\\alpha$ càng nhỏ thì làm mượt càng mạnh. EMA ưu tiên quan sát gần hiện tại theo hàm mũ nên phản ứng nhanh hơn SMA, rất phổ biến trong tài chính và cảm biến."
      },
      {
        id: "eq-8",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 8 (Chương 2): Tính thời vụ (seasonality) là gì? Trình bày cách khử tính thời vụ trong một chuỗi thời gian.",
        keyPointsSummary: [
          "Định nghĩa tính thời vụ (lặp lại chu kỳ cố định) & ví dụ.",
          "Công thức khử mùa vụ mô hình cộng ($Y_t - S_t$) và mô hình nhân ($Y_t / S_t$).",
          "Quy trình 4 bước khử mùa vụ."
        ],
        answer:
          "**1. Định nghĩa:** Tính thời vụ (seasonality) là dạng biến động lặp đi lặp lại theo một chu kỳ cố định (giờ, ngày, tuần, tháng hoặc năm). Ví dụ: tiêu thụ điện tăng cao vào mùa hè, doanh số tăng đột biến dịp Tết, số ca cúm tăng vào mùa lạnh.\n\n**2. Cách khử tính thời vụ (Deseasonalizing):**\n- Với **mô hình cộng** $Y_t = T_t + S_t + I_t$, khử mùa vụ bằng phép trừ:\n$$Y_t^{\\text{deseasonal}} = Y_t - S_t$$\n- Với **mô hình nhân** $Y_t = T_t \\times S_t \\times I_t$, khử mùa vụ bằng phép chia cho chỉ số mùa vụ:\n$$Y_t^{\\text{deseasonal}} = \\frac{Y_t}{S_t}$$\n\n**3. Quy trình 4 bước thực hiện:**\n1. Xác định chu kỳ mùa vụ $m$ (ví dụ 12 tháng, 7 ngày).\n2. Ước lượng thành phần/chỉ số mùa vụ trung bình $S_t$ theo cùng vị trí trong chu kỳ.\n3. Loại bỏ $S_t$ bằng phép trừ (cộng) hoặc phép chia (nhân).\n4. Phân tích phần còn lại để mô hình hóa xu hướng và nhiễu mà không bị mùa vụ che lấp."
      },
      {
        id: "eq-9",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 9 (Chương 2): Hãy nêu các phương pháp biến đổi dữ liệu (Logarit, Căn bậc hai, Box-Cox) trước khi trực quan hóa và mục đích của chúng.",
        keyPointsSummary: [
          "Mục đích chung: giảm lệch phân phối, ổn định phương sai, nén outlier, làm rõ xu hướng.",
          "Công thức & ứng dụng của Logarit, Căn bậc hai và Box-Cox ($\\lambda \\ne 0$ và $\\lambda = 0$)."
        ],
        answer:
          "**Mục đích chung:** Ổn định phương sai thay đổi theo thời gian (heteroscedasticity), giảm độ lệch phân phối để gần chuẩn hơn, nén tác động của ngoại lai và làm nổi bật xu hướng.\n\n1. **Biến đổi Logarit:**\n$$Y_t^* = \\log(Y_t) \\quad \\text{hoặc} \\quad Y_t^* = \\log(Y_t + c)\\;(c > 0 \\text{ nếu có số } 0)$$\nDùng khi dữ liệu tăng trưởng cấp số nhân (chuyển về tuyến tính), chuyển mô hình nhân thành mô hình cộng, hoặc phương sai tăng theo mức giá trị.\n\n2. **Biến đổi Căn bậc hai:**\n$$Y_t^* = \\sqrt{Y_t}$$\nNén nhẹ hơn logarit, thường dùng cho dữ liệu đếm (Poisson) để giảm ảnh hưởng của các giá trị lớn.\n\n3. **Biến đổi Box-Cox:**\n$$Y_t^{(\\lambda)} = \\begin{cases} \\dfrac{Y_t^\\lambda - 1}{\\lambda}, & \\lambda \\ne 0 \\\\ \\ln(Y_t), & \\lambda = 0 \\end{cases}$$\nLà họ biến đổi tổng quát bao hàm cả Logarit ($\\lambda = 0$), Căn bậc hai ($\\lambda = 0.5$) và Nghịch đảo ($\\lambda = -1$); tham số $\\lambda$ được ước lượng tối ưu để dữ liệu ổn định phương sai và gần phân phối chuẩn nhất."
      },
      {
        id: "eq-10",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 10 (Chương 3): Phân đoạn chuỗi thời gian là gì? Nêu mục đích của việc phân đoạn dữ liệu.",
        keyPointsSummary: [
          "Định nghĩa phân đoạn $X = (x_1,\\dots,x_T) \\to X^{(1)}, \\dots, X^{(m)}$.",
          "5 mục đích: tìm change points, phát hiện bất thường, tóm tắt dễ hiểu, giảm nhiễu/giảm chiều cho ML, phân tích trước/sau sự kiện."
        ],
        answer:
          "**1. Định nghĩa:** Phân đoạn chuỗi thời gian (Time Series Segmentation) là quá trình chia một chuỗi dài $X = (x_1, x_2, \\dots, x_T)$ thành nhiều đoạn con $X^{(1)}, X^{(2)}, \\dots, X^{(m)}$ sao cho trong mỗi đoạn, dữ liệu có tính chất ổn định hoặc đồng nhất hơn về trung bình, phương sai, xu hướng, tần số hoặc biên độ.\n\n**2. Mục đích của phân đoạn:**\n1. **Tìm điểm thay đổi cấu trúc (Change Points)** khi hành vi chuỗi chuyển trạng thái.\n2. **Phát hiện bất thường** hoặc giai đoạn dữ liệu có hành vi khác biệt.\n3. **Tóm tắt chuỗi dài** thành các đoạn có ý nghĩa (piecewise constant / piecewise linear) giúp trực quan, dễ hiểu hơn.\n4. **Hỗ trợ mô hình học máy** bằng cách giảm nhiễu và giảm chiều dữ liệu.\n5. **Phân tích theo từng giai đoạn**, ví dụ so sánh hành vi hệ thống trước và sau một sự kiện/chiến dịch đặc biệt."
      },
      {
        id: "eq-11",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 11 (Chương 3): Kỹ thuật cửa sổ trượt hoạt động như thế nào trong trích chọn đặc trưng? Giải thích ý nghĩa của kích thước cửa sổ và bước trượt.",
        keyPointsSummary: [
          "Cơ chế trượt cửa sổ độ dài cố định $W$ với bước dịch $S$ và công thức $\\text{Window}_i$.",
          "Ý nghĩa & đánh đổi của $W$ (nhỏ = nhạy nhưng nhiễu; lớn = mượt nhưng mất chi tiết ngắn hạn).",
          "Ý nghĩa của $S$ ($S=1$ chồng lấn nhiều; $S$ lớn ít cửa sổ, nhanh hơn)."
        ],
        answer:
          "**1. Cơ chế hoạt động:** Cửa sổ trượt (Sliding/Rolling Window) lấy các đoạn con có độ dài cố định bằng cách trượt một cửa sổ dọc theo trục thời gian của chuỗi $X = (x_1, \\dots, x_T)$. Cửa sổ thứ $i$ có dạng:\n$$\\text{Window}_i = \\left[x_{1+(i-1)S},\\; x_{2+(i-1)S},\\; \\dots,\\; x_{W+(i-1)S}\\right]$$\nTrên mỗi cửa sổ, ta trích xuất các đặc trưng tóm tắt như Mean, Variance, Max, Min, Range, Skewness, Entropy hoặc đặc trưng miền tần số.\n\n**2. Ý nghĩa hai tham số:**\n- **Kích thước cửa sổ $W$ (Window Size):** Cho biết mỗi đoạn con chứa bao nhiêu quan sát. $W$ nhỏ giúp phản ứng nhanh với biến đổi cục bộ nhưng dễ bị nhiễu; $W$ lớn cho đặc trưng mượt và ổn định hơn nhưng có thể làm mờ biến động ngắn hạn.\n- **Bước trượt $S$ (Step Size):** Cho biết mỗi lần cửa sổ dịch sang phải bao nhiêu vị trí. Khi $S = 1$, các cửa sổ chồng lấn tối đa (giữ nhiều thông tin); khi $S$ lớn, số cửa sổ ít hơn nên giảm khối lượng tính toán nhưng kém mịn hơn."
      },
      {
        id: "eq-12",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 12 (Chương 3): Trình bày 3 điều kiện để một chuỗi thời gian được coi là chuỗi dừng yếu.",
        keyPointsSummary: [
          "Điều kiện 1: Trung bình không đổi $E[Y_t] = \\mu$.",
          "Điều kiện 2: Phương sai hữu hạn và không đổi $\\text{Var}(Y_t) = \\sigma^2 < \\infty$.",
          "Điều kiện 3: Hiệp phương sai chỉ phụ thuộc độ trễ $\\text{Cov}(Y_t, Y_{t-k}) = \\gamma(k)$."
        ],
        answer:
          "Một chuỗi thời gian $\\{Y_t\\}$ được gọi là **dừng yếu (Weakly Stationary)** nếu tồn tại mô-men bậc nhất, bậc hai và thỏa mãn đồng thời 3 điều kiện sau:\n\n1. **Kỳ vọng (trung bình) không đổi theo thời gian:**\n$$E[Y_t] = \\mu, \\quad \\forall t$$\n2. **Phương sai hữu hạn và không đổi theo thời gian:**\n$$\\text{Var}(Y_t) = \\sigma^2 < \\infty, \\quad \\forall t$$\n3. **Hiệp phương sai giữa hai thời điểm chỉ phụ thuộc độ trễ $k$, không phụ thuộc thời điểm tuyệt đối $t$:**\n$$\\text{Cov}(Y_t, Y_{t-k}) = \\gamma(k), \\quad \\forall t, k$$\n\n**Ý nghĩa:** Mối quan hệ thống kê giữa hai điểm cách nhau $k$ bước là đồng nhất ở mọi vị trí trong chuỗi, nhờ đó mô hình thống kê có thể ước lượng số lượng tham số hữu hạn và suy luận ổn định cho tương lai."
      },
      {
        id: "eq-13",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 13 (Chương 3): Trình bày khái niệm và ý nghĩa của Hàm tự tương quan (ACF) và Hàm tự tương quan từng phần (PACF).",
        keyPointsSummary: [
          "Công thức $\\gamma(k)$ và ACF $\\rho(k) = \\gamma(k)/\\gamma(0)$, tính chất $\\rho(0)=1, |\\rho(k)|\\le 1$.",
          "Ý nghĩa đọc ACF (giảm chậm = không dừng; cắt cụt sau $q$ = MA(q)).",
          "Khái niệm PACF (tương quan trực tiếp loại bỏ trung gian) và ý nghĩa cắt cụt sau $p$ = AR(p)."
        ],
        answer:
          "**1. ACF (Autocorrelation Function — Hàm tự tương quan):**\n- Đo mức độ tương quan tuyến tính giữa chuỗi với chính nó ở các độ trễ $k$ khác nhau. Với tự hiệp phương sai $\\gamma(k) = \\text{Cov}(Y_t, Y_{t-k})$, hàm ACF là:\n$$\\rho(k) = \\frac{\\gamma(k)}{\\gamma(0)}, \\qquad \\rho(0) = 1, \\quad -1 \\le \\rho(k) \\le 1$$\n- **Ý nghĩa:**\n  - ACF giảm rất chậm → chuỗi có xu hướng, mùa vụ hoặc không dừng.\n  - ACF giảm nhanh về $0$ → chuỗi có thể khả dừng.\n  - **ACF cắt cụt sau độ trễ $q$** → gợi ý mô hình **MA(q)**.\n\n**2. PACF (Partial Autocorrelation Function — Hàm tự tương quan từng phần):**\n- Đo tương quan tuyến tính **trực tiếp** giữa $Y_t$ và $Y_{t-k}$ sau khi đã loại bỏ hoàn toàn ảnh hưởng của các độ trễ trung gian $Y_{t-1}, Y_{t-2}, \\dots, Y_{t-k+1}$ (tính thông qua hệ Yule-Walker).\n- **Ý nghĩa:**\n  - **PACF cắt cụt sau độ trễ $p$** → gợi ý mô hình **AR(p)**.\n  - PACF kéo dài vô hạn → thường gặp ở mô hình MA hoặc ARMA."
      },
      {
        id: "eq-14",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 14 (Chương 3): Trình bày phương pháp lựa chọn đặc trưng dựa trên tri thức miền và so sánh ưu, nhược điểm với phương pháp tự động.",
        keyPointsSummary: [
          "Định nghĩa & ví dụ thực tế (ECG, động cơ rung động, tài chính).",
          "Ưu/nhược điểm của tri thức miền vs phương pháp tự động.",
          "Chiến lược tối ưu: kết hợp cả hai."
        ],
        answer:
          "**1. Khái niệm & Ví dụ:** Lựa chọn đặc trưng dựa trên tri thức miền (Domain Knowledge) là việc tận dụng hiểu biết chuyên ngành về bản chất vật lý/nghiệp vụ của dữ liệu để thiết kế và chọn lọc đặc trưng. Ví dụ: bác sĩ chọn nhịp tim, khoảng RR, biên độ sóng ECG; kỹ sư chọn năng lượng dải tần rung 10–30 Hz của động cơ; chuyên gia tài chính chọn daily return, volatility và khối lượng giao dịch.\n\n**2. Ưu và nhược điểm của Tri thức miền:**\n- **Ưu điểm:** Đặc trưng có ý nghĩa thực tế rõ ràng, dễ giải thích; giảm chiều ngay từ đầu; rất hiệu quả khi dữ liệu ít hoặc nhiều nhiễu; giảm nguy cơ mô hình học quan hệ giả/lỗi cảm biến.\n- **Nhược điểm:** Phụ thuộc trình độ chuyên gia; có thể bỏ sót mẫu ẩn mà con người không nhìn thấy; khó mở rộng khi dữ liệu rất lớn và đa nguồn.\n\n**3. So sánh với Phương pháp tự động (PCA, Tree-based importance, Deep Learning):** Phương pháp tự động chạy nhanh, mở rộng tốt và tìm được mẫu ẩn nhưng khó giải thích và dễ chọn đặc trưng vô nghĩa khi ít dữ liệu.\n- **Chiến lược tối ưu:** Kết hợp cả hai — bắt đầu bằng **tri thức miền** để thu hẹp không gian đặc trưng hợp lý, rồi dùng **kỹ thuật tự động** để tinh chỉnh."
      },
      {
        id: "eq-15",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 15 (Chương 4): Trình bày công thức tổng quát và ý nghĩa của mô hình tự hồi quy AR(p).",
        keyPointsSummary: [
          "Công thức $Y_t = c + \\sum_{i=1}^p \\phi_i Y_{t-i} + \\varepsilon_t$ và giả thiết nhiễu trắng.",
          "Ý nghĩa (giá trị hiện tại phụ thuộc quá khứ của chính nó).",
          "Đa thức đặc trưng $\\phi(B) = 0$ và điều kiện dừng (mọi nghiệm nằm ngoài vòng tròn đơn vị)."
        ],
        answer:
          "**1. Khái niệm & Công thức tổng quát:** Mô hình tự hồi quy bậc $p$ — $\\text{AR}(p)$ mô tả giá trị hiện tại của chuỗi bằng tổ hợp tuyến tính của $p$ giá trị quá khứ của chính nó cộng nhiễu trắng:\n$$Y_t = c + \\phi_1 Y_{t-1} + \\phi_2 Y_{t-2} + \\dots + \\phi_p Y_{t-p} + \\varepsilon_t$$\ntrong đó $p$ là bậc hồi quy, $c$ là hằng số, $\\phi_1, \\dots, \\phi_p$ là các hệ số tự hồi quy, và $\\varepsilon_t$ là nhiễu trắng ($E[\\varepsilon_t] = 0$, $\\text{Var}(\\varepsilon_t) = \\sigma_\\varepsilon^2$).\n\n**2. Ý nghĩa:** Phù hợp với các chuỗi có 'quán tính' phụ thuộc mạnh vào lịch sử của chính nó (ví dụ nhiệt độ hôm nay liên hệ chặt với nhiệt độ vài ngày trước, GDP, lãi suất). PACF của AR(p) cắt cụt sau lag $p$, còn ACF suy giảm vô hạn.\n\n**3. Điều kiện dừng:** Viết đa thức đặc trưng theo toán tử trễ $B$:\n$$\\phi(B) = 1 - \\phi_1 B - \\phi_2 B^2 - \\dots - \\phi_p B^p = 0$$\nMô hình AR(p) dừng khi và chỉ khi **mọi nghiệm (thực hoặc phức) của $\\phi(B) = 0$ đều nằm ngoài vòng tròn đơn vị** ($|B_i| > 1$). Đặc biệt với AR(1) là $|\\phi_1| < 1$."
      },
      {
        id: "eq-16",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 16 (Chương 4): Trình bày công thức và đặc điểm của mô hình trung bình động MA(q). Tại sao mô hình MA luôn có tính dừng?",
        keyPointsSummary: [
          "Công thức $Y_t = \\mu + \\varepsilon_t + \\sum_{i=1}^q \\theta_i \\varepsilon_{t-i}$.",
          "Đặc điểm: phụ thuộc cú sốc quá khứ, ACF cắt cụt sau lag $q$, PACF kéo dài vô hạn.",
          "Chứng minh MA(q) luôn dừng: tính $E[Y_t] = \\mu$ và $\\text{Var}(Y_t) = \\sigma_\\varepsilon^2(1 + \\sum \\theta_i^2)$ không phụ thuộc $t$."
        ],
        answer:
          "**1. Công thức tổng quát MA(q):** Mô hình trung bình động mô tả giá trị hiện tại dựa trên nhiễu trắng hiện tại và $q$ cú sốc (nhiễu trắng) trong quá khứ:\n$$Y_t = \\mu + \\varepsilon_t + \\theta_1 \\varepsilon_{t-1} + \\theta_2 \\varepsilon_{t-2} + \\dots + \\theta_q \\varepsilon_{t-q}$$\ntrong đó $q$ là bậc trung bình động và $\\varepsilon_t$ là nhiễu trắng ($E[\\varepsilon_t]=0, \\text{Var}(\\varepsilon_t)=\\sigma_\\varepsilon^2$).\n\n**2. Đặc điểm:**\n- Không dùng trực tiếp giá trị $Y_{t-1}$ mà dùng các cú sốc quá khứ $\\varepsilon_{t-1}, \\dots, \\varepsilon_{t-q}$.\n- **ACF cắt cụt sau độ trễ $q$** ($\\rho(k) = 0$ với mọi $k > q$), trong khi **PACF kéo dài vô hạn**.\n- Điều kiện khả nghịch: nghiệm đa thức $\\theta(B)=0$ nằm ngoài vòng tròn đơn vị.\n\n**3. Tại sao MA(q) luôn dừng?**\nVì $Y_t$ là tổng **hữu hạn** của các biến nhiễu trắng độc lập nên:\n- Kỳ vọng: $$E[Y_t] = \\mu$$ (hằng số).\n- Phương sai: $$\\text{Var}(Y_t) = \\sigma_\\varepsilon^2\\left(1 + \\theta_1^2 + \\theta_2^2 + \\dots + \\theta_q^2\\right) < \\infty$$ (hữu hạn, không đổi).\n- Hiệp phương sai $\\gamma(k)$ chỉ phụ thuộc độ trễ $k$ (và bằng $0$ khi $k > q$).\nCả 3 điều kiện dừng yếu đều thỏa mãn **với mọi giá trị tham số $\\theta_i$**."
      },
      {
        id: "eq-17",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 17 (Chương 4): Mô hình ARIMA là gì? Hãy giải thích ý nghĩa của 3 tham số $(p, d, q)$.",
        keyPointsSummary: [
          "Định nghĩa ARIMA = AR + I + MA và công thức tổng quát $\\phi(B)(1-B)^d Y_t = c + \\theta(B)\\varepsilon_t$.",
          "Giải thích rõ $p$ (bậc AR), $d$ (bậc sai phân), $q$ (bậc MA).",
          "Liên hệ với ARMA khi $d = 0$."
        ],
        answer:
          "**1. Khái niệm:** **ARIMA** (Autoregressive Integrated Moving Average) là mô hình thống kê tổng quát kết hợp ba thành phần: Tự hồi quy (**AR**), Sai phân làm dừng (**I — Integrated**) và Trung bình động (**MA**), cho phép mô hình hóa trực tiếp các chuỗi không dừng ở giá trị trung bình.\n\n**2. Công thức tổng quát:**\n$$\\phi(B)(1 - B)^d Y_t = c + \\theta(B)\\varepsilon_t$$\ntrong đó $\\phi(B) = 1 - \\phi_1 B - \\dots - \\phi_p B^p$ và $\\theta(B) = 1 + \\theta_1 B + \\dots + \\theta_q B^q$ (hoặc dạng trừ tùy quy ước dấu).\n\n**3. Ý nghĩa 3 tham số $(p, d, q)$:**\n- **$p$ (bậc AR):** Số giá trị quá khứ của chuỗi đã sai phân được đưa vào hồi quy.\n- **$d$ (bậc sai phân — Integrated):** Số lần lấy sai phân tối thiểu để biến chuỗi không dừng thành chuỗi dừng ($Z_t = (1-B)^d Y_t$).\n- **$q$ (bậc MA):** Số sai số (nhiễu trắng) quá khứ được đưa vào mô hình.\n\n**Nhận xét:** Khi $d = 0$, $\\text{ARIMA}(p, 0, q)$ suy biến thành $\\text{ARMA}(p, q)$ áp dụng cho chuỗi gốc đã dừng."
      },
      {
        id: "eq-18",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 18 (Chương 4): Mô hình VAR được sử dụng khi nào và khác gì so với mô hình AR thông thường?",
        keyPointsSummary: [
          "Định nghĩa & công thức $\\mathbf{Y}_t = \\mathbf{c} + A_1 \\mathbf{Y}_{t-1} + \\dots + A_p \\mathbf{Y}_{t-p} + \\boldsymbol{\\varepsilon}_t$.",
          "Khi nào dùng: nhiều chuỗi tương tác qua lại lẫn nhau, không cần giả định nhân quả cứng nhắc.",
          "Khác biệt AR (đơn biến) vs VAR (đa biến, ma trận hệ số $A_i$, ví dụ lãi suất–lạm phát–GDP)."
        ],
        answer:
          "**1. Khái niệm & Công thức:** **VAR (Vector Autoregression)** là mô hình tự hồi quy mở rộng cho nhiều chuỗi thời gian đồng thời. Với vector $k$ biến $\\mathbf{Y}_t$ tại thời điểm $t$, mô hình $\\text{VAR}(p)$ có dạng:\n$$\\mathbf{Y}_t = \\mathbf{c} + A_1 \\mathbf{Y}_{t-1} + A_2 \\mathbf{Y}_{t-2} + \\dots + A_p \\mathbf{Y}_{t-p} + \\boldsymbol{\\varepsilon}_t$$\ntrong đó $A_i$ là ma trận hệ số $k \\times k$ và $\\boldsymbol{\\varepsilon}_t$ là vector nhiễu trắng.\n\n**2. Khi nào sử dụng:** Khi tồn tại nhiều chuỗi thời gian có **tác động qua lại hai chiều** lẫn nhau và ta không muốn áp đặt cứng nhắc biến nào là độc lập, biến nào là phụ thuộc (ví dụ: GDP, lạm phát và lãi suất; giá hàng hóa và nhu cầu tiêu thụ; nhiều cảm biến trong hệ điều khiển).\n\n**3. Điểm khác biệt cốt lõi so với AR thông thường:**\n- **AR** là mô hình **đơn biến**: dự báo một chuỗi duy nhất chỉ dựa vào quá khứ của chính nó.\n- **VAR** là mô hình **đa biến**: mỗi biến trong vector $\\mathbf{Y}_t$ được dự báo đồng thời từ quá khứ của **chính nó** và quá khứ của **tất cả các biến còn lại** (tính ổn định kiểm tra qua trị riêng của Companion Matrix $|\\lambda| < 1$)."
      },
      {
        id: "eq-19",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 19 (Chương 4): Trình bày cấu trúc cơ bản của bộ lọc Kalman gồm phương trình trạng thái và phương trình quan sát.",
        keyPointsSummary: [
          "Vai trò bộ lọc Kalman (ước lượng Bayes đệ quy cho hệ tuyến tính Gaussian).",
          "Phương trình trạng thái $x_t = F_t x_{t-1} + B_t u_t + w_t$.",
          "Phương trình quan sát $y_t = H_t x_t + v_t$.",
          "Chu trình 2 bước lặp: Dự đoán (Predict) và Cập nhật (Update) qua Kalman Gain."
        ],
        answer:
          "**1. Khái niệm:** Bộ lọc Kalman (Kalman Filter) là thuật toán ước lượng Bayes đệ quy dùng để suy luận **trạng thái ẩn** của một hệ thống động tuyến tính có nhiễu Gaussian từ các quan sát đo đạc không hoàn hảo.\n\n**2. Hai phương trình cốt lõi (Mô hình không gian trạng thái):**\n- **Phương trình trạng thái (State Equation):** Mô tả sự tiến hóa của trạng thái ẩn theo thời gian:\n$$x_t = F_t x_{t-1} + B_t u_t + w_t$$\n  Trong đó: $x_t$ là vector trạng thái ẩn tại $t$; $F_t$ là ma trận chuyển trạng thái; $u_t$ là đầu vào điều khiển; $B_t$ là ma trận điều khiển; $w_t \\sim \\mathcal{N}(0, Q_t)$ là nhiễu quá trình.\n- **Phương trình quan sát (Measurement Equation):** Liên hệ trạng thái ẩn với đại lượng đo được:\n$$y_t = H_t x_t + v_t$$\n  Trong đó: $y_t$ là quan sát đo được; $H_t$ là ma trận quan sát; $v_t \\sim \\mathcal{N}(0, R_t)$ là nhiễu đo lường.\n\n**3. Cơ chế hoạt động 2 bước lặp:**\n- **Dự đoán (Predict):** Dự báo trạng thái $\\hat{x}_{t|t-1}$ và hiệp phương sai sai số $P_{t|t-1}$ từ bước trước.\n- **Cập nhật (Update):** Tính **Kalman Gain $K_t$** để kết hợp tối ưu giữa dự đoán mô hình và quan sát mới $y_t$, xử lý rất tốt dữ liệu thiếu mà không cần nội suy."
      },
      {
        id: "eq-20",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 20 (Chương 4): Hãy nêu 3 bài toán cơ bản của mô hình Markov ẩn (HMM) và các thuật toán giải quyết tương ứng.",
        keyPointsSummary: [
          "Khái niệm HMM với 3 thành phần $(A, B, \\pi)$.",
          "Bài toán 1: Đánh giá $P(O|\\lambda)$ → Forward / Forward–Backward.",
          "Bài toán 2: Giải mã $Q^* = \\arg\\max_Q P(Q|O,\\lambda)$ → Viterbi.",
          "Bài toán 3: Học tham số $(A, B, \\pi)$ → Baum–Welch (EM)."
        ],
        answer:
          "**Mô hình Markov ẩn (HMM)** giả định hệ thống có chuỗi trạng thái ẩn tuân theo tính chất Markov (đặc trưng bởi ma trận chuyển $A$, ma trận phát xạ $B$ và phân phối khởi tạo $\\pi$), và mỗi trạng thái ẩn sinh ra một quan sát.\n\n**Ba bài toán kinh điển và thuật toán tương ứng:**\n1. **Bài toán Đánh giá (Evaluation):** Biết tham số mô hình $\\lambda = (A, B, \\pi)$ và chuỗi quan sát $O$, tính xác suất mô hình sinh ra chuỗi quan sát đó:\n$$P(O \\mid \\lambda)$$\n   - **Thuật toán:** **Forward** hoặc **Forward–Backward**.\n2. **Bài toán Giải mã (Decoding):** Tìm chuỗi trạng thái ẩn $Q^*$ có khả năng cao nhất đã sinh ra chuỗi quan sát $O$:\n$$Q^* = \\arg\\max_Q P(Q \\mid O, \\lambda)$$\n   - **Thuật toán:** **Thuật toán Viterbi** (quy hoạch động + truy vết ngược).\n3. **Bài toán Học tham số (Learning):** Từ chuỗi quan sát $O$, ước lượng các tham số tối ưu $(A, B, \\pi)$ của mô hình HMM.\n   - **Thuật toán:** **Thuật toán Baum–Welch** (một trường hợp riêng của thuật toán EM — Expectation-Maximization)."
      },
      {
        id: "eq-21",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 21 (Chương 5): Nêu 3 điểm khác biệt cốt lõi giữa dữ liệu chuỗi thời gian và dữ liệu thông thường trong các bài toán học máy.",
        keyPointsSummary: [
          "1. Phụ thuộc theo thời gian: $Y_t = f(Y_{t-1}, Y_{t-2}, \\dots) + \\varepsilon_t$.",
          "2. Không i.i.d (vi phạm độc lập & đồng phân phối).",
          "3. Thứ tự quan sát cực kỳ quan trọng (không được shuffle; tránh Lookahead).",
          "Giải pháp: cửa sổ trượt, biến trễ, chia train/test theo thời gian."
        ],
        answer:
          "Ba điểm khác biệt cốt lõi giữa dữ liệu chuỗi thời gian và dữ liệu bảng (tabular) thông thường:\n\n1. **Phụ thuộc theo thời gian (Temporal Dependence):** Giá trị tại thời điểm hiện tại chịu ảnh hưởng trực tiếp từ các giá trị quá khứ:\n$$Y_t = f(Y_{t-1}, Y_{t-2}, \\dots) + \\varepsilon_t$$\n2. **Không độc lập và đồng phân phối (Non-i.i.d):** Các quan sát có tự tương quan và phân phối có thể trôi dạt (drift) theo thời gian. Việc chia train/test ngẫu nhiên hay dùng K-Fold truyền thống làm sai lệch đánh giá.\n3. **Thứ tự quan sát cực kỳ quan trọng:** Xáo trộn (shuffle) dữ liệu phá vỡ quan hệ nhân quả theo thời gian và gây ra lỗi nhìn trước (**Lookahead Bias / Data Leakage**).\n\n**Hệ quả triển khai:** Khi áp dụng học máy cho chuỗi thời gian, bắt buộc phải dùng kỹ thuật **cửa sổ trượt (sliding window)**, **biến trễ (lag features)**, mô hình chuỗi (sequence models) và **phân chia / đánh giá theo đúng trục thời gian** (Walk-forward validation)."
      },
      {
        id: "eq-22",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 22 (Chương 5): Trình bày ý tưởng của thuật toán DTW (Dynamic Time Warping) trong phân cụm chuỗi thời gian.",
        keyPointsSummary: [
          "Ý tưởng co giãn trục thời gian căn chỉnh 2 chuỗi lệch pha / khác tốc độ.",
          "Công thức quy hoạch động $D(i,j)$ và khoảng cách $\\text{DTW}(X,Y) = D(n,m)$.",
          "3 quy tắc ràng buộc & ý nghĩa ứng dụng."
        ],
        answer:
          "**1. Ý tưởng cốt lõi:** **DTW (Dynamic Time Warping — Độ xoắn thời gian động)** là thước đo khoảng cách giữa hai chuỗi thời gian cho phép **co giãn phi tuyến trục thời gian** để căn chỉnh các mẫu có hình dạng giống nhau dù chúng diễn ra lệch pha, khác tốc độ hoặc khác độ dài (khắc phục hạn chế căn chỉnh cứng 1–1 của khoảng cách Euclid).\n\n**2. Công thức Quy hoạch động:** Cho $X = [x_1, \\dots, x_n]$ và $Y = [y_1, \\dots, y_m]$, ma trận chi phí tích lũy $D(i, j)$ được tính đệ quy:\n$$D(i, j) = d(x_i, y_j) + \\min\\Big(D(i-1, j),\\; D(i, j-1),\\; D(i-1, j-1)\\Big)$$\ntrong đó khoảng cách cục bộ thường là $d(x_i, y_j) = |x_i - y_j|$ (hoặc $(x_i - y_j)^2$). Khoảng cách DTW giữa hai chuỗi là:\n$$\\text{DTW}(X, Y) = D(n, m)$$\n\n**3. Ba quy tắc & Ứng dụng:** Điểm đầu khớp điểm đầu, điểm cuối khớp điểm cuối; mọi điểm đều được khớp ít nhất 1 lần; đường đi chỉ tiến theo thời gian (đơn điệu). Rất hữu ích trong phân cụm và phân loại tín hiệu cảm biến, giọng nói, hoạt động người dùng và tín hiệu y sinh (ECG)."
      },
      {
        id: "eq-23",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 23 (Chương 5): Tại sao khi sử dụng CNN cho chuỗi thời gian, ta bắt buộc phải dùng Tích chập nhân quả (Causal Convolution)?",
        keyPointsSummary: [
          "Nhược điểm CNN thường (nhìn cả trái và phải → lộ tương lai $x_{t+1}, x_{t+2}$).",
          "Công thức Causal Convolution $y_t = \\sum_{i=0}^{K-1} w_i x_{t-i}$.",
          "Hậu quả nếu không dùng: Lookahead Bias / Data Leakage (kết quả test tốt ảo nhưng vô dụng thực tế)."
        ],
        answer:
          "**1. Hạn chế của CNN thông thường:** Trong xử lý ảnh, tích chập chuẩn lấy thông tin đối xứng ở cả bên trái và bên phải của một điểm. Nếu áp dụng trực tiếp vào bài toán dự báo chuỗi thời gian, bộ lọc tại thời điểm $t$ sẽ nhìn thấy các giá trị tương lai $x_{t+1}, x_{t+2}, \\dots$\n\n**2. Cơ chế Tích chập nhân quả (Causal Convolution):** Đảm bảo đầu ra $y_t$ tại thời điểm $t$ **chỉ phụ thuộc các đầu vào từ thời điểm $t$ trở về quá khứ**:\n$$y_t = \\sum_{i=0}^{K-1} w_i x_{t-i}$$\ntrong đó $K$ là kích thước kernel (có thể kết hợp **Tích chập giãn nở — Dilated Convolution** để nhìn xa hơn về quá khứ mà không tăng mạnh số tham số).\n\n**3. Hậu quả nếu không dùng:** Mô hình bị lỗi **nhìn trước (Lookahead Bias)** hay **rò rỉ dữ liệu (Data Leakage)** — điểm đánh giá trên tập kiểm tra rất cao nhưng hoàn toàn vô dụng khi triển khai dự báo thực tế vì tương lai chưa tồn tại."
      },
      {
        id: "eq-24",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 24 (Chương 5): Trình bày kiến trúc cơ bản và ưu điểm của LSTM so với RNN truyền thống.",
        keyPointsSummary: [
          "Hạn chế RNN truyền thống: $h_t = f(W_x x_t + W_h h_{t-1} + b)$ dễ bị Vanishing Gradient.",
          "Kiến trúc LSTM: Cell state $C_t$ + 3 cổng (Forget, Input, Output) và đủ 6 phương trình.",
          "3 ưu điểm nổi bật của LSTM."
        ],
        answer:
          "**1. Hạn chế của RNN truyền thống:** RNN cập nhật trạng thái ẩn qua từng bước $h_t = f(W_x x_t + W_h h_{t-1} + b)$. Khi chuỗi dài, quá trình lan truyền ngược theo thời gian gặp vấn đề **triệt tiêu đạo hàm (Vanishing Gradient)**, khiến mạng nhanh chóng quên thông tin ở xa trong quá khứ.\n\n**2. Kiến trúc cơ bản của LSTM (Long Short-Term Memory):** Bổ sung một **trạng thái ô nhớ (Cell State $C_t$)** đóng vai trò 'băng chuyền trí nhớ' và **3 cổng điều khiển**:\n$$\\begin{aligned} f_t &= \\sigma\\left(W_f [h_{t-1}, x_t] + b_f\\right) && (\\text{Cổng quên}) \\\\ i_t &= \\sigma\\left(W_i [h_{t-1}, x_t] + b_i\\right) && (\\text{Cổng đầu vào}) \\\\ \\tilde{C}_t &= \\tanh\\left(W_C [h_{t-1}, x_t] + b_C\\right) && (\\text{Trí nhớ ứng viên}) \\\\ C_t &= f_t \\odot C_{t-1} + i_t \\odot \\tilde{C}_t && (\\text{Cập nhật Cell State}) \\\\ o_t &= \\sigma\\left(W_o [h_{t-1}, x_t] + b_o\\right) && (\\text{Cổng đầu ra}) \\\\ h_t &= o_t \\odot \\tanh(C_t) && (\\text{Trạng thái ẩn}) \\end{aligned}$$\n\n**3. Ưu điểm so với RNN thường:**\n1. Ghi nhớ hiệu quả các **phụ thuộc dài hạn** nhờ đường truyền cộng tuyến tính của $C_t$ giúp giảm Vanishing Gradient.\n2. Có cơ chế cổng chọn lọc linh hoạt thông tin cần quên, cần lưu và cần xuất ra.\n3. Phù hợp với chuỗi dài phức tạp trong dữ liệu cảm biến, tài chính, y tế và ngôn ngữ."
      },
      {
        id: "eq-25",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 25 (Chương 5): Viết công thức và giải thích các chỉ số đánh giá sai số dự báo hồi quy: MAE, RMSE và MAPE.",
        keyPointsSummary: [
          "Công thức & ý nghĩa MAE (ít nhạy outlier).",
          "Công thức & ý nghĩa RMSE (phạt nặng lỗi lớn).",
          "Công thức & ý nghĩa MAPE (phần trăm trực quan, tránh $y_i = 0$)."
        ],
        answer:
          "Giả sử $y_i$ là giá trị thực tế, $\\hat{y}_i$ là giá trị dự báo và $n$ là số mẫu:\n\n1. **MAE (Mean Absolute Error — Sai số tuyệt đối trung bình):**\n$$\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i - \\hat{y}_i|$$\n   - **Ý nghĩa:** Đo độ lớn sai số trung bình cùng đơn vị với dữ liệu gốc, dễ hiểu và **ít bị ảnh hưởng bởi ngoại lai** hơn RMSE.\n\n2. **RMSE (Root Mean Squared Error — Căn bậc hai sai số toàn phương trung bình):**\n$$\\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}$$\n   - **Ý nghĩa:** Do bình phương sai số nên **phạt rất nặng các sai số lớn** (outlier), phù hợp khi sai số lớn gây hậu quả nghiêm trọng.\n\n3. **MAPE (Mean Absolute Percentage Error — Sai số phần trăm tuyệt đối trung bình):**\n$$\\text{MAPE} = \\frac{100\\%}{n}\\sum_{i=1}^{n}\\left|\\frac{y_i - \\hat{y}_i}{y_i}\\right|$$\n   - **Ý nghĩa:** Biểu diễn sai số theo phần trăm (không phụ thuộc thang đo), rất trực quan để so sánh giữa các chuỗi khác nhau; **nhược điểm:** không xác định hoặc bùng nổ khi $y_i = 0$ hoặc rất gần $0$."
      },
      {
        id: "eq-26",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 26 (Chương 5): Trong bài toán phân loại chuỗi thời gian, hãy viết công thức định nghĩa Accuracy, Precision, Recall và F1-score.",
        keyPointsSummary: [
          "Định nghĩa 4 thành phần ma trận nhầm lẫn: TP, TN, FP, FN.",
          "4 công thức: Accuracy, Precision, Recall, F1-score.",
          "Ý nghĩa từng chỉ số & vai trò của F1 trên dữ liệu mất cân bằng."
        ],
        answer:
          "**1. Ma trận nhầm lẫn (Confusion Matrix):**\n- **TP (True Positive):** Dự đoán dương, thực tế dương.\n- **TN (True Negative):** Dự đoán âm, thực tế âm.\n- **FP (False Positive — Lỗi loại I):** Dự đoán dương sai (thực tế âm).\n- **FN (False Negative — Lỗi loại II):** Dự đoán âm sai (bỏ sót ca dương thực tế).\n\n**2. Công thức & Ý nghĩa:**\n$$\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN} \\qquad \\text{Precision} = \\frac{TP}{TP + FP}$$\n$$\\text{Recall} = \\frac{TP}{TP + FN} \\qquad F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$$\n- **Accuracy:** Tỷ lệ dự đoán đúng trên tổng số mẫu.\n- **Precision (Độ chính xác dương):** Trong các mẫu mô hình báo dương, có bao nhiêu phần trăm thực sự dương (giảm báo động giả).\n- **Recall (Độ nhạy / Độ phủ):** Trong các mẫu thực sự dương, mô hình phát hiện được bao nhiêu phần trăm (giảm bỏ sót sự cố).\n- **F1-score:** Trung bình điều hòa cân bằng giữa Precision và Recall, đặc biệt quan trọng khi dữ liệu mất cân bằng (như phát hiện sự cố bất thường hiếm gặp)."
      },
      {
        id: "eq-27",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 27 (Chương 6): Trình bày nguyên nhân khiến mô hình SARIMA cơ bản có thể dự báo ra tỷ lệ cúm âm và hạn chế của nó khi bắt các điểm ngoại lai.",
        keyPointsSummary: [
          "Công thức SARIMA$(p,d,q)(P,D,Q)_s$ (với $s=52$ tuần).",
          "Nguyên nhân dự báo âm: mô hình tuyến tính Gaussian trên toàn trục thực $\\mathbb{R}$, không có ràng buộc $Y_t \\ge 0$.",
          "3 hạn chế với ngoại lai & cách khắc phục bằng biến đổi Logarit $Z_t = \\log(Y_t + c)$."
        ],
        answer:
          "**1. Mô hình SARIMA:** Mở rộng ARIMA thêm thành phần mùa vụ chu kỳ $s$ (với dữ liệu cúm tuần là $s = 52$):\n$$\\Phi(B^s)\\phi(B)(1 - B)^d(1 - B^s)^D Y_t = \\Theta(B^s)\\theta(B)\\varepsilon_t$$\n\n**2. Nguyên nhân dự báo tỷ lệ cúm âm:**\nSARIMA là mô hình tuyến tính hoạt động trên toàn trục số thực $(-\\infty, +\\infty)$ với giả định nhiễu Gaussian nên **không có cơ chế nội tại ràng buộc đầu ra $Y_t \\ge 0$**. Khi chuỗi ở mức thấp hoặc có biến động mạnh, giá trị dự báo có thể rơi xuống nhỏ hơn $0$ — vô nghĩa về mặt thực tế y tế.\n\n**3. Hạn chế khi gặp ngoại lai (Outliers):**\n1. Nhạy cảm mạnh với điểm đột biến (ví dụ mùa dịch bùng phát bất thường).\n2. Điểm ngoại lai làm sai lệch ước lượng tham số mô hình.\n3. Dễ đánh giá quá cao đỉnh dịch trong tương lai, dẫn đến phân bổ quá mức nguồn lực y tế.\n\n**4. Cách khắc phục dự báo âm:** Biến đổi Logarit $Z_t = \\log(Y_t + c)\\;(c > 0)$, dự báo $\\hat{Z}_t$ rồi đổi ngược $\\hat{Y}_t = \\exp(\\hat{Z}_t) - c$ (vì $\\exp(\\cdot) > 0$ nên không bao giờ ra giá trị âm)."
      },
      {
        id: "eq-28",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 28 (Chương 6): Trong thuật toán phát hiện bất thường Seasonal Hybrid ESD của Twitter, Generalized ESD được áp dụng như thế nào?",
        keyPointsSummary: [
          "3 bước của Seasonal Hybrid ESD: Phân rã mùa vụ → Lấy phần dư → Chạy Generalized ESD.",
          "Công thức thống kê $R_i = \\max_j \\frac{|x_j - \\bar{x}|}{s}$ lặp lại (mở rộng Grubbs test).",
          "Ưu điểm: không nhầm dao động mùa vụ bình thường là bất thường."
        ],
        answer:
          "**Seasonal Hybrid ESD (Extreme Studentized Deviant)** của gói mã nguồn mở Twitter AnomalyDetection kết hợp phân rã mùa vụ với kiểm định thống kê Generalized ESD.\n\n**1. Quy trình 3 bước:**\n1. Phân rã chuỗi thời gian thành các thành phần mùa vụ, xu hướng và phần dư.\n2. Loại bỏ thành phần mùa vụ để thu được chuỗi phần dư.\n3. Áp dụng kiểm định **Generalized ESD** (mở rộng lặp của kiểm định Grubbs) trên phần dư để tìm các điểm bất thường (cả hai phía hoặc chỉ đỉnh dương).\n\n**2. Cách Generalized ESD hoạt động ở mỗi vòng lặp $i$:**\nTính thống kê độ lệch chuẩn hóa cực đại:\n$$R_i = \\max_j \\frac{|x_j - \\bar{x}|}{s}$$\ntrong đó $\\bar{x}$ là trung bình và $s$ là độ lệch chuẩn của chuỗi hiện tại. Điểm tạo ra $R_i$ lớn nhất là ứng viên ngoại lai (so sánh với giá trị tới hạn), sau đó được tạm loại bỏ khỏi tập và quá trình lặp lại đến số ngoại lai tối đa $k$.\n\n**3. Ưu điểm:** Nhờ khử mùa vụ trước, thuật toán không nhầm các đỉnh mùa vụ bình thường (như giờ cao điểm lưu lượng web) thành điểm bất thường."
      },
      {
        id: "eq-29",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 29 (Chương 6): Khi xây dựng mô hình dự báo tài chính, tại sao daily return và daily volatility được sử dụng làm đầu vào thay vì dự báo trực tiếp giá cổ phiếu?",
        keyPointsSummary: [
          "Giá cổ phiếu không dừng và giống Random Walk → mô hình dễ học xu hướng giả, đồ thị 'đẹp ảo'.",
          "Công thức Daily Return $r_t = (P_t - P_{t-1})/P_{t-1}$ hoặc Log-return $\\ln(P_t/P_{t-1})$ (ổn định hơn, phản ánh biến động tương đối).",
          "Công thức Daily Volatility $\\sigma_t$ (độ lệch chuẩn lợi nhuận trong cửa sổ hoặc High − Low) đo rủi ro."
        ],
        answer:
          "**1. Vấn đề của việc dự báo trực tiếp giá cổ phiếu $P_t$:**\nGiá cổ phiếu mang tính **không dừng (non-stationary)**, có xu hướng trôi dạt lớn qua nhiều giai đoạn và hành xử rất gần quá trình **Bước đi ngẫu nhiên (Random Walk)** (giá ngày mai gần bằng giá hôm nay). Nếu mô hình hóa trực tiếp $P_t$, mô hình dễ học mẹo 'lấy lại giá hôm qua' tạo biểu đồ trông rất sát nhưng vô nghĩa và khó tổng quát.\n\n**2. Vai trò của Daily Return (Lợi nhuận hàng ngày):**\n$$r_t = \\frac{P_t - P_{t-1}}{P_{t-1}} \\qquad \\text{hoặc Log-return: } r_t = \\ln\\left(\\frac{P_t}{P_{t-1}}\\right)$$\nPhản ánh tốc độ thay đổi tương đối, gần tính dừng hơn giá gốc và so sánh được giữa các cổ phiếu có mức giá khác nhau.\n\n**3. Vai trò của Daily Volatility (Biến động hàng ngày):**\n$$\\sigma_t = \\sqrt{\\frac{1}{W-1}\\sum_{i=t-W+1}^{t}(r_i - \\bar{r})^2} \\qquad (\\text{hoặc } \\text{High}_t - \\text{Low}_t)$$\nĐo lường mức độ dao động / rủi ro thị trường.\n\n**Kết luận:** Dùng return và volatility (cùng khối lượng giao dịch trước đó) giúp mô hình học đúng động lực biến động thực sự của thị trường thay vì chạy theo mức giá không dừng."
      },
      {
        id: "eq-30",
        category: "Lý thuyết đề cương",
        difficulty: "Trung bình",
        question: "Câu 30 (Chương 6): Lỗi Lookahead trong chuẩn hóa dữ liệu tài chính là gì? Trình bày cách dùng EWMA để khắc phục.",
        keyPointsSummary: [
          "Định nghĩa Lookahead và ví dụ sai lầm khi dùng MinMaxScaler trên toàn bộ chuỗi.",
          "Công thức cập nhật EWMA: $\\mu_t$, $v_t$ chỉ dựa trên quá khứ.",
          "Công thức chuẩn hóa không nhìn trước $z_t = (x_t - \\mu_{t-1}) / \\sqrt{v_{t-1}}$."
        ],
        answer:
          "**1. Lỗi Lookahead trong chuẩn hóa dữ liệu tài chính:**\nLà lỗi vô tình sử dụng thông tin từ **tương lai** để tiền xử lý hoặc chuẩn hóa dữ liệu trong quá khứ. Ví dụ phổ biến: áp dụng `MinMaxScaler` trên toàn bộ tập dữ liệu:\n$$x_t^{\\text{scaled}} = \\frac{x_t - x_{\\min}^{\\text{all}}}{x_{\\max}^{\\text{all}} - x_{\\min}^{\\text{all}}}$$\nKhi đó đỉnh $x_{\\max}^{\\text{all}}$ và đáy $x_{\\min}^{\\text{all}}$ xảy ra trong tương lai đã lọt vào biểu diễn của dữ liệu quá khứ, khiến kết quả kiểm thử trở nên **tốt ảo** nhưng thất bại hoàn toàn trong giao dịch thực tế.\n\n**2. Cách khắc phục bằng EWMA (Exponentially Weighted Moving Average):**\nCập nhật đệ quy trung bình động và phương sai động chỉ từ quá khứ:\n$$\\mu_t = \\lambda x_t + (1 - \\lambda)\\mu_{t-1}$$\n$$v_t = \\lambda(x_t - \\mu_t)^2 + (1 - \\lambda)v_{t-1}$$\nKhi chuẩn hóa quan sát tại thời điểm $t$, sử dụng thống kê đã biết ở thời điểm **$t - 1$**:\n$$z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}}$$\nNhư vậy, tại mọi thời điểm $t$, mô hình hoàn toàn chỉ sử dụng thông tin quá khứ và triệt tiêu triệt để lỗi nhìn trước."
      },
      {
        id: "eq-31",
        category: "Lý thuyết đề cương",
        difficulty: "Dễ",
        question: "Câu 31 (Chương 6): Trình bày 3 thành phần chính tạo nên mô hình dự báo hồi quy cộng tính Prophet của Facebook.",
        keyPointsSummary: [
          "Phương trình hồi quy cộng tính $y(t) = g(t) + s(t) + h(t) + \\varepsilon_t$.",
          "3 thành phần: $g(t)$ xu hướng, $s(t)$ mùa vụ Fourier, $h(t)$ ngày lễ/sự kiện.",
          "Ưu điểm và lưu ý hoạt động tốt nhất trên dữ liệu hàng ngày (daily data)."
        ],
        answer:
          "**Prophet** (mã nguồn mở của Facebook) mô hình hóa chuỗi thời gian bằng một **mô hình hồi quy cộng tính phi tham số**:\n$$y(t) = g(t) + s(t) + h(t) + \\varepsilon_t$$\n\n**Ba thành phần chính:**\n1. **$g(t)$ — Thành phần xu hướng (Trend):** Mô tả sự tăng/giảm dài hạn phi chu kỳ, có thể là đường cong **tuyến tính từng đoạn (piecewise linear)** tự bắt các điểm đổi xu hướng, hoặc đường cong **logistic** khi tăng trưởng có điểm bão hòa (saturation point).\n2. **$s(t)$ — Thành phần mùa vụ (Seasonality):** Mô tả các biến động lặp lại theo chu kỳ năm, tuần, ngày; thường được biểu diễn linh hoạt bằng **chuỗi Fourier**.\n3. **$h(t)$ — Thành phần ngày lễ / sự kiện (Holidays):** Mô tả ảnh hưởng đặc biệt của các ngày lễ tùy chỉnh (Tết, Black Friday, ngày lễ quốc gia).\n\nTrong đó $\\varepsilon_t$ là sai số phần dư ngẫu nhiên. **Ưu điểm & Lưu ý:** Dễ diễn giải, API đơn giản (Python/R), chịu được dữ liệu thiếu và ngoại lai vừa phải; hoạt động **đáng tin cậy nhất cho dữ liệu hàng ngày (daily data)**."
      },

      /* ========== 19 BÀI TẬP ĐỀ CƯƠNG CÓ LỜI GIẢI CHI TIẾT (Ch.2 – Ch.6) ========== */
      {
        id: "eq-32",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 1 (Ch.2 — Điền khuyết): Cho chuỗi nhiệt độ theo giờ $[30, 31, \\text{NaN}, 33, 34, \\text{NaN}, 36]$. Hãy điền `NaN` bằng Forward Fill, SMA với $k=2$ và Nội suy tuyến tính.",
        keyPointsSummary: [
          "Thiếu tại $t=3$ và $t=6$.",
          "FFill: $[30, 31, 31, 33, 34, 34, 36]$.",
          "SMA ($k=2$, không nhìn trước): $[30, 31, 30.5, 33, 34, 33.5, 36]$.",
          "Nội suy tuyến tính: $[30, 31, 32, 33, 34, 35, 36]$."
        ],
        answer:
          "Đánh chỉ số $t = 1, 2, \\dots, 7$; hai vị trí thiếu là $t = 3$ và $t = 6$.\n\n**1. Forward Fill** ($\\hat{x}_t = x_{t-1}$):\n- $\\hat{x}_3 = x_2 = 31$; $\\hat{x}_6 = x_5 = 34$.\n- Kết quả: $[30, 31, 31, 33, 34, 34, 36]$.\n\n**2. SMA không nhìn trước với $k = 2$** ($\\hat{x}_t = \\frac{x_{t-1} + x_{t-2}}{2}$):\n- $\\hat{x}_3 = \\frac{31 + 30}{2} = 30.5$\n- $\\hat{x}_6 = \\frac{34 + 33}{2} = 33.5$\n- Kết quả: $[30, 31, 30.5, 33, 34, 33.5, 36]$.\n\n**3. Nội suy tuyến tính** ($\\hat{x}_t = x_a + \\frac{t-a}{b-a}(x_b - x_a)$):\n- Tại $t = 3$ giữa $(2, 31)$ và $(4, 33)$: $\\hat{x}_3 = 31 + \\frac{3-2}{4-2}(33 - 31) = 32$.\n- Tại $t = 6$ giữa $(5, 34)$ và $(7, 36)$: $\\hat{x}_6 = 34 + \\frac{6-5}{7-5}(36 - 34) = 35$.\n- Kết quả: $[30, 31, 32, 33, 34, 35, 36]$.\n\n**Nhận xét:** Nội suy tuyến tính mượt nhất vì chuỗi tăng đều; SMA dùng thuần quá khứ nên phù hợp cho bài toán dự báo."
      },
      {
        id: "eq-33",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 2 (Ch.2 — Điền khuyết nhị phân): Cho chuỗi trạng thái bật/tắt máy bơm $[0, 1, 1, \\text{NaN}, \\text{NaN}, 0, 1]$. Điền bằng Forward Fill, Backward Fill và giải thích vì sao nội suy tuyến tính không phù hợp.",
        keyPointsSummary: [
          "Thiếu tại $t=4, 5$.",
          "FFill: $[0, 1, 1, 1, 1, 0, 1]$; BFill: $[0, 1, 1, 0, 0, 0, 1]$.",
          "Nội suy tuyến tính tạo $0.667, 0.333$ vô nghĩa với trạng thái 0/1."
        ],
        answer:
          "Vị trí thiếu tại $t = 4$ và $t = 5$.\n\n**1. Forward Fill:** Thay cả hai vị trí bằng giá trị hợp lệ gần nhất phía trước ($x_3 = 1$):\n$$[0, 1, 1, 1, 1, 0, 1]$$\n\n**2. Backward Fill:** Thay cả hai vị trí bằng giá trị hợp lệ gần nhất phía sau ($x_6 = 0$):\n$$[0, 1, 1, 0, 0, 0, 1]$$\n\n**3. Giải thích vì sao nội suy tuyến tính không phù hợp:**\nDữ liệu là trạng thái rời rạc bật/tắt chỉ nhận $0$ hoặc $1$. Nếu nội suy tuyến tính giữa $(3, 1)$ và $(6, 0)$:\n$$\\hat{x}_4 = 1 + \\frac{4-3}{6-3}(0 - 1) = 0.667, \\qquad \\hat{x}_5 = 1 + \\frac{5-3}{6-3}(0 - 1) = 0.333$$\nCác giá trị thập phân $0.667$ và $0.333$ không có ý nghĩa vật lý đối với trạng thái bật/tắt của máy bơm. Do đó Forward Fill hoặc Backward Fill phù hợp hơn."
      },
      {
        id: "eq-34",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 3 (Ch.2 — Điền khuyết CMA & Linear): Cho chuỗi $[10, 12, \\text{NaN}, 18, 22]$. Khôi phục giá trị khuyết bằng CMA ($k=1$) và Nội suy tuyến tính.",
        keyPointsSummary: [
          "Thiếu tại $t=3$ nằm giữa $(2, 12)$ và $(4, 18)$.",
          "CMA ($k=1$): $\\hat{x}_3 = (12+18)/2 = 15$.",
          "Nội suy tuyến tính: $\\hat{x}_3 = 12 + \\frac{3-2}{4-2}(18-12) = 15$."
        ],
        answer:
          "Vị trí thiếu nằm tại $t = 3$.\n\n**1. Trung bình động hai phía (CMA) với $k = 1$:**\n$$\\hat{x}_t = \\frac{x_{t-1} + x_{t+1}}{2} \\implies \\hat{x}_3 = \\frac{12 + 18}{2} = 15$$\n\n**2. Nội suy tuyến tính giữa $(2, 12)$ và $(4, 18)$:**\n$$\\hat{x}_3 = 12 + \\frac{3 - 2}{4 - 2}(18 - 12) = 12 + 3 = 15$$\n\n**Kết luận:** Cả hai phương pháp đều cho cùng kết quả $[10, 12, 15, 18, 22]$."
      },
      {
        id: "eq-35",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 4 (Ch.2 — Làm mịn SMA & WMA): Cho chuỗi doanh thu 6 tháng đầu năm $[10, 15, 12, 18, 20, 19]$. Làm mịn bằng SMA-3 và WMA với bộ trọng số $w = [0.5, 0.3, 0.2]$.",
        keyPointsSummary: [
          "SMA-3: $[-, -, 12.33, 15.00, 16.67, 19.00]$.",
          "WMA ($0.5 x_t + 0.3 x_{t-1} + 0.2 x_{t-2}$): $[-, -, 12.50, 15.60, 17.80, 19.10]$."
        ],
        answer:
          "**Công thức:** $\\text{SMA}_t = \\frac{x_t + x_{t-1} + x_{t-2}}{3}$ và $\\text{WMA}_t = 0.5 x_t + 0.3 x_{t-1} + 0.2 x_{t-2}$ (trọng số lớn nhất gán cho quan sát mới nhất).\n\n**Tính toán chi tiết:**\n- $\\text{SMA}_3 = \\frac{10+15+12}{3} = 12.33$; $\\text{WMA}_3 = 0.5(12) + 0.3(15) + 0.2(10) = 12.50$.\n- $\\text{SMA}_4 = \\frac{15+12+18}{3} = 15.00$; $\\text{WMA}_4 = 0.5(18) + 0.3(12) + 0.2(15) = 15.60$.\n- $\\text{SMA}_5 = \\frac{12+18+20}{3} = 16.67$; $\\text{WMA}_5 = 0.5(20) + 0.3(18) + 0.2(12) = 17.80$.\n- $\\text{SMA}_6 = \\frac{18+20+19}{3} = 19.00$; $\\text{WMA}_6 = 0.5(19) + 0.3(20) + 0.2(18) = 19.10$.\n\n| $t$ | $x_t$ | SMA-3 | WMA |\n|---|---|---|---|\n| 1 | 10 | - | - |\n| 2 | 15 | - | - |\n| 3 | 12 | 12.33 | 12.50 |\n| 4 | 18 | 15.00 | 15.60 |\n| 5 | 20 | 16.67 | 17.80 |\n| 6 | 19 | 19.00 | 19.10 |"
      },
      {
        id: "eq-36",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 5 (Ch.2 — Làm mịn EMA): Cho chuỗi $x_t = [5, 8, 9, 12, 11, 14]$. Làm mịn bằng EMA với $\\alpha = 0.4$, biết $\\text{EMA}_1 = x_1$.",
        keyPointsSummary: [
          "Công thức $\\text{EMA}_t = 0.4 x_t + 0.6 \\text{EMA}_{t-1}$.",
          "Kết quả: $[5.00, 6.20, 7.32, 9.19, 9.92, 11.55]$."
        ],
        answer:
          "**Công thức:** $\\text{EMA}_t = \\alpha x_t + (1 - \\alpha)\\text{EMA}_{t-1} = 0.4 x_t + 0.6 \\text{EMA}_{t-1}$.\n\n**Các bước tính:**\n- $\\text{EMA}_1 = x_1 = 5.00$\n- $\\text{EMA}_2 = 0.4(8) + 0.6(5.00) = 3.20 + 3.00 = 6.20$\n- $\\text{EMA}_3 = 0.4(9) + 0.6(6.20) = 3.60 + 3.72 = 7.32$\n- $\\text{EMA}_4 = 0.4(12) + 0.6(7.32) = 4.80 + 4.392 = 9.192 \\approx 9.19$\n- $\\text{EMA}_5 = 0.4(11) + 0.6(9.192) = 4.40 + 5.5152 = 9.9152 \\approx 9.92$\n- $\\text{EMA}_6 = 0.4(14) + 0.6(9.9152) = 5.60 + 5.9491 = 11.5491 \\approx 11.55$\n\n**Kết luận:** $\\text{EMA} = [5.00,\\; 6.20,\\; 7.32,\\; 9.19,\\; 9.92,\\; 11.55]$."
      },
      {
        id: "eq-37",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 6 (Ch.3 — Cửa sổ trượt Mean/Var): Cho $X = [2, 4, 6, 8, 10, 12]$. Tạo các đoạn cửa sổ con và tính Mean, Variance với: (1) $W = 3, S = 1$; (2) $W = 3, S = 2$.",
        keyPointsSummary: [
          "$W=3, S=1$: 4 cửa sổ, Mean $= 4, 6, 8, 10$; Var đều $= 8/3 \\approx 2.67$.",
          "$W=3, S=2$: 2 cửa sổ đủ $[2,4,6]$ và $[6,8,10]$, Mean $= 4, 8$; Var $= 2.67$."
        ],
        answer:
          "**Công thức trong cửa sổ kích thước $W$:** $\\bar{x} = \\frac{1}{W}\\sum_{i=1}^{W} x_i$ và $\\text{Var} = \\frac{1}{W}\\sum_{i=1}^{W}(x_i - \\bar{x})^2$.\n\n**Trường hợp 1: $W = 3, S = 1$** (4 cửa sổ):\n- Ví dụ cửa sổ 1 $[2, 4, 6]$: $\\bar{x} = \\frac{2+4+6}{3} = 4$; $\\text{Var} = \\frac{(2-4)^2+(4-4)^2+(6-4)^2}{3} = \\frac{8}{3} \\approx 2.67$.\n\n| Cửa sổ | Giá trị | Mean | Variance |\n|---|---|---|---|\n| 1 | $[2, 4, 6]$ | 4 | $8/3 \\approx 2.67$ |\n| 2 | $[4, 6, 8]$ | 6 | $8/3 \\approx 2.67$ |\n| 3 | $[6, 8, 10]$ | 8 | $8/3 \\approx 2.67$ |\n| 4 | $[8, 10, 12]$ | 10 | $8/3 \\approx 2.67$ |\n\n**Trường hợp 2: $W = 3, S = 2$** (chỉ lấy các cửa sổ đủ 3 phần tử):\n\n| Cửa sổ | Giá trị | Mean | Variance |\n|---|---|---|---|\n| 1 | $[2, 4, 6]$ | 4 | $8/3 \\approx 2.67$ |\n| 2 | $[6, 8, 10]$ | 8 | $8/3 \\approx 2.67$ |"
      },
      {
        id: "eq-38",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 7 (Ch.3 — Cửa sổ trượt Max/Min/Range): Cho chuỗi biên độ rung động $Y = [1, 5, 2, 8, 9, 4]$. Với $W = 4, S = 1$, trích xuất Max, Min và Range cho mỗi cửa sổ.",
        keyPointsSummary: [
          "3 cửa sổ độ dài 4.",
          "Kết quả (Max, Min, Range): $(8,1,7)$, $(9,2,7)$, $(9,2,7)$."
        ],
        answer:
          "**Công thức:** $\\text{Range} = \\text{Max} - \\text{Min}$. Số cửa sổ $= 6 - 4 + 1 = 3$.\n\n| Cửa sổ | Giá trị | Max | Min | Range |\n|---|---|---|---|---|\n| 1 | $[1, 5, 2, 8]$ | 8 | 1 | 7 |\n| 2 | $[5, 2, 8, 9]$ | 9 | 2 | 7 |\n| 3 | $[2, 8, 9, 4]$ | 9 | 2 | 7 |\n\n**Kết luận:** Cả 3 cửa sổ đều có $\\text{Range} = 7$ dù mức cực đại tăng từ $8$ lên $9$."
      },
      {
        id: "eq-39",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 8 (Ch.3 — Chứng minh tính dừng): Cho quá trình $x_t = \\beta_0 + \\beta_1 t + \\varepsilon_t$ (với $\\varepsilon_t$ là nhiễu trắng phương sai $\\sigma^2$). Chứng minh quá trình có dừng hay không.",
        keyPointsSummary: [
          "$E[x_t] = \\beta_0 + \\beta_1 t$ phụ thuộc $t$ nếu $\\beta_1 \\ne 0$.",
          "$\\text{Var}(x_t) = \\sigma^2$ không đổi.",
          "Kết luận: không dừng khi $\\beta_1 \\ne 0$; dừng khi $\\beta_1 = 0$."
        ],
        answer:
          "**Giả thiết:** $\\varepsilon_t$ là nhiễu trắng nên $E[\\varepsilon_t] = 0$, $\\text{Var}(\\varepsilon_t) = \\sigma^2$.\n\n**Bước 1 — Tính kỳ vọng:**\n$$E[x_t] = E[\\beta_0 + \\beta_1 t + \\varepsilon_t] = \\beta_0 + \\beta_1 t$$\nNếu $\\beta_1 \\ne 0$, kỳ vọng phụ thuộc vào thời gian $t$.\n\n**Bước 2 — Tính phương sai:**\n$$\\text{Var}(x_t) = \\text{Var}(\\varepsilon_t) = \\sigma^2 \\quad (\\text{không đổi theo } t)$$\n\n**Bước 3 — Kết luận:** Chuỗi dừng yếu yêu cầu trung bình không đổi theo $t$. Vì $E[x_t] = \\beta_0 + \\beta_1 t$ phụ thuộc $t$, quá trình **không dừng** khi $\\beta_1 \\ne 0$. Trong trường hợp đặc biệt $\\beta_1 = 0$ thì $x_t = \\beta_0 + \\varepsilon_t$ là chuỗi dừng."
      },
      {
        id: "eq-40",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 9 (Ch.3 — Tính phương sai và ACF của MA(1)): Cho mô hình $x_t = \\varepsilon_t - 0.5\\varepsilon_{t-1}$ ($\\text{Var}(\\varepsilon_t) = \\sigma^2$). Tính $\\gamma(0)$ và $\\rho(k)$ tại $k = 1, 2, 3$.",
        keyPointsSummary: [
          "Nhận diện MA(1) với $\\theta = -0.5$.",
          "$\\gamma(0) = 1.25\\sigma^2$, $\\gamma(1) = -0.5\\sigma^2$, $\\gamma(k) = 0\\;(k > 1)$.",
          "$\\rho(1) = -0.4$, $\\rho(2) = 0$, $\\rho(3) = 0$."
        ],
        answer:
          "Đây là mô hình MA(1): $x_t = \\varepsilon_t + \\theta\\varepsilon_{t-1}$ với $\\theta = -0.5$ và $\\text{Var}(\\varepsilon_t) = \\sigma^2$.\n\n1. **Phương sai $\\gamma(0)$:**\n$$\\gamma(0) = \\text{Var}(x_t) = (1 + \\theta^2)\\sigma^2 = \\big(1 + (-0.5)^2\\big)\\sigma^2 = 1.25\\sigma^2$$\n2. **Tự hiệp phương sai độ trễ 1:**\n$$\\gamma(1) = \\theta\\sigma^2 = -0.5\\sigma^2$$\n3. **Tự hiệp phương sai với $k > 1$:**\n$$\\gamma(k) = 0, \\quad \\forall k > 1$$\n4. **Hàm tự tương quan ACF $\\rho(k) = \\frac{\\gamma(k)}{\\gamma(0)}$:**\n$$\\rho(1) = \\frac{-0.5\\sigma^2}{1.25\\sigma^2} = -0.4, \\qquad \\rho(2) = 0, \\qquad \\rho(3) = 0$$\n\n**Kết luận:** $\\gamma(0) = 1.25\\sigma^2$, $\\rho(1) = -0.4$, $\\rho(2) = \\rho(3) = 0$ (ACF cắt cụt sau lag 1 đúng tính chất MA(1))."
      },
      {
        id: "eq-41",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 10 (Ch.3 — Chứng minh Random Walk & Sai phân bậc 1): Cho quá trình Random Walk $x_t = x_{t-1} + \\varepsilon_t$. Chứng minh chuỗi này không dừng nhưng sai phân bậc 1 $\\nabla x_t$ là chuỗi dừng.",
        keyPointsSummary: [
          "Triển khai $x_t = x_0 + \\sum_{i=1}^t \\varepsilon_i$.",
          "$E[x_t] = x_0$ nhưng $\\text{Var}(x_t) = t\\sigma^2$ phụ thuộc $t$ → không dừng.",
          "$\\nabla x_t = x_t - x_{t-1} = \\varepsilon_t$ là nhiễu trắng → dừng."
        ],
        answer:
          "**1. Chứng minh $x_t$ không dừng:**\nTừ phương trình lặp với $x_0$ là hằng số và $\\varepsilon_i$ là nhiễu trắng ($E[\\varepsilon_i]=0, \\text{Var}(\\varepsilon_i)=\\sigma^2$):\n$$x_t = x_0 + \\sum_{i=1}^{t} \\varepsilon_i$$\n- Kỳ vọng: $E[x_t] = x_0$ (hằng số).\n- Phương sai: $$\\text{Var}(x_t) = \\text{Var}\\left(\\sum_{i=1}^{t} \\varepsilon_i\\right) = t\\sigma^2$$\nVì phương sai tăng tuyến tính theo thời gian $t$ (vi phạm điều kiện dừng yếu thứ 2) nên Random Walk **không dừng**.\n\n**2. Chứng minh sai phân bậc 1 $\\nabla x_t$ là chuỗi dừng:**\n$$\\nabla x_t = x_t - x_{t-1} = \\varepsilon_t$$\nVì $\\varepsilon_t$ là nhiễu trắng có $E[\\nabla x_t] = 0$, $\\text{Var}(\\nabla x_t) = \\sigma^2$ không đổi và $\\text{Cov}(\\nabla x_t, \\nabla x_{t-k}) = 0\\;(k \\ne 0)$ nên $\\nabla x_t$ là **chuỗi dừng**."
      },
      {
        id: "eq-42",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 11 (Ch.4 — Điều kiện dừng AR(2)): Cho AR(2): $y_t = \\delta + 0.5 y_{t-1} + 0.3 y_{t-2} + \\varepsilon_t$. Thiết lập phương trình đặc trưng và kiểm tra tính dừng.",
        keyPointsSummary: [
          "$\\phi_1 = 0.5, \\phi_2 = 0.3 \\Rightarrow 1 - 0.5B - 0.3B^2 = 0$.",
          "Nghiệm $B_1 \\approx 1.17, B_2 \\approx -2.84$ đều thỏa $|B| > 1$ → dừng.",
          "Kiểm tra nhanh tam giác AR(2) đều thỏa."
        ],
        answer:
          "Mô hình AR(2) có $\\phi_1 = 0.5$ và $\\phi_2 = 0.3$.\n\n**1. Thiết lập phương trình đặc trưng theo toán tử trễ $B$:**\n$$1 - 0.5B - 0.3B^2 = 0 \\iff 0.3B^2 + 0.5B - 1 = 0$$\n\n**2. Giải phương trình:**\n$$B = \\frac{-0.5 \\pm \\sqrt{0.5^2 + 4 \\cdot 0.3 \\cdot 1}}{2 \\cdot 0.3} = \\frac{-0.5 \\pm \\sqrt{1.45}}{0.6} \\implies B_1 \\approx 1.17, \\quad B_2 \\approx -2.84$$\n\n**3. Kiểm tra điều kiện dừng:** Mọi nghiệm phải nằm ngoài vòng tròn đơn vị ($|B_i| > 1$). Vì $|1.17| > 1$ và $|-2.84| > 1$ nên mô hình **dừng**.\n\n**Kiểm chứng nhanh bằng 3 điều kiện AR(2):** $\\phi_1 + \\phi_2 = 0.8 < 1$, $\\phi_2 - \\phi_1 = -0.2 < 1$, $|\\phi_2| = 0.3 < 1$ → khớp hoàn toàn, mô hình **dừng**."
      },
      {
        id: "eq-43",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 12 (Ch.4 — Dừng & Khả nghịch MA(1)): Cho MA(1): $y_t = \\mu + \\varepsilon_t + 1.5 \\varepsilon_{t-1}$. Mô hình có dừng không? Có khả nghịch không?",
        keyPointsSummary: [
          "Tính dừng: Luôn dừng vì tổ hợp hữu hạn nhiễu trắng.",
          "Tính khả nghịch: $|\\theta| = 1.5 > 1$ (nghiệm $B = -0.667$ nằm trong vòng tròn đơn vị) → KHÔNG khả nghịch."
        ],
        answer:
          "Mô hình MA(1) có hệ số $\\theta = 1.5$.\n\n**1. Kiểm tra tính dừng:**\nMọi mô hình MA(q) đều **luôn dừng** vì là tổ hợp tuyến tính hữu hạn của các biến nhiễu trắng (kỳ vọng $\\mu$ và phương sai $(1+1.5^2)\\sigma^2 = 3.25\\sigma^2$ không đổi theo thời gian). Vậy mô hình này **dừng**.\n\n**2. Kiểm tra tính khả nghịch (Invertibility):**\n- Điều kiện khả nghịch cho MA(1) là $|\\theta| < 1$. Ở đây $|1.5| = 1.5 > 1$ nên mô hình **không khả nghịch**.\n- Kiểm tra qua nghiệm đa thức đặc trưng $\\theta(B) = 1 + 1.5B = 0 \\implies B = -\\frac{1}{1.5} \\approx -0.667$. Vì $|B| = 0.667 < 1$ (nằm **trong** vòng tròn đơn vị) nên không thỏa điều kiện khả nghịch."
      },
      {
        id: "eq-44",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 13 (Ch.4 — Nhận diện bậc ARIMA): Xác định bậc $(p, d, q)$ của mô hình ARIMA biết: chuỗi gốc không dừng, sai phân bậc 1 dừng, PACF của chuỗi sai phân cắt cụt sau lag 2, và ACF giảm dần theo hàm mũ.",
        keyPointsSummary: [
          "Sai phân bậc 1 dừng $\\Rightarrow d = 1$.",
          "PACF cắt cụt sau lag 2, ACF giảm dần hàm mũ $\\Rightarrow p = 2, q = 0$.",
          "Kết luận: $\\text{ARIMA}(2, 1, 0)$."
        ],
        answer:
          "**Bước 1 — Xác định $d$:** Chuỗi gốc không dừng, sau khi lấy sai phân bậc 1 thì dừng $\\implies d = 1$.\n\n**Bước 2 — Xác định $p$ và $q$ trên chuỗi đã dừng:**\n- PACF cắt cụt sau độ trễ 2 là dấu hiệu đặc trưng của thành phần tự hồi quy bậc 2 — $\\text{AR}(2)$.\n- ACF giảm dần theo hàm mũ khẳng định không có thành phần MA cắt cụt.\nSuy ra $p = 2,\\; q = 0$.\n\n**Kết luận:** Mô hình phù hợp là $\\text{ARIMA}(2, 1, 0)$."
      },
      {
        id: "eq-45",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 14 (Ch.4 — Yule-Walker AR(1)): Một chuỗi AR(1) có $r_1 = 0.6$ và phương sai mẫu $\\gamma(0) = 4$. Dùng phương trình Yule-Walker ước lượng $\\hat{\\phi}_1$ và $\\hat{\\sigma}^2$.",
        keyPointsSummary: [
          "$\\hat{\\phi}_1 = r_1 = 0.6$.",
          "$\\hat{\\sigma}^2 = \\gamma(0)(1 - \\hat{\\phi}_1^2) = 4(1 - 0.36) = 2.56$."
        ],
        answer:
          "Xét mô hình AR(1): $y_t = \\phi_1 y_{t-1} + \\varepsilon_t$.\n\n**1. Ước lượng $\\phi_1$:** Theo phương trình Yule-Walker của AR(1), $\\rho(1) = \\phi_1$. Thay $\\rho(1)$ bằng $r_1 = 0.6$:\n$$\\hat{\\phi}_1 = 0.6$$\n\n**2. Ước lượng phương sai nhiễu trắng $\\sigma^2$:**\nTừ công thức phương sai AR(1): $\\gamma(0) = \\frac{\\sigma^2}{1 - \\phi_1^2} \\implies \\sigma^2 = \\gamma(0)(1 - \\phi_1^2)$.\nThay số:\n$$\\hat{\\sigma}^2 = 4(1 - 0.6^2) = 4(1 - 0.36) = 4 \\times 0.64 = 2.56$$\n\n**Kết luận:** $\\hat{\\phi}_1 = 0.6$ và $\\hat{\\sigma}^2 = 2.56$."
      },
      {
        id: "eq-46",
        category: "Bài tập đề cương",
        difficulty: "Khó",
        question: "Bài tập 15 (Ch.4 — Yule-Walker AR(2)): Cho quá trình AR(2) có $r_1 = 0.5$ và $r_2 = 0.2$. Giải hệ phương trình Yule-Walker để tìm $\\hat{\\phi}_1, \\hat{\\phi}_2$.",
        keyPointsSummary: [
          "Hệ: $0.5 = \\phi_1 + 0.5\\phi_2$ và $0.2 = 0.5\\phi_1 + \\phi_2$.",
          "$\\hat{\\phi}_2 = -0.05/0.75 \\approx -0.0667$.",
          "$\\hat{\\phi}_1 = 0.5 - 0.5(-0.0667) \\approx 0.5333$."
        ],
        answer:
          "**Hệ phương trình Yule-Walker cho AR(2):**\n$$\\begin{cases} \\rho_1 = \\phi_1 + \\phi_2 \\rho_1 \\\\ \\rho_2 = \\phi_1 \\rho_1 + \\phi_2 \\end{cases}$$\nThay ước lượng mẫu $r_1 = 0.5$ và $r_2 = 0.2$:\n$$\\begin{cases} 0.5 = \\phi_1 + 0.5\\phi_2 \\quad (1) \\\\ 0.2 = 0.5\\phi_1 + \\phi_2 \\quad (2) \\end{cases}$$\nTừ $(1) \\implies \\phi_1 = 0.5 - 0.5\\phi_2$. Thế vào $(2)$:\n$$0.2 = 0.5(0.5 - 0.5\\phi_2) + \\phi_2 = 0.25 - 0.25\\phi_2 + \\phi_2 = 0.25 + 0.75\\phi_2$$\n$$\\implies \\hat{\\phi}_2 = \\frac{0.2 - 0.25}{0.75} = \\frac{-0.05}{0.75} = -\\frac{1}{15} \\approx -0.0667$$\nThay lại vào $(1)$:\n$$\\hat{\\phi}_1 = 0.5 - 0.5(-0.0667) \\approx 0.5333 \\;\\left(= \\frac{8}{15}\\right)$$\n\n**Kết luận:** $\\hat{\\phi}_1 \\approx 0.5333$, $\\hat{\\phi}_2 \\approx -0.0667$."
      },
      {
        id: "eq-47",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 16 (Ch.5 — Quy hoạch động DTW): (a) Cho $A = [1, 3, 4], B = [1, 2, 4]$; (b) Cho $X = [2, 5], Y = [2, 4, 5]$. Lập ma trận chi phí cục bộ, ma trận chi phí tích lũy và tính DTW.",
        keyPointsSummary: [
          "Công thức $D(i,j) = |x_i - y_j| + \\min(D(i-1,j), D(i,j-1), D(i-1,j-1))$.",
          "(a) $\\text{DTW}(A, B) = D(3,3) = 1$.",
          "(b) $\\text{DTW}(X, Y) = D(2,3) = 1$."
        ],
        answer:
          "**Công thức Quy hoạch động:** $d(x,y) = |x - y|$, $D(i,j) = d(x_i,y_j) + \\min\\big(D(i-1,j), D(i,j-1), D(i-1,j-1)\\big)$.\n\n**(a) Hai chuỗi $A = [1, 3, 4]$ và $B = [1, 2, 4]$:**\n- Ma trận tích lũy $D(i,j)$ (với $D(2,2) = 1 + \\min(1,2,0)=1$, $D(3,3) = 0 + \\min(2,3,1)=1$):\n\n| $D(i,j)$ | $B_1=1$ | $B_2=2$ | $B_3=4$ |\n|---|---|---|---|\n| $A_1=1$ | 0 | 1 | 4 |\n| $A_2=3$ | 2 | 1 | 2 |\n| $A_3=4$ | 5 | 3 | **1** |\n\n$\\implies \\text{DTW}(A, B) = D(3,3) = 1$.\n\n**(b) Hai chuỗi $X = [2, 5]$ và $Y = [2, 4, 5]$:**\n- $D(1,1)=0$, $D(1,2)=2$, $D(1,3)=5$, $D(2,1)=3$, $D(2,2)=1+\\min(2,3,0)=1$, $D(2,3)=0+\\min(5,1,2)=1$.\n\n| $D(i,j)$ | $Y_1=2$ | $Y_2=4$ | $Y_3=5$ |\n|---|---|---|---|\n| $X_1=2$ | 0 | 2 | 5 |\n| $X_2=5$ | 3 | 1 | **1** |\n\n$\\implies \\text{DTW}(X, Y) = D(2,3) = 1$."
      },
      {
        id: "eq-48",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 17 (Ch.5 — Đánh giá Hồi quy & Phân loại): (a) Cho $y = [10, 15, 20, 25], \\hat{y} = [12, 14, 18, 27]$. Tính MAE, RMSE, MAPE. (b) Phân loại sự cố dự đoán $[1,0,1,0,1]$, thực tế $[1,0,0,1,1]$. Lập Confusion Matrix và tính Accuracy, Precision, Recall, F1.",
        keyPointsSummary: [
          "(a) MAE $= 1.75$, RMSE $= \\sqrt{3.25} \\approx 1.80$, MAPE $\\approx 11.17\\%$.",
          "(b) $TP=2, TN=1, FP=1, FN=1$; Acc $= 0.60$, Precision $= 0.667$, Recall $= 0.667$, $F_1 = 0.667$."
        ],
        answer:
          "**(a) Dự báo hồi quy ($e_i = y_i - \\hat{y}_i$):**\n\n| $i$ | $y_i$ | $\\hat{y}_i$ | $e_i$ | $\\lvert e_i \\rvert$ | $e_i^2$ | $\\lvert e_i / y_i \\rvert$ |\n|---|---|---|---|---|---|---|\n| 1 | 10 | 12 | -2 | 2 | 4 | 0.2000 |\n| 2 | 15 | 14 | 1 | 1 | 1 | 0.0667 |\n| 3 | 20 | 18 | 2 | 2 | 4 | 0.1000 |\n| 4 | 25 | 27 | -2 | 2 | 4 | 0.0800 |\n\n- $\\text{MAE} = \\frac{2+1+2+2}{4} = 1.75$.\n- $\\text{RMSE} = \\sqrt{\\frac{4+1+4+4}{4}} = \\sqrt{3.25} \\approx 1.80$.\n- $\\text{MAPE} = \\frac{100\\%}{4}(0.2000 + 0.0667 + 0.1000 + 0.0800) \\approx 11.17\\%$.\n\n**(b) Phân loại sự cố:**\nĐối chiếu từng vị trí $(1,1)=\\text{TP},\\; (0,0)=\\text{TN},\\; (0,1)=\\text{FP},\\; (1,0)=\\text{FN},\\; (1,1)=\\text{TP}$:\n$$TP = 2, \\quad TN = 1, \\quad FP = 1, \\quad FN = 1$$\n- $\\text{Accuracy} = \\frac{2+1}{5} = 0.60$\n- $\\text{Precision} = \\frac{2}{2+1} \\approx 0.667$\n- $\\text{Recall} = \\frac{2}{2+1} \\approx 0.667$\n- $F_1 = \\frac{2 \\times 0.667 \\times 0.667}{0.667 + 0.667} = 0.667$."
      },
      {
        id: "eq-49",
        category: "Bài tập đề cương",
        difficulty: "Dễ",
        question: "Bài tập 18 (Ch.5 — Tạo Window cho Mạng Nơ-ron): Cho chuỗi `temps = [30, 31, 29, 32, 33, 34]`. Hãy tạo tập dữ liệu huấn luyện $(X_{\\text{train}}, y_{\\text{train}})$ dự báo 1 bước với `window_size = 3`.",
        keyPointsSummary: [
          "Công thức: $X_i = [x_i, x_{i+1}, x_{i+2}],\\; y_i = x_{i+3}$.",
          "3 mẫu: $[30,31,29]\\to 32$, $[31,29,32]\\to 33$, $[29,32,33]\\to 34$."
        ],
        answer:
          "Với `window_size = 3`, mỗi mẫu đầu vào gồm 3 giá trị liên tiếp và nhãn mục tiêu là giá trị ngay sau cửa sổ: $X_i = [x_i, x_{i+1}, x_{i+2}]$, $y_i = x_{i+3}$.\n\n| Mẫu | $X_{\\text{train}}$ | $y_{\\text{train}}$ |\n|---|---|---|\n| 1 | $[30, 31, 29]$ | 32 |\n| 2 | $[31, 29, 32]$ | 33 |\n| 3 | $[29, 32, 33]$ | 34 |\n\n**Kết quả dạng ma trận:**\n$$X_{\\text{train}} = \\begin{bmatrix} 30 & 31 & 29 \\\\ 31 & 29 & 32 \\\\ 29 & 32 & 33 \\end{bmatrix}, \\qquad y_{\\text{train}} = \\begin{bmatrix} 32 \\\\ 33 \\\\ 34 \\end{bmatrix}$$"
      },
      {
        id: "eq-50",
        category: "Bài tập đề cương",
        difficulty: "Trung bình",
        question: "Bài tập 19 (Ch.6 — Tiền xử lý theo Tri thức miền): (a) Cho giá đóng cửa $P = [100, 102, 101, 105]$, tính Daily Return. (b) Tại sao SARIMA dự báo số ca cúm âm & cách biến đổi? (c) Tại sao `MinMaxScaler` bị Lookahead & EWMA khắc phục thế nào?",
        keyPointsSummary: [
          "(a) $r = [2.00\\%, -0.98\\%, 3.96\\%]$.",
          "(b) SARIMA tuyến tính trên $\\mathbb{R}$ → dùng $Z_t = \\log(Y_t + c)$ rồi đổi ngược $\\hat{Y} = \\exp(\\hat{Z}) - c$.",
          "(c) MinMaxScaler dùng min/max tương lai → dùng EWMA $\\mu_{t-1}, v_{t-1}$ để chuẩn hóa $z_t$."
        ],
        answer:
          "**(a) Tính Lợi nhuận hàng ngày (Daily Return)** theo $r_t = \\frac{P_t - P_{t-1}}{P_{t-1}}$:\n- $r_2 = \\frac{102 - 100}{100} = 0.0200 = 2.00\\%$\n- $r_3 = \\frac{101 - 102}{102} \\approx -0.0098 = -0.98\\%$\n- $r_4 = \\frac{105 - 101}{101} \\approx 0.0396 = 3.96\\%$\nKết quả: $r = [2.00\\%,\\; -0.98\\%,\\; 3.96\\%]$.\n\n**(b) Khắc phục SARIMA dự báo số ca cúm âm:**\nSARIMA tuyến tính trên toàn trục thực nên không có ràng buộc $Y_t \\ge 0$. Khắc phục bằng biến đổi logarit $Z_t = \\log(Y_t + c)\\;(c > 0)$, dự báo $\\hat{Z}_{t+h}$ trên thang log rồi đổi ngược:\n$$\\hat{Y}_{t+h} = \\exp(\\hat{Z}_{t+h}) - c$$\nDo hàm mũ luôn dương nên tránh được dự báo âm (trong thực tế thường kết hợp Dynamic Harmonic Regression dùng chuỗi Fourier).\n\n**(c) Khắc phục lỗi Lookahead của `MinMaxScaler` bằng EWMA:**\n`MinMaxScaler` tính $x_{\\min}, x_{\\max}$ trên cả tương lai làm rò rỉ dữ liệu. Thay bằng thống kê động EWMA chỉ tính từ quá khứ:\n$$\\mu_t = \\lambda x_t + (1-\\lambda)\\mu_{t-1}, \\qquad v_t = \\lambda(x_t - \\mu_t)^2 + (1-\\lambda)v_{t-1}$$\nChuẩn hóa tại thời điểm $t$ bằng thống kê đã biết ở $t - 1$: $z_t = \\frac{x_t - \\mu_{t-1}}{\\sqrt{v_{t-1}}}$."
      }
    ],

    /* ========== 12 CÂU HỎI VẤN ĐÁP (4 Dễ -> 4 Trung bình -> 4 Khó) ========== */
    vivaQuestions: [
      {
        id: "viva-1",
        level: "Dễ",
        question: "Một chuỗi đo nhiệt độ mỗi 10 phút là chuỗi liên tục hay rời rạc? Tại sao?",
        answer:
          "Là **chuỗi thời gian rời rạc**, vì tính liên tục hay rời rạc của chuỗi thời gian phụ thuộc vào **tập thời điểm quan sát** (ở đây chỉ ghi nhận tại các mốc cách nhau 10 phút), không phụ thuộc vào việc đại lượng nhiệt độ mang giá trị số thực liên tục.",
        followUpTip: "Giảng viên hay hỏi tiếp: 'Vậy tín hiệu nhị phân 0/1 đo liên tục từng mili giây là loại nào?' → Đáp: Chuỗi **liên tục**!"
      },
      {
        id: "viva-2",
        level: "Dễ",
        question: "Phân biệt nhanh tính mùa vụ (Seasonality) và chu kỳ (Cyclic) trong chuỗi thời gian?",
        answer:
          "**Seasonality** lặp lại theo một **chu kỳ cố định** ngắn hơn 1 năm (giờ, ngày, tuần, tháng, quý — ví dụ điện tăng mùa hè). **Cyclic** kéo dài **trên 1 năm** và **không có chu kỳ cố định** (ví dụ chu kỳ kinh tế 5–10 năm), cần chuỗi rất dài mới phát hiện được.",
        followUpTip: "Hỏi vặn: 'Khi biên độ mùa vụ tăng dần theo xu hướng thì dùng mô hình cộng hay nhân?' → Dùng **mô hình nhân** (hoặc lấy $\\log$ về mô hình cộng)."
      },
      {
        id: "viva-3",
        level: "Dễ",
        question: "Tại sao không thể dùng K-Fold Cross-Validation ngẫu nhiên để đánh giá mô hình dự báo chuỗi thời gian?",
        answer:
          "Vì chuỗi thời gian có **thứ tự thời gian** và **phụ thuộc quá khứ (non-i.i.d)**. K-Fold ngẫu nhiên xáo trộn các mốc thời gian làm dữ liệu tương lai lọt vào tập huấn luyện (**Lookahead Bias / Data Leakage**), khiến sai số test đẹp giả tạo. Phải dùng **Walk-forward / Expanding-window Time-Series CV**.",
        followUpTip: "Hỏi vặn: 'Ngoài chia train/test, bước tiền xử lý nào hay vô tình gây Lookahead nhất?' → Chuẩn hóa `MinMaxScaler`/`StandardScaler` trên toàn tập, Backward Fill, hoặc nội suy 2 phía."
      },
      {
        id: "viva-4",
        level: "Dễ",
        question: "Làm thế nào đọc nhanh đồ thị ACF và PACF để chọn giữa AR(p), MA(q) và ARMA(p,q)?",
        answer:
          "Trên chuỗi đã dừng: **PACF cắt cụt sau lag $p$** và ACF giảm dần → chọn **AR(p)**; **ACF cắt cụt sau lag $q$** và PACF giảm dần → chọn **MA(q)**; cả hai cùng giảm dần vô hạn → chọn **ARMA(p,q)** (dùng AIC/BIC tinh chọn bậc).",
        followUpTip: "Hỏi vặn: 'Nếu ACF giảm cực chậm gần 1 thì sao?' → Chuỗi **chưa dừng** (có xu hướng/Random Walk), cần lấy sai phân bậc $d$ trước!"
      },
      {
        id: "viva-5",
        level: "Trung bình",
        question: "Vì sao mô hình MA(q) luôn dừng với mọi tham số, còn AR(p) thì không?",
        answer:
          "**MA(q)** là tổ hợp tuyến tính **hữu hạn** của nhiễu trắng hiện tại và $q$ nhiễu trắng quá khứ, nên kỳ vọng $\\mu$ và phương sai $\\sigma^2(1+\\sum_{i=1}^q \\theta_i^2)$ luôn hữu hạn và không đổi theo $t$. Ngược lại, **AR(p)** có vòng lặp đệ quy $Y_t$ phụ thuộc $Y_{t-1}$ nên sai số có thể tích lũy và bùng nổ nếu nghiệm đa thức $\\phi(B)=0$ không nằm ngoài vòng tròn đơn vị ($|B| > 1$).",
        followUpTip: "Hỏi vặn: 'Vậy điều kiện $|\\theta_1| < 1$ của MA(1) là điều kiện gì?' → Là điều kiện **khả nghịch (Invertibility)** để biểu diễn MA(1) thành $AR(\\infty)$ duy nhất!"
      },
      {
        id: "viva-6",
        level: "Trung bình",
        question: "Tại sao dữ liệu trạng thái bật/tắt (0/1) không nên dùng nội suy tuyến tính, còn dữ liệu giá cổ phiếu không nên dự báo trực tiếp giá $P_t$?",
        answer:
          "Với dữ liệu 0/1, nội suy tuyến tính sinh ra các giá trị thập phân vô nghĩa (như 0.333, 0.667) — phải dùng Forward Fill. Với cổ phiếu, giá $P_t$ không dừng và giống Random Walk nên dự báo trực tiếp dễ học mẹo 'lấy lại giá hôm qua' tạo biểu đồ đẹp ảo — phải chuyển sang **Daily Return** và **Daily Volatility**.",
        followUpTip: "Hỏi vặn: 'Còn chỉ số MAPE gặp lỗi gì nếu chuỗi có giá trị $0$?' → Bị chia cho $0$ (vô định), nên chuyển sang MAE/RMSE hoặc sMAPE."
      },
      {
        id: "viva-7",
        level: "Trung bình",
        question: "So sánh vai trò và sự đánh đổi giữa LSTM và GRU, cũng như giữa Causal CNN và RNN?",
        answer:
          "LSTM có Cell State + **3 cổng** (Forget, Input, Output) nên ghi nhớ dài hạn mạnh nhưng nhiều tham số hơn; GRU gọn hơn chỉ có **2 cổng** (Reset, Update) nên huấn luyện nhanh hơn và thường rất cạnh tranh trên chuỗi phi ngôn ngữ. So với RNN xử lý tuần tự chậm, **Causal/Dilated CNN** tính toán song song rất nhanh và không bị Lookahead, nhưng tầm nhìn phụ thuộc kích thước kernel và hệ số giãn nở.",
        followUpTip: "Hỏi vặn: 'Làm sao đưa chuỗi thời gian đơn biến vào CNN 2D truyền thống?' → Biến đổi thành ảnh nhị phân bằng **Biểu đồ hồi quy (Recurrence Plot)**."
      },
      {
        id: "viva-8",
        level: "Trung bình",
        question: "Trình bày bản chất 3 thuật toán cốt lõi của Mô hình Markov ẩn (HMM) và sự khác nhau giữa HMM với Kalman Filter?",
        answer:
          "HMM dùng **Forward–Backward** (tính $P(O|\\lambda)$), **Viterbi** (tìm chuỗi trạng thái ẩn tối ưu) và **Baum–Welch** (EM ước lượng $A, B, \\pi$). Cả HMM và Kalman Filter đều là mô hình không gian trạng thái (State-Space, không đòi chuỗi dừng), nhưng **HMM có không gian trạng thái ẩn rời rạc** (chuyển theo ma trận $A$), còn **Kalman Filter có trạng thái ẩn liên tục tuyến tính Gaussian**.",
        followUpTip: "Hỏi vặn: 'Khi nhiễu đo lường $R_t$ tăng rất lớn, Kalman Gain $K_t$ tăng hay giảm?' → $K_t$ **giảm về 0** (bộ lọc tin vào mô hình dự đoán hơn là cảm biến nhiễu!)."
      },
      {
        id: "viva-9",
        level: "Khó",
        question: "Giải thích sự đối nghịch tưởng chừng mâu thuẫn: tại sao AR(p) dừng khi nghiệm $|B| > 1$ (ngoài vòng tròn đơn vị), còn VAR(p) ổn định khi trị riêng Companion Matrix $|\\lambda| < 1$ (trong vòng tròn đơn vị)?",
        answer:
          "Thực chất hai điều kiện là **hoàn toàn tương đương toán học**! Trong đa thức đặc trưng AR theo toán tử trễ $B$: $\\phi(B) = 1 - \\phi_1 B - \\dots - \\phi_p B^p = 0$, nếu đặt $\\lambda = 1/B$ ta thu được phương trình trị riêng $\\lambda^p - \\phi_1 \\lambda^{p-1} - \\dots - \\phi_p = 0$. Do đó $|B| > 1 \\iff |\\lambda| = |1/B| < 1$!",
        followUpTip: "Câu này cực ghi điểm bảo vệ BTL / vấn đáp điểm 10 vì cho thấy bạn hiểu bản chất đại số thay vì học vẹt!"
      },
      {
        id: "viva-10",
        level: "Khó",
        question: "Trong bài toán dự báo Cúm (Chương 6), tại sao Hồi quy điều hòa ngoại sinh (Log + Fourier + ARIMA) khắc phục được dự báo âm nhưng lại dự báo ĐỈNH dịch kém hơn SARIMA?",
        answer:
          "Vì chuỗi Fourier áp đặt một dạng **chu kỳ hình sin cứng nhắc, đều đặn** với biên độ và pha gần như cố định qua các năm. Thực tế dịch cúm có thời điểm bùng phát và cường độ đỉnh thay đổi mạnh giữa các mùa; SARIMA nhờ cơ chế tự hồi quy và sai phân mùa linh hoạt hơn trong việc bám theo sự thay đổi biên độ của từng mùa dịch.",
        followUpTip: "Hỏi vặn: 'Làm sao vừa giữ tính linh hoạt của SARIMA vừa không bị âm?' → Áp dụng **biến đổi Logarit** $Z_t = \\log(Y_t + c)$ ngay trước khi chạy SARIMA rồi đổi ngược bằng $\\exp(\\cdot) - c$!"
      },
      {
        id: "viva-11",
        level: "Khó",
        question: "Theo góc nhìn Miền tần số (Slide Chương 3), ba thành phần AR, I và MA trong ARIMA đóng vai trò như thế nào đối với phổ công suất PSD?",
        answer:
          "Đáp ứng tần số của ARIMA là $H(\\omega) = \\frac{\\theta(e^{-i\\omega})}{\\phi(e^{-i\\omega})(1 - e^{-i\\omega})^d}$. **AR** hoạt động như bộ lọc thông thấp (**low-pass filter**) giữ lại năng lượng tần số thấp và triệt tần số cao; **MA** là bộ lọc làm mượt triệt bớt nhiễu cao tần nhưng ít mượt hơn AR; còn **I (sai phân $d$)** tạo cực tại $\\omega \\to 0$ làm PSD vọt lên vô hạn ở tần số rất thấp — chính là bản chất của thành phần xu hướng dài hạn!",
        followUpTip: "Liên hệ hay: Spectral Entropy thấp nghĩa là năng lượng tập trung ở vài đỉnh tần số (chuỗi dễ dự báo hơn)."
      },
      {
        id: "viva-12",
        level: "Khó",
        question: "Vì sao các mô hình Học sâu thuần (LSTM/CNN) tuy không bắt buộc chuỗi dừng về lý thuyết nhưng thực tế vẫn gặp khó khăn khi dữ liệu có xu hướng (trend) tăng mạnh ngoài phạm vi tập huấn luyện?",
        answer:
          "Vì các hàm kích hoạt bão hòa (như $\\sigma, \\tanh$ trong LSTM) và trọng số học được chỉ nội suy tốt trong miền giá trị đã thấy ở tập train, nên mạng nơ-ron thuần **ngoại suy (extrapolate) xu hướng tuyến tính/cấp số nhân rất kém** khi chuỗi vượt khỏi dải giá trị cũ. Giải pháp là khử xu hướng/lấy sai phân/lấy Return trước, hoặc dùng **kiến trúc kết hợp (Hybrid)** như ARIMA + LSTM hay phân rã xu hướng riêng.",
        followUpTip: "Đây chính là nhận xét quan trọng ở Slide 24 và Slide 76 Chương 5!"
      }
    ],
    codingProblems: [
      {
        id: "code-1",
        level: "Dễ",
        title: "Nội suy tuyến tính, SMA và EMA",
        problemStatement: "Cho chuỗi $Y_t$ (dùng `?` cho điểm thiếu), cửa sổ $k$ và hệ số $\\alpha$. Nội suy tuyến tính điểm thiếu rồi tính SMA($k$) và EMA($\\alpha$).",
        sampleInput: "10 12 ? 18 20\nk=3 alpha=0.5",
        sampleOutput: "filled: 10 12 15 18 20\nSMA3: - - 12.33 15 17.67\nEMA: 10 11 13 15.5 17.75",
        approach: "Nội suy: $y_i = y_a + \\frac{i-a}{b-a}(y_b-y_a)$. SMA = trung bình $k$ điểm gần nhất. EMA: $s_t=\\alpha y_t+(1-\\alpha)s_{t-1}$, $s_1=y_1$. Độ phức tạp $O(n)$.",
        solutionCode: "def fill(y):\n    y = y[:]\n    for i, v in enumerate(y):\n        if v is None:\n            a = i - 1\n            while y[a] is None: a -= 1\n            b = i + 1\n            while y[b] is None: b += 1\n            y[i] = y[a] + (i - a) / (b - a) * (y[b] - y[a])\n    return y\n\ndef sma(y, k):\n    return [None if i < k - 1 else sum(y[i-k+1:i+1]) / k for i in range(len(y))]\n\ndef ema(y, alpha):\n    s = [y[0]]\n    for v in y[1:]:\n        s.append(alpha * v + (1 - alpha) * s[-1])\n    return s\n\ny = fill([10, 12, None, 18, 20])\nprint(y, sma(y, 3), ema(y, 0.5))",
        edgeCases: ["Điểm thiếu ở đầu/cuối chuỗi: không nội suy được, dùng ffill/bfill.", "Nhiều điểm thiếu liên tiếp: tìm điểm có giá trị gần nhất hai phía."]
      },
      {
        id: "code-2",
        level: "Trung bình",
        title: "Sai phân và ACF",
        problemStatement: "Cho chuỗi $Y_t$, tính sai phân bậc 1 và ACF $\\rho(k)$ với $k=1..K$.",
        sampleInput: "1 2 3 4 5\nK=2",
        sampleOutput: "diff: 1 1 1 1\nacf: 1.0 0.4 -0.1",
        approach: "$\\rho(k)=\\frac{\\sum_{t=1}^{n-k}(y_t-\\bar y)(y_{t+k}-\\bar y)}{\\sum_{t=1}^{n}(y_t-\\bar y)^2}$. Độ phức tạp $O(nK)$.",
        solutionCode: "def diff(y):\n    return [y[i] - y[i-1] for i in range(1, len(y))]\n\ndef acf(y, K):\n    n = len(y); m = sum(y) / n\n    den = sum((v - m) ** 2 for v in y)\n    return [sum((y[t] - m) * (y[t+k] - m) for t in range(n - k)) / den for k in range(K + 1)]\n\ny = [1, 2, 3, 4, 5]\nprint(diff(y), acf(y, 2))",
        edgeCases: ["Chuỗi hằng số: mẫu số bằng 0, cần xử lý.", "Chia cho tổng bình phương toàn chuỗi, không chia cho $n-k$."]
      },
      {
        id: "code-3",
        level: "Trung bình",
        title: "Walk-forward split và MAE/RMSE/MAPE",
        problemStatement: "Cài đặt chia tập kiểu walk-forward (không xáo trộn) và tính MAE, RMSE, MAPE giữa giá trị thật và dự báo.",
        sampleInput: "actual: 100 110 120\npred: 98 112 125",
        sampleOutput: "MAE=3.0 RMSE=3.317 MAPE=2.76%",
        approach: "Tập huấn luyện luôn nằm trước tập kiểm tra theo thời gian để tránh rò rỉ dữ liệu. MAPE bỏ qua điểm có giá trị thật bằng 0.",
        solutionCode: "import math\n\ndef walk_forward(n, init, step=1):\n    for end in range(init, n, step):\n        yield list(range(end)), list(range(end, min(end + step, n)))\n\ndef metrics(a, p):\n    e = [x - y for x, y in zip(a, p)]\n    mae = sum(abs(x) for x in e) / len(e)\n    rmse = math.sqrt(sum(x * x for x in e) / len(e))\n    mape = sum(abs(x / y) for x, y in zip(e, a) if y) / len(e) * 100\n    return mae, rmse, mape\n\nprint(metrics([100, 110, 120], [98, 112, 125]))",
        edgeCases: ["Không dùng K-fold xáo trộn cho chuỗi thời gian.", "MAPE lỗi khi giá trị thật bằng 0."]
      }
    ]
  },
  flashcards: [
    { id: "fc-1", category: "Khái niệm", front: "Bốn thành phần của chuỗi thời gian?", back: "Xu hướng $T_t$, mùa vụ $S_t$, chu kỳ $C_t$ và nhiễu $I_t$." },
    { id: "fc-2", category: "Công thức", front: "Mô hình cộng và mô hình nhân?", back: "Cộng: $Y_t=T_t+S_t+I_t$ (biên độ mùa vụ cố định). Nhân: $Y_t=T_t\\times S_t\\times I_t$ (biên độ tăng theo xu hướng)." },
    { id: "fc-3", category: "Công thức", front: "Công thức EMA và hệ số $\\alpha$ theo chu kỳ $n$?", back: "$s_t=\\alpha y_t+(1-\\alpha)s_{t-1}$, với $\\alpha=\\frac{2}{n+1}$." },
    { id: "fc-4", category: "Khái niệm", front: "Ba điều kiện của chuỗi dừng yếu?", back: "Trung bình hằng số, phương sai hữu hạn và không đổi, tự hiệp phương sai chỉ phụ thuộc độ trễ $k$." },
    { id: "fc-5", category: "Khái niệm", front: "Cách đưa chuỗi không dừng về dừng?", back: "Lấy sai phân $\\Delta Y_t=Y_t-Y_{t-1}$, biến đổi log/Box-Cox để ổn định phương sai." },
    { id: "fc-6", category: "So sánh", front: "Dạng ACF/PACF của AR(p)?", back: "ACF giảm dần (mũ hoặc sin tắt dần), PACF cắt sau độ trễ $p$." },
    { id: "fc-7", category: "So sánh", front: "Dạng ACF/PACF của MA(q)?", back: "ACF cắt sau độ trễ $q$, PACF giảm dần." },
    { id: "fc-8", category: "So sánh", front: "ARMA(p,q) có ACF/PACF thế nào?", back: "Cả ACF và PACF đều giảm dần, không cắt rõ rệt." },
    { id: "fc-9", category: "Công thức", front: "AR(1) dừng khi nào?", back: "$|\\phi_1|<1$ (nghiệm của đa thức đặc trưng nằm ngoài đường tròn đơn vị)." },
    { id: "fc-10", category: "Khái niệm", front: "MA(q) có luôn dừng không?", back: "Có, vì là tổ hợp tuyến tính hữu hạn của nhiễu trắng." },
    { id: "fc-11", category: "Công thức", front: "ARIMA(p,d,q) nghĩa là gì?", back: "Lấy sai phân bậc $d$ rồi khớp ARMA(p,q) lên chuỗi đã dừng." },
    { id: "fc-12", category: "Công thức", front: "Công thức MAE, RMSE, MAPE?", back: "$MAE=\\frac1n\\sum|e_t|$; $RMSE=\\sqrt{\\frac1n\\sum e_t^2}$; $MAPE=\\frac{100}{n}\\sum|\\frac{e_t}{y_t}|$." },
    { id: "fc-13", category: "So sánh", front: "AIC khác BIC ở điểm nào?", back: "$AIC=2k-2\\ln L$, $BIC=k\\ln n-2\\ln L$. BIC phạt số tham số mạnh hơn, chọn mô hình nhỏ gọn hơn. Giá trị thấp hơn là tốt hơn." },
    { id: "fc-14", category: "Khái niệm", front: "Kiểm định ADF cho kết quả thế nào?", back: "$H_0$: chuỗi có nghiệm đơn vị (không dừng). p-value nhỏ (<0,05) thì bác bỏ $H_0$, kết luận chuỗi dừng." },
    { id: "fc-15", category: "Khái niệm", front: "Vì sao LSTM tốt hơn RNN thường?", back: "Cổng quên/vào/ra và cell state giúp giảm biến mất gradient, học được phụ thuộc dài hạn." },
    { id: "fc-16", category: "Khái niệm", front: "Vì sao phải dùng walk-forward validation?", back: "Giữ đúng thứ tự thời gian, tránh rò rỉ dữ liệu tương lai vào tập huấn luyện." },
    { id: "fc-17", category: "Khái niệm", front: "Cửa sổ trượt $(W,S)$ là gì?", back: "$W$ là độ dài cửa sổ, $S$ là bước trượt. Mỗi cửa sổ trích ra đặc trưng thống kê (mean, var, min, max...)." },
    { id: "fc-18", category: "Khái niệm", front: "DTW dùng để làm gì?", back: "Đo độ tương đồng giữa hai chuỗi có tốc độ khác nhau bằng cách căn chỉnh phi tuyến theo thời gian." }
  ]
};
