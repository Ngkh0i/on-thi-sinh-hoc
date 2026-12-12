/* One three-beat narration and one transfer question per chapter. Keys are zero-based. */
window.SinhKe = {
  "vn01": {
    "title": "Vì sao mảnh màng phẳng tự khép thành túi?",
    "lines": [
      "Một phospholipid có đầu ưa nước và hai đuôi kỵ nước.",
      "Hai lớp quay đuôi vào nhau, nhưng ở mép hở, nước vẫn chạm được lõi kỵ nước.",
      "Khi mép khép lại, đầu ưa nước tiếp xúc với nước cả trong lẫn ngoài túi."
    ],
    "ask": "Túi giữ được một chất màu sau khi bên ngoài đã sạch màu. Ta biết chắc điều gì?",
    "options": [
      "Túi đã có trao đổi chất",
      "Túi chặn mọi chất tan",
      "Túi giữ được chất màu trong thời gian quan sát"
    ],
    "key": 2,
    "why": "Quan sát chỉ cho biết khả năng giữ chất màu ấy. Chất khác có thể đi qua màng với tốc độ khác."
  },
  "vn02": {
    "title": "Hai tế bào sát nhau, thuốc nhuộm đi đường nào?",
    "lines": [
      "Ở phía lòng ống, liên kết chặt chặn chất màu ngay đầu khe giữa hai tế bào.",
      "Khi hàng rào bị hở, chất màu đi dọc khe nhưng vẫn ở ngoài cả hai tế bào.",
      "Liên kết khe lại mở đường cho một số phân tử nhỏ đi từ bào tương A sang B."
    ],
    "ask": "Màu lan từ bào tương A sang B dù hàng rào phía lòng ống còn kín. Đường nào phù hợp?",
    "options": [
      "Kênh liên kết khe",
      "Chỗ đứt của liên kết chặt",
      "Khe ngoài tế bào"
    ],
    "key": 0,
    "why": "Kênh liên kết khe nối hai bào tương. Liên kết chặt kiểm soát đường nằm ngoài hai màng."
  },
  "vn03": {
    "title": "Nước vẫn qua màng, sao tế bào không nở?",
    "lines": [
      "Với chất tan khó thấm, trong 300 và ngoài 250 mOsm/L, nước vào làm thể tích đạt 120%.",
      "Ở 300 mOsm/L cả hai bên, nước vào và ra ngang nhau nên thể tích giữ nguyên.",
      "Khi bên ngoài là 375 mOsm/L, nước ra ròng và thể tích còn 80% ban đầu."
    ],
    "ask": "Nếu chất tan vẫn ở nguyên mỗi bên, mở thêm kênh nước ở trường hợp cuối sẽ làm gì?",
    "options": [
      "Trở về mức 100%",
      "Co xuống dưới 80%",
      "Đạt mức 80% nhanh hơn"
    ],
    "key": 2,
    "why": "Thêm kênh giúp nước đi qua nhanh hơn. Trong mô hình này, thể tích cân bằng vẫn bằng 300/375, tức 80% ban đầu."
  },
  "vn04": {
    "title": "Enzyme hạ đỉnh đồ thị, sao cân bằng vẫn thế?",
    "lines": [
      "Muốn đi từ S tới P, hệ phải vượt qua đỉnh năng lượng hoạt hóa.",
      "Enzyme mở đường có đỉnh thấp hơn và xúc tác cả chiều thuận lẫn chiều nghịch.",
      "Hai đầu S và P giữ nguyên mức năng lượng nên chênh lệch ΔG giữa chúng vẫn vậy."
    ],
    "ask": "Hai hệ kín giống nhau, chỉ một hệ có enzyme. Sau khi cả hai cân bằng, tỉ lệ P/S thế nào?",
    "options": [
      "Cao hơn ở hệ có enzyme",
      "Bằng nhau ở hai hệ",
      "Thấp hơn ở hệ có enzyme"
    ],
    "key": 1,
    "why": "Enzyme giúp hệ đến cân bằng nhanh hơn. Vị trí cân bằng phụ thuộc vào nhiệt động học của phản ứng."
  },
  "vn05": {
    "title": "Proton trở về bằng đường nào để tạo ATP?",
    "lines": [
      "Chuỗi chuyền electron dùng năng lượng để bơm H⁺ từ chất nền ra khoang gian màng.",
      "H⁺ đi theo gradient điện hóa, qua ATP synthase để trở về chất nền.",
      "ATP synthase dùng năng lượng của dòng H⁺ để ghép ADP với phosphate tạo ATP."
    ],
    "ask": "Nếu nhiều H⁺ trở về qua lối rò, lượng ATP tạo ra trên mỗi đơn vị O₂ sẽ ra sao?",
    "options": [
      "Giảm",
      "Giữ nguyên",
      "Tăng"
    ],
    "key": 0,
    "why": "Một phần năng lượng của gradient bị tiêu hao qua lối rò. Chuỗi hô hấp vẫn có thể dùng O₂ dù thu được ít ATP hơn."
  },
  "vn06": {
    "title": "Khí O₂ lá thải ra đến từ nước hay CO₂?",
    "lines": [
      "Cả H₂O và CO₂ đều chứa oxy, nhưng ở mẫu A chỉ oxy trong nước mang dấu ¹⁸O.",
      "Quang hệ II oxy hóa nước và giải phóng O₂, nên khí mới sinh cũng giàu ¹⁸O.",
      "Khi chỉ CO₂ mang dấu, O₂ mới sinh vẫn chủ yếu chứa ¹⁶O như nước ban đầu."
    ],
    "ask": "Muốn theo dõi carbon từ CO₂ vào đường, dấu nào hữu ích nhất?",
    "options": [
      "¹⁸O trong nước",
      "¹³C trong CO₂",
      "¹⁸O trong CO₂"
    ],
    "key": 1,
    "why": "¹³C theo đúng nguyên tử carbon khi nó chuyển từ CO₂ vào hợp chất hữu cơ. Dấu ¹⁸O chỉ theo nguyên tử oxy."
  },
  "vn07": {
    "title": "Vi ống đang dài ra, sao bỗng co rất nhanh?",
    "lines": [
      "Đầu dương nhận thêm các cặp tubulin mang GTP, đường biểu diễn chiều dài dốc lên.",
      "Mũ giàu GTP ở đầu giúp các dải tubulin bám chắc vào nhau.",
      "Khi mất mũ ổn định, các dải có thể cong ra, làm vi ống co nhanh."
    ],
    "ask": "Chiều dài lần lượt là 8, 5 rồi 7 µm. Sự kiện nào chắc chắn đã xảy ra?",
    "options": [
      "Vi ống chỉ dài thêm",
      "Vi ống đã chuyển từ co sang dài",
      "Vi ống đã tan hoàn toàn"
    ],
    "key": 1,
    "why": "Đoạn 8 → 5 µm cho thấy vi ống co, còn 5 → 7 µm cho thấy nó dài trở lại. Sự chuyển này gọi là rescue."
  },
  "vn08": {
    "title": "Hai lần giảm phân tách những gì?",
    "lines": [
      "Mỗi hình chữ X là một nhiễm sắc thể kép, hai chiếc tương đồng bắt cặp với nhau.",
      "Ở lần I, hai nhiễm sắc thể tương đồng tách nhau, mỗi chiếc vẫn có hai chromatid.",
      "Ở lần II, các chromatid chị em tách nhau, tạo bốn tế bào đơn bội."
    ],
    "ask": "Với 2n = 2, ngay sau giảm phân I, mỗi tế bào con chứa gì?",
    "options": [
      "Hai nhiễm sắc thể đơn",
      "Một nhiễm sắc thể đơn",
      "Một nhiễm sắc thể kép"
    ],
    "key": 2,
    "why": "Mỗi tế bào đã nhận một chiếc trong cặp tương đồng. Hai chromatid chị em của chiếc đó vẫn gắn với nhau."
  },
  "vn09": {
    "title": "NO đã biến mất, vì sao tín hiệu còn kéo dài?",
    "lines": [
      "NO từ tế bào nội mô khuếch tán qua màng đến tế bào cơ trơn bên cạnh.",
      "Trong tế bào cơ trơn, NO hoạt hóa sGC, enzyme chuyển GTP thành cGMP.",
      "Khi xung NO kết thúc, PDE tiếp tục phân giải cGMP thành GMP nên tín hiệu tắt dần."
    ],
    "ask": "Khi ngừng tạo cGMP, tế bào có PDE hoạt động yếu hơn sẽ thay đổi thế nào?",
    "options": [
      "cGMP giảm chậm hơn",
      "cGMP tiếp tục tăng",
      "cGMP biến mất ngay"
    ],
    "key": 0,
    "why": "Với cùng lượng cGMP ban đầu, PDE hoạt động yếu làm tốc độ phân giải thấp hơn nên cGMP còn lại lâu hơn."
  },
  "vsv-ch-01": {
    "title": "Vì sao phóng to bốn lần vẫn chỉ thấy một vệt?",
    "lines": [
      "Hai điểm cách nhau 0,20 µm có thể nhập thành một vệt nếu giới hạn phân giải là 0,25 µm.",
      "Phóng ảnh số lên bốn lần chỉ làm vệt mờ ấy lớn hơn.",
      "Hệ có giới hạn 0,12 µm có thể tách hai điểm nếu ảnh đủ tương phản."
    ],
    "ask": "Hai điểm cách nhau 0,30 µm. Với đủ độ tương phản, hệ nào có thể tách chúng?",
    "options": [
      "Giới hạn 0,40 µm, phóng 8 lần",
      "Giới hạn 0,20 µm, phóng 2 lần",
      "Giới hạn 0,50 µm, phóng 4 lần"
    ],
    "key": 1,
    "why": "Khoảng cách 0,30 µm vượt giới hạn 0,20 µm. Phóng to ảnh sau khi chụp không khôi phục được chi tiết bị mất."
  },
  "vsv-ch-02-03": {
    "title": "Vi khuẩn Gram âm có thêm lớp nào?",
    "lines": [
      "Cả hai kiểu vỏ trong hình đều có màng sinh chất ở phía trong.",
      "Lớp peptidoglycan dày ở Gram dương nhưng mỏng hơn ở Gram âm.",
      "Ở Gram âm, bên ngoài peptidoglycan còn có màng ngoài với LPS ở mặt ngoài."
    ],
    "ask": "Một lát cắt có hai màng và lớp peptidoglycan mỏng ở giữa. Nó khớp với kiểu nào?",
    "options": [
      "Gram dương điển hình",
      "Gram âm điển hình",
      "Hai kiểu đều khớp"
    ],
    "key": 1,
    "why": "Dấu hiệu phân biệt ở đây là vị trí của màng ngoài. Cả hai kiểu trong hình đều có peptidoglycan."
  },
  "vsv-ch-04": {
    "title": "Cùng giảm 99%, sao một bên còn gấp mười?",
    "lines": [
      "Ban đầu A có 10.000 đơn vị, còn B có 1.000 đơn vị.",
      "Giảm 99% nghĩa là còn 1%, tức lấy mỗi số ban đầu chia cho 100.",
      "A còn 100 và B còn 10, nên tỉ số A/B vẫn bằng 10."
    ],
    "ask": "Một nhóm khác giảm từ 100.000 xuống 100 đơn vị. Nhóm này giảm mấy bậc mười?",
    "options": [
      "3 bậc",
      "2 bậc",
      "4 bậc"
    ],
    "key": 0,
    "why": "100.000/100 = 1.000 = 10³. Dù số cuối bằng A, nhóm này xuất phát cao hơn một bậc mười."
  },
  "vsv-ch-05": {
    "title": "Cùng cần X, vì sao chỉ một nhóm phải nhận X?",
    "lines": [
      "Cả A và B cần phân tử X, nhưng khả năng tự tạo X của hai nhóm khác nhau.",
      "A chuyển được P thành X, còn B thiếu bước này và không có đường thay thế.",
      "B phải nhận X từ bên ngoài, vì vậy X là yếu tố sinh trưởng đối với B."
    ],
    "ask": "Nếu C có một đường khác tự tạo đủ X, ta có thể kết luận gì?",
    "options": [
      "C không cần dùng X",
      "C bắt buộc phải nhận X từ ngoài",
      "C cần X nhưng tự cung cấp đủ"
    ],
    "key": 2,
    "why": "Nhu cầu sử dụng và khả năng tự tổng hợp là hai câu hỏi riêng. Đường thay thế vẫn đáp ứng đủ nhu cầu của C."
  },
  "vsv-ch-06": {
    "title": "Sáu tế bào, sao chỉ đếm được bốn CFU?",
    "lines": [
      "Trong hình có sáu tế bào, gồm hai cặp còn dính và hai tế bào rời.",
      "Mỗi cặp còn dính có thể chỉ được tính là một đơn vị tạo khuẩn lạc, viết tắt là CFU.",
      "Trong mô hình, hai cặp và hai tế bào rời tạo bốn khuẩn lạc."
    ],
    "ask": "Nếu mỗi cụm hoặc tế bào rời tính là một CFU, một cụm ba và ba tế bào rời cho mấy CFU?",
    "options": [
      "4 CFU",
      "3 CFU",
      "6 CFU"
    ],
    "key": 0,
    "why": "Một cụm đóng góp một đơn vị, ba tế bào rời đóng góp ba đơn vị. Tổng vẫn là sáu tế bào nhưng chỉ có bốn CFU."
  },
  "vsv-ch-07": {
    "title": "Chồi nấm men tách khỏi mẹ vào lúc nào?",
    "lines": [
      "Chồi nhỏ nhô ra từ tế bào mẹ và còn nối với mẹ qua một vùng cổ hẹp.",
      "Vật chất di truyền đã nhân đôi phân chia về hai phía, một phần đi vào chồi.",
      "Vách ngăn hình thành ở cổ trước khi tế bào con tách ra, để lại sẹo chồi trên mẹ."
    ],
    "ask": "Thấy hai nhân nhưng cổ chồi còn liền. Ta có thể khẳng định điều gì?",
    "options": [
      "Tế bào con đã tách hẳn",
      "Nhân đã phân chia",
      "Đây là phân đôi đối xứng"
    ],
    "key": 1,
    "why": "Hai nhân cho biết quá trình phân chia nhân đã diễn ra. Muốn kết luận hai tế bào đã tách, hãy nhìn thêm vùng cổ chồi."
  },
  "vsv-ch-08": {
    "title": "Sợi nấm có vách ngăn mà vẫn thông nhau?",
    "lines": [
      "Sợi nấm dài ra chủ yếu ở đỉnh, nơi vật liệu mới được bổ sung.",
      "Những nhánh mọc từ sợi tạo thành hệ sợi nấm.",
      "Vách ngăn trong hình có lỗ, nhờ đó tế bào chất hai bên vẫn có thể thông nhau."
    ],
    "ask": "Để biết hai bên vách ngăn có thể thông nhau, cần quan sát gì?",
    "options": [
      "Số đầu nhánh",
      "Độ dài của sợi",
      "Lỗ trên vách ngăn"
    ],
    "key": 2,
    "why": "Vách ngang có thể mang lỗ thông. Số nhánh và chiều dài của sợi không cho biết lỗ ấy có tồn tại hay không."
  },
  "vsv-ch-09-10": {
    "title": "Vì sao không bào cứ đầy rồi lại xẹp?",
    "lines": [
      "Trong môi trường nước ngọt ở ví dụ này, nước liên tục đi vào tế bào do thẩm thấu.",
      "Không bào co bóp gom nước dư và tăng dần thể tích.",
      "Không bào tống nước ra ngoài rồi bắt đầu một chu kỳ mới."
    ],
    "ask": "Nước vào còn một nửa, thể tích tống mỗi nhịp giữ nguyên. Tần số cân bằng thay đổi thế nào?",
    "options": [
      "Giảm một nửa",
      "Giữ nguyên",
      "Tăng gấp đôi"
    ],
    "key": 0,
    "why": "Lượng nước tống mỗi phút bằng thể tích mỗi nhịp nhân với số nhịp. Khi thể tích mỗi nhịp cố định, tần số thay đổi theo dòng vào."
  },
  "vsv-ch-11": {
    "title": "Không có DNA hay RNA, đó có thể là gì?",
    "lines": [
      "Trong hạt virus này, vỏ protein gọi là capsid bao lấy bộ gene DNA hoặc RNA.",
      "Viroid là RNA vòng nhỏ, không có capsid riêng.",
      "Prion có bản chất protein, đặc tính của nó gắn với dạng gấp của phân tử."
    ],
    "ask": "Chỉ thấy protein trong một ảnh minh họa. Đã đủ để nhận diện prion chưa?",
    "options": [
      "Chưa, capsid cũng cấu tạo từ protein",
      "Đủ, protein chỉ có ở prion",
      "Đủ, mọi protein đều có cùng dạng gấp"
    ],
    "key": 0,
    "why": "Protein còn có thể là thành phần của hạt virus. Cần bằng chứng liên hệ đặc tính của prion với dạng gấp của protein."
  },
  "vsv-ch-12": {
    "title": "Xoay cây họ hàng, ai còn gần ai?",
    "lines": [
      "Bắt đầu từ ba đầu nhánh A, B và C rồi lần ngược về gốc.",
      "Nhánh A và B gặp nhau ở một tổ tiên chung gần hơn so với C.",
      "Xoay quanh nút làm A và B đổi chỗ trên hình, nhưng các nhánh vẫn nối như cũ."
    ],
    "ask": "Nếu A và C gặp nhau trước khi nhánh chung của chúng gặp B, cặp nào gần nhau nhất?",
    "options": [
      "B và C",
      "A và B",
      "A và C"
    ],
    "key": 2,
    "why": "Hãy tìm tổ tiên chung gần nhất. Khoảng cách giữa các chữ trên trang giấy có thể thay đổi khi xoay nhánh."
  },
  "vsv-tuan-13": {
    "title": "Cùng một mẫu, protein vừa 10% vừa 50%?",
    "lines": [
      "Trong 100 g mẫu tươi có 10 g protein, chiếm 10% khối lượng.",
      "Trừ đi 80 g nước, phần chất khô còn lại là 20 g.",
      "Vẫn 10 g protein ấy, nhưng tính trên 20 g chất khô thì tỉ lệ là 50%."
    ],
    "ask": "Mẫu nặng 125 g do có thêm nước, còn protein và chất khô giữ nguyên. Hai tỉ lệ mới là gì?",
    "options": [
      "10% tươi và 40% khô",
      "8% tươi và 50% khô",
      "8% tươi và 40% khô"
    ],
    "key": 1,
    "why": "Theo khối lượng tươi, 10/125 = 8%. Theo chất khô, mẫu số vẫn là 20 g nên 10/20 = 50%."
  },
  "vsv-tuan-14": {
    "title": "Sáu carbon của glucose đi đâu?",
    "lines": [
      "Đường phân chia một glucose có sáu carbon thành hai pyruvate, mỗi phân tử có ba carbon.",
      "Mỗi pyruvate mất một carbon dưới dạng CO₂ và trở thành acetaldehyde.",
      "Acetaldehyde nhận electron từ NADH để thành ethanol, vẫn giữ hai carbon."
    ],
    "ask": "Theo sơ đồ này, bao nhiêu trong sáu nguyên tử carbon ban đầu nằm trong ethanol?",
    "options": [
      "Hai",
      "Sáu",
      "Bốn"
    ],
    "key": 2,
    "why": "Hai phân tử ethanol giữ 2 × 2 = 4 carbon. Hai carbon còn lại nằm trong hai phân tử CO₂."
  },
  "vsv-tuan-16": {
    "title": "Penicillin ảnh hưởng đến cầu cũ hay cầu mới?",
    "lines": [
      "Hai chuỗi đường của peptidoglycan mang các nhánh peptide ngắn.",
      "Enzyme transpeptidase tạo liên kết chéo giữa các nhánh trên hai chuỗi kề nhau.",
      "Khi penicillin ức chế enzyme này, vùng vách mới có ít liên kết chéo hơn."
    ],
    "ask": "Cầu cũ còn nguyên nhưng vùng vách mới có ít cầu hơn. Cách giải thích nào phù hợp?",
    "options": [
      "Mọi cầu cũ đều đã đứt",
      "Việc tạo cầu mới bị cản trở",
      "Mỗi chuỗi đường dài gấp đôi"
    ],
    "key": 1,
    "why": "So sánh phần cũ với phần mới giúp nhận ra bước bị ảnh hưởng là tạo liên kết chéo khi vách đang hình thành."
  },
  "shpt-ch-01": {
    "title": "Một chỗ gấp nhỏ làm cả màng đổi tính chất?",
    "lines": [
      "Mỗi phospholipid trong hình có đầu phân cực và hai đuôi hydrocarbon.",
      "Trong lớp kép, các đầu hướng về phía nước còn các đuôi quay vào nhau.",
      "Nối đôi cis làm đuôi gấp khúc, khiến các phân tử khó xếp sát nhau."
    ],
    "ask": "Khi nhiệt độ giảm, kiểu đuôi nào cùng chiều dài giúp màng giữ độ linh động tốt hơn?",
    "options": [
      "Đuôi có nối đôi cis",
      "Đuôi thẳng, bão hòa",
      "Cả hai luôn giống nhau"
    ],
    "key": 0,
    "why": "Nhiệt độ thấp làm các đuôi dễ xếp chặt. Chỗ gấp do nối đôi cis cản trở sự xếp chặt đó."
  },
  "shpt-ch-02": {
    "title": "Hai chạc sao chép cùng chạy, ai về đích cuối?",
    "lines": [
      "Với một điểm khởi đầu ở 60 kb, mỗi chạc đi 60 kb mới tới đầu mút.",
      "Cho hai điểm ở 30 và 90 kb cùng khởi động, mỗi điểm tạo hai chạc tiến ngược chiều.",
      "Mỗi chạc chỉ phải đi 30 kb, mất 30 phút ở tốc độ 1 kb/phút."
    ],
    "ask": "Trên đoạn DNA 120 kb, nếu chỉ khởi đầu ở 30 kb với cùng tốc độ thì bao lâu mới xong?",
    "options": [
      "30 phút",
      "60 phút",
      "90 phút"
    ],
    "key": 2,
    "why": "Chạc trái đi 30 kb, còn chạc phải đi 120 − 30 = 90 kb. Cả đoạn chỉ hoàn tất khi chạc phải tới đích."
  },
  "shpt-ch-03": {
    "title": "Hai exon cách xa nhau nối lại bằng cách nào?",
    "lines": [
      "Trên tiền mRNA, một intron nằm giữa hai exon.",
      "Intron tạo vòng thòng lọng trong khi bộ máy cắt nối đưa hai exon lại gần nhau.",
      "Hai exon nối thành một đoạn liên tục, còn intron dạng vòng thòng lọng được giải phóng."
    ],
    "ask": "Hai exon dài 80 và 120 nucleotide kẹp một intron dài 50. Nối xong còn mấy nucleotide?",
    "options": [
      "250 nucleotide",
      "200 nucleotide",
      "150 nucleotide"
    ],
    "key": 1,
    "why": "Đoạn nối giữ cả hai exon nên dài 80 + 120 = 200 nucleotide. Đoạn intron 50 nucleotide đã tách ra."
  },
  "shpt-ch-04": {
    "title": "Hai dấu methyl đi đâu sau hai lần sao chép?",
    "lines": [
      "Ban đầu, mỗi mạch DNA có một dấu methyl và mô hình không gắn thêm dấu mới.",
      "Sau một lần sao chép, mỗi phân tử DNA con giữ một mạch cũ có dấu.",
      "Sau hai lần, 2/4 phân tử kép còn dấu, nhưng tính từng mạch thì chỉ 2/8 mạch có dấu."
    ],
    "ask": "Sau lần sao chép thứ ba, bao nhiêu phân tử DNA kép còn ít nhất một dấu ban đầu?",
    "options": [
      "1 trong 8",
      "2 trong 8",
      "4 trong 8"
    ],
    "key": 1,
    "why": "Hai mạch gốc vẫn nằm trong hai phân tử khác nhau. Tổng số phân tử kép đã tăng lên 2³ = 8."
  },
  "shpt-ch-05": {
    "title": "Chuỗi peptide chuyển từ P sang A rồi đi đâu?",
    "lines": [
      "Một tRNA mang amino acid mới vào vị trí A, trong khi tRNA ở P đang giữ chuỗi peptide.",
      "Khi liên kết peptide hình thành, chuỗi chuyển sang amino acid trên tRNA ở A.",
      "Ribosome tiến một bộ ba về đầu 3′, tRNA mang chuỗi sang P và tRNA trống sang E."
    ],
    "ask": "Sau khi tạo liên kết peptide, ngay trước bước dịch chuyển, tRNA nào giữ chuỗi?",
    "options": [
      "tRNA ở E",
      "tRNA ở P",
      "tRNA ở A"
    ],
    "key": 2,
    "why": "Chuỗi chuyển sang tRNA ở A trong bước tạo liên kết peptide. Đến bước dịch chuyển, tRNA này mới sang P."
  },
  "shpt-ch-06": {
    "title": "Tổng protein vẫn là 80, sao phần cũ cứ mất đi?",
    "lines": [
      "Ban đầu cả tám ô đều là protein cũ, mỗi ô biểu diễn 10 đơn vị.",
      "Sau một giờ, 40 đơn vị cũ còn lại và 40 đơn vị mới bù vào phần đã mất.",
      "Sau hai giờ, nhóm cũ chỉ còn 20 đơn vị dù tổng lượng protein vẫn là 80."
    ],
    "ask": "Phần cũ tiếp tục giảm nửa mỗi giờ, tổng vẫn là 80. Sau ba giờ, phần cũ chiếm bao nhiêu?",
    "options": [
      "12,5%",
      "25%",
      "50%"
    ],
    "key": 0,
    "why": "Nhóm cũ giảm từ 80 xuống 40, rồi 20, rồi 10 đơn vị. Tỉ lệ cuối là 10/80 = 12,5%."
  },
  "shpt-ch-07": {
    "title": "Hai cây đậu hạt vàng có thể cho hạt xanh?",
    "lines": [
      "Ở cả hai cây Aa, allele A cho hạt vàng trội hoàn toàn so với allele a cho hạt xanh.",
      "Mỗi cây tạo hai loại giao tử mang A hoặc a với xác suất bằng nhau.",
      "Bốn tổ hợp đồng khả năng gồm một AA, hai Aa và một aa, chỉ aa cho hạt xanh."
    ],
    "ask": "Chọn ngẫu nhiên một hạt vàng từ phép lai này. Xác suất hạt ấy mang allele a là bao nhiêu?",
    "options": [
      "1/4",
      "2/3",
      "1/2"
    ],
    "key": 1,
    "why": "Khi đã biết hạt màu vàng, ta chỉ xét ba ô AA, Aa và Aa. Hai trong ba ô có allele a."
  },
  "shpt-ch-08": {
    "title": "Cùng kiểu gen Aa, sao có cây chẳng có đốm?",
    "lines": [
      "Cả tám cây đều mang kiểu gen Aa.",
      "Sáu cây có đốm và hai cây không có, nên độ thấm quan sát được là 6/8 hay 75%.",
      "Trong sáu cây có đốm, số đốm từ một đến ba cho thấy mức biểu hiện khác nhau."
    ],
    "ask": "Đổi tiêu chí thành có ít nhất hai đốm. Tỉ lệ cây đạt tiêu chí trong cả nhóm là bao nhiêu?",
    "options": [
      "50%",
      "75%",
      "100%"
    ],
    "key": 0,
    "why": "Hai cây có hai đốm và hai cây có ba đốm. Vậy 4/8 cây đạt ngưỡng mới dù kiểu gen từng cây vẫn như cũ."
  },
  "shpt-ch-09": {
    "title": "Chim mái nhận nhiễm sắc thể Z từ bố hay mẹ?",
    "lines": [
      "Chim bố có hai nhiễm sắc thể Z, chim mẹ có một Z và một W.",
      "Chim con là mái khi nhận W từ mẹ, nên chiếc Z duy nhất phải đến từ bố.",
      "Trong bốn tổ hợp đồng khả năng, chỉ một tổ hợp cho chim mái lông nhạt."
    ],
    "ask": "Nếu chỉ xét chim mái trong phép lai này, xác suất lông nhạt là bao nhiêu?",
    "options": [
      "1/2",
      "1/4",
      "3/4"
    ],
    "key": 0,
    "why": "Có hai khả năng ở con mái, một sẫm và một nhạt. Tỉ lệ 1/4 chỉ đúng khi xét toàn bộ chim con."
  },
  "shpt-ch-10": {
    "title": "Dự đoán 20, thực tế chỉ có 8. Vì sao?",
    "lines": [
      "Tỉ lệ tái tổ hợp ở khoảng A–B là 10%, còn ở B–C là 20%.",
      "Nếu độc lập, ta kỳ vọng 1.000 × 0,1 × 0,2 = 20 giao tử tái tổ hợp kép.",
      "Chỉ thấy 8 thay vì 20, nên hệ số cản trở bằng 1 − 8/20 = 0,60."
    ],
    "ask": "Nếu quan sát 14 giao tử tái tổ hợp kép và kỳ vọng 20, hệ số cản trở bằng bao nhiêu?",
    "options": [
      "0,70",
      "0,30",
      "0,60"
    ],
    "key": 1,
    "why": "Hệ số trùng hợp là 14/20 = 0,70. Lấy 1 trừ đi giá trị này, ta được hệ số cản trở 0,30."
  },
  "shpt-ch-11": {
    "title": "Hai đoạn đổi chỗ, DNA có bị mất không?",
    "lines": [
      "Hai nhiễm sắc thể khác cặp mang các đoạn A–B–C–D và Q–R–S–T.",
      "Hãy theo dõi hai phần đuôi sau vị trí B và R.",
      "Sau chuyển đoạn, C–D và S–T đổi chỗ nhưng mỗi đoạn vẫn có đúng một bản."
    ],
    "ask": "Nếu hai chuỗi mới là A–B–S–T và Q–R–S–T, kết luận nào đúng?",
    "options": [
      "Chỉ đổi thứ tự các đoạn",
      "Vẫn cân bằng vì có tám chữ",
      "Thiếu C–D và thừa S–T"
    ],
    "key": 2,
    "why": "Đếm từng ký hiệu sẽ thấy C và D biến mất, còn S và T đều xuất hiện hai lần. Tổng số chữ có thể che mất sự thay đổi này."
  },
  "shpt-ch-12": {
    "title": "Hai dấu hay đi cùng có chắc là nằm gần nhau?",
    "lines": [
      "Mỗi dấu có ở 16 trong 32 mẫu, nên nếu độc lập ta kỳ vọng 8 mẫu có cả hai.",
      "Tách theo tổ tiên, cả hai dấu đều phổ biến ở nhóm A và hiếm ở nhóm B.",
      "Tính riêng từng nhóm cho kỳ vọng 9 + 1 = 10 mẫu, đúng bằng số quan sát."
    ],
    "ask": "Vì sao chưa thể dùng con số 10 để kết luận hai dấu nằm gần nhau?",
    "options": [
      "Vì 10 mẫu luôn là quá ít",
      "Vì hai dấu chắc chắn độc lập",
      "Vì khác biệt giữa các nhóm đã giải thích được số đếm"
    ],
    "key": 2,
    "why": "Gộp hai nhóm có tần suất khác nhau làm số mang cả hai dấu trông cao hơn dự đoán. Cần thêm bằng chứng để suy ra khoảng cách."
  }
};

