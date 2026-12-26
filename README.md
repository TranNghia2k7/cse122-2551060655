# CSE122 — Phát triển ứng dụng Web cơ bản

Kho bài tập môn **CSE122** viết bằng HTML5, CSS3 và JavaScript thuần.

## Installation & Usage

```bash
git clone https://github.com/TranNghia2k7/cse122-2551060655.git
cd cse122-2551060655
npx serve .
```

Mở trực tiếp `exNN/index.html` (`ex12/index.html` – `ex17/index.html`) trên trình duyệt hoặc dùng **Live Server**. Hỗ trợ bàn phím, Responsive và Dark/Light Mode.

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
├── docs/          # ex12.png..ex17.png, ex21.png..ex24.png
└── exNN/          # index.html, css/style.css, js/script.js, images/
```

## Tổng hợp bài tập (ex01 – ex24)

| Nhóm | Thư mục | Chủ đề & Kỹ thuật chính |
| --- | --- | --- |
| Bài 01–11 | `ex01/`–`ex11/` | HTML5 cơ bản, thẻ ngữ nghĩa, bảng, form, `figure`/`figcaption` |
| Bài 12 | `ex12/` | Lịch tờ bloc (`Date`, `Intl.DateTimeFormat`, `preventDefault()`, `Nen.gif`) |
| Bài 13 | `ex13/` | Đồng hồ LED GIF (`00.gif`–`09.gif`, `haicham.gif`, `setInterval`) |
| Bài 14 | `ex14/` | 6 Kỳ quan Việt Nam (kết xuất DOM từ mảng JS, Grid 3 cột) |
| Bài 15 | `ex15/` | Calculator (lưới 4×6, Shunting-Yard không `eval()`, bàn phím) |
| Bài 16 | `ex16/` | To-do List (thêm/hoàn thành/xoá DOM, đếm tự động, `localStorage`) |
| Bài 17 | `ex17/` | Form Validation (kiểm tra `input`/`submit`, Regex Email, khớp mật khẩu) |
| Bài 18–24 | `ex18/`–`ex24/` | Grid Areas, Drop Cap, SVG Filter, Dark/Light Switch, Hover Zoom, Pricing |

## Demo Chương 2 (Bài 12 – Bài 17)

### Bài 12 — In lịch tờ (`ex12/`)
Lịch 4 dòng (`Intl.DateTimeFormat('vi-VN')`), kiểm tra ngày tràn lịch, lời chào theo giờ.
![Demo Bài 12](docs/ex12.png)

### Bài 13 — Đồng hồ LED (`ex13/`)
8 ảnh LED (`Math.floor(n/10)`, `n%10`), cập nhật mỗi giây bằng `setInterval`, dấu `:` nhấp nháy.
![Demo Bài 13](docs/ex13.png)

### Bài 14 — 6 Kỳ quan Việt Nam (`ex14/`)
Tiêu đề `#2E7D32`/`#FFEB3B`, kết xuất 6 thẻ kỳ quan bằng `createElement` từ mảng dữ liệu JS.
![Demo Bài 14](docs/ex14.png)

### Bài 15 — Máy tính bỏ túi (`ex15/`)
Màn hình `#022c22`/`#4ade80`, lưới 4×6 (`0` span 2, `=` span 3), Shunting-Yard chống chia 0.
![Demo Bài 15](docs/ex15.png)

### Bài 16 — To-do List (`ex16/`)
Header `#6d28d9`, thêm bằng Enter/nút, đánh dấu `done`, xoá, đếm việc còn lại, lưu `localStorage`.
![Demo Bài 16](docs/ex16.png)

### Bài 17 — Form Validation (`ex17/`)
Kiểm tra trực tiếp 4 trường (Họ tên, Email Regex, Mật khẩu `>= 6`, Xác nhận khớp) với viền xanh/đỏ.
![Demo Bài 17](docs/ex17.png)
