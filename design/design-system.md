# Sử Ký Số · Hệ thống thiết kế

Giao diện đặt ảnh tư liệu và niên đại ở vị trí chính. Bố cục trang chủ dành một vùng rộng cho ảnh, đặt phần dẫn trên nền giấy và ghim tên sự kiện vào phần ảnh tối. Sang màn học tập, thứ tự đọc đi từ bộ lọc đến mốc, tư liệu, diễn biến và ý nghĩa. Các màn hình quản lý ưu tiên so sánh theo hàng và thao tác rõ ràng.

[Ảnh màn hình theo thiết bị](mockups/README.md) · [Mã màu và phông](../css/tokens.css) · [Bố cục chung](../css/style.css) · [Quy tắc thích ứng](../css/responsive.css)

## Bảng màu

| Vai trò | Biến CSS | Giấy ấm | Sơn mài |
|---|---|---|---|
| Nền | `--paper` | `#FAF7F0` | `#141210` |
| Nền phụ | `--muted` | `#F2EBDD` | `#2A241E` |
| Thẻ | `--card` | `#FFFFFF` | `#1F1B17` |
| Chữ chính | `--ink` | `#1F1B16` | `#F4EFE6` |
| Chữ phụ | `--sub` | `#5E5549` | `#BDB3A4` |
| Viền | `--line` | `#E2D6C3` | `#352E27` |
| Chữ nhấn | `--accent` | `#9B2226` | `#FFAAA3` |
| Chữ đồng | `--bronze` | `#876012` | `#EDC674` |

Hai chế độ giữ nguyên các màu gốc. Đỏ son `--red #9B2226` dành cho hành động chính và mốc đang chọn. Vàng đồng `--gold #C69214` nhấn điểm trên trục, mũi tên và viền focus. Xanh lam `--blue #1D3557` tạo vùng thi thử. Trạng thái sử dụng `--success #2A6F4E`, `--warning #B86B11` và `--error #B42318` đi kèm chữ. Các biến chữ nhấn được làm sáng trên nền tối để giữ độ đọc.

## Kiểu chữ và nhịp bố cục

| Thành phần | Quy tắc |
|---|---|
| Tiêu đề và niên đại | Merriweather, serif dự phòng Georgia. Trang nội dung dùng h1 31–46 px, h2 24–34 px, h3 18–23 px, chiều cao dòng 1,32 |
| Đoạn văn và bảng | Be Vietnam Pro, dự phòng system-ui. Cỡ cơ sở 15 px với chiều cao dòng 1,68. Nhãn nhỏ 12–13 px |
| Khổ nội dung | Tối đa 1264 px. Lề hai bên co giãn từ 20 đến 100 px theo chiều rộng |
| Bề mặt | Bo góc chuẩn 14 px, viền 1 px, bóng mờ. Các phần lớn tách bằng khoảng trống hoặc đường kẻ |
| Khoảng cách | Dùng các bước 4, 8, 12, 16, 24, 32, 48 và 64 px làm cơ sở. Điều chỉnh theo mật độ điều khiển |

Phông WOFF2 tự lưu theo tập ký tự Latin, Latin mở rộng và tiếng Việt. Giấy phép đi kèm [Be Vietnam Pro](../assets/fonts/bevietnampro-OFL.txt) và [Merriweather](../assets/fonts/merriweather-OFL.txt).

## Bố cục và tương tác

- **1440 px** hiển thị điều hướng ngang, lưới chủ đề ba cột, vùng thông tin hai cột và bốn chỉ số khi đủ chỗ. Màn thi giữ lưới câu hỏi bên phải.
- **768 px** dùng điều hướng thu gọn. Từ 1020 px trở xuống, nhiều bố cục chính chuyển sang một cột, thẻ chủ đề còn hai cột. Sơ đồ và trục giữ vùng điều hướng riêng.
- **390 px** hiển thị biểu mẫu theo chiều dọc. Từ 680 px trở xuống, hàng trong bảng chuyển thành khối có nhãn từng ô. Nút chức năng tự xuống dòng. Các mốc vẫn giữ trật tự khi đổi hướng trục.
- **Ảnh** dùng `aspect-ratio` với `object-fit: cover` ở thẻ. Ảnh mở rộng hiển thị trọn khung, có lựa chọn kích thước gốc, thông tin tác giả, giấy phép và đường dẫn nguồn. Dùng phím trái/phải để chuyển ảnh, Escape để đóng. Ảnh chụp di tích về sau ghi đúng tên và niên đại trong chú thích.
- **Trục thời gian** dùng dấu tròn, năm và viền ảnh để thể hiện mốc được chọn. Thu phóng từ 75% đến 175%. Nút trước/sau thay thế cho thao tác kéo. Có thể tìm kiếm không dấu.
- **Sơ đồ** đặt các mốc theo lớp, nối bằng đường Bézier và nhãn quan hệ. Có thể chọn nút bằng Enter hoặc Space, đọc danh sách giải thích bằng văn bản và thu phóng từ 50% đến 175%.
- **Biểu mẫu** có nhãn rõ, lỗi gần nơi nhập, xác nhận thao tác làm thay đổi dữ liệu và trạng thái chờ khi lưu. Hộp thoại dùng phần tử `dialog`. Viền focus 3 px và tùy chọn giảm chuyển động hỗ trợ thao tác bằng bàn phím.

## Nguồn thiết kế

[Mockup](mockups/README.md) là ảnh chụp trực tiếp từ Chrome. Có thể nhập vào Figma ở kích thước 1× để đối chiếu khi xây dựng frame mới. Màu, typography và hành vi tham chiếu từ các tệp CSS của bản chạy. [Tình trạng tệp Figma](figma-link.txt).
