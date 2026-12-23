# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** sử dụng HTML5, CSS3 và JavaScript thuần.

## Cấu trúc thư mục

```text
cse122-2551060655/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
├── ...
├── ex18/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── Diendien.jpg
├── ex19/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── muine.jpg
└── ex20/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        └── hoahong.gif
```

Mỗi bài tập được tổ chức trong thư mục riêng `exNN/` gồm tệp HTML chính (`index.html`), tệp định kiểu riêng (`css/style.css`) và thư mục tài nguyên ảnh (`images/`) nếu có.

## Danh sách bài tập nổi bật

| Bài | Thư mục | Chủ đề & Kỹ thuật chính |
| --- | --- | --- |
| Bài 01 – 11 | `ex01/` – `ex11/` | HTML5 cơ bản, thẻ ngữ nghĩa, bảng, biểu mẫu, `figure`/`figcaption` |
| Bài 18 | `ex18/` | Bài viết “Bông điên điển” & danh sách ẩm thực 2 cột — CSS Grid (`2fr 1fr`), Drop Cap (`p:first-of-type::first-letter`), Multi-column (`columns: 2`), Responsive |
| Bài 19 | `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” — CSS Grid (`300px 1fr`), `text-shadow` kép, `box-shadow`, viền nét đứt (`dashed`), tô nổi bật từ khóa địa danh |
| Bài 20 | `ex20/` | Phòng thí nghiệm 13 hiệu ứng ảnh với CSS3 Filter (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`), `transform`, SVG `<filter>` (`Wave`), chữ ánh kim `background-clip: text`, tương tác JS & hỗ trợ ARIA |

## Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa (`header`, `main`, `article`, `section`, `aside`, `figure`), hỗ trợ trợ năng ARIA (`aria-label`, `aria-labelledby`, `aria-pressed`, `aria-live`) và SVG Filter (`feTurbulence`, `feDisplacementMap`).
- **CSS3**: CSS Variables (`:root`), CSS Grid, Flexbox, Multi-column Layout, CSS3 Filter & Transform, `background-clip: text`, Responsive & Dark Mode Media Queries (`@media`).
- **JavaScript (ES6+)**: Tương tác DOM tách tệp riêng (`js/main.js`), quản lý trạng thái nút và điều hướng bàn phím.

## Hướng dẫn chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/TranNghia2k7/cse122-2551060655.git
   cd cse122-2551060655
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài cần xem (ví dụ `ex18/index.html`, `ex19/index.html`, `ex20/index.html`) bằng trình duyệt web, hoặc dùng tiện ích **Live Server** trong VS Code.

## Tác giả

- **Sinh viên**: Trần Nghĩa (MSSV: `2551060655`)
- **GitHub**: https://github.com/TranNghia2k7/cse122-2551060655
