# KÌ 2 · Study Hub — PTIT CNTT1

Trang web ôn tập **offline-first** (không cần build tool, chạy trực tiếp bằng `index.html` hoặc deploy tĩnh 1-click trên Vercel) tổng hợp trọn bộ **6 môn học Học kỳ 2** của PTIT (Khoa CNTT1), kèm **Cẩm nang PDF biên soạn chuẩn LaTeX dày 419 trang**.

## 6 Môn học tích hợp

| # | Môn học | Hình thức thi cuối kỳ | Quy mô nội dung |
|---|---|---|---|
| 1 | **Hệ Khuyến Nghị** (`Recommender Systems`) | Trắc nghiệm lý thuyết & tính toán | 7 chương · 9 dạng BT · 80 TN · 14 TL · 14 VĐ · 5 Code · 38 Flashcards |
| 2 | **Khai phá dữ liệu lớn** (`Stanford MMDS`) | Tự luận tính tay / Trắc nghiệm | 13 chương · 8 dạng BT · 38 TN · 15 TL · 13 VĐ · 5 Code · 30 Flashcards |
| 3 | **Xử lý ngôn ngữ tự nhiên** (`NLP`) | Tự luận (90 phút) | 9 chương · 7 dạng BT · 30 TN · 41 TL · 18 VĐ · 5 Code · 40 Flashcards |
| 4 | **Phân tích dữ liệu chuỗi thời gian** | Tự luận + Tính toán & Ứng dụng | 6 chương · 10 dạng BT · 28 TN · 50 TL · 16 VĐ · 5 Code · 30 Flashcards |
| 5 | **Truy xuất thông tin** (`INT14158`) | Thi Code (`aichallenge.ptit.edu.vn`) | 7 chương · 10 dạng BT · 28 TN · 14 TL · 19 VĐ · 12 Code · 36 Flashcards |
| 6 | **Nhập môn học sâu** (`Deep Learning`) | Bài tập lớn (70%) + Quá trình (20%) | 10 chương · 8 dạng BT · 36 TN · 16 TL · 16 VĐ · 8 Code · 38 Flashcards |

**Tổng cộng:** `52` chương lý thuyết · `52` dạng bài tập có ví dụ giải tay · `240` câu trắc nghiệm · `150` câu tự luận/đề cương · `96` câu vấn đáp · `40` bài tập lập trình Python · `212` Flashcards 3D.

## Tính năng chính
- **5 tab chuẩn hóa mỗi môn:** Lý thuyết thuần · Cách làm bài tập · Công thức & Mẹo nhớ (Cheat Sheet in được) · Chiến lược & Luyện thi · Flashcards 3D.
- **9 công cụ trong Phòng Lab tính toán** (chạy 100% client-side, hiển thị từng bước bằng KaTeX): Pearson/Cosine CF, Precision/Recall/AP/nDCG, TF-IDF, Bigram Laplace/Perplexity, Naive Bayes, Chuỗi thời gian (SMA/EMA/Nội suy), LSH/Bloom/Association Rules, PageRank Power Iteration, CNN Output/Tham số/1×1 Bottleneck & Softmax Temperature/CE.
- **Tìm kiếm toàn cục `Ctrl+K`** không dấu tiếng Việt, đánh dấu đã học / Bookmark / Ghi chú cá nhân lưu trên `localStorage` (có xuất/nhập JSON), chế độ Sáng/Tối & In PDF.
- **Offline KaTeX v0.16.11** tích hợp sẵn trong `vendor/katex/`.

## Sách PDF LaTeX trọn bộ 6 môn (419 trang)
- Bản PDF đọc / in đóng cuốn: [`assets/CamNang_HocKy2_PTIT.pdf`](assets/CamNang_HocKy2_PTIT.pdf) (2,52 MiB)
- Mã nguồn XeLaTeX gốc: [`book/CamNang_HocKy2_PTIT.tex`](book/CamNang_HocKy2_PTIT.tex) (biên dịch bằng `tectonic`)

## Chạy cục bộ & Triển khai Vercel
- **Offline trên máy:** mở trực tiếp `index.html` bằng trình duyệt bất kỳ (có thể mở thêm từng slide PDF gốc khi đặt cùng thư mục với các thư mục môn học).
- **Deploy Vercel:** Repo có sẵn `index.html` và `vercel.json` ngay thư mục gốc — chỉ cần Import từ GitHub vào Vercel, **Framework Preset: Other**, không cần lệnh build.
