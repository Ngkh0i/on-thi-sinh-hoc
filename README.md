# Sổ tay sinh học

[**Mở trang ôn tập**](https://ngkh0i.github.io/on-thi-sinh-hoc/) · [English](#english)

Sổ tay ôn tập bằng tiếng Việt cho ba môn Vi sinh vật, Sinh học tế bào, và Sinh học phân tử và di truyền. Mỗi môn có bài đọc theo chương, hình minh họa, câu hỏi tự kiểm và đề thi thử. Trang cũng có [kho tiền kiến thức](https://ngkh0i.github.io/on-thi-sinh-hoc/kho-nen.html) để tra lại các khái niệm nền.

| Môn | Bắt đầu học | Luyện đề |
| --- | --- | --- |
| Sinh học tế bào | [Theo chương](https://ngkh0i.github.io/on-thi-sinh-hoc/sinh-hoc-te-bao/theo-chuong.html) | [Đề thi thử](https://ngkh0i.github.io/on-thi-sinh-hoc/sinh-hoc-te-bao/de-thi.html) |
| Vi sinh vật | [Theo chương](https://ngkh0i.github.io/on-thi-sinh-hoc/vi-sinh-vat/theo-chuong.html) | [Đề thi thử](https://ngkh0i.github.io/on-thi-sinh-hoc/vi-sinh-vat/de-thi.html) |
| Sinh học phân tử và di truyền | [Theo chương](https://ngkh0i.github.io/on-thi-sinh-hoc/sinh-hoc-phan-tu-di-truyen/theo-chuong.html) | [Đề thi thử](https://ngkh0i.github.io/on-thi-sinh-hoc/sinh-hoc-phan-tu-di-truyen/de-thi.html) |

## Chạy trên máy

Từ thư mục gốc, chạy `python -m http.server --bind 127.0.0.1 8000` rồi mở <http://127.0.0.1:8000/>. Trang dùng HTML, CSS và JavaScript, không cần bước biên dịch. Trình duyệt lưu tiến độ theo địa chỉ trang và hồ sơ trình duyệt đang dùng.

Trong mỗi thư mục môn, `chuong/` chứa bài theo chương, `buoi/` chứa bài theo buổi, và các trang như `de-thi.html` hoặc `on-lai.html` dẫn tới phần luyện đề và ôn lại. `web-assets/` chứa giao diện dùng chung, JavaScript và tư liệu hình. `2026-11-23-chu-ky-te-bao/` là một bài học độc lập về chu kỳ tế bào.

[Hướng dẫn đóng góp](CONTRIBUTING.md) · [Lộ trình và phát hành](docs/maintenance.md) · [Nguồn và quyền sử dụng](docs/provenance.md)

Kho hiện chưa công bố giấy phép chung. Xem hồ sơ nguồn trước khi tái sử dụng mã hoặc nội dung.

## English

**Biology Study Notebook** is a Vietnamese-language revision website for cell biology, microbiology, and molecular biology and genetics. It offers chapter readings, visual explanations, self-check questions, mock exams, and browser-local progress. The audience is students who want to review course material in Vietnamese.

[Try the live site](https://ngkh0i.github.io/on-thi-sinh-hoc/) or [open the foundations atlas](https://ngkh0i.github.io/on-thi-sinh-hoc/kho-nen.html). To preview a checkout, serve the repository root with `python -m http.server --bind 127.0.0.1 8000` and open <http://127.0.0.1:8000/>. [Contributing](CONTRIBUTING.md) explains how to report content and accessibility issues. The repository has no project-wide license at present. See [the provenance notes](docs/provenance.md) for reuse status.
