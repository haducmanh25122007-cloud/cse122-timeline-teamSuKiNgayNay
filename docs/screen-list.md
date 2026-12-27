# Danh mục 23 màn hình

Truy cập [Đăng nhập](../pages/login.html) trước khi mở liên kết có phân quyền. Trong bản chạy trên Pages, đăng nhập và đi tới trang đích trong cùng thẻ. Khi truy cập trực tiếp, khách được chuyển đến đăng nhập, người dùng sai vai trò được chuyển đến màn hình 403.

| STT | Vai trò | Đường dẫn mã nguồn | Tình huống nghiệm thu |
|---:|---|---|---|
| 01 | Khách | [index.html](../index.html) | Đổi ảnh chính, mở mốc theo niên đại, duyệt sáu chủ đề |
| 02 | Khách | [visitor-preview.html](../pages/visitor-preview.html) | Chọn chủ đề, đọc tóm tắt, mở 20 ảnh, thử một câu |
| 03 | Khách | [register.html](../pages/register.html) | Kiểm tra email, mật khẩu lặp lại và lớp trước khi tạo học sinh |
| 04 | Học sinh | [student-dashboard.html](../pages/student-dashboard.html) | Xem tiến độ từng chủ đề, điểm gần nhất, bài cần nộp |
| 05 | Học sinh | [student-timeline.html](../pages/student-timeline.html) | Kéo trục, đổi chiều, thu phóng, lọc sách, đánh dấu đã học, mở ảnh và duyệt AI-1 |
| 06 | Học sinh | [student-causality.html](../pages/student-causality.html) | Đổi mốc trung tâm, kéo sơ đồ, chọn nút, truy vết từng bước và lưu AI-2 |
| 07 | Học sinh | [student-quiz.html](../pages/student-quiz.html) | Thi đủ hai phần, đánh dấu câu, nộp, xem phân tích, luyện và ôn sai |
| 08 | Học sinh | [student-submission.html](../pages/student-submission.html) | Khôi phục nháp sau tải lại, kiểm đếm từ, xác nhận nộp và đọc phản hồi |
| 09 | Giáo viên | [teacher-dashboard.html](../pages/teacher-dashboard.html) | Xem học liệu theo chủ đề, mở đúng bài đang chờ chấm |
| 10 | Giáo viên | [teacher-event-manage.html](../pages/teacher-event-manage.html) | Tạo, sửa, lưu trữ và khôi phục mốc hoặc chủ đề. Duyệt tóm tắt trước khi lưu |
| 11 | Giáo viên | [teacher-timeline-build.html](../pages/teacher-timeline-build.html) | Thêm mốc, đổi thứ tự, sắp theo ngày và kiểm tra xem trước |
| 12 | Giáo viên | [teacher-causality-build.html](../pages/teacher-causality-build.html) | Tạo cạnh có nhãn, từ chối cạnh gây chu trình và kiểm tra SVG trực tiếp |
| 13 | Giáo viên | [teacher-assignment.html](../pages/teacher-assignment.html) | Giao theo lớp, chấm và phản hồi. Duyệt câu giáo viên soạn hoặc nhận gợi ý AI-3 |
| 14 | Quản trị | [admin-dashboard.html](../pages/admin-dashboard.html) | Theo dõi vai trò, số bản ghi và hoạt động gần đây |
| 15 | Quản trị | [admin-user-management.html](../pages/admin-user-management.html) | Tạo tài khoản, sửa lớp hoặc vai trò, khóa và kích hoạt lại |
| 16 | Quản trị | [admin-config.html](../pages/admin-config.html) | Điều chỉnh danh mục, bộ sách theo chủ đề, API, trạng thái thử và bản mẫu |
| 17 | Chung | [login.html](../pages/login.html) | Dùng bốn nút đăng nhập nhanh hoặc đăng nhập email, quay lại đúng trang được phép |
| 18 | Chung | [forgot-password.html](../pages/forgot-password.html) | Tạo mã mô phỏng có hạn 5 phút và lưu mật khẩu thực hành mới |
| 19 | Đã đăng nhập | [profile.html](../pages/profile.html) | Sửa thông tin cá nhân và đổi mật khẩu |
| 20 | Chung | [settings.html](../pages/settings.html) | Ghi nhớ giao diện, bộ sách và mô phỏng dữ liệu trên thiết bị |
| 21 | Đã đăng nhập | [notifications.html](../pages/notifications.html) | Đọc thông báo theo vai trò, đánh dấu và mở nội dung liên quan |
| 22 | Chung | [403.html](../pages/403.html) | Trở về không gian được cấp quyền hoặc đổi tài khoản |
| 23 | Chung | [404.html](../pages/404.html) | Chọn đường quay lại trang chính |

## Đường dẫn trình diễn

| Địa chỉ tính từ gốc bản chạy | Nội dung mở sẵn |
|---|---|
| `pages/visitor-preview.html#gallery` | Kho ảnh công khai |
| `pages/student-timeline.html?event=e16` | Điện Biên Phủ, ngày 7/5/1954 |
| `pages/student-timeline.html?timeline=t6` | Trục Hồ Chí Minh có các mốc liên chủ đề |
| `pages/student-causality.html?event=e16` | Chuỗi dẫn tới Hội nghị Genève |
| `pages/student-quiz.html?mode=practice&period=p3` | Luyện tập theo chủ đề khi không có lượt đang làm |
| `pages/teacher-assignment.html?tab=bank` | Ngân hàng đề và chức năng duyệt câu hỏi |
| `pages/admin-config.html?tab=api` | Nguồn dữ liệu, mô phỏng và khôi phục |

Mỗi màn hình đọc mã dùng chung từ [ui.js](../js/ui.js) và [main.js](../js/main.js). Hộp thoại ảnh, gợi ý, chấm bài và trạng thái nộp là các trạng thái của màn hình hiện tại.
