# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** sử dụng HTML5, CSS3 và JavaScript thuần.

## Cấu trúc thư mục

```text
cse122-2551060655/
├── .gitignore
├── package.json
├── README.md
├── docs/
│   ├── ex21.png
│   ├── ex22.png
│   ├── ex23.png
│   └── ex24.png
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
├── ex20/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── hoahong.gif
├── ex21/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── LogoTT.gif
│       ├── Nen_banner.jpg
│       ├── Qcao01.gif
│       └── Qcao02.gif
├── ex22/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── ex23/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── 1-vinh-ha-long.jpg ... 6-phong-nha.jpg
└── ex24/
    ├── index.html
    └── css/
        └── style.css
```

Mỗi bài tập được tổ chức trong thư mục riêng `exNN/` gồm tệp HTML chính (`index.html`), tệp định kiểu riêng (`css/style.css`) và thư mục tài nguyên ảnh (`images/`) nếu có.

## Danh sách bài tập nổi bật

| Bài | Thư mục | Chủ đề & Kỹ thuật chính |
| --- | --- | --- |
| Bài 01 – 11 | `ex01/` – `ex11/` | HTML5 cơ bản, thẻ ngữ nghĩa, bảng, biểu mẫu, `figure`/`figcaption` |
| Bài 18 | `ex18/` | Bài viết “Bông điên điển” & danh sách ẩm thực 2 cột — CSS Grid (`2fr 1fr`), Drop Cap (`p:first-of-type::first-letter`), Multi-column (`columns: 2`), Responsive |
| Bài 19 | `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” — CSS Grid (`300px 1fr`), `text-shadow` kép, `box-shadow`, viền nét đứt (`dashed`), tô nổi bật từ khóa địa danh |
| Bài 20 | `ex20/` | Phòng thí nghiệm 13 hiệu ứng ảnh với CSS3 Filter (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`), `transform`, SVG `<filter>` (`Wave`), chữ ánh kim `background-clip: text`, tương tác JS & hỗ trợ ARIA |
| Bài 21 | `ex21/` | Cổng thông tin 4 vùng với CSS Grid Areas (`banner`, `menu`, `main`, `qc`), menu dọc gradient đỏ, thanh menu con màu vàng `#FFE082`, responsive gộp 1 cột & Dark Mode |
| Bài 22 | `ex22/` | Chuyển đổi giao diện Sáng / Tối với 5 biến CSS (`:root`, `body.toi`), nút gạt pill `64×32` trượt `::after`, `js/script.js` đồng bộ ARIA & lưu `localStorage` |
| Bài 23 | `ex23/` | Thư viện 6 ảnh danh thắng Việt Nam — Grid 3 cột, `overflow: hidden`, Hover Zoom `scale(1.12)` mượt `0.4s`, lớp phủ `linear-gradient`, hỗ trợ focus bàn phím, Responsive & Dark Mode |
| Bài 24 | `ex24/` | Bảng giá khoá học 3 gói (Starter · Pro `Bootstrap 6` · Team) bằng CSS thuần — Grid `repeat(3, 1fr)`, Flexbox căn đáy nút, `.plan.hot` nổi bật `translateY(-10px)` & bóng tím, Responsive `<= 768px` & Dark Mode |

## Chi tiết & Demo các bài tập

### Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`ex21/`)

- **Bố cục 4 vùng chuẩn CSS Grid Areas**: `grid-template-columns: 200px 1fr 160px` và `grid-template-areas: "banner banner banner" "menu main qc"` thay thế hoàn toàn `<frameset>`.
- **Các vùng chức năng**:
  - **Banner** (`header.portal-banner`): nền đỏ `#C62828` kết hợp `images/Nen_banner.jpg`, logo `LogoTT.gif` (`96×96`) và tiêu đề *“Hệ thống bài tập Lập trình Web”*.
  - **Menu dọc trái** (`nav.portal-menu`): nền chuyển sắc `#C62828 → #8E0000` gồm 4 chuyên mục liên kết tới các vùng nội dung thật trong trang.
  - **Nội dung chính** (`main.portal-main`): tiêu đề *“Bài tập HTML cơ bản”*, thanh menu con nền `#FFE082` (*Đảo chuỗi · Phân tích chuỗi · Tìm và thay thế*) và khung bài tập mẫu.
  - **Quảng cáo phải** (`aside.portal-ads`): 2 banner `Qcao01.gif` (`130×180`) và `Qcao02.gif` (`136×210`).
- **Responsive & Trợ năng**: gộp toàn bộ 4 vùng về 1 cột ở `<= 768px`, hỗ trợ `@media (prefers-color-scheme: dark)`, `prefers-reduced-motion`, `aria-label` và `aria-labelledby`.

![Demo Bài 21 — Cổng thông tin 4 vùng với CSS Grid Areas](docs/ex21.png)

### Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`ex22/`)

- **Hệ thống 5 biến CSS ngữ nghĩa**: khai báo chế độ Sáng trong `:root` (`--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`) và ghi đè chế độ Tối trong `body.toi` (`#0f172a`, `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`).
- **Nút gạt Toggle Switch (`64px × 32px`, `border-radius: 999px`)**: chấm tròn trắng `::after` trượt mượt bằng `transform: translateX(32px)` kèm chuyển màu mượt `transition: 0.3s`.
- **Tương tác JavaScript (`ex22/js/script.js`)**: bật/tắt class `.toi` bằng `classList.toggle`, đồng bộ `role="switch"`, `aria-checked`, tooltip `title`, dòng trạng thái `aria-live="polite"`, lưu lựa chọn vào `localStorage` và lắng nghe `prefers-color-scheme`.

![Demo Bài 22 — Chuyển đổi giao diện Sáng / Tối](docs/ex22.png)

### Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`ex23/`)

- **Lưới 6 ảnh 3 cột (`repeat(3, 1fr)`, `gap: 16px`, `max-width: 1000px`)**: hiển thị 6 danh thắng (*Vịnh Hạ Long · Hang Sơn Đoòng · Thác Bản Giốc · Fansipan · Đồng bằng sông Cửu Long · Động Phong Nha*) bằng thẻ ngữ nghĩa `<figure>` / `<figcaption>` với đúng kích thước gốc của từng ảnh.
- **Hiệu ứng phóng to không tràn khung**: khung thẻ bo góc `12px`, `position: relative` và `overflow: hidden`; ảnh cao `180px` (`object-fit: cover`, mặc định `scale(1.02)`) phóng mượt lên `scale(1.12)` trong `0.4s ease` khi rê chuột hoặc focus bàn phím (`tabindex="0"`).
- **Lớp phủ chú thích đáy ảnh**: `position: absolute; inset: auto 0 0 0` với nền chuyển sắc `linear-gradient(transparent, rgba(0, 0, 0, 0.75))` chữ trắng rõ nét; responsive 3 → 2 → 1 cột kèm Dark Mode và `prefers-reduced-motion`.

![Demo Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](docs/ex23.png)

### Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (`ex24/`)

- **100% CSS thuần (không nạp Bootstrap)**: chia lưới 3 cột đều nhau (`repeat(3, 1fr)`, `gap: 20px`, `align-items: stretch`); bên trong mỗi `<article class="plan">` dùng Flexbox dọc với `.plan-features { flex: 1; }` để 3 nút CTA luôn thẳng hàng ở đáy.
- **3 gói dịch vụ chuẩn đặc tả cập nhật**:
  - **Starter** (*CƠ BẢN*, `0 đ`): 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email — nút *Bắt đầu*.
  - **Pro** (*PHỔ BIẾN NHẤT*, `499 k/tháng`, `.plan.hot`): 30 bài HTML/CSS/JS, **Bootstrap 6**, Chấm bài + phản hồi, Hỗ trợ 1-1 — viền `2px solid #4f46e5`, nâng cao `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)` và nút *Đăng ký ngay* nền tím chàm `#4f46e5`.
  - **Team** (*NÂNG CAO*, `1.2 tr/tháng`): Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng — nút *Liên hệ*.
- **Responsive & Trợ năng**: ở `<= 768px` lưới chuyển về 1 cột và bỏ `transform: translateY(-10px)` của gói Pro; hỗ trợ Dark Mode (`prefers-color-scheme: dark`), `prefers-reduced-motion` và `aria-label` chi tiết cho từng thẻ & nút bấm.

![Demo Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp](docs/ex24.png)

## Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa (`header`, `main`, `article`, `section`, `aside`, `figure`), hỗ trợ trợ năng ARIA (`aria-label`, `aria-labelledby`, `aria-pressed`, `aria-live`) và SVG Filter (`feTurbulence`, `feDisplacementMap`).
- **CSS3**: CSS Variables (`:root`), CSS Grid, Flexbox, Multi-column Layout, CSS3 Filter & Transform, `background-clip: text`, Responsive & Dark Mode Media Queries (`@media`).
- **JavaScript (ES6+)**: Tương tác DOM tách tệp riêng (`ex20/js/main.js`, `ex22/js/script.js`), quản lý trạng thái, `localStorage` và điều hướng bàn phím.

## Hướng dẫn chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/TranNghia2k7/cse122-2551060655.git
   cd cse122-2551060655
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài cần xem (ví dụ `ex21/index.html`, `ex22/index.html`, `ex23/index.html`, `ex24/index.html`) bằng trình duyệt web, hoặc dùng tiện ích **Live Server** trong VS Code.

## Tác giả

- **Sinh viên**: Trần Nghĩa (MSSV: `2551060655`)
- **GitHub**: https://github.com/TranNghia2k7/cse122-2551060655
