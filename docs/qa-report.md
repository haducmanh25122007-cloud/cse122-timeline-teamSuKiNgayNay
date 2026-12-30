# Biên bản kiểm thử bản nâng cấp TimeLine

Ngày 30/12/2026, múi giờ Asia/Saigon. Chrome 160.0.8195.44 trên Windows, điều khiển bằng Playwright với hồ sơ tạm. Đã mở giao diện học sinh và đối chiếu giấy phép ảnh bằng trình duyệt Edge thực tế.

## Kết quả

| Phạm vi | Kết quả quan sát |
|---|---|
| 23 trang × 1440 / 768 / 390 px × sáng / tối | 138/138 ca đạt |
| JavaScript, Console mức lỗi, HTTP ≥ 400, tải tài nguyên thất bại | 0 lỗi trong ma trận |
| Tràn ngang toàn trang | 0 trường hợp; trục và sơ đồ có vùng cuộn riêng |
| Liên kết nội bộ trong ma trận | 88 địa chỉ, 24 tệp, không thiếu đích hoặc điểm neo |
| Ảnh JPEG | 73/73 giải mã được trong Chrome; kích thước khớp danh mục |
| Ảnh bìa, dải ảnh và vân giấy | 20/20 tệp WebP/PNG giải mã được; đã bỏ họa tiết SVG tự vẽ |
| Toàn vẹn ảnh | 73 JPEG + 19 WebP khớp SHA-256 và kích thước; chiều rộng JPEG nhỏ nhất 809 px; không có ảnh thiếu |
| Biên tập mốc cổ đại | 4/4 ca trình duyệt đạt: lưu sự kiện TCN, năm sau Công nguyên dưới 1000 và giai đoạn TCN; từ chối năm 0, ngày sai và khoảng đảo ngược; giữ sau tải lại. Kiểm tra thêm sắp xếp năm/tháng/ngày và phạm vi mọi mốc dữ liệu |
| Đọc bài, cây chương, tìm kiếm, lọc ba bộ sách | 81 lượt đọc; đủ 51 bài ở desktop sáng và đại diện đầu/cuối cả ba khối ở sáu tổ hợp |
| Hoàn thành bài học | 18/18 lượt lưu theo tài khoản và tải lại vẫn giữ tiến độ |
| Làm đề theo bài, chương, khối, thi thử | 54/54 phiên: bài 10/11/12, chương, khối 10/11/12, đề 0801 và đề tự biên soạn; sáu tổ hợp |
| Phạm vi, đáp án, thang 10, phân tích và lịch sử | Đạt trong bộ kiểm thử đề; đề hoàn toàn đúng đạt 10, bỏ trống đạt 0 |
| Di chuyển giữa vai trò, lưu nháp, nộp/chấm bài, API, AI mô phỏng | 11/11 hành trình đạt, không lỗi Console/HTTP |
| Nâng cấp dữ liệu trình duyệt | 2/2 hồ sơ đạt: bản cũ thiếu cây học liệu và bản học liệu trước nâng cấp |
| Giữ dữ liệu cũ | Giữ tài khoản, tiến độ, sáu kết quả gốc, bài nộp, ghi chú, lượt làm dở và câu hỏi riêng của giáo viên |
| Đồng hồ thi, bàn phím, hiệu ứng và giảm chuyển động | 7/7 ca tương tác đạt; đồng hồ cố định không đè nội dung ở 320–1440 px |
| Dữ liệu và nguồn | Hai JSON bằng nhau; 51 bài, 19 chương, 83 mốc, 264 câu; không trùng ID/khóa ngoại hỏng |

Máy chủ kiểm thử phục vụ trực tiếp `http://127.0.0.1:8080/` bằng `node scripts/serve.mjs`, không chuyển hướng sang cổng khác. Bộ thử cũ dùng Python có lúc từ chối kết nối khi nhiều trang tải song song; các kết quả trong bảng được chạy lại trên máy chủ Node.

Lượt ma trận đầu của phiên rà soát này có ba lỗi quá thời gian khi chụp toàn trang quản lý sự kiện; các kiểm tra nội dung, tài nguyên và bố cục vẫn đạt. Giới hạn chụp ảnh được tăng từ 15 lên 45 giây, số trang chạy song song mặc định giảm từ ba xuống hai. Đã chạy lại đủ 138 ca trên mã đã sửa niên đại: ảnh chụp, Console, HTTP, liên kết và bố cục đều đạt.

## Tái hiện

Mở terminal thứ nhất tại thư mục dự án:

```powershell
npm ci
npm start
```

Terminal thứ hai:

```powershell
$env:BTL09_PORT = '8080'
npm test
npm run qa:interaction
python scripts/media-complete.py
Remove-Item Env:BTL09_PORT
```

`npm test` gồm kiểm tra dữ liệu, chấm điểm, phạm vi học liệu, 138 ca giao diện, 11 hành trình, đọc bài, bốn cấp đề, migration và biên tập mốc cổ đại (`qa:history`). Kiểm tra ảnh bằng Python cần Pillow; kiểm tra ảnh bằng Chrome đã nằm trong `npm run qa`.

Các tệp `test-results/qa.json`, `lessons.json`, `quiz-levels.json`, `migration.json`, `historical-editing.json` và ảnh chụp được sinh cục bộ khi chạy. `test-results/` không đưa vào Git. Mỗi ca chờ tiêu đề, phông và giải mã ảnh; kiểm tra nhãn điều khiển, ID duy nhất, liên kết, kích thước ảnh và biên trang.

## Phạm vi nội dung và giới hạn đã ghi trên giao diện

- Cây học liệu gồm 21 bài lớp 10, 13 bài lớp 11 và 17 bài lớp 12; đối chiếu đủ mục lục chín tổ hợp khối/bộ sách. Nội dung được biên soạn để ôn học, không sao chép nguyên cuốn SGK.
- 60 câu đề có nguồn được giữ đáp án; bổ sung 204 câu tự biên soạn với ba mức độ. Câu đúng/sai mới có giải thích riêng từng mệnh đề.
- Đề 2025 mã 0801 có đủ 24 câu lựa chọn + 4 câu đúng/sai. Đề tổng hợp GDPT 2018 do nhóm biên soạn cũng dùng cấu trúc này và được ghi rõ nguồn gốc.
- Đề chính thức 2021–2024 hiện có tuyển chọn sáu câu/năm; đề tham khảo 2025 có tám câu. Giao diện ghi rõ chưa phải toàn bộ đề và có liên kết đến bản đầy đủ tại nguồn. Chưa nhập phần câu hỏi còn thiếu.
- Ảnh di tích/hiện vật/nhân vật chụp sau sự kiện có chú thích niên đại riêng; không mô tả là ảnh chụp đúng thời điểm sự kiện. [Hồ sơ ảnh](image-attributions.md) và [hồ sơ học liệu](learning-sources.md) lưu nguồn đối chiếu.
- Đây là kiểm thử độ rộng trên trình duyệt máy tính, chưa phải thử trên thiết bị iOS/Android vật lý. Bootstrap được tải từ jsDelivr; ảnh, phông và dữ liệu được đóng gói cục bộ.
