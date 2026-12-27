# Biên bản kiểm thử Sử Ký Số

Ngày 28/12/2026 theo giờ máy kiểm thử (UTC+7). Chrome 160.0.8195.44 trên Windows. Công cụ chạy Playwright với hồ sơ tạm, ngôn ngữ tiếng Việt và chế độ giảm chuyển động.

## Kết quả

| Hạng mục | Kết quả quan sát |
|---|---|
| Ma trận 23 trang × 3 khổ × 2 giao diện | 138/138 ca đạt |
| Lỗi JavaScript, Console mức lỗi và HTTP ≥ 400 | 0 trong ma trận |
| Tải tài nguyên bị ngắt | 0 trong ma trận |
| Liên kết nội bộ duy nhất ở trạng thái mở trang | 73 địa chỉ, 24 tệp được kiểm tra qua HTTP, 0 đích hoặc điểm neo thiếu |
| Ảnh JPEG trong danh mục | 20/20 ảnh giải mã thành công, chiều rộng và chiều cao khớp thông tin ảnh |
| Tràn ngang toàn trang | 0 trường hợp. Trục và sơ đồ có vùng cuộn riêng |
| Biến gốc trong `css/tokens.css` | 20/20 có nơi sử dụng |
| Kịch bản tương tác | 11 hành trình đạt |
| Ảnh chụp để thuyết trình | [Bộ 38 ảnh](../design/mockups/README.md) |

## Điều kiện chạy

- Địa chỉ trong Chrome là `http://127.0.0.1:8080/`. Cổng 8080 trên máy đã có dịch vụ khác. Bộ thử giữ nguyên dịch vụ đó và chuyển yêu cầu trong hồ sơ Chrome tạm sang máy chủ loopback riêng. Khi cổng trống, bộ thử lắng nghe trực tiếp trên 8080.
- Khổ kiểm tra là 1440 × 960, 768 × 1024 và 390 × 844 pixel CSS. Tình huống tương tác chạy ở khổ phù hợp cho từng hành trình. Đây là mô phỏng độ rộng trên Chrome máy tính.
- Mỗi ca chờ tiêu đề, phông, giải mã các ảnh kể cả ảnh tải chậm và hai khung vẽ. Kiểm tra đường dẫn, giao diện, màu nền, vùng nội dung, chân trang hiển thị, một h1, ID duy nhất, nhãn biểu mẫu, nút, thuộc tính ảnh, vị trí mốc giữa trục và biên màn hình.
- Các bản gốc ảnh Genève 742 × 570, Cách mạng tháng Tám 640 × 384 và Berlin 661 × 498 nhỏ hơn 800 px. Giữ nguyên độ phân giải, không nội suy để tăng kích thước tệp. Thông tin chi tiết ở [hồ sơ ảnh](image-attributions.md).
- Liên kết trong các tệp Markdown được kiểm tra đường dẫn cục bộ. Các trang nguồn bên ngoài được mở riêng khi đối chiếu [học liệu](learning-sources.md). Trang đề tài của học phần yêu cầu đăng nhập. Trạng thái HTTP hợp lệ không xác nhận quyền xem nội dung bị giới hạn.

## Ma trận từng màn hình

| Màn hình | 1440 sáng | 1440 tối | 768 sáng | 768 tối | 390 sáng | 390 tối |
|---|---|---|---|---|---|---|
| [Trang chủ](../index.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Khám phá](../pages/visitor-preview.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Đăng ký](../pages/register.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Đăng nhập](../pages/login.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Quên mật khẩu](../pages/forgot-password.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Hồ sơ](../pages/profile.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Cài đặt](../pages/settings.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Thông báo](../pages/notifications.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Sai vai trò](../pages/403.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Không tìm thấy trang](../pages/404.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Tổng quan học sinh](../pages/student-dashboard.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Trục thời gian](../pages/student-timeline.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Sơ đồ nhân quả](../pages/student-causality.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Ôn thi THPT](../pages/student-quiz.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Bài tập của tôi](../pages/student-submission.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Tổng quan giáo viên](../pages/teacher-dashboard.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Quản lý sự kiện](../pages/teacher-event-manage.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Dựng trục](../pages/teacher-timeline-build.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Dựng sơ đồ](../pages/teacher-causality-build.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Giao và chấm bài](../pages/teacher-assignment.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Tổng quan quản trị](../pages/admin-dashboard.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Tài khoản](../pages/admin-user-management.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |
| [Cấu hình](../pages/admin-config.html) | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt |

## Hành trình nghiệp vụ

| Nhóm kiểm thử | Kiểm chứng |
|---|---|
| Khách trên di động | Chuyển ảnh, mở điều hướng, đổi giao diện, xem 20 ảnh, phóng ảnh về kích thước gốc, thử một câu và đăng nhập về mốc yêu cầu |
| Tài khoản | Chặn mật khẩu nhập lại sai, đăng ký, sửa hồ sơ, đánh dấu đã đọc, đặt lại mật khẩu và đăng nhập bằng email |
| Trục học sinh | Lọc không dấu và ba bộ sách, trục dọc, zoom giữ mốc, xem ảnh, thử lại AI-1 và ghi tiến độ |
| Sơ đồ | Chọn nút, đổi phạm vi, truy vết, phóng to, chỉnh gợi ý chưa chắc chắn rồi lưu AI-2 |
| Thi và ôn | Chọn đáp án thực tế trên từng điều khiển của 28 câu, kiểm tra 10/10, tải lại giữ cờ, thử hết giờ ở màn hình lưu tạm, kiểm tra lời giải và liên kết đề tham khảo, ôn sai |
| Bài tự luận | Nhập nháp, tải lại, nộp, đổi sang giáo viên, chấm 9,25 và đọc đúng phản hồi ở tài khoản học sinh |
| Biên tập | Sửa mốc, lưu trữ và khôi phục, lưu trục đổi thứ tự, từ chối cạnh vòng lặp và thêm cạnh hợp lệ |
| Giao bài và ngân hàng | Tạo bài theo lớp. Kiểm tra số câu không tăng trước khi xác nhận, sau đó thêm đúng một câu mã GV |
| Trợ lý | Cả ba có đường xử lý lỗi, thử lại, chỉnh sửa, chưa chắc chắn, nhập thủ công và bỏ qua giữ nguyên dữ liệu |
| Quản trị | Tạo người dùng, đổi vai trò, khóa và mở, tắt một bộ sách trong một chủ đề, kiểm tra 403, mô phỏng tải/rỗng/lỗi và phục hồi bản mẫu |
| API | Đọc và ghi JSON Server chạy trong bộ nhớ, xác thực qua GET, đổi phản hồi thành dữ liệu sai cấu trúc để thử dự phòng |

Bài thử hết giờ rút ngắn hạn của lượt thứ hai trong bộ nhớ thử. Thời lượng mặc định của ứng dụng là 50 phút. Kiểm thử điểm riêng bao phủ bài trắng, bài đúng toàn bộ, từng mức điểm nhóm đúng/sai và sáu kết quả mẫu.

## Chạy lại

```powershell
npm ci
npm test
```

Chi tiết mã nguồn ở [kiểm tra tĩnh](../tests/check.mjs), [chấm điểm](../tests/scoring.mjs), [ma trận trình duyệt](../tests/browser.mjs) và [hành trình](../tests/journeys.mjs). Đọc `test-results/qa.json` và `test-results/screens/` sau khi chạy. Hai đầu ra này được loại khỏi Git để giữ kho gọn. Xem hướng dẫn tạo lại ảnh trong [README](../README.md).
