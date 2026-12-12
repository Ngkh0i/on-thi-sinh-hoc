# Ôn tập Sinh học

[Mở trang học trực tuyến](https://ngkh0i.github.io/hoc-tin-sinh-hoc/sinh-hoc/) hoặc [xem ngay bài thẩm thấu](https://ngkh0i.github.io/hoc-tin-sinh-hoc/sinh-hoc/?xem=vn03).

## Ôn nhanh

Mỗi chương có một bài ngắn gồm ba cảnh và một câu vận dụng. Chạm vào hình để tạm dừng, chọn một đoạn trên thanh thời gian để xem kỹ, vuốt ngang để đổi cảnh hoặc vuốt lên trên hình để chuyển bài. Trên máy tính, dùng phím mũi tên trái và phải để đổi cảnh, lên và xuống để đổi bài, phím 1, 2 hoặc 3 để chọn đáp án.

Chọn **Cần ôn** để thử lại câu sai, **Đã lưu** để xem các bài đã đánh dấu. Mở **Tra nhanh** để đọc phần liên quan ngay bên cạnh hoặc **Luyện thêm** để làm câu hỏi trong chương. Có thể sao chép đường dẫn trên thanh địa chỉ để chia sẻ một bài cụ thể.

## Chọn cách học

- **Học một chủ đề.** Chọn môn, tìm tên bài có dấu hoặc không dấu, mở chương rồi chọn tiểu mục. Ví dụ, tìm “tham thau” trong [Sinh học tế bào](sinh-hoc-te-bao/index.html#chon-chuong).
- **Cần hiểu lại kiến thức nền.** Trong từng mục, bấm **Kiến thức nền** để đọc khái niệm, điều kiện và công thức liên quan. Phím **/** mở tra cứu ở bất kỳ trang nào. Dùng **Esc** để quay lại chỗ vừa đọc.
- **Thử dự đoán.** Mở **Mô phỏng**, chọn nội dung và thử thay đổi một yếu tố. Dùng **Phóng hình** để nhìn rõ hơn. Sau khi dự đoán, chọn **Tự kiểm** để đến câu hỏi cùng tiểu mục.
- **Ôn trước kỳ thi.** Mở chương để luyện 5 câu, chọn tự luận hoặc ôn câu đến hẹn. Mỗi môn có 8 đề thi thử. Trang **Tiến độ** giữ các lượt ôn cần tiếp tục.
- **Đọc lại.** Dùng mũi tên để chuyển từng mục, hoặc chọn **Đọc liền**. Khi in, toàn bộ tiểu mục vẫn xuất hiện. Dấu **Đã đọc** do người học tự đánh dấu, độc lập với kết quả chấm câu hỏi.

Tiến độ và tùy chọn nằm trong trình duyệt. Bản ngoại tuyến và trang web công khai có thể dùng vùng lưu trữ khác nhau. Giữ cùng trình duyệt và đường dẫn khi học tiếp. Bản này không tải dữ liệu cá nhân lên mạng.

## Duy trì nội dung

Bản tích hợp dựa trên học liệu web v1.0.36. Nhánh này độc lập với lịch phát hành tự động. Các trang bài học, đề thi, bảng tra và hình gốc được giữ để bảo toàn địa chỉ cũ.

Sau khi cập nhật bài, chạy `python tools/cap-nhat-hoc-lieu.py` ở thư mục gốc với Python 3 và lxml. Sau đó chạy `python tools/tao-canh.py` để tạo lại hình và liên kết cho các bài ngắn. Công cụ đầu tiên cập nhật mục lục và dữ liệu tra cứu cục bộ. Kiểm tra lại đích đến của chín mô phỏng nếu đổi mã hoặc thứ tự tiểu mục. Cả ba môn dùng chung giao diện trong `web-assets/ban-hoc.js` và `web-assets/ban-hoc.css`.
