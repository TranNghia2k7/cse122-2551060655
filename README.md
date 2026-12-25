# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** xây dựng bằng HTML5, CSS3 và JavaScript thuần.

## Installation & Usage (Cài đặt & Hướng dẫn chạy)

```bash
git clone https://github.com/TranNghia2k7/cse122-2551060655.git
cd cse122-2551060655
npx serve .
```

- Mở trực tiếp `exNN/index.html` trên trình duyệt (ví dụ `ex21/index.html`, `ex22/index.html`, `ex23/index.html`, `ex24/index.html`) hoặc chạy **Live Server** trong VS Code.
- Hỗ trợ đầy đủ điều hướng chuột, bàn phím (`Tab`, `Enter`, `Space`), Responsive và chế độ Sáng/Tối.

## Author & Contact (Tác giả & Liên hệ)

- **Sinh viên**: Trần Trung Nghĩa (MSSV: `2551060655`)
- **GitHub**: https://github.com/TranNghia2k7/cse122-2551060655
- **Email**: `168796008+TranNghia2k7@users.noreply.github.com`

## Cấu trúc thư mục

```text
cse122-2551060655/
├── .gitignore
├── package.json
├── README.md
├── docs/              # Ảnh chụp demo giao diện (ex21.png .. ex24.png)
└── exNN/              # Mỗi bài độc lập (ex01 .. ex24)
    ├── index.html     # Cấu trúc HTML5 ngữ nghĩa + ARIA
    ├── css/style.css  # Biến CSS :root, Grid/Flexbox, Responsive, Dark Mode
    ├── js/script.js   # Tương tác JavaScript thuần (khi bài yêu cầu)
    └── images/        # Tài nguyên hình ảnh cục bộ
```

## Tổng hợp bài tập & Demo

| Bài | Thư mục | Chủ đề & Kỹ thuật chính |
| --- | --- | --- |
| Bài 01–11 | `ex01/`–`ex11/` | HTML5 cơ bản, thẻ ngữ nghĩa, bảng, biểu mẫu, `figure`/`figcaption` |
| Bài 18–20 | `ex18/`–`ex20/` | Grid 2 cột & Drop Cap, `text-shadow` kép, 13 hiệu ứng CSS3 & SVG Filter |
| Bài 21 | `ex21/` | Cổng thông tin 4 vùng với CSS Grid Areas (`banner`, `menu`, `main`, `qc`), responsive 1 cột |
| Bài 22 | `ex22/` | Chuyển đổi Sáng/Tối với 5 biến CSS (`:root`, `body.toi`), nút gạt pill `64×32` & `js/script.js` |
| Bài 23 | `ex23/` | Thư viện 6 ảnh nghệ thuật (`.luoi-anh`, `.o-anh`, `.lop-phu`), Hover Zoom `scale(1.12)` mượt `0.4s` |
| Bài 24 | `ex24/` | Pricing Table 3 gói (Starter · Pro `Bootstrap 6` · Team) bằng CSS thuần, `.plan.hot` `translateY(-10px)` |

### Bài 21 — Cổng thông tin 4 vùng (`ex21/`)
Dùng `grid-template-areas: "banner banner banner" "menu main qc"`, menu dọc gradient đỏ, thanh menu con `#FFE082`, responsive `<= 768px` và Dark Mode.

![Demo Bài 21](docs/ex21.png)

### Bài 22 — Chuyển đổi giao diện Sáng / Tối (`ex22/`)
Khai báo `--nen`, `--chu`, `--the`, `--vien`, `--nhan` trong `:root` và `body.toi`; `ex22/js/script.js` (nạp trước `</body>`) bật/tắt `.toi`, đồng bộ `aria-checked`, tooltip và lưu `localStorage`.

![Demo Bài 22](docs/ex22.png)

### Bài 23 — Thư viện ảnh Hover Zoom (`ex23/`)
Lưới 3 cột `.luoi-anh`, thẻ `.o-anh` (`overflow: hidden`, bo góc `12px`), lớp phủ `.lop-phu` chuyển sắc đáy ảnh, phóng to `scale(1.12)` mượt khi hover/focus bàn phím.

![Demo Bài 23](docs/ex23.png)

### Bài 24 — Bảng giá 3 gói dịch vụ (`ex24/`)
100% CSS thuần (không Bootstrap), gói Pro (`.plan.hot`, **Bootstrap 6**) viền `#4f46e5`, nâng `translateY(-10px)`, responsive `<= 768px` bỏ offset.

![Demo Bài 24](docs/ex24.png)
