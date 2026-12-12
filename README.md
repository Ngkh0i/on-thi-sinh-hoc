# Ôn tập Sinh học

Giải nén cả thư mục và mở [index.html](index.html) bằng Chrome, Edge, Firefox hoặc Safari phiên bản mới. Có thể học ngoại tuyến. Các nguồn tham khảo bên ngoài cần kết nối Internet.

## Chọn cách học

- **Học một chủ đề.** Chọn môn, tìm tên bài có dấu hoặc không dấu, mở chương rồi chọn tiểu mục. Ví dụ, tìm “tham thau” trong [Sinh học tế bào](sinh-hoc-te-bao/index.html#chon-chuong).
- **Cần hiểu lại kiến thức nền.** Trong từng mục, bấm **Kiến thức nền** để đọc khái niệm, điều kiện và công thức liên quan. Phím **/** mở tra cứu ở bất kỳ trang nào. Dùng **Esc** để quay lại chỗ vừa đọc.
- **Thử dự đoán.** Mở **Mô phỏng**, chọn nội dung và thử thay đổi một yếu tố. Dùng **Phóng hình** để nhìn rõ hơn. Sau khi dự đoán, chọn **Tự kiểm** để đến câu hỏi cùng tiểu mục.
- **Ôn trước kỳ thi.** Mở chương để luyện 5 câu, chọn tự luận hoặc ôn câu đến hẹn. Mỗi môn có 8 đề thi thử. Trang **Tiến độ** giữ các lượt ôn cần tiếp tục.
- **Đọc lại.** Dùng mũi tên để chuyển từng mục, hoặc chọn **Đọc liền**. Khi in, toàn bộ tiểu mục vẫn xuất hiện. Dấu **Đã đọc** do người học tự đánh dấu, độc lập với kết quả chấm câu hỏi.

Tiến độ và tùy chọn nằm trong trình duyệt. Bản ngoại tuyến và trang web công khai có thể dùng vùng lưu trữ khác nhau. Giữ cùng trình duyệt và đường dẫn khi học tiếp. Bản này không tải dữ liệu cá nhân lên mạng.

## Duy trì nội dung

Bản tích hợp dựa trên học liệu web v1.0.36. Nhánh này độc lập với lịch phát hành tự động. Các trang bài học, đề thi, bảng tra và hình gốc được giữ để bảo toàn địa chỉ cũ.

Sau khi cập nhật bài, chạy `python tools/cap-nhat-hoc-lieu.py` ở thư mục gốc với Python 3 và lxml. Công cụ cập nhật mục lục và dữ liệu tra cứu cục bộ. Kiểm tra lại đích đến của chín mô phỏng nếu đổi mã hoặc thứ tự tiểu mục. Cả ba môn dùng chung giao diện trong `web-assets/ban-hoc.js` và `web-assets/ban-hoc.css`.
