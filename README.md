# TEACHER'S ENGLISH AI – Trợ lý tiếng Anh cho giáo viên lớp 1–9

Trang web hỗ trợ **giáo viên, nhất là giáo viên không chuyên tiếng Anh**, dùng tiếng Anh trên lớp ở mọi môn học từ lớp 1 đến lớp 9: câu lệnh lớp học, phiên âm IPA, giọng đọc mẫu, trắc nghiệm song ngữ và nội dung văn hóa Lạng Sơn.

- **Dùng ngay:** <https://huenamls15-wq.github.io/trolyTiengAnhngonngu22/>
- **Tác giả:** Nông Bích Huệ – Trường Tiểu học và THCS Hùng Sơn, xã Tràng Định, tỉnh Lạng Sơn
- **Phiên bản:** 1.3 (12/2026)

## 1. Tính năng

| Nhóm | Nội dung |
|---|---|
| Câu lệnh lớp học | 10 nhóm hoạt động sư phạm × 3 cấp lớp (Lớp 1–2, 3–5, 6–9), mỗi câu có tiếng Anh, phiên âm IPA, nghĩa tiếng Việt và nút nghe |
| Bài giảng theo môn | 16 môn học theo Chương trình GDPT 2018, chia Tiểu học / THCS |
| Trắc nghiệm | Ngân hàng 8 câu song ngữ mỗi môn, mỗi lần lấy ngẫu nhiên 3 câu |
| Văn hóa địa phương | Góc ảnh Xứ Lạng và các câu giới thiệu Lạng Sơn bằng tiếng Anh |
| Giọng đọc | Giọng nam/nữ, 3 tốc độ (0.75x cho Tiểu học) |
| Soạn bài | Xuất Word, in, chép từng câu, lịch sử tra cứu |
| Trợ lý AI (tùy chọn) | Tạo học liệu theo yêu cầu bằng Google Gemini, dùng mã API của chính giáo viên |

Số câu có sẵn được trang tự đếm và hiện ở chân trang.

## 2. Dùng nơi sóng yếu, cài như ứng dụng

- Mở trang **một lần khi có mạng**; trình duyệt lưu sẵn trang, dữ liệu và ảnh. Sau đó phần tra cứu, phiên âm và trắc nghiệm **dùng được cả khi mất mạng**.
- **Android (Chrome):** bấm ⋮ → *Thêm vào màn hình chính* / *Cài đặt ứng dụng*.
- **iPhone, iPad (Safari):** bấm Chia sẻ → *Thêm vào MH chính*.
- Giọng đọc dùng giọng có sẵn trên máy (tùy thiết bị). Trợ lý AI và chế độ "Loa điện thoại" cần Internet.

## 3. Chia sẻ cho đồng nghiệp

Bấm **🔗 Chia sẻ** trên trang để lấy **mã QR** (tự tạo theo địa chỉ trang), chép đường dẫn hoặc gửi qua Zalo. Không cần tài khoản, không mất phí.

## 4. Triển khai cho trường khác (khoảng 10 phút)

Không cần máy chủ, không cần biết lập trình.

1. Tạo tài khoản GitHub miễn phí tại <https://github.com>.
2. Mở kho này, bấm **Fork** (hoặc **Code → Download ZIP**, rồi tạo kho mới và **Add file → Upload files** toàn bộ tệp).
3. Trong kho của mình: **Settings → Pages → Branch: `main` / thư mục `/ (root)` → Save**.
4. Đợi 1–2 phút, trang chạy ở địa chỉ `https://<tên-tài-khoản>.github.io/<tên-kho>/`.
5. Mở trang, bấm **🔗 Chia sẻ** để lấy mã QR gửi giáo viên trong trường.

Có thể dùng bất kỳ dịch vụ lưu trữ web tĩnh nào khác (máy chủ của trường, Netlify, Cloudflare Pages…): chỉ cần chép nguyên thư mục lên. Trang phải chạy qua **https** thì chế độ ngoại tuyến và cài đặt mới hoạt động.

## 5. Thay nội dung cho địa phương mình

Mọi nội dung nằm trong **`data.js`**; không cần sửa `index.html`.

| Muốn đổi | Sửa ở `data.js` |
|---|---|
| Câu lệnh theo nhóm hoạt động | `ACTIVITIES` → nhóm `"1"`…`"10"` → `g12` / `g35` / `g69` |
| Câu theo môn học | `SUBJECTS` → mã môn (`toan`, `tinhoc`, `langson`…) → `items` hoặc `byStage.primary` / `byStage.secondary` |
| Trắc nghiệm | `SUBJECTS` → mã môn → `quiz` |
| Góc ảnh địa phương | `LANGSON_PHOTOS` (thay ảnh `.jpg` cùng tên trong thư mục) |

Mẫu một câu:

```js
{ en: "Open your books, please.", ipa: "/ˈoʊ.pən jɔːr bʊks pliːz/", vi: "Các em mở sách ra nhé." }
```

Mẫu một câu trắc nghiệm (`ans`: 0 = A, 1 = B, 2 = C, 3 = D):

```js
{ q: "What does 'map' mean?", opts: ["A. Bản đồ", "B. Lịch sử", "C. Ngọn núi", "D. Dòng sông"], ans: 0 }
```

Sau khi sửa:

1. Giữ đúng dấu phẩy, dấu ngoặc (lỗi cú pháp sẽ làm trang báo "Không tải được tệp dữ liệu").
2. Mở `sw.js`, tăng `VERSION` (ví dụ `"1.3.0"` → `"1.3.1"`) để các máy đã cài nhận bản mới.
3. Nếu đổi địa chỉ trang, sửa `og:url`, `og:image` trong `index.html` để ảnh xem trước khi gửi qua Zalo hiển thị đúng.
4. Muốn hiện nút **Góp ý / Khảo sát**: dán đường dẫn Google Forms vào `FEEDBACK_URL` trong `index.html`.

## 6. Cấu trúc tệp

| Tệp | Vai trò |
|---|---|
| `index.html` | Giao diện và xử lý |
| `data.js` | Toàn bộ nội dung có sẵn |
| `sw.js` | Lưu sẵn trang để dùng khi mất mạng |
| `manifest.webmanifest` | Thông tin cài đặt như ứng dụng |
| `qrcode.js` | Thư viện tạo mã QR |
| `icon-192.png`, `icon-512.png` | Biểu tượng ứng dụng |
| `*.jpg` | Ảnh Góc ảnh Xứ Lạng |

## 7. Quyền riêng tư và an toàn

- Không có tài khoản, không có máy chủ riêng, không thu thập dữ liệu cá nhân.
- Lịch sử tra cứu và mã API Gemini chỉ lưu trên trình duyệt của người dùng.
- Trợ lý AI là tùy chọn, dành cho giáo viên từ 18 tuổi dùng mã của chính mình; nội dung gửi tới Trợ lý AI do Google xử lý. Không nhập thông tin cá nhân của học sinh.
- Học sinh chỉ dùng phần tra cứu, nghe và trắc nghiệm có sẵn.
- Nội dung do AI tạo có nhãn riêng để giáo viên rà soát trước khi dùng trên lớp.

## 8. Nguồn và thành phần bên thứ ba

| Thành phần | Nguồn / giấy phép |
|---|---|
| Phiên âm IPA | Tạo theo Từ điển phát âm CMU (Đại học Carnegie Mellon), giọng Anh – Mỹ; tên riêng Việt Nam là cách đọc gần đúng |
| Mã QR | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) – Kazuhiko Arase, giấy phép MIT |
| Phông chữ | Be Vietnam Pro – Google Fonts, giấy phép SIL Open Font License |
| Ảnh minh họa thẻ chức năng | Unsplash, theo Giấy phép Unsplash |
| Bài hát | Chỉ đặt đường dẫn tìm kiếm YouTube, không sao chép video |
| Trợ lý AI | Google Gemini API, theo điều khoản của Google |
| Công cụ hỗ trợ phát triển | Google Gemini và Claude (Anthropic) hỗ trợ soạn mã nguồn, giao diện, câu mẫu song ngữ và gợi ý phiên âm; tác giả rà soát nội dung |

## 9. Lịch sử phiên bản

- **1.3** – Dùng được khi mất mạng, cài lên điện thoại như ứng dụng, chia sẻ bằng mã QR, tách nội dung sang `data.js`, tài liệu chuyển giao.
- **1.2** – Mở rộng kho câu: 202 câu lệnh lớp học, 170 câu theo 16 môn, 128 câu trắc nghiệm; phiên âm đầy đủ cả câu.
- **1.1** – Sửa lỗi chạy, cập nhật model Gemini, nhãn nội dung AI, hướng dẫn nhanh, nguồn tư liệu.
- **1.0** – Bản đầu tiên.

## 10. Bản quyền và điều kiện sử dụng

© 2026 Nông Bích Huệ. Giáo viên và nhà trường được sử dụng, sao chép và chỉnh sửa cho mục đích giáo dục, phi thương mại, với điều kiện ghi rõ tên tác giả và đường dẫn tới kho gốc. Thư viện bên thứ ba giữ giấy phép riêng của mình.
