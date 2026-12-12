/* Shared navigation for the three courses. Static links and the complete print view remain available. */
(() => {
'use strict';
const assets=new URL('.',document.currentScript.src), base=new URL('../',assets);
const $=(q,e=document)=>e.querySelector(q), all=(q,e=document)=>[...e.querySelectorAll(q)];
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');
const catalog={"sinh-hoc-te-bao":[["vn01","Chương 1 · Những khái niệm căn bản về sự sống và tế bào","minh-hoa-vn01",[["Tế bào là đơn vị của sự sống","vn01-muc-1"],["Tổ chức, thông tin và đáp ứng môi trường","vn01-muc-2"],["Từ hóa học tiền sinh học đến mô hình tế bào sơ khai","vn01-muc-3"],["Tiến hóa khoang nội bào và nội cộng sinh","vn01-muc-4"],["Dị hóa, đồng hóa và các kiểu dinh dưỡng","vn01-muc-5"],["Virus, viroid và prion ở cấp độ cấu trúc","vn01-muc-6"],["Vận dụng vào một hồ sơ dinh dưỡng và nguồn gốc","vn01-muc-7"]],"vn01-doc-hieu"],["vn02","Chương 2 · Cấu trúc tế bào","minh-hoa-vn02",[["Kích thước, hình dạng và phép quan sát","vn02-muc-1"],["Các lớp bề mặt và bộ máy bên trong vi khuẩn","vn02-muc-2"],["Nhân thực, bào tương và sự phân khoang","vn02-muc-3"],["Lớp phủ, mối nối và chức năng ở mô","vn02-muc-4"],["Lưới nội chất, Golgi và tuyến vận chuyển hàng","vn02-muc-5"],["Phân giải, khử peroxide và dự trữ","vn02-muc-6"],["Ty thể và các kiểu lạp thể","vn02-muc-7"],["Vận dụng đọc ảnh và chọn phép kiểm","vn02-muc-8"]],"vn02-doc-hieu"],["vn03","Chương 3 · Màng và vận chuyển vật chất qua màng","minh-hoa-vn03",[["Lớp kép lipid và mô hình khảm lỏng","vn03-muc-1"],["Độ lỏng, sterol và tính bất đối xứng","vn03-muc-2"],["Tính thấm và các đường vận chuyển thụ động","vn03-muc-3"],["Thẩm thấu và thể tích tế bào","vn03-muc-4"],["Vận chuyển tích cực nguyên phát và bơm Na⁺/K⁺","vn03-muc-5"],["Đồng chuyển, đối chuyển và hấp thu glucose biểu mô","vn03-muc-6"],["Chuyển nhóm trong khi vận chuyển","vn03-muc-7"],["Xuất bào, nhập bào và hướng của màng qua túi","vn03-muc-8"],["Vận dụng tách hàng rào, gradient và năng lực chất tải","vn03-muc-9"]],"vn03-doc-hieu"],["vn04","Chương 4 · Trao đổi chất và năng lượng","minh-hoa-vn04",[["Dòng vật chất và tổ chức mạng chuyển hóa","vn04-muc-1"],["Năng lượng tự do, ATP và ghép phản ứng","vn04-muc-2"],["Oxy hóa, khử và các chất mang electron","vn04-muc-3"],["Ba bối cảnh tạo ATP","vn04-muc-4"],["Cơ chất, vị trí hoạt động và nhóm hỗ trợ","vn04-muc-5"],["Độ bão hòa và các kiểu ức chế","vn04-muc-6"],["Phản hồi và đọc kết quả thí nghiệm","vn04-muc-7"]],"vn04-doc-hieu"],["vn05","Chương 5 · Hô hấp tế bào","minh-hoa-vn05",[["Bản đồ các khoang và các dòng cần theo","vn05-muc-1"],["Đường phân từ glucose đến hai pyruvate","vn05-muc-2"],["Mười bước đường phân trên cùng một cơ sở tính","vn05-muc-3"],["Oxy hóa pyruvate và hai vòng acid citric","vn05-muc-4"],["Chuỗi hô hấp và chất nhận cuối","vn05-muc-5"],["Gradient điện hóa proton và ATP synthase","vn05-muc-6"],["Hạch toán ATP theo giả định đã công bố","vn05-muc-7"],["Lên men và cách tái sinh NAD⁺","vn05-muc-8"],["Nguồn cơ chất và đọc lỗi bằng nhiều chỉ số","vn05-muc-9"]],"vn05-doc-hieu"],["vn06","Chương 6 · Quang hợp","minh-hoa-vn06",[["Phương trình tổng quát và bằng chứng về nguồn oxygen","vn06-muc-1"],["Cấu trúc lục lạp, ánh sáng và sắc tố","vn06-muc-2"],["Dòng electron thẳng qua PSII và PSI","vn06-muc-3"],["Dòng vòng quanh PSI và các kiểu quang hợp","vn06-muc-4"],["Chu trình Calvin và hạch toán G3P","vn06-muc-5"],["Quang hô hấp, C3, C4 và CAM","vn06-muc-6"],["Điểm bù, bão hòa và yếu tố giới hạn","vn06-muc-7"],["Vận dụng từ đồ thị đến cơ chế","vn06-muc-8"]],"vn06-doc-hieu"],["vn07","Chương 7 · Bộ xương tế bào","minh-hoa-vn07",[["Bản đồ ba hệ sợi và cách đọc ảnh","vn07-muc-1"],["Vi ống, khởi tạo và bất ổn động học","vn07-muc-2"],["Motor vi ống và hướng vận chuyển hàng","vn07-muc-3"],["Lông chuyển, roi và chuyển động do dynein","vn07-muc-4"],["Actin, luân chuyển tiểu đơn vị và hình dạng tế bào","vn07-muc-5"],["Myosin, sarcomere và công việc của Ca²⁺","vn07-muc-6"],["Sợi trung gian và tính bền của mô","vn07-muc-7"],["Vận dụng tách nhô màng, chạy hàng và chịu lực","vn07-muc-8"]],"vn07-doc-hieu"],["vn08","Chương 8 · Nhân và sự phân chia tế bào","minh-hoa-vn08",[["Nhân, nhiễm sắc chất và hai đại lượng n/C","vn08-muc-1"],["Pha chu kỳ và cách đọc phân bố DNA","vn08-muc-2"],["Cyclin–Cdk và các điểm kiểm soát","vn08-muc-3"],["Thoi phân bào và những dấu nhận biết các pha M","vn08-muc-4"],["Tách chromatid và phân chia bào tương","vn08-muc-5"],["Giảm phân, bắt cặp và nguồn biến dị","vn08-muc-6"],["Tạo giao tử và thụ tinh đưa hai bộ về hợp tử","vn08-muc-7"],["Không phân ly và kết quả khi giao tử hợp nhất","vn08-muc-8"],["Liên hệ mất kiểm soát tăng sinh và telomere","vn08-muc-9"],["Chuyển trạng thái tế bào và kiểu câu tích hợp","vn08-muc-10"]],"vn08-doc-hieu"],["vn09","Chương 9 · Phát sinh bào quan, phân hóa và truyền tín hiệu","minh-hoa-vn09",[["Thay mới màng và định tuyến theo khoang","vn09-muc-1"],["Lắp ribosome, phân chia ty thể và biệt hóa lạp thể","vn09-muc-2"],["Phát triển, biệt hóa và trí nhớ tế bào","vn09-muc-3"],["Tự đổi mới, tiềm năng và tái lập trình","vn09-muc-4"],["Chết tế bào có kiểm soát và hai đường apoptosis","vn09-muc-5"],["Đường truyền, lớp thụ thể và tổ chức đáp ứng","vn09-muc-6"],["GPCR, cAMP và nhánh PLC–IP₃–DAG","vn09-muc-7"],["RTK, Akt và các tuyến điều hòa gene khác","vn09-muc-8"],["NO, cGMP và những tuyến điều hòa khác trong slide tiếng Anh","vn09-muc-9"],["Vận dụng đo riêng vị trí, tín hiệu và đáp ứng","vn09-muc-10"]],"vn09-doc-hieu"]],"vi-sinh-vat":[["vsv-ch-01","Lịch sử phát triển vi sinh vật học","minh-hoa-vsv-ch-01",[["Nhìn thấy tế bào và vi sinh vật","vsv-ch-01-muc-1"],["Tự sinh, tạo sinh và biến gây nhiễu","vsv-ch-01-muc-2"],["Đọc bằng chứng bình cổ cong của Pasteur","vsv-ch-01-muc-3"],["Từ lên men tới thuyết mầm bệnh","vsv-ch-01-muc-4"],["Miễn dịch, chất kháng vi sinh và câu hỏi thường gặp","vsv-ch-01-muc-5"]],"vsv-ch-01-doc-hieu"],["vsv-ch-02-03","Vi khuẩn và Archaea","minh-hoa-vsv-ch-02-03",[["Hình thái, sắp xếp và các cấu trúc ngoài vách","vsv-ch-02-03-muc-1"],["Thành, màng ngoài và cách đọc Gram","vsv-ch-02-03-muc-2"],["Màng sinh chất và ba cách đọc dòng chất","vsv-ch-02-03-muc-3"],["Bào tương, thông tin và cấu trúc chống chịu","vsv-ch-02-03-muc-4"],["Phân loại bằng đặc điểm và bằng quan hệ họ hàng","vsv-ch-02-03-muc-5"]],"vsv-ch-02-03-doc-hieu"],["vsv-ch-04","Kiểm soát vi khuẩn","minh-hoa-vsv-ch-04",[["Mục tiêu đặt trước khi đọc kết quả","vsv-ch-04-muc-1"],["Động học giảm log và cách đọc hai điểm đầu","vsv-ch-04-muc-2"],["Điều gì làm đáp ứng thay đổi","vsv-ch-04-muc-3"],["Cơ chế vật lý và hóa học ở mức khái niệm","vsv-ch-04-muc-4"],["Bảo quản mẫu và kiểm chất lượng","vsv-ch-04-muc-5"]],"vsv-ch-04-doc-hieu"],["vsv-ch-05","Sinh trưởng phần 1: nhu cầu và môi trường","minh-hoa-vsv-ch-05",[["Nhiệt độ, pH và nước khả dụng","vsv-ch-05-muc-1"],["Chất dinh dưỡng và yếu tố sinh trưởng","vsv-ch-05-muc-2"],["Oxy là nguồn lợi trong một số đường chuyển hóa và cũng là áp lực","vsv-ch-05-muc-3"],["Thành phần môi trường và mục đích sử dụng","vsv-ch-05-muc-4"],["Đọc điều kiện khi câu hỏi về nguyên nhân","vsv-ch-05-muc-5"]],"vsv-ch-05-doc-hieu"],["vsv-ch-06","Sinh trưởng phần 2: định lượng và đường cong","minh-hoa-vsv-ch-06",[["Phân đôi và công thức thời gian thế hệ","vsv-ch-06-muc-1"],["Bốn pha và dấu hiệu trong hình gốc","vsv-ch-06-muc-2"],["Buồng đếm và CFU đổi về mật độ bằng hai mẫu số khác nhau","vsv-ch-06-muc-3"],["Lọc, MPN, OD, chuyển hóa và sinh khối","vsv-ch-06-muc-4"],["Đọc song song các đường theo thời gian","vsv-ch-06-muc-5"]],"vsv-ch-06-doc-hieu"],["vsv-ch-07","Nấm men","minh-hoa-vsv-ch-07",[["Nhìn tế bào mẹ, chồi và giả sợi","vsv-ch-07-muc-1"],["Nhận biết nấm men bằng cấu trúc tế bào","vsv-ch-07-muc-2"],["Vách, chu chất và màng khác nhau thế nào","vsv-ch-07-muc-3"],["Đọc các bào quan như một tuyến công việc","vsv-ch-07-muc-4"],["Khi nào hô hấp, khi nào lên men","vsv-ch-07-muc-5"],["Nảy chồi, chia đôi và vòng đời n ↔ 2n","vsv-ch-07-muc-6"],["Định danh và phân loại","vsv-ch-07-muc-7"],["Đếm trực tiếp và đếm khuẩn lạc đo hai đại lượng khác nhau","vsv-ch-07-muc-8"],["Phân biệt nấm men, nấm sợi và nguyên sinh vật","vsv-ch-07-so-sanh"]],"vsv-ch-07-doc-hieu"],["vsv-ch-08","Nấm sợi","minh-hoa-vsv-ch-08",[["Khuẩn ty và hệ sợi đảm nhiệm vai trò khác nhau","vsv-ch-08-muc-1"],["Đọc vị trí của bào tử vô tính","vsv-ch-08-muc-2"],["Bào tử hữu tính và dấu hiệu vòng đời","vsv-ch-08-muc-3"],["Tên nhóm và cách nhận biết đại diện","vsv-ch-08-muc-4"],["Định lượng nấm sợi, nấm men và vi khuẩn","vsv-ch-08-muc-5"]],"vsv-ch-08-doc-hieu"],["vsv-ch-09-10","Nguyên sinh vật","minh-hoa-vsv-ch-09-10",[["Năm nhóm của slide và cách đặt SAR","vsv-ch-09-10-muc-1"],["Roi và bào quan có nguồn gốc ty thể ở Excavata","vsv-ch-09-10-muc-2"],["Hình thể và chức năng của Alveolates và Stramenopiles","vsv-ch-09-10-muc-3"],["Trùng lông qua hai loại nhân và hai loại không bào","vsv-ch-09-10-muc-4"],["Đọc n và 2n trong vòng đời tảo nâu","vsv-ch-09-10-muc-5"],["Chân giả và vật liệu vỏ ở Rhizaria","vsv-ch-09-10-muc-6"],["Archaeplastida và nhánh amip trong khung slide","vsv-ch-09-10-muc-7"],["Hai dạng nấm nhầy có tổ chức khác nhau","vsv-ch-09-10-muc-8"],["Dinh dưỡng, sinh sản và suy luận từ ảnh","vsv-ch-09-10-muc-9"]],"vsv-ch-09-10-doc-hieu"],["vsv-ch-11","Virus, viroid và prion","minh-hoa-vsv-ch-11",[["Virion, capsid và màng bao","vsv-ch-11-muc-1"],["Ba trục phân loại và câu hỏi về tế bào chủ","vsv-ch-11-muc-2"],["Đọc mũi tên thông tin tới mRNA","vsv-ch-11-muc-3"],["Kết cục sinh tan và tiềm tan ở thể thực khuẩn","vsv-ch-11-muc-4"],["Viroid, prion và đủ bằng chứng khi gọi tên","vsv-ch-11-muc-5"]],"vsv-ch-11-doc-hieu"],["vsv-ch-12","Định danh vi sinh vật","minh-hoa-vsv-ch-12",[["Định danh, phân loại và tài liệu tham chiếu","vsv-ch-12-muc-1"],["Đọc khóa kiểu hình và đối chứng","vsv-ch-12-muc-2"],["Chọn chỉ dấu phân tử theo nhóm","vsv-ch-12-muc-3"],["Đọc bảng căn chỉnh và cây","vsv-ch-12-muc-4"],["Phổ protein và cách viết kết luận","vsv-ch-12-muc-5"]],"vsv-ch-12-doc-hieu"],["vsv-tuan-13","Tuần 13: Protein đơn bào","minh-hoa-vsv-tuan-13",[["Protein đơn bào là gì","vsv-tuan-13-muc-1"],["Từ nguồn dinh dưỡng tới đầu ra","vsv-tuan-13-muc-2"],["Hàm lượng protein và khối lượng protein","vsv-tuan-13-muc-3"],["Tín hiệu dinh dưỡng, đối tượng và giới hạn","vsv-tuan-13-muc-4"],["Cách đọc bài tổng quan để trả lời một câu thi","vsv-tuan-13-muc-5"]],"vsv-tuan-13-doc-hieu"],["vsv-tuan-14","Tuần 14: Bioethanol từ Azolla","minh-hoa-vsv-tuan-14",[["Đọc nguyên liệu và tách hai bước","vsv-tuan-14-muc-1"],["Đường, NAD⁺ và sản phẩm ethanol","vsv-tuan-14-muc-2"],["Đọc Hình 6a–b và giải quyết phần tên bị đảo","vsv-tuan-14-muc-3"],["Nồng độ, hiệu suất và đúng mẫu số","vsv-tuan-14-muc-4"],["Từ một bảng kết quả tới phát biểu có căn cứ","vsv-tuan-14-muc-5"]],"vsv-tuan-14-doc-hieu"],["vsv-tuan-16","Tuần 16: Penicillin","minh-hoa-vsv-tuan-16",[["Đọc vòng β-lactam trong lõi cấu trúc","vsv-tuan-16-muc-1"],["Đích phân tử và lớp vách","vsv-tuan-16-muc-2"],["Sinh tổng hợp và các tầng đầu ra của báo cáo","vsv-tuan-16-muc-3"],["Đọc nồng độ, lượng sản phẩm và độ tinh khiết","vsv-tuan-16-muc-4"],["Cách kết nối bài đọc với câu thi","vsv-tuan-16-muc-5"]],"vsv-tuan-16-doc-hieu"]],"sinh-hoc-phan-tu-di-truyen":[["shpt-ch-01","Phân tử 1 · Đại phân tử sinh học","minh-hoa-shpt-ch-01",[["Acid nucleic lưu và xử lý thông tin","shpt-ch-01-muc-1"],["Protein gấp từ một chuỗi thành cấu trúc làm việc","shpt-ch-01-muc-2"],["Lipid, carbohydrate và vật liệu màng","shpt-ch-01-muc-3"],["Chọn phép tách và phép nhận diện","shpt-ch-01-muc-4"],["Nối các nhóm phân tử trong một hệ tế bào","shpt-ch-01-muc-5"]],"shpt-ch-01-doc-hieu"],["shpt-ch-02","Phân tử 2 · Cơ chế di truyền phân tử cơ bản","minh-hoa-shpt-ch-02",[["DNA ổn định nhưng có thể đổi cấu hình","shpt-ch-02-muc-1"],["Sao chép bán bảo tồn ở chạc","shpt-ch-02-muc-2"],["Tổ chức nhiều điểm khởi đầu và vấn đề đầu mút","shpt-ch-02-muc-3"],["Chọn dấu vết của lỗi và đường sửa","shpt-ch-02-muc-4"],["Phân biệt tổn thương, đột biến và yếu tố di động","shpt-ch-02-muc-5"],["Luyện đọc Tm và suy độ bền","shpt-ch-02-muc-6"]],"shpt-ch-02-doc-hieu"],["shpt-ch-03","Phân tử 3 · Phiên mã và điều hòa","minh-hoa-shpt-ch-03",[["Cấu trúc gen và chiều đọc","shpt-ch-03-muc-1"],["Khởi đầu, kéo dài và kết thúc ở vi khuẩn","shpt-ch-03-muc-2"],["Tách hai đầu vào của lac và đối chiếu trp","shpt-ch-03-muc-3"],["Nhân thực tổ chức bộ máy phiên mã theo nhiều lớp","shpt-ch-03-muc-4"],["Xử lý RNA và chọn dữ kiện để định vị nguyên nhân","shpt-ch-03-muc-5"],["Ghép tiền chất, sản phẩm và protein","shpt-ch-03-muc-6"]],"shpt-ch-03-doc-hieu"],["shpt-ch-04","Phân tử 4 · Ngoại di truyền","minh-hoa-shpt-ch-04",[["Dấu hóa học trên DNA","shpt-ch-04-muc-1"],["Thiết lập và duy trì methyl hóa qua pha S","shpt-ch-04-muc-2"],["Histone, khả năng tiếp cận và tổ chức không gian","shpt-ch-04-muc-3"],["RNA không mã hóa và so sánh hệ nhân sơ","shpt-ch-04-muc-4"],["Đọc một bảng dấu theo thời điểm","shpt-ch-04-muc-5"]],"shpt-ch-04-doc-hieu"],["shpt-ch-05","Phân tử 5 · Dịch mã","minh-hoa-shpt-ch-05",[["Mã di truyền và vai trò tRNA","shpt-ch-05-muc-1"],["Khởi đầu và vị trí P","shpt-ch-05-muc-2"],["Một vòng A–P–E","shpt-ch-05-muc-3"],["Dừng ở codon stop và đọc hệ số S","shpt-ch-05-muc-4"],["Vận dụng khi đọc protein ngắn","shpt-ch-05-muc-5"]],"shpt-ch-05-doc-hieu"],["shpt-ch-06","Phân tử 6 · Protein","minh-hoa-shpt-ch-06",[["Tín hiệu định tuyến và đường tiết","shpt-ch-06-muc-1"],["Gấp, glycosyl hóa và lắp tiểu đơn vị","shpt-ch-06-muc-2"],["Giữ lại để gấp tiếp hoặc đưa đi phân hủy","shpt-ch-06-muc-3"],["Điều hòa tổng hợp và thải bỏ","shpt-ch-06-muc-4"],["Đọc bảng tổng lượng, vị trí và chức năng","shpt-ch-06-muc-5"]],"shpt-ch-06-doc-hieu"],["shpt-ch-07","Di truyền · Quy luật Mendel và xác suất","minh-hoa-shpt-ch-07",[["Từ dòng thuần qua F₁, F₂ và F₃","shpt-ch-07-muc-1"],["Phân ly độc lập và bảng xác suất theo nhánh","shpt-ch-07-muc-2"],["Lai phân tích và cách đọc ký hiệu","shpt-ch-07-muc-3"],["Nhân, cộng, điều kiện và nhị thức","shpt-ch-07-muc-4"],["Dùng χ² để kiểm độ phù hợp của mô hình","shpt-ch-07-muc-5"]],"shpt-ch-07-doc-hieu"],["shpt-ch-08","Di truyền · Những biến đổi của tỉ lệ Mendel","minh-hoa-shpt-ch-08",[["Tính trội, độ thấm và độ biểu hiện","shpt-ch-08-muc-1"],["Allele gây chết và vai trò mẫu số","shpt-ch-08-muc-2"],["Tương tác giữa hai locus làm các lớp nhập lại","shpt-ch-08-muc-3"],["Phép bổ sung giữa hai dòng lặn","shpt-ch-08-muc-4"],["Hiệu ứng mẹ, bào quan và biểu hiện phụ thuộc giới","shpt-ch-08-muc-5"],["Bối cảnh môi trường và các mẫu hình xuyên thế hệ","shpt-ch-08-muc-6"]],"shpt-ch-08-doc-hieu"],["shpt-ch-09","Di truyền · Di truyền liên kết giới tính","minh-hoa-shpt-ch-09",[["XX/XY, XX/XO, ZZ/ZW và hệ khác","shpt-ch-09-muc-1"],["Liên kết X và lai thuận nghịch ở ruồi","shpt-ch-09-muc-2"],["Liên kết Z, Y và xác suất có điều kiện","shpt-ch-09-muc-3"],["Vùng tương đồng, biểu hiện và cân bằng liều lượng","shpt-ch-09-muc-4"],["Đọc đúng phạm vi phát triển giới và dữ kiện","shpt-ch-09-muc-5"]],"shpt-ch-09-doc-hieu"],["shpt-ch-10","Di truyền · Liên kết gen và bản đồ di truyền","minh-hoa-shpt-ch-10",[["Liên kết, trao đổi chéo và pha allele","shpt-ch-10-muc-1"],["Hai điểm và giới hạn 50%","shpt-ch-10-muc-2"],["Ba điểm, điểm giữa và khoảng cộng","shpt-ch-10-muc-3"],["Hệ số trùng hợp và cản trở","shpt-ch-10-muc-4"],["Chỉ thị, định vị vật lý và mối liên hệ kiểu hình","shpt-ch-10-muc-5"]],"shpt-ch-10-doc-hieu"],["shpt-ch-11","Di truyền · Biến đổi số lượng và cấu trúc nhiễm sắc thể","minh-hoa-shpt-ch-11",[["Đọc bộ NST và ba mức thay đổi","shpt-ch-11-muc-1"],["Mất, lặp, đảo và chuyển đoạn","shpt-ch-11-muc-2"],["Không phân ly ở I, II và nguyên phân","shpt-ch-11-muc-3"],["Đa bội và cách bộ NST bắt cặp","shpt-ch-11-muc-4"],["Từ ảnh đến kết luận có mức độ","shpt-ch-11-muc-5"]],"shpt-ch-11-doc-hieu"],["shpt-ch-12","Di truyền · Di truyền ở vi khuẩn và thể thực khuẩn","minh-hoa-shpt-ch-12",[["Nhiễm sắc thể, plasmid và hai chiều truyền thông tin","shpt-ch-12-muc-1"],["Đọc ba kiểu dấu vết chuyển gen ngang","shpt-ch-12-muc-2"],["Lý do dữ kiện đồng xuất hiện có thể gợi quan hệ giữa marker","shpt-ch-12-muc-3"],["Hệ gen virus và các trạng thái trong ví dụ phage","shpt-ch-12-muc-4"],["Bổ sung chức năng và giới hạn khi đọc dữ liệu","shpt-ch-12-muc-5"]],"shpt-ch-12-doc-hieu"]]};
const [T,V,D]=Object.keys(catalog), names={[T]:'Sinh học tế bào',[V]:'Vi sinh vật',[D]:'Sinh học phân tử và Di truyền'};
const subjects=Object.keys(names), slug=subjects.find(s=>location.pathname.includes('/'+s+'/'))||'';
const file=location.pathname.split('/').pop()||'index.html', code=file.replace(/\.html$/,'');
const ch=catalog[slug]?.find(c=>c[0]===code), chapter=!!ch;
const addr=(s,c,hash='')=>new URL(s+'/chuong/'+c+'.html'+(hash?'#'+hash:''),base).href;
const labList=[
 [T,'tham-thau','Thẩm thấu','vn03',4,'Nước sẽ đi về đâu?'],
 [T,'ho-hap','Dòng proton','vn05',6,'Proton trở về chất nền bằng đường nào?'],
 [T,'giam-phan','Giảm phân','vn08',6,'Số nhiễm sắc thể thay đổi khi nào?'],
 [V,'vo-te-bao','Vỏ tế bào','vsv-ch-02-03',2,'Lớp nào phân biệt hai kiểu vỏ tế bào?'],
 [V,'dinh-duong','Nguồn carbon','vsv-ch-05',2,'Carbon và năng lượng có cùng nguồn không?'],
 [V,'nam-men','Nấm men','vsv-ch-07',1,'Khi nào chồi tách khỏi tế bào mẹ?'],
 [D,'phan-li','Quy luật phân li','shpt-ch-07',1,'Kiểu hình trội có cho biết kiểu gen?'],
 [D,'cat-noi','Cắt nối RNA','shpt-ch-03',5,'Cùng một tiền mRNA có thể tạo ra những gì?'],
 [D,'ban-do-gen','Bản đồ gen','shpt-ch-10',3,'Vì sao có thể bỏ sót trao đổi chéo kép?']
];
const labHere=labList.find(l=>l[3]===code);
const paths={search:'M20 20l-5-5m3-5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',play:'M8 5l11 7-11 7Z',book:'M12 6C8 3 4 4 2 5v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14',zoom:'M21 21l-5-5m2-6a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM7 10h7m-3.5-3.5v7',close:'M5 5l14 14M19 5 5 19',go:'M3 12h18m-7-7 7 7-7 7',check:'M4 12l5 5L20 6'};
const icon=p=>`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[p]}"/></svg>`;
function el(tag,cls='',markup=''){const x=document.createElement(tag);x.className=cls;x.innerHTML=markup;return x}
const action=(k,v,caption,cls='')=>`<button type="button" class="bh-act ${cls}" data-bh-${k}="${v}">${caption}</button>`;
const anchor=(url,caption,cls='')=>`<a class="bh-act ${cls}" href="${url}">${caption}</a>`;
const ref=(a='',label='Tra kiến thức')=>action('ref',a,icon('search')+label);
const labBtn=(l,title=l[2],cls='')=>action('lab',l[1],icon('play')+title,cls);
const pageLink=(s,p)=>new URL(s+'/'+p,base).href;
const simple=c=>c[1].split(' · ').at(-1);
const pad=n=>String(n).padStart(2,'0');
const keep='sinh-hoc:ban-hoc:1:';
let ram={};
function load(k){try{return JSON.parse(localStorage.getItem(keep+k))||ram[k]||{}}catch{return ram[k]||{}}}
function save(k,v){ram[k]=v;try{localStorage.setItem(keep+k,JSON.stringify(v));return true}catch{return false}}
const resources={};
function js(name){return resources[name]??=new Promise((ok,fail)=>{
 const tag=el('script');tag.src=new URL(name+'.js'+(name==='on-nhanh'?'?v=5':name==='ghi-nho'?'?v=4':''),assets);tag.onload=ok;tag.onerror=()=>{delete resources[name];fail()};document.head.append(tag);
})}
function dialog(name,cls=''){
 const box=el('dialog','bh-dialog '+cls,`<header class="bh-bar"><strong></strong><button type="button" aria-label="Đóng" class="bh-close">${icon('close')}</button></header><div class="bh-body"></div>`);
 box.setAttribute('aria-label',name);$('strong',box).textContent=name;
 $('.bh-close',box).onclick=()=>box.close();
 box.addEventListener('close',()=>box.remove(),{once:true});
 box.onclick=e=>{if(e.target===box){const b=box.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)box.close()}};
 document.body.append(box);return box;
}
function zoom(visual,caption){
 if(!visual)return;
 const box=dialog(caption||'Xem hình','bh-zoom'), body=$('.bh-body',box);
 const tools=el('div','bh-tools',`<button type="button" aria-label="Thu nhỏ">−</button><button type="button" aria-label="Vừa khung">100%</button><button type="button" aria-label="Phóng to">+</button>`);
 $('.bh-close',box).before(tools);
 const view=el('div','bh-view'), copy=visual.cloneNode(true);
 all('[tabindex],[data-hot]',copy).forEach(e=>{e.removeAttribute('tabindex');e.removeAttribute('data-hot');e.removeAttribute('role')});
 copy.removeAttribute('id');copy.removeAttribute('loading');
 // SVG gradients and arrows must stay distinct from the original drawing.
 const ids=all('[id]',copy).map(x=>x.id);if(ids.length){
   let markup=copy.innerHTML;
   ids.forEach(id=>{markup=markup.replaceAll('id="'+id+'"','id="bh-'+id+'"').replaceAll('#'+id+')','#bh-'+id+')').replaceAll('href="#'+id+'"','href="#bh-'+id+'"')});
   copy.innerHTML=markup;
 }
 view.append(copy);body.append(view);box.showModal();
 const [less,reset,more]=tools.children;
 let factor=1;
 function change(n){
  const x=(body.scrollLeft+body.clientWidth/2)/Math.max(1,view.offsetWidth),y=(body.scrollTop+body.clientHeight/2)/Math.max(1,view.offsetHeight);
  factor=Math.min(4,Math.max(1,n));view.style.width=(factor*100)+'%';reset.textContent=(factor*100)+'%';less.disabled=factor===1;more.disabled=factor===4;
  body.scrollTo(x*view.offsetWidth-body.clientWidth/2,y*view.offsetHeight-body.clientHeight/2);
 }
 less.onclick=()=>change(factor-.5);more.onclick=()=>change(factor+.5);reset.onclick=()=>change(1);change(1);
 box.onkeydown=e=>{if(['+','=','-','0'].includes(e.key)&&!e.ctrlKey){e.preventDefault();change(e.key==='0'?1:factor+(e.key==='-'?-.5:.5))}};
 view.ondblclick=()=>change(factor===1?2:1);
}
async function openLab(id){
 const cfg=labList.find(l=>l[1]===id);if(!cfg)return;
 const [s,,,c,n]=cfg,part=catalog[s].find(a=>a[0]===c)[3][n-1];
 const box=dialog(names[s]+'  ·  Mô phỏng','bh-lab'),body=$('.bh-body',box);
 body.textContent='Đang mở mô phỏng…';box.showModal();
 try{await js('mo-phong-sinh')}catch{body.textContent='Không tải được mô phỏng. Kiểm tra tệp mo-phong-sinh.js rồi mở lại.';return}
 if(!box.open)return;
 const lab=window.StudioLabs.find(item=>item.id===id);
 body.innerHTML=`<div class="bh-lab-head"><h2>${lab.title}</h2>${action('enlarge','',icon('zoom')+' Phóng hình')}</div><p>${lab.subtitle}</p><div id="model"></div>
 <footer><div><small>Học tiếp trong chương</small><strong>${part[0]}</strong></div><div class="bh-row">${anchor(addr(s,c,part[1]),'Đọc lý thuyết')}${anchor(addr(s,c,part[1]+'-trac-nghiem'),'Tự kiểm '+icon('go'),'bh-fill')}</div></footer>`;
 lab.mount($('#model',box));
 $('[data-bh-enlarge]',box).onclick=()=>zoom($('.bl-art svg,.mx-art svg',box),cfg[2]);
 all('footer a',box).forEach(a=>a.addEventListener('click',()=>box.close()));
}
function directory(subject){
 const box=dialog('Mô phỏng tương tác','bh-directory'),body=$('.bh-body',box);
 for(const s of subject?[subject]:subjects){
  const section=el('section','',`<h2>${names[s]}</h2>`);
  for(const lab of labList.filter(l=>l[0]===s)){
   const row=el('button','bh-pick',`<span><b>${lab[2]}</b>${lab[5]}</span>${icon('play')}`);
   row.type='button';row.onclick=()=>{box.close();openLab(lab[1])};section.append(row);
  }body.append(section)
 }
 box.showModal();
}
function reference(anchor='',s=slug,query=''){
 window.TraNhanh?.open({slug:s,anchor,query});
}
function listen(){
 document.addEventListener('click',e=>{
  if(e.target.closest('#tra-nhanh')||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  const b=e.target.closest('button,a');if(!b)return;
  const a=b.dataset;
  if('bhLab' in a)return openLab(a.bhLab);
  if('bhMenu' in a)return directory(a.bhMenu);
  if('bhRef' in a){e.preventDefault();return reference(a.bhRef)}
  if(!b.matches('a[href]'))return;
  if(/\/(so-tay|kho-nen)\.html$/.test(b.pathname)&&window.TraNhanh){
    e.preventDefault();e.stopPropagation();
    const sub=subjects.find(s=>b.pathname.includes('/'+s+'/'))||slug;
    reference(b.hash.slice(1)||(b.pathname.endsWith('kho-nen.html')?'tra-kho':''),sub);
  }
 },true);
 document.addEventListener('keydown',e=>{
  if(e.key!=='/'||e.metaKey||e.altKey||e.ctrlKey||e.target.closest('input,select,textarea,[contenteditable],dialog')||$('dialog[open]'))return;
  e.preventDefault();reference();
 });
}
function masthead(){
 const bar=$('.masthead-inner');if(!bar)return;
 const front=$('.front-brand span',bar);if(front)front.textContent='Ôn tập Sinh học';
 const nav=$('nav',bar)||bar;
 const book=$('a[href$="so-tay.html"]',nav),fund=$('a[href$="kho-nen.html"]',nav);
 if(book)book.remove();
 if(fund)fund.outerHTML=ref('', 'Tra cứu')+action('menu','',icon('play')+'Mô phỏng');
 const course=$('.masthead-detail',bar);
 if(course&&slug)course.replaceWith(el('span','bh-sub',`<a href="${pageLink(slug,'index.html')}">${slug===D?'SHPT & Di truyền':names[slug]}</a>`));
 all('a[href*="so-tay.html"]').forEach(a=>{
  if(a.childElementCount===0)a.textContent=a.textContent.replace('Sổ tay kiến thức và công thức','Tra kiến thức và công thức').replace('Sổ tay môn học','Tra trong môn').replace('Tra toàn chương ↗','Tra toàn chương').replace('Sổ tay','Tra cứu')
 });
 const toggle=$('.notebook-toggle');if(toggle?.firstChild?.nodeType===3)toggle.firstChild.nodeValue='Ý chính ';
}

function recent(s){
 const r=load('doc/'+s),c=catalog[s].find(a=>a[0]===r.c);if(!c)return null;
 const part=c[3].find(a=>a[1]===r.id);
 return {href:addr(s,c[0],part?.[1]||c[4]),title:part?.[0]||simple(c),at:r.at,s};
}
function nextTask(s){
 const prefix='on-thi:kiem-tra:1:',allDue=new Map,now=Date.now();
 try{
 for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);
  if(!k?.startsWith(prefix))continue;
  const [sub,key,id]=k.slice(prefix.length).split(':');
  if((s&&sub!==s)||!subjects.includes(sub)||!id)continue;
  const c=catalog[sub].find(a=>a[0]===key);if(!c)continue;
  let v;try{v=JSON.parse(localStorage.getItem(k))}catch{continue}
  if(!v?.tries||v.selfDate||!v.due||v.due>now)continue;
  const task=allDue.get(key)||{s:sub,c,qty:0,at:0};
  task.qty++;task.at=Math.max(task.at,v.last||0);allDue.set(key,task);
 }
 }catch{}
 return [...allDue.values()].sort((a,b)=>b.qty-a.qty||b.at-a.at)[0];
}
function resumeBlock(host,s){
 const due=nextTask(s);
 if(due){
  const box=el('aside','bh-resume bh-due',`<div><span class="bh-kicker">Đến lượt ôn · ${names[due.s]}</span><strong>${simple(due.c)}</strong></div>${anchor(addr(due.s,due.c[0])+'?on=den-hen#on-lai','Ôn câu đến hẹn '+icon('go'),'bh-fill')}`);
  host.after(box);
 }
 const r=(s?[recent(s)]:subjects.map(recent)).filter(Boolean).sort((a,b)=>b.at-a.at)[0];if(!r)return;
 const line=el('aside','bh-resume',`<div><span class="bh-kicker">Đang đọc · ${names[r.s]}</span><strong>${r.title}</strong></div>${anchor(r.href,'Đọc tiếp '+icon('go'),'bh-fill')}`);
 host.after(line);
}
function pageHome(){
 const copy=$('.front-copy'),title=$('h1',copy);
 title.before(el('div','bh-kicker','34 chương &nbsp; · &nbsp; 212 tiểu mục'));
 $('p',copy).textContent='Đọc kiến thức nền, thử mô phỏng rồi tự kiểm tra ngay trong từng chương.';
 const secondary=$('.front-secondary',copy);secondary.outerHTML=action('menu','',icon('play')+'9 mô phỏng','bh-link');
 const plate=all('.front-specimen a').find(a=>a.textContent.includes('Đọc hình'));
 if(plate?.textContent.includes('Đọc hình'))plate.outerHTML=labBtn(labList[5],'Xem nảy chồi','bh-link');
 const head=$('#front-subjects-title');head.parentElement.insertBefore(el('div','bh-heading'),head);
 const heading=head.previousElementSibling;heading.append(head);heading.insertAdjacentHTML('beforeend',ref('','Tìm bài, thuật ngữ và công thức'));
 for(const card of all('.front-course')){
   const s=card.dataset.subject,nav=$('nav',card);
   nav.insertAdjacentHTML('afterbegin',action('menu',s,'Mô phỏng','bh-link'));
   const a=$('a[href$="theo-chuong.html"]',nav);nav.prepend(a);a.href=pageLink(s,'index.html#chon-chuong');
 }
 resumeBlock($('.front-spread'));
}
function course(){
 const hero=$('main > .hero'),s=slug,models=labList.filter(l=>l[0]===s);
 if(!hero)return;const ctas=$('.actions',hero);
 if(!ctas)return;
 const links=all('a',ctas);
 const art=el('figure','bh-cover',`<div></div><figcaption>${models[0][5]}${labBtn(models[0],'Thử ngay','bh-link')}</figcaption>`);
 const text=el('div','bh-course-text');text.append(...hero.childNodes);hero.append(text,art);hero.classList.add('bh-course');
 js('hinh-sinh').then(()=>{$('div',art).innerHTML=window.coverArt(s===T?'T':s===V?'V':'D')});
 $('p.meta',hero).textContent=`${catalog[s].length} chương   ·   ${catalog[s].reduce((n,c)=>n+c[3].length,0)} tiểu mục   ·   7 đề cuối kỳ  ·  8 đề cũ`;
 const find=p=>links.find(a=>a.getAttribute('href').endsWith(p));
 ctas.replaceChildren(find('theo-chuong.html'),find('bai-tap.html'),find('de-thi.html'));
 const more=el('nav','bh-extra');more.setAttribute('aria-label','Tài liệu và ôn tập');
 for(const a of links.filter(a=>!ctas.contains(a))){
   a.className='';a.textContent=a.textContent.replace('Sổ tay kiến thức và công thức','Tra công thức').replace('Tra kiến thức và công thức','Tra công thức');
   if(a.pathname.endsWith('so-tay.html')&&!a.hash)a.dataset.bhRef='cong-thuc';
   more.append(a);
 }
 text.append(more);
 const labs=el('section','bh-labs',`<h2>Mô phỏng</h2><div>${models.map(l=>labBtn(l)).join('')}</div>`);
 hero.after(labs);resumeBlock(hero,s);
 const guide=el('section','bh-guide','<div class="bh-heading"><h2>Chọn nội dung ôn</h2><label>Tìm trong môn <input type="search" placeholder="Tên chương hoặc tiểu mục…"></label></div><p role="status" hidden></p>');
 const list=el('div','bh-list');guide.append(list);labs.after(guide);guide.id='chon-chuong';
 const mainAction=$('a',ctas);if(mainAction)mainAction.href='#chon-chuong';
 const directory=$('a[href$="theo-chuong.html#hoc-tap-trung"]',more);
 if(directory)directory.insertAdjacentHTML('beforebegin',`<a href="${pageLink(s,'theo-chuong.html')}">Đề cương chi tiết</a>`);

 const rows=catalog[s].map(([c,name,story,parts,intro],i)=>{
  const lab=labList.find(l=>l[3]===c);
  const seen=load('muc/'+c),done=parts.filter(p=>seen[p[1]]).length;
  const row=el('details','bh-ch',`<summary><span>${pad(i+1)}</span><b>${simple([c,name])}</b><small>${done?'Đã đọc '+done+'/':''}${parts.length} mục</small></summary>
   <div class="bh-row">${anchor(addr(s,c,intro),'Kiến thức nền','bh-fill')}${anchor(addr(s,c,story),'Học qua hình')}${lab?labBtn(lab):''}${anchor(addr(s,c)+'?luyen=5#on-lai','Luyện 5 câu')}${anchor(addr(s,c,'bai-tap'),'Bài tập chương')}${ref('tra-'+c,'Tra cứu')}</div>
   <ol>${parts.map(([t,id])=>`<li><a href="${addr(s,c,id)}">${t}</a></li>`).join('')}</ol>`);
  list.append(row);return {row,text:fold(name),lis:all('li',row)};
 });
 const empty=$('p',guide),filter=$('input',guide);
 filter.oninput=()=>{
   const words=fold(filter.value).trim().split(/\s+/);let count=0;
   for(const {row,text,lis} of rows){
    for(const li of lis){const value=text+' '+fold(li.textContent);li.hidden=!words.every(w=>value.includes(w))}
    row.hidden=lis.every(li=>li.hidden);row.open=!!words[0]&&!row.hidden;if(!row.hidden)count++;
   }
   empty.hidden=!!count;empty.textContent=count?'':'Chưa tìm thấy bài phù hợp. Bạn có thể tra thêm trong cả ba môn.';
   if(!count){const b=el('button','bh-act','Tra cả ba môn');b.onclick=()=>reference('','',filter.value);empty.append(' ',b)}
 };
}
function sectionZoom(){
 const bind=node=>{
   if(!node||node.dataset.bhBound||node.closest('#tra-nhanh,dialog,[data-story] .story-tools'))return;
   const svg=$('svg',node),img=$('img',node);if((!svg&&!img)||$('[data-zoom]',node))return;
   node.dataset.bhBound='1';
   const b=el('button','bh-zoom-btn',icon('zoom')+'<span>Phóng hình</span>');b.type='button';
   b.onclick=()=>zoom($('svg,img',node),$('figcaption',node.closest('figure')||node)?.textContent.trim().slice(0,100)||'Xem hình');
   node.append(b);
 };
 for(const node of all('.lens-plate, [data-story-frame], .visual.image-figure, .evidence-frames figure, .process-stage figure'))bind(node);
 document.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented||e.target.closest('#tra-nhanh,dialog,button'))return;
  const img=e.target.closest('.image-figure a img,.lens-plate svg,.evidence-frames figure svg');
  if(img){e.preventDefault();zoom(img,$('figcaption',img.closest('figure')||img)?.textContent?.slice(0,100))}
 },true)
}
function lesson(){
 const layout=$('.reader-layout'),reading=$('.chapter-reading'),content=$('.reader-content');
 if(!layout||!reading)return;
 const rail=$('.reader-rail',layout),menu=$('.reader-menu',rail);
 const mobile=matchMedia('(max-width:56rem)'),prefs=el('div','bh-options');
 const fonts=all('label.reader-font',rail);
 function rails(){
   if(mobile.matches){prefs.append(...fonts);$('nav',menu).before(prefs)}
   else{prefs.remove();menu.after(...fonts)}
 }
 rails();mobile.addEventListener('change',rails);

 const parts=all('.chapter-subsection',reading),last=parts.length,top=$('.chapter-opening .hero');
 const nav=el('nav','bh-pager');nav.setAttribute('aria-label','Đọc từng phần');nav.id='doc-tung-phan';
 const sections=[{id:ch[4],title:'Tổng quan'},...ch[3].map(([title,id],i)=>({title:pad(i+1)+' · '+title,id})),{id:'bai-tap',title:'Bài tập chương'}];
 nav.innerHTML=`<button type="button" title="Phần trước" aria-label="Phần trước">←</button><select aria-label="Đến phần">${sections.map(({id,title})=>`<option value="${id}">${title}</option>`).join('')}</select><button type="button" title="Phần tiếp" aria-label="Phần tiếp">→</button><button type="button" aria-pressed="false" class="bh-all">Đọc liền</button>`;
 content.prepend(nav);
 const [back,select,next,full]=nav.children;
 const move=n=>{const key=sections[n]?.id;if(key){if(location.hash==='#'+key)show(document.getElementById(key),true);else location.hash=key}};
 let active=0,whole=load('linear').enabled===true;
 back.onclick=()=>move(active-1);next.onclick=()=>move(active+1);select.onchange=()=>move(select.selectedIndex);
 full.onclick=()=>{whole=!whole;save('linear',{enabled:whole});show(document.getElementById(sections[active].id),true)};
 const pick=el('div','bh-overview');
 pick.innerHTML=`<h3>Đọc theo tiểu mục</h3><ol>${ch[3].map(([title,id],i)=>`<li><a href="#${id}"><span>${pad(i+1)}</span>${title}</a></li>`).join('')}</ol>`;
 parts[0].before(pick);
 const outline=[...reading.children].filter(el=>!parts.includes(el)&&el.tagName!=='SCRIPT'),tail=outline.filter(el=>!!(parts.at(-1).compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING));
 const assessment=$('#bai-tap');
 if(top){
   const actions=el('div','bh-row'),links=all('a.button',top);actions.append(...links);
   for(const p of all('p',top))if(!p.textContent.trim())p.remove();
   top.append(actions);
   const bar=el('div','bh-row bh-mini',anchor('#'+ch[2],icon('book')+'Học qua hình','bh-link')+(labHere?labBtn(labHere,'Mô phỏng','bh-link'):'')+ref('tra-'+code,'Tra trong chương'));
   top.append(bar);
 }
 const shortcuts=el('div','bh-row bh-shortcuts',ref('tra-'+code,'Kiến thức chương')+anchor('#'+ch[2],'Xem hình')+(labHere?labBtn(labHere):'')+anchor('#bai-tap','Bài tập'));
 $('.chapter-overview')?.after(shortcuts);outline.push(shortcuts);
 const mark=(id)=>save('doc/'+slug,{c:code,id,at:Date.now()});
 const progress=load('muc/'+code);
 for(const [i,part] of parts.entries()){
   const h=$('h3',part),lab=(labHere?.[4]===i+1)?labHere:null,quiz=$('.mini-practice',part);
   const lock=el('div','bh-row bh-part',ref(part.id+'-chot','Kiến thức nền')+(lab?labBtn(lab):'')+anchor('#'+part.id+'-so-do','Sơ đồ')+anchor('#'+part.id+'-chot','Ý chốt')+(quiz?anchor('#'+quiz.id,'Tự kiểm','bh-fill'):''));
   h.after(lock);
   const b=el('footer','bh-row bh-continue',action('read',part.id,'Đánh dấu đã đọc')+anchor('#'+sections[i+2].id,(i+1===last?'Bài tập chương':'Mục '+pad(i+2))+' '+icon('go'),'bh-fill'));
   const check=$('button',b),label=()=>{
    check.innerHTML=progress[part.id]?icon('check')+' Đã đọc':'Đánh dấu đã đọc';check.setAttribute('aria-pressed',String(!!progress[part.id]));
    $('ol',pick).children[i].classList.toggle('bh-done',!!progress[part.id]);
   };
   check.onclick=()=>{progress[part.id]=!progress[part.id];label();if(!save('muc/'+code,progress))check.title='Trình duyệt đang chặn lưu tiến độ'};
   label();part.append(b);
 }
 function show(target,scroll=false){
   const part=target?.closest('.chapter-subsection');
   if(part)active=parts.indexOf(part)+1;
   else if(target?.closest('.chapter-assessment,.chapter-conclusion,.chapter-nav,.chapter-end'))active=last+1;
   else if(!target||target===reading||target.closest('.chapter-reading')||target.id==='noi-dung')active=0;
   select.selectedIndex=active;back.disabled=active===0;next.disabled=active===last+1;full.setAttribute('aria-pressed',String(whole));full.textContent=whole?'Từng mục':'Đọc liền';
   const hide=(e,condition)=>e?.classList.toggle('bh-off',!whole&&condition&&!e.contains(target));
   parts.forEach((p,i)=>hide(p,active!==i+1));
   outline.forEach(p=>hide(p,tail.includes(p)?active!==last+1:active!==0));
   hide(assessment,active!==last+1);
   if(active<=last)mark(sections[active].id);
   if(target&&scroll){
     for(let n=target;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;
     requestAnimationFrame(()=>{if(!document.querySelector('dialog[open]')){target.scrollIntoView({block:'start'});window.dispatchEvent(new Event('scroll'))}});
   }
 }
 const target=()=>document.getElementById(location.hash.slice(1));
 const init=target()||document.getElementById(new URLSearchParams(location.search).get('focus')||'');
 show(init,!!init);
 window.addEventListener('hashchange',()=>show(target(),!!target()),true);
 document.addEventListener('click',e=>{
  const l=e.target.closest('a[href]');if(l&&l.pathname===location.pathname&&l.hash&&l.hash===location.hash&&!e.defaultPrevented&&!l.closest('dialog'))show(target(),true)
 });
 if('IntersectionObserver' in window){
  const watch=new IntersectionObserver(entries=>{
   if(!whole)return;
   for(const e of entries)if(e.isIntersecting){active=parts.indexOf(e.target)+1;select.selectedIndex=active;back.disabled=false;next.disabled=false;mark(e.target.id)}
  },{rootMargin:'-20% 0px -65%'});
  for(const p of parts)watch.observe(p);
 }
}
function start(){
 const dark=matchMedia('(prefers-color-scheme:dark)'),root=document.documentElement;
 const match=()=>root.dataset.mode=(root.dataset.uiMode||(dark.matches?'dark':'light'));
 match();new MutationObserver(match).observe(root,{attributes:true,attributeFilter:['data-ui-mode']});dark.addEventListener('change',match);
 listen();masthead();
 if($('.front-home'))pageHome();
 if(slug&&file==='index.html'){
   course();
   if(location.hash==='#chon-chuong')requestAnimationFrame(()=>$('#chon-chuong')?.scrollIntoView());
 }
 if(chapter){
    lesson();sectionZoom();
    if(new URLSearchParams(location.search).get('luyen')==='5'){
     const url=new URL(location.href);url.searchParams.delete('luyen');history.replaceState(history.state,'',url);
     $('[data-run="mix"]')?.click()
    }
 }

 const cks=['tb','vs','dt'],ck=cks[subjects.indexOf(slug)]||'tb';
 const target=x=>new URL((base.protocol==='file:'?'index.html':'')+'?thi='+x,base).href;
 const newLink=(x,title,kind='')=>anchor(target(x),title,kind);
 const main=$('.front-home');
 const panel=main?$('#tien-do'):(file==='on-lai.html'?$('.progress-view'):null);
 if(panel){
  const block=el('section','ot-records');
  if(main)panel.querySelector('p')?.after(block);else panel.before(block);
  const records=()=>{
   const rows=cks.map((key,i)=>{
    if(slug&&ck!==key)return '';
    const {runs={},mist={},flags={}}=load('cuoi-ky-v1-'+key);
    const done=Array.from({length:7},(_,j)=>runs[j+1]).filter(x=>x?.finished).length;
    const weak=new Set([...Object.keys(mist),...Object.keys(flags)]).size;
    const seen=runs['vo-tan']?.seen||0;
    return '<a href="'+target(key)+'"><b>'+['Tế bào','Vi sinh','SHPT & Di truyền'][i]+'</b><span>'+done+'/7 đề · '+weak+' câu cần ôn'+(seen?' · '+seen+' câu vô tận':'')+'</span></a>';
   });
   block.innerHTML='<h3>Ôn cuối kỳ</h3><div>'+rows.join('')+'</div>';
  };
  records();window.addEventListener('pageshow',records);window.addEventListener('storage',records)
 }
 const requested=main&&new URLSearchParams(location.search).get('thi');
 if(main){
  const link=$('.front-primary');if(link)link.innerHTML='Chọn môn ↓';
  $('.front-actions .bh-act').outerHTML=newLink('tb','Ôn cuối kỳ','ot-main');
  all('.front-course').forEach((card,n)=>{
   const a=$('a[href$="de-thi.html"]',card);
   if(a){a.href=target(cks[n]);a.textContent='Ôn cuối kỳ'}
   else $('nav',card).insertAdjacentHTML('beforeend',newLink(cks[n],'Ôn cuối kỳ','bh-link'));
  });
 }
 if(slug){
   if($('.bh-course .actions')){
    const old=$('.bh-course .actions a[href$="de-thi.html"]');
    if(old){old.textContent='Kho đề cũ';old.insertAdjacentHTML('beforebegin',newLink(ck,'Ôn cuối kỳ','ot-main'))}
   }
   if(file==='de-thi.html')$('main > header')?.insertAdjacentHTML('afterend','<p class="bh-row">'+newLink(ck,'Ôn cuối kỳ · 7 đề mới','ot-main')+'<span>Vừa làm vừa học, không giới hạn thời gian.</span></p>');
   if(chapter)$('.bh-mini')?.insertAdjacentHTML('beforeend',newLink(ck,'Ôn cuối kỳ','bh-link'));
   if(location.pathname.includes('/de-thi/'))$('.crumb')?.insertAdjacentHTML('afterend',newLink(ck,'Ôn cuối kỳ','bh-link'));
 }
 if(main||slug){
  const st=el('link');st.rel='stylesheet';st.href=new URL('on-thi.css',assets);document.head.append(st);
 }
 if($('.front-home,.bh-course')||chapter){
   const style=el('link');style.rel='stylesheet';style.href=new URL('on-nhanh.css',assets);document.head.append(style);
   const shared={catalog,slug,code,js,reference,addr,zoom,labList,openLab,names,load,save,icon};
   const memoryStyle=el('link');memoryStyle.rel='stylesheet';memoryStyle.href=new URL('ghi-nho.css',assets);document.head.append(memoryStyle);
   const forkStyle=el('link');forkStyle.rel='stylesheet';forkStyle.href=new URL('neu-thi.css',assets);document.head.append(forkStyle);
   const memoryReady=js('ghi-nho').then(()=>window.HocNho(shared));
   if(cks.includes(requested)){
    all('.masthead a[href^="#"]').forEach(a=>a.href=new URL('index.html'+a.hash,base).href);
    const root=el('div','ot-page','Đang mở phòng ôn…');main.before(root);main.hidden=true;
    js('on-thi').then(()=>window.OnThi({...shared,root,sub:requested,base,memoryReady})).catch(err=>{
      console.error(err);root.innerHTML='<p>Chưa mở được đề. Hãy tải lại trang.</p><a href="./">Trang học</a>'
    });
   }
   js('on-nhanh').then(()=>window.SinhReel(shared));
 }
}
if(document.readyState==='complete')start();
else {
 let started=false;
 function ready(){if(!started){started=true;start()}}
 document.addEventListener('DOMContentLoaded',ready,{once:true});
 window.addEventListener('load',ready,{once:true});
 if(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd)ready();
}
})();
