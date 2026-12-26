# CSE122 — Phát triển ứng dụng Web cơ bản

Kho bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** bằng HTML5, CSS3 và JavaScript thuần.

## Installation & Usage

```bash
git clone https://github.com/TranNghia2k7/cse122-2551060655.git
cd cse122-2551060655
npx serve .
```

- Mở trực tiếp `exNN/index.html` (ví dụ `ex12/index.html` – `ex17/index.html`) trên trình duyệt hoặc dùng **Live Server** trong VS Code.
- Hỗ trợ chuột, bàn phím (`Enter`, `Backspace`, `Escape`, `Tab`), Responsive và Dark/Light Mode.

## Author & Contact

- **Sinh viên**: Trần Trung Nghĩa (MSSV: `2551060655`)
- **GitHub**: https://github.com/TranNghia2k7/cse122-2551060655
- **Email**: `168796008+TranNghia2k7@users.noreply.github.com`

## Cấu trúc thư mục

```text
cse122-2551060655/
├── .gitignore
├── package.json
├── README.md
├── docs/              # Ảnh demo: ex12.png..ex17.png, ex21.png..ex24.png
└── exNN/              # ex01..ex24: index.html, css/style.css, js/script.js, images/
```

## Tổng hợp bài tập

| Bài | Thư mục | Chủ đề & Kỹ thuật chính |
| --- | --- | --- |
| Bài 01–11 | `ex01/`–`ex11/` | HTML5 cơ bản, thẻ ngữ nghĩa, bảng, form, `figure`/`figcaption` |
| Bài 12 | `ex12/` | In lịch tờ bloc — `Date`, `Intl.DateTimeFormat('vi-VN')`, `preventDefault()`, `Nen.gif` |
| Bài 13 | `ex13/` | Đồng hồ số LED — 8 ảnh GIF (`00.gif`–`09.gif`, `haicham.gif`), `setInterval(1000)` |
| Bài 14 | `ex14/` | 6 Kỳ quan thiên nhiên Việt Nam — kết xuất DOM an toàn từ mảng JS, Grid 3 cột |
| Bài 15 | `ex15/` | Máy tính bỏ túi — lưới 4×6, Shunting-Yard an toàn (không `eval()`), hỗ trợ bàn phím |
| Bài 16 | `ex16/` | To-do List — mảng trạng thái, thêm/hoàn thành/xoá DOM, đếm tự động, `localStorage` |
| Bài 17 | `ex17/` | Form Validation — kiểm tra trực tiếp (`input`) & `submit`, Regex Email, khớp mật khẩu |
| Bài 18–24 | `ex18/`–`ex24/` | CSS3 Grid Areas, Drop Cap, SVG Filter, Dark/Light Switch, Hover Zoom, Pricing Table |

## Chi tiết & Demo Chương 2 (Bài 12 – Bài 17)

### Bài 12 — In lịch tờ theo Ngày – Tháng – Năm (`ex12/`)
Hiển thị tờ lịch 4 dòng (`2026`, `Tháng 12`, số ngày `52px`, thứ tính bằng `Intl.DateTimeFormat('vi-VN')`), lời chào theo giờ, kiểm tra ngày tràn lịch và `preventDefault()`.
![Demo Bài 12](docs/ex12.png)

### Bài 13 — Đồng hồ số điện tử thời gian thực (`ex13/`)
Tách `Math.floor(n/10)` và `n%10` ánh xạ sang `00.gif`–`09.gif`, cập nhật mỗi giây bằng `setInterval` không nháy DOM, dấu hai chấm nhấp nháy và lời chào theo giờ.
![Demo Bài 13](docs/ex13.png)

### Bài 14 — 6 Kỳ quan thiên nhiên Việt Nam (`ex14/`)
Dải tiêu đề `#2E7D32` chữ `#FFEB3B`, đoạn dẫn nhập nghiêng và lưới 3 cột 6 thẻ kỳ quan kết xuất bằng `document.createElement` từ mảng dữ liệu trong `ex14/js/script.js`.
![Demo Bài 14](docs/ex14.png)

### Bài 15 — Máy tính bỏ túi (`ex15/`)
Vỏ `#111827`, màn hình `#022c22` chữ `#4ade80`, lưới 4×6 (`0` chiếm 2 cột, `=` chiếm 3 cột), bộ tính Shunting-Yard chống lỗi chia 0 (không dùng `eval()`) và điều khiển bàn phím.
![Demo Bài 15](docs/ex15.png)

### Bài 16 — Danh sách việc cần làm (`ex16/`)
Giao diện tím `#6d28d9`, hỗ trợ thêm qua Enter/nút bấm, tích hoàn thành (`line-through`), xoá, tự đếm việc chưa xong và lưu trạng thái bằng `localStorage`.
![Demo Bài 16](docs/ex16.png)

### Bài 17 — Kiểm tra dữ liệu biểu mẫu (`ex17/`)
Kiểm tra trực tiếp 4 trường (Họ tên `>= 2` ký tự, Email chuẩn Regex, Mật khẩu `>= 6` ký tự, Xác nhận khớp) với viền/thông báo xanh `#16a34a` hoặc đỏ `#dc2626`.
![Demo Bài 17](docs/ex17.png)
