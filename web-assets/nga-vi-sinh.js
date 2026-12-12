/* Two possible endings to each case. The questions refer to the indicated course sections. */
window.NgaRe = window.NgaRe || {};
Object.assign(window.NgaRe, {
  'co-bop': {
    code: 'vsv-ch-09-10', part: 4,
    topic: 'Không bào co bóp và cân bằng nước',
    title: 'Tại sao nhà nổi cứ gõ nhịp giữa đêm?',
    intro: 'Hải ngủ lại căn nhà nổi trên hồ nước ngọt. Nước rịn qua vách suốt đêm, vậy mà vạch nước trên chân bàn vẫn ngang nét chì cũ. Dưới sàn, cứ một lúc lại vang lên tiếng “bụp”.',
    turn: 'Cô Thủy mở nắp sàn. “Em thử nhìn chiếc túi này qua vài nhịp rồi hãy kết luận nhà có thấm nước không.”',
    cast: [
      ['Căn nhà nổi', 'Trùng giày trong môi trường nhược trương'],
      ['Nước rịn qua vách', 'Dòng nước ròng vào tế bào do thẩm thấu'],
      ['Túi của cô Thủy', 'Không bào co bóp gom rồi tống nước dư'],
      ['Nét chì', 'Mốc so thể tích tế bào qua nhiều chu kỳ']
    ],
    forks: [
      {
        label: 'Túi xả đều',
        ask: 'Qua nhiều nhịp, lượng nước thải ra vừa bằng lượng đi vào ròng. Thể tích nào vẫn dao động rõ theo từng nhịp?',
        options: ['Chỉ thể tích nhân lớn', 'Thể tích không bào co bóp', 'Cả tế bào phình mãi'],
        key: 1,
        end: 'Hải đếm tiếng “bụp”. Cứ trước một tiếng, túi căng tròn. Vừa dứt tiếng, túi lại lép. Vạch trên chân bàn gần như đứng yên.',
        why: 'Nước đi qua màng cả hai chiều, với dòng ròng hướng vào. Không bào đầy lên rồi thu nhỏ khi xả. Cân bằng tính qua nhiều nhịp giúp thể tích toàn tế bào tương đối ổn định.'
      },
      {
        label: 'Túi xả không kịp',
        ask: 'Nếu dòng nước vào ròng vẫn lớn hơn lượng thải ra qua nhiều nhịp, điều gì xảy ra trước khi có bù trừ khác?',
        options: ['Tế bào co nhỏ dần', 'Màng tự ngừng cho nước qua', 'Tế bào có xu hướng trương lên'],
        key: 2,
        end: 'Tiếng “bụp” vẫn vang, nhưng nước mỗi lần xả chỉ còn một ít. Đến gần sáng, Hải phải nhấc đôi giày khỏi sàn.',
        why: 'Chỉ cần thải chậm hơn lượng vào ròng là nước đã tích lũy. Thấy không bào co được vài lần chưa đủ để kết luận tế bào cân bằng nước.'
      }
    ],
    reverse: {
      ask: 'Hai ảnh chụp cách nhau một phút cho thấy tế bào lớn bằng nhau. Kết luận nào chặt nhất?',
      options: ['Hai mốc có cùng thể tích, dòng nước ở giữa chưa rõ', 'Màng chắc chắn không thấm nước', 'Không bào không hề hoạt động'],
      key: 0,
      why: 'Hai ảnh chỉ cho biết trạng thái ở hai mốc. Một lượng nước lớn hoàn toàn có thể đã đi vào và được thải ra trong khoảng giữa.'
    },
    limit: 'Trần nhà và sàn gỗ chỉ giúp hình dung lượng nước. Tế bào sống có thể đổi thể tích. Không bào thức ăn là một khoang khác.'
  },
  'hai-nhan': {
    code: 'vsv-ch-09-10', part: 4,
    topic: 'Phân công giữa nhân lớn và nhân nhỏ',
    title: 'Hai chiếc đàn, chỉ một chiếc phát nhạc',
    intro: 'Trên phố Trùng Giày, Nhã giữ một cây đàn máy lớn chơi nhạc mỗi tối. Trong hộp nhung cạnh đó là một cuộn nhạc nhỏ gần như chẳng bao giờ được đem ra. Khi rạp chuẩn bị dọn kho, người ta định bỏ chiếc hộp đi.',
    turn: 'Nhã giữ lấy hộp. “Anh đang hỏi ai chơi bản tối nay, hay bản nhạc của thế hệ sau đến từ đâu?”',
    cast: [
      ['Rạp nhạc', 'Một tế bào trùng giày'],
      ['Đàn máy đang chơi', 'Nhân lớn đảm nhiệm phần lớn biểu hiện gene trong sinh trưởng sinh dưỡng'],
      ['Cuộn nhạc trong hộp', 'Nhân nhỏ mang thông tin di truyền của dòng sinh dục'],
      ['Bản nhạc vang lên', 'Sản phẩm biểu hiện gene phục vụ hoạt động thường ngày']
    ],
    forks: [
      {
        label: 'Buổi diễn tối nay',
        ask: 'Ở giai đoạn sinh dưỡng, nguồn chính của các bản phiên mã phục vụ hoạt động thường ngày là đâu?',
        options: ['Nhân lớn', 'Nhân nhỏ', 'Không bào thức ăn'],
        key: 0,
        end: 'Nhã nhấc nắp đàn lớn. Băng giấy chạy qua từng răng đồng đúng lúc tiếng nhạc vang lên, còn cuộn nhỏ vẫn nằm yên.',
        why: 'Nhân lớn là nơi diễn ra phần lớn hoạt động phiên mã phục vụ đời sống sinh dưỡng của trùng giày. Nhân nhỏ ít hoạt động phiên mã trong giai đoạn này.'
      },
      {
        label: 'Bản nhạc đời sau',
        ask: 'Khi câu hỏi chuyển sang thông tin di truyền được trao đổi qua quá trình hữu tính của trùng giày, phải theo dõi dòng nhân nào?',
        options: ['Nhân lớn vì nó to hơn', 'Nhân nhỏ', 'Nhân nào đang phiên mã mạnh hơn'],
        key: 1,
        end: 'Đến kỳ trao bản nhạc, người nhận hỏi xin cuộn nhỏ. Bản tối qua chơi lớn đến mấy cũng không thể thay thế được nó.',
        why: 'Nhân nhỏ đảm nhiệm vai trò di truyền qua quá trình hữu tính. Mức phiên mã hiện tại và vai trò truyền thông tin sang thế hệ sau là hai thuộc tính khác nhau.'
      }
    ],
    reverse: {
      ask: 'Một nhân của trùng giày ít tạo RNA ở kỳ sinh dưỡng. Nhận xét nào còn hợp lý?',
      options: ['Nhân ấy không chứa DNA', 'Nhân ấy chắc chắn đã mất chức năng', 'Nhân ấy có thể thuộc dòng di truyền hữu tính'],
      key: 2,
      why: 'Ít phiên mã lúc này không đồng nghĩa với mất DNA hay mất chức năng. Nhân nhỏ là ví dụ về thông tin được giữ lại cho một vai trò khác.'
    },
    limit: 'Cả hai nhân đều chứa DNA. Cuộn nhạc im lặng chỉ gợi vai trò tương đối ở kỳ sinh dưỡng, không hàm ý nhân nhỏ bất hoạt suốt đời.'
  },
  'nam-nhay': {
    code: 'vsv-ch-09-10', part: 8,
    topic: 'Nấm nhầy dạng tế bào và dạng hợp bào',
    title: 'Đoàn đèn lồng trôi qua màn sương',
    intro: 'Trên tháp canh, Mi thấy hàng chục ngọn đèn cùng rẽ qua một khúc sông. Người gác bến bảo chỉ có một chiếc bè. Mi lại đoán cả đoàn thuyền nhỏ đang đi sát nhau.',
    turn: 'Một cơn gió xé màn sương. Mi hạ ống nhòm xuống thấp hơn những ngọn đèn.',
    cast: [
      ['Ngọn đèn', 'Một nhân tế bào'],
      ['Mạn thuyền', 'Ranh giới màng sinh chất của từng tế bào'],
      ['Một mặt bè thông suốt', 'Khối bào tương liên tục chứa nhiều nhân']
    ],
    forks: [
      {
        label: 'Mỗi đèn một thuyền',
        ask: 'Các đơn vị tụ lại, nhưng mỗi đơn vị vẫn có màng riêng bao lấy bào tương. Hình ảnh phù hợp với dạng nào?',
        options: ['Một nhân có nhiều bộ nhiễm sắc thể', 'Một khối bào tương chung', 'Nấm nhầy dạng tế bào đang tập hợp'],
        key: 2,
        end: 'Mi thấy từng mạn thuyền nhấp nhô riêng. Cả đoàn cùng rẽ vì các tay chèo phối hợp, chẳng chiếc nào phải tháo mạn.',
        why: 'Nhiều tế bào có thể phối hợp chuyển động trong một tập hợp. Khi màng riêng vẫn phân cách các phần bào tương, chuyển động đồng bộ chưa tạo nên một hợp bào.'
      },
      {
        label: 'Đèn trên một bè chung',
        ask: 'Nhiều nhân nằm trong một khối bào tương liên tục. Quá trình nào có thể giải thích cấu trúc này?',
        options: ['Phân nhân lặp lại mà bào tương không phân chia', 'Các amip áp sát và giữ nguyên màng riêng', 'Một nhân duy nhất chỉ tăng lượng DNA'],
        key: 0,
        end: 'Mi thấy người giữ đèn đi dọc từ đầu bè đến cuối bè mà không phải bước qua mạn nào. Lần này người gác bến đoán trúng.',
        why: 'Ở pha hợp bào, nhiều nhân cùng nằm trong một khối bào tương. Nếu phân nhân không đi kèm phân chia bào tương, số nhân có thể tăng trong khi khối vẫn liên tục.'
      }
    ],
    reverse: {
      ask: 'Trên ảnh mờ chỉ đếm được 18 nhân, không thấy màng giữa chúng. Dữ kiện nào phân biệt hai cách giải thích tốt nhất?',
      options: ['Đếm lại đúng 18 nhân', 'Xác định có màng sinh chất ngăn các vùng bào tương hay không', 'Biết toàn khối di chuyển cùng hướng'],
      key: 1,
      why: 'Cả hai dạng đều có thể cho hình ảnh nhiều nhân cùng di chuyển. Không nhìn thấy ranh giới trên ảnh mờ chưa chứng minh ranh giới ấy vắng mặt.'
    },
    limit: 'Hai kết cục mô tả hai kiểu tổ chức ở các nhóm nấm nhầy khác nhau. Đoàn thuyền không phải một bước bắt buộc trước khi thành bè.'
  },
  'nguoc': {
    code: 'vsv-ch-07', part: 5, anchor: 'vsv-hoi-tiep',
    topic: 'Ức chế ngược trong một nhánh sinh tổng hợp',
    title: 'Những chiếc ghim đi ngược dây chuyền',
    intro: 'Ở phố Men, cô Ê uốn dây S thành móc I để xưởng cuối dập thành ghim P. Bỗng máy đầu chạy chậm dù thợ vẫn đủ ca. Tí nhặt được một chiếc ghim thành phẩm ở ngay bên hông máy đầu.',
    turn: '“Lạ thật, ghim này lẽ ra ở cuối phố.” Tí nhìn kỹ chiếc lẫy bên hông, cách xa miệng nhận dây.',
    cast: [
      ['Máy của cô Ê', 'Enzyme E xúc tác bước đầu cam kết đi vào nhánh'],
      ['Dây S và móc I', 'Cơ chất S và chất trung gian I'],
      ['Ghim P', 'Sản phẩm cuối của nhánh'],
      ['Lẫy bên hông', 'Vị trí điều hòa trên E, khác vị trí xử lý cơ chất']
    ],
    forks: [
      {
        label: 'Ghim P tích lại',
        ask: 'Trong mô hình này, P gắn vào vị trí điều hòa và kìm E. Nếu số phân tử E giữ nguyên, dòng S vào nhánh có thể đổi ra sao?',
        options: ['Giữ nguyên vì lượng E không đổi', 'Giảm vì hoạt tính của E giảm', 'Tăng vì P trở thành cơ chất của E'],
        key: 1,
        end: 'Kho cuối đầy ghim, nhiều lẫy bị ghim giữ lại. Tí đếm đủ số máy như hôm qua, thế mà trên băng chuyền chỉ còn lác đác vài chiếc móc.',
        why: 'P có thể làm giảm hoạt tính xúc tác của E sẵn có. Tác động ngay đầu nhánh giúp giảm dòng vật chất đi tới sản phẩm đã dư, dù lượng enzyme chưa thay đổi.'
      },
      {
        label: 'Ghim P vơi đi',
        ask: 'P giảm, sự gắn có thể đảo ngược và S vẫn còn đủ. Điều gì cho phép dòng qua E hồi phục sớm?',
        options: ['Phải chờ tạo thêm E', 'I tự đổi hết về S', 'Ít E bị P kìm hơn'],
        key: 2,
        end: 'Người mua lấy ghim đi, những chiếc lẫy dần nhả. Dãy máy cũ lại đưa móc xuống phố trước khi có thêm một bác thợ nào đến.',
        why: 'Khi P giảm, tỉ lệ E bị ức chế có thể giảm theo. Đây là điều hòa hoạt tính của enzyme hiện có. Tăng tổng hợp enzyme là một cơ chế khác.'
      }
    ],
    reverse: {
      ask: 'Một biểu đồ chỉ cho thấy P tăng cùng lúc dòng qua E giảm. Đã chứng minh được P gắn trực tiếp vào E chưa?',
      options: ['Chưa, còn có thể do S giảm hoặc yếu tố khác thay đổi', 'Rồi, mọi tương quan ngược đều là gắn trực tiếp', 'Rồi, vì chỉ P mới làm E chậm'],
      key: 0,
      why: 'Hai đường biến thiên ngược chiều gợi giả thuyết phản hồi. Nếu S cùng giảm, dòng qua E cũng có thể chậm mà chưa cần giả định P gắn vào E.'
    },
    limit: 'Ghim cài lẫy gợi một cơ chế ức chế có thể đảo ngược. P không phải chạy ngược từng phản ứng để chạm được E.'
  },
  'men': {
    code: 'vsv-ch-07', part: 5,
    topic: 'Tái sinh NAD⁺ trong hô hấp và lên men rượu',
    title: 'Bến xe cần những chiếc xe trống',
    intro: 'Chị Hạnh làm việc ở bến Đường Phân. Đội xe chỉ có từng ấy chiếc, mà chiếc nào rời bến cũng chở đầy hàng. Đến lượt giao tiếp, bến trưởng lại đếm xe trống thay vì đếm hàng.',
    turn: 'Hạnh lần theo một xe vừa rời bến. Ai nhận chuyến hàng này để xe có thể quay lại?',
    cast: [
      ['Xe trống', 'NAD⁺ sẵn sàng nhận electron'],
      ['Xe chở hàng', 'NADH mang electron'],
      ['Bến Đường Phân', 'Đường phân cần có NAD⁺ để tiếp tục'],
      ['Nơi dỡ hàng', 'Tuyến chuyển electron giúp tái sinh NAD⁺']
    ],
    forks: [
      {
        label: 'Qua chuỗi hô hấp hiếu khí',
        ask: 'Theo nhánh hô hấp hiếu khí, electron được chuyển qua chuỗi vận chuyển. Chất nhận cuối là gì?',
        options: ['O₂', 'CO₂', 'Ethanol'],
        key: 0,
        end: 'Hạnh không thấy xe chạy thẳng đến đích. Hàng được chuyền qua nhiều trạm rồi tới bến Oxy. Trong lúc ấy, bến Đường Phân đã nhận lại xe trống.',
        why: 'Trong hô hấp hiếu khí, electron từ NADH được chuyển qua các chất mang đến O₂, tạo nước. Dòng electron còn góp phần hình thành gradient proton để tổng hợp ATP.'
      },
      {
        label: 'Qua nhánh tạo ethanol',
        ask: 'Ở nhánh lên men rượu, lúc nào NADH thực sự nhường electron để tái sinh NAD⁺?',
        options: ['Khi glucose vừa vào đường phân', 'Khi acetaldehyde được khử thành ethanol', 'Ngay lúc pyruvate nhả CO₂'],
        key: 1,
        end: 'Bóng khí bay lên nhưng xe vẫn còn đầy. Mãi tới lúc cô chủ quán An nhận hàng và treo biển Ethanol, chiếc xe trống mới quay đầu.',
        why: 'Tách CO₂ khỏi pyruvate tạo acetaldehyde. Chính acetaldehyde sau đó nhận electron từ NADH để thành ethanol. NAD⁺ được tái sinh ở bước sau.'
      }
    ],
    reverse: {
      ask: 'Chỉ biết NADH bị oxy hóa trở lại thành NAD⁺. Có xác định được nhánh nào vừa hoạt động không?',
      options: ['Chắc chắn là hô hấp hiếu khí', 'Chắc chắn là lên men rượu', 'Chưa, cần biết electron đi tới đâu'],
      key: 2,
      why: 'Cả hai nhánh đều có thể tái sinh NAD⁺. Đích nhận electron phân biệt chúng rõ hơn việc chỉ đếm NAD⁺.'
    },
    limit: 'Xe tượng trưng cho trạng thái của chất mang. Câu chuyện theo đường đi của electron, không ngụ ý mọi phân tử NADH tự đi qua màng trong ty thể.'
  },
  'dau-vet': {
    code: 'vsv-ch-12', part: 4,
    topic: 'Độ đồng nhất và độ phủ truy vấn',
    title: 'Vết nứt trên bức khảm trăm viên',
    intro: 'Ở ga cũ, Khuê nhặt được bản vẽ một bức khảm gồm 100 viên. Có hai mảnh tường được cho là của nhà ga ấy. Người giữ kho chỉ chịu mang ra một mảnh mỗi lần.',
    turn: 'Ông chìa hai phiếu so màu. Khuê lật mặt sau xem người ta đã so được bao nhiêu viên.',
    cast: [
      ['Bản vẽ 100 viên', 'Truy vấn dài 100 vị trí'],
      ['Vùng tường đối chiếu', 'Đoạn được căn chỉnh, giả định không có khoảng trống'],
      ['Các viên trùng màu', 'Các vị trí giống nhau trên đoạn căn chỉnh']
    ],
    forks: [
      {
        label: 'Mảnh ngắn khớp trọn',
        ask: 'Hai mươi vị trí được căn chỉnh và cả 20 đều giống. Độ đồng nhất và độ phủ truy vấn lần lượt là bao nhiêu?',
        options: ['20% và 100%', '100% và 100%', '100% và 20%'],
        key: 2,
        end: 'Viên nào trên mảnh tường cũng đúng màu. Khuê đặt nó lên bản vẽ rồi lấy bút khoanh phần còn trống. Bốn phần năm bức tranh vẫn chưa lên tiếng.',
        why: 'Độ đồng nhất lấy 20 vị trí giống chia cho 20 vị trí đã so. Độ phủ lấy 20 vị trí đã so chia cho toàn bộ 100 vị trí của truy vấn. Tám mươi vị trí còn lại chưa có dữ liệu đối chiếu.'
      },
      {
        label: 'Mảnh lớn lệch bốn viên',
        ask: 'Mảnh thứ hai cho 76 vị trí giống trong 80 vị trí đã so. Hai đại lượng theo cùng thứ tự là gì?',
        options: ['95% và 80%', '76% và 80%', '80% và 95%'],
        key: 0,
        end: 'Bốn viên sai màu làm ông giữ kho thở dài. Khuê lại vui vì lần này cô đọc được cả mép cửa sổ lẫn đường cong mái ga.',
        why: 'Độ đồng nhất bằng 76/80 = 95%. Độ phủ truy vấn bằng 80/100 = 80%. Chia 76 cho 100 sẽ trộn số vị trí giống với chiều dài toàn truy vấn.'
      }
    ],
    reverse: {
      ask: 'Hai hồ sơ đều ghi đồng nhất 100%, nhưng một hồ sơ chỉ phủ 20% truy vấn. Điều gì ngăn ta kết luận chắc chắn chúng cùng loài?',
      options: ['100% luôn là lỗi khi đoạn ngắn', 'Đoạn được so có thể giống ở nhiều loài, phần ngoài đoạn còn chưa biết', 'Độ phủ thấp chứng minh chúng khác loài'],
      key: 1,
      why: 'Độ đồng nhất chỉ nói về phần đã so. Khả năng phân biệt loài còn phụ thuộc chỉ dấu và dữ liệu tham chiếu. Thiếu độ phủ tự nó cũng chưa chứng minh hai loài khác nhau.'
    },
    limit: 'Các viên khảm được ghép theo từng cột không có khoảng trống. Hai tỉ lệ trong ví dụ không phải ngưỡng định danh loài.'
  },
  'khoi-luong': {
    code: 'vsv-tuan-13', part: 3,
    topic: 'Tỉ lệ và tổng lượng protein đơn bào',
    title: 'Tấm thảm nào dùng nhiều sợi vàng?',
    intro: 'Hội dệt phố Men treo hai tấm thảm cạnh nhau. Tấm nhỏ rực vàng, tấm lớn chỉ điểm vài dải óng. Bà thợ Cúc muốn biết tấm nào đã dùng nhiều sợi vàng hơn để ghi vào sổ.',
    turn: 'Cúc cất kính lúp rồi gọi cháu mang cân tới. “Phiếu màu cho bà tỉ lệ, còn bà phải trả tiền theo gam.”',
    cast: [
      ['Tổng khối lượng thảm', 'Khối lượng sinh khối khô'],
      ['Sợi vàng', 'Phần protein trong sinh khối'],
      ['Phiếu màu', 'Phần trăm protein tính trên khối lượng khô']
    ],
    forks: [
      {
        label: '20 g khô, protein 60%',
        ask: 'Trong 20 g sinh khối khô có 60% protein theo khối lượng. Lượng protein là bao nhiêu?',
        options: ['8 g', '12 g', '60 g'],
        key: 1,
        end: 'Tấm thảm nhỏ trông vàng rực, nhưng Cúc ghi đúng 12 g sợi vàng. Tám gam còn lại thuộc về những sợi màu khác.',
        why: 'Tổng lượng protein là 20 g × 0,60 = 12 g. Con số 60% mô tả phần protein trong mỗi đơn vị khối lượng khô.'
      },
      {
        label: '40 g khô, protein 40%',
        ask: 'Tấm lớn tượng trưng cho 40 g sinh khối khô có 40% protein. So với 12 g protein ở tấm nhỏ, kết quả ra sao?',
        options: ['Ít hơn 4 g', 'Bằng nhau vì hai tỉ lệ bù nhau', 'Nhiều hơn 4 g'],
        key: 2,
        end: 'Cúc viết 16 g vào sổ. Đứa cháu áp hai mảnh thảm lên nhau và nhận ra tấm nhạt màu lớn gấp đôi, đủ sức đảo ngược kết quả.',
        why: '40 g × 0,40 = 16 g, hơn mẫu nhỏ 4 g. Tỉ lệ giảm nhưng khối lượng khô tăng nhiều hơn, nên tổng lượng protein vẫn tăng.'
      }
    ],
    reverse: {
      ask: 'Một nhãn chỉ ghi 40% protein trên chất khô và khối lượng ướt 40 g. Còn thiếu gì để tính số gam protein?',
      options: ['Khối lượng khô hoặc tỉ lệ nước của mẫu', 'Màu của sinh khối', 'Không thiếu, kết quả luôn là 16 g'],
      key: 0,
      why: 'Tỉ lệ 40% có mẫu số là khối lượng khô. Dùng thẳng khối lượng ướt làm mẫu số sẽ tính cả nước vào phần chất khô.'
    },
    limit: 'Sợi vàng giúp nhớ cách đổi tỉ lệ sang khối lượng. Số gam protein không cho biết đầy đủ chất lượng dinh dưỡng hay lượng cơ thể hấp thu.'
  },
  'hieu-suat': {
    code: 'vsv-tuan-14', part: 4,
    topic: 'Nồng độ, tổng lượng và hiệu suất',
    title: 'Bản tin bị cắt mất hai chữ',
    intro: 'Đài phát thanh đảo Bèo Hoa Dâu vừa đưa tin “Hồ sơ A có nhiều ethanol hơn” thì biên tập viên Vy kéo cần tắt tiếng. Tờ giấy gốc còn hai chữ “mỗi lít” nằm khuất dưới mép gấp.',
    turn: 'Vy chia trang giấy làm hai cột. Một cột dành cho nồng độ, cột kia dành cho số gam trong toàn bộ thể tích ở cùng thời điểm.',
    cast: [
      ['Con số mỗi lít', 'Nồng độ khối lượng, đơn vị g/L'],
      ['Số lít ghi trên phiếu', 'Thể tích ứng với nồng độ ấy'],
      ['Cột số gam', 'Khối lượng hiện có tại mốc đang xét'],
      ['Dòng còn bỏ trống', 'Hiệu suất tính theo lượng đường đã tiêu thụ']
    ],
    forks: [
      {
        label: 'Phiếu A · 8 g/L trong 2 L',
        ask: 'Từ hai số cuối kỳ trên phiếu A, phát biểu nào có đủ căn cứ?',
        options: ['Hiệu suất bằng 8 g/g', 'Đã tạo ròng đúng 16 g', 'Tại mốc ấy có 16 g ethanol'],
        key: 2,
        end: 'Vy đọc lại bản tin và chèn thêm cụm “tại thời điểm ghi nhận”. Cô để trống dòng lượng tăng thêm vì tờ phiếu đầu kỳ đã thất lạc.',
        why: 'Khối lượng tại mốc này là 8 g/L × 2 L = 16 g. Để biết mức tăng ròng trong phép so hai mốc, còn cần khối lượng ban đầu và cùng phạm vi hạch toán.'
      },
      {
        label: 'Phiếu B · 6 g/L trong 4 L',
        ask: 'Phiếu A ghi 16 g ở cuối kỳ. B có nồng độ thấp hơn A nhưng thể tích là 4 L. Cuối kỳ, B có bao nhiêu gam?',
        options: ['24 g, hơn A 8 g', '12 g, kém A 4 g', '6 g, kém A 10 g'],
        key: 0,
        end: 'Vy mở lại micro. “Mỗi lít thì A nhiều hơn. Cộng cả số lít ghi trên phiếu thì B nhiều hơn.” Lần này cô giữ phẳng cả tờ giấy.',
        why: '6 g/L × 4 L = 24 g. Một hồ sơ có thể có nồng độ thấp hơn nhưng tổng khối lượng lớn hơn. Thứ hạng còn tùy đại lượng được hỏi.'
      }
    ],
    reverse: {
      ask: 'Muốn so hiệu suất ethanol trên đường đã tiêu thụ giữa hai hồ sơ, cặp số nào cần có cho từng hồ sơ?',
      options: ['Nồng độ cuối và thể tích cuối', 'Khối lượng ethanol tăng ròng và khối lượng đường đã dùng', 'Khối lượng ethanol cuối và lượng đường ban đầu'],
      key: 1,
      why: 'Hiệu suất đang hỏi có tử số là lượng ethanol tạo ròng và mẫu số là lượng đường thực sự tiêu thụ. Lượng đường ban đầu có thể còn dư, còn khối lượng ethanol cuối có thể bao gồm phần đã có từ trước.'
    },
    limit: 'Số liệu giả định để đọc đơn vị và phạm vi của kết luận. So tổng lượng ở một mốc không cho phép suy ra tốc độ hay hiệu suất.'
  }
});
