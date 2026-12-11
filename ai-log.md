# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | [Toàn văn lời giao](docs/request.md). | Codex thêm màn chỉ đọc, dùng API hiện có và trích cách định dạng ngày dùng chung. | Chọn Sen và Trúc, kiểm nhiều lịch, thử phòng rỗng và mở lại ba màn cũ. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Chưa thấy lệch ở các luồng đã bấm.
- Phát hiện bằng cách nào: Đối chiếu từng quy ước bên dưới. Khi chỉ còn lịch đã hủy ở Trúc, màn báo phòng trống.
- Đã xử lý và kiểm lại ra sao: Giữ bản hiện tại. Lời giao đã lưu, chưa chạy lại trong một hội thoại mới.

## Đối chiếu AGENTS.md

| Quy ước | Đạt | Thao tác hoặc bằng chứng |
|---|---|---|
| Điều hướng và tiêu đề | Đạt | Bấm Lịch theo phòng, tiêu đề trùng tên màn. |
| Chọn phòng từ API | Đạt | Bộ chọn có Sen, Trúc và Mai; chuyển từ Sen sang Trúc. |
| Chỉ phòng đã chọn, loại lịch đã hủy | Đạt | Chọn Trúc sau khi hủy lịch thử trên DB demo, thẻ Phỏng vấn biến mất. [Ảnh](evidence/07-phong-trong.jpg). |
| Xếp theo ngày và giờ | Đạt | Kiểm bốn lịch Sen: 08:00 → 09:00 → 11:00 trong 14/12, rồi lịch 15/12. [Ảnh](evidence/07-thu-tu.jpg). |
| Hiện nội dung, người đặt và thời gian | Đạt | Chọn Trúc trước khi hủy; thấy Phỏng vấn, Hà và 13:30–14:30. [Ảnh](evidence/07-lich-phong-truc.jpg). |
| Định dạng ngày giờ giống màn cũ | Đạt | Họp nhóm tuần hiển thị Thứ Hai, 14/12 · 09:00–10:00 ở cả hai màn. |
| Tái dùng kiểu hiện có | Đạt | Thẻ lịch dùng `booking-card`; đối chiếu ảnh màn mới và [màn cũ](evidence/07-man-cu-lich-cua-toi.jpg). |
| Tải, lỗi, rỗng | Đạt | Phòng trống đã bấm kiểm; tắt API local rồi mở lại màn thấy “Không tải được lịch hoặc danh sách phòng.” [Ảnh lỗi](evidence/07-loi-api.jpg). Trạng thái tải dùng `role="status"`. |
| Chỉ đọc | Đạt | Màn không có nút sửa/hủy và chỉ gọi hai endpoint GET. |
| Ba màn cũ vẫn mở được | Đạt | Mở Phòng họp thấy danh sách, Đặt phòng thấy form, Lịch của tôi thấy lịch của Nam. |
