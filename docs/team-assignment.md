# Phân công nhóm Sử Ký Ngày Nay

**VJZUD4 · CSE122-67ANM01 · BTL-09**

| Thành viên | MSSV | Phạm vi phụ trách | Kết quả cần trình bày |
|---|---|---|---|
| SV1 · HA DUC MANH | 2551271180 | Khách, học sinh và giao diện dùng chung | 3 màn hình khách, 5 màn hình học sinh, ảnh tư liệu, trục kéo/zoom, SVG, đề thi, nộp bài và đáp ứng di động |
| SV2 · TRAN ANH TAI · Nhóm trưởng | 2551271212 | Giáo viên, Mock API và rà soát PR | 5 màn hình giáo viên, biên soạn sự kiện và quan hệ, giao chấm bài, ngân hàng đề và chuyển nguồn dữ liệu |
| SV3 · PHAN TAT QUAN | 2551271203 | Quản trị, tích hợp và phát hành | 3 màn hình quản trị, tích hợp 7 màn hình chung, phân quyền, kiểm thử, tài liệu và GitHub Pages |

## Điểm giao nhau

- SV1 và SV2 thống nhất `event.id`, `textbookRefs` và cách sắp xếp `eventIds`. Kiểm tra một trục vừa lưu bằng tài khoản học sinh.
- SV2 và SV3 kiểm tra chín danh mục API, trạng thái lưu trữ và khôi phục. Dùng bản sao dữ liệu để thử ghi từ xa.
- SV3 và SV1 rà bố cục đầu trang, chân trang, nhãn điều khiển, SVG, khung ảnh và thứ tự hiển thị trên thiết bị nhỏ.
- Cả nhóm dùng cùng kịch bản nộp và chấm một bài. Đối chiếu điểm, nhận xét và thông báo ở cả hai đầu luồng.

## Lịch sử tích hợp

| PR vào `dev` | Nhánh tính năng | Phạm vi |
|---|---|---|
| [#1](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/1) | `feature/01-foundation` | Thiết kế, ảnh và tầng dùng chung |
| [#2](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/2) | `feature/02-data-sgk-thpt-exams` | Học liệu và đề thi |
| [#3](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/3) | `feature/03-visitor-auth-common` | Khách, xác thực và màn hình chung |
| [#4](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/4) | `feature/04-student-timeline-gallery` | Học sinh, trục thời gian và ảnh |
| [#5](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/5) | `feature/05-student-causality-svg` | Sơ đồ nhân quả |
| [#6](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/6) | `feature/06-student-thpt-quiz-submission` | Thi, luyện tập và tự luận |
| [#7](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/7) | `feature/07-teacher-portal` | Không gian giáo viên |
| [#8](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pull/8) | `feature/08-admin-portal-ai` | Quản trị và thử trợ lý |
| 09 | `feature/09-docs-qa-release` | Kiểm thử tích hợp, hồ sơ và chuẩn bị phát hành |

Phát hành qua PR từ `dev` vào `main`. Xem [danh sách PR thực tế](https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay/pulls?q=is%3Apr+is%3Amerged) để đối chiếu tác giả, người duyệt và các lần hợp nhất. Bảng phân công nêu trách nhiệm theo đặc tả của nhóm. Lịch sử Git ghi nhận tài khoản thực sự thao tác.
