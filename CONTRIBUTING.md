# Đóng góp

Chọn một việc nhỏ như sửa liên kết, cải thiện mô tả hình, sửa đáp án có đối chiếu nguồn, hoặc làm rõ một thao tác dùng bàn phím.

## Báo lỗi

[Mở issue](https://github.com/Ngkh0i/on-thi-sinh-hoc/issues/new) và gửi URL hoặc mã mục, các bước tái hiện, kết quả hiện tại và kết quả mong đợi. Với lỗi trên điện thoại hoặc khi dùng bàn phím, ghi trình duyệt, thiết bị và thao tác bị vướng. Với lỗi chuyên môn, ghi công thức hoặc đáp án đang dùng và nguồn đối chiếu.

## Gửi bản sửa

Tạo nhánh cho thay đổi và giữ mỗi pull request tập trung vào một vấn đề. Nêu trang đã sửa, cách kiểm tra và tác động tới người học. Với ảnh, bảng, bài tập hay mã lấy từ bên ngoài, kèm tác giả, nguồn, phiên bản và điều khoản sử dụng. Dùng [hồ sơ nguồn](docs/provenance.md) để ghi mục mới nếu có.

## Kiểm tra trên máy

Từ thư mục gốc, chạy `python scripts/check_site.py`, rồi chạy `python -m http.server --bind 127.0.0.1 8000` và mở <http://127.0.0.1:8000/>.

- Đọc trang chủ, mở từng môn và thử một mục Theo chương hoặc Đề thi thử.
- Mở kho tiền kiến thức và tìm một khái niệm. Thử quay lại trang trước.
- Thử một bài tự kiểm. Nếu sửa phần tiến độ, đánh dấu một mục và tải lại để kiểm tra dữ liệu đã lưu.
- Dùng Tab và Enter ở màn hình rộng và hẹp. Kiểm tra thấy điểm lấy nét, có thể đến vùng nội dung chính, và nội dung chính co vừa màn hình.
- Mở công cụ dành cho nhà phát triển để kiểm tra lỗi JavaScript và tài nguyên tải thất bại trên các trang đã sửa.

English-speaking contributors can file an issue or pull request in English. Include the affected URL, reproduction steps, and any source needed to verify a content correction.
