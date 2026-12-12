/* Câu chuyện phân nhánh cho Sinh học phân tử và Di truyền. */
window.NgaRe=window.NgaRe||{};
Object.assign(window.NgaRe,{
  "noi": {
    "code": "shpt-ch-03",
    "part": 5,
    "topic": "Cắt nối thay thế",
    "title": "Cảnh quay biến mất ở rạp Sao Mai",
    "intro": "Chiếu thử xong, cả rạp hỏi Lam vì sao cô dâu vừa rời nhà đã đứng bên kia sông. Lam chạy lên phòng máy. Cuộn phim gốc vẫn còn nguyên cảnh qua đò.",
    "turn": "Ba cảnh dài 90, 120 và 60 khung hình. Lam giơ hai bản dựng lên trước bóng đèn để tìm vết nối.",
    "cast": [
      [
        "Cuộn gốc",
        "Tiền mRNA có ba exon và các intron xen giữa"
      ],
      [
        "Ba cảnh phim",
        "Ba exon dài lần lượt 90, 120 và 60 nt"
      ],
      [
        "Lam và bàn dựng",
        "Spliceosome thực hiện cắt nối RNA"
      ],
      [
        "Vết ghép trên phim",
        "Mối nối giữa hai exon ở RNA trưởng thành"
      ]
    ],
    "forks": [
      {
        "label": "Giữ cảnh qua đò",
        "ask": "Bỏ các đoạn đệm giữa cảnh và giữ cả ba exon. Bản dựng có đặc điểm nào?",
        "options": [
          "270 nt, có mối nối 1–3",
          "270 nt, có hai mối nối 1–2 và 2–3",
          "150 nt, có mối nối 2–3"
        ],
        "key": 1,
        "end": "Tối ấy, khán giả thấy chiếc đò cập bến. Lam đếm đủ 270 khung và chỉ vào hai vết ghép hai bên cảnh qua sông.",
        "why": "Cắt bỏ intron vẫn có thể giữ trọn ba exon. Phần RNA đang xét dài 90 + 120 + 60 = 270 nt. Exon 2 nằm giữa nên exon 1 và exon 3 chưa tiếp giáp."
      },
      {
        "label": "Bỏ cảnh qua đò",
        "ask": "Nếu nối thẳng exon 1 với exon 3, có thể kết luận ngay điều gì?",
        "options": [
          "DNA mất đoạn dài 120 cặp base",
          "Protein chắc chắn ngắn hơn 40 amino acid",
          "RNA còn 150 nt và có mối nối 1–3"
        ],
        "key": 2,
        "end": "Dưới ánh đèn, Lam thấy ngay sau bậc thềm là bến bên kia. Cô tìm lại 120 khung hình trên cuộn gốc và cất kéo đi.",
        "why": "Mối nối 1–3 cho biết exon 2 đã bị bỏ qua ở bản RNA này. Chênh lệch 120 nt chỉ đổi thành 40 amino acid nếu cả đoạn thuộc vùng mã hóa, khung đọc được giữ và không phát sinh điểm dừng sớm."
      }
    ],
    "reverse": {
      "ask": "Cùng một mô có cả mối nối 1–2 và 1–3, tổng mRNA giữ nguyên nhưng tỷ lệ hai mối nối đổi. Nhận định nào đứng vững?",
      "options": [
        "Tỷ lệ các dạng RNA trưởng thành đã đổi",
        "Tốc độ phiên mã chắc chắn tăng",
        "Bộ gen đã mất exon 2 ở mọi tế bào"
      ],
      "key": 0,
      "why": "Số lượng tổng có thể đứng yên khi hai dạng RNA biến động ngược chiều. Riêng số mối nối chưa tách được thay đổi khi cắt nối với thay đổi độ bền từng dạng."
    },
    "limit": "Ví dụ chỉ cộng phần exon, bỏ qua mũ và đuôi poly(A). Một cảnh được giữ trên RNA vẫn có thể thuộc vùng không dịch mã."
  },
  "histone": {
    "code": "shpt-ch-04",
    "part": 3,
    "topic": "Acetyl hóa histone và độ tiếp cận DNA",
    "title": "Tấm bản đồ dưới cuộn lụa",
    "intro": "Đêm rước đèn, Liên đến kho tìm lối ra bến nước. Người giữ kho thề rằng tên bến chưa từng bị xóa. Vậy mà lúc thì Liên thấy nó ngay, lúc phải lần từng nếp lụa.",
    "turn": "Bà thủ kho chỉ những chiếc kẹp nhỏ trên đuôi trục cuốn. “Cháu thử để ý xem bản đồ nằm thoáng đến đâu.”",
    "cast": [
      [
        "Bản đồ trên lụa",
        "Đoạn DNA có vùng điều hòa cần tiếp cận"
      ],
      [
        "Trục cuốn",
        "Lõi histone của nucleosome"
      ],
      [
        "Kẹp trên đuôi trục",
        "Nhóm acetyl ở các vị trí histone đang xét"
      ],
      [
        "Liên dò tên bến",
        "Protein điều hòa tiếp xúc với vùng DNA đích"
      ]
    ],
    "forks": [
      {
        "label": "Tăng acetyl hóa",
        "ask": "Ở vùng đang xét, acetyl hóa histone thường đi cùng thay đổi nào?",
        "options": [
          "Protein điều hòa dễ tiếp cận DNA hơn",
          "Trình tự DNA được viết lại",
          "Mọi gen lân cận đều phiên mã tối đa"
        ],
        "key": 0,
        "end": "Những nếp lụa giãn ra. Liên đọc được tên bến, song người chép lộ trình còn chưa tới ca trực.",
        "why": "Acetyl hóa lysine có thể làm yếu tương tác giữa histone và DNA, đồng thời tạo chỗ nhận diện cho một số protein. Vùng DNA dễ tiếp cận hơn vẫn cần các yếu tố phù hợp để khởi đầu phiên mã."
      },
      {
        "label": "Giảm acetyl hóa",
        "ask": "Nếu các dấu trên bị gỡ và các yếu tố khác tương đương, điều gì có thể xảy ra?",
        "options": [
          "Tất cả histone rời DNA",
          "Tên bến mất hẳn vì DNA bị cắt",
          "DNA đóng gói chặt hơn, vị trí đích khó tiếp cận hơn"
        ],
        "key": 2,
        "end": "Liên luồn tay dưới hai nếp lụa ép sát. Khi hé được mép cuộn, cô vẫn thấy nét mực cũ ghi tên bến.",
        "why": "Khử acetyl ở các vị trí này có thể thuận lợi cho sự đóng gói chặt hơn. Trình tự DNA vẫn được giữ. Chỉ dựa vào dấu histone thì chưa biết phiên mã còn bao nhiêu."
      }
    ],
    "reverse": {
      "ask": "Bản đồ đã trải ra nhưng chưa thấy lộ trình mới. Dữ kiện nào trực tiếp nhất để biết gen đang được phiên mã?",
      "options": [
        "Số nucleosome trong toàn nhân",
        "Lượng RNA mới được tạo từ chính gen ấy trong một khoảng thời gian",
        "Tổng protein đã tích lũy trong tế bào"
      ],
      "key": 1,
      "why": "RNA mới sinh gắn trực tiếp với hoạt động phiên mã trong khoảng xét. Protein có thể còn từ trước, còn mức đóng gói toàn nhân không mô tả riêng một gen."
    },
    "limit": "Không có mã “kẹp là bật” cho mọi dấu histone. Với methyl hóa histone, vị trí amino acid và số nhóm methyl đều quan trọng."
  },
  "mirna": {
    "code": "shpt-ch-04",
    "part": 4,
    "topic": "miRNA và điều hòa sau phiên mã",
    "title": "Mẩu giấy nhỏ làm chậm cả phố bánh",
    "intro": "Lan giữ sổ ở phố bánh. Mỗi sáng, nhà in vẫn giao đủ công thức nhưng hôm nay bánh mới ra lò chỉ lác đác. Trên vài tờ có một mảnh giấy bé xíu khớp đúng hàng chữ cuối.",
    "turn": "Lan lần theo cô giao giấy tên Mi. Mi chỉ tìm đúng tờ, còn đội đi cùng mới quyết định chuyện xảy ra sau đó.",
    "cast": [
      [
        "Mảnh giấy của Mi",
        "miRNA dẫn đường bằng bắt cặp bổ sung"
      ],
      [
        "Đội đi cùng Mi",
        "Phức hợp protein chứa miRNA tác động lên RNA đích"
      ],
      [
        "Các tờ công thức",
        "mRNA trưởng thành"
      ],
      [
        "Bánh mới ra lò",
        "Protein mới tổng hợp trong khoảng khảo sát"
      ]
    ],
    "forks": [
      {
        "label": "Khó đọc công thức",
        "ask": "Trong lúc số mRNA đích còn ổn định, phức hợp làm giảm dịch mã. Đại lượng nào giảm trước trong mô hình?",
        "options": [
          "Số bản DNA của gen",
          "Lượng protein mới tạo trên mỗi mRNA đích",
          "Lượng tiền mRNA bắt buộc giảm về 0"
        ],
        "key": 1,
        "end": "Lan đếm lại, chồng công thức vẫn đủ. Nhưng mỗi thợ đọc được ít lượt hơn nên khay bánh mới thưa hẳn.",
        "why": "Khi số bản mRNA chưa đổi mà mỗi bản được dịch ít hơn, tốc độ tạo protein giảm. Protein cũ có thể tồn tại lâu nên tổng lượng protein chưa chắc giảm ngay."
      },
      {
        "label": "Công thức kém bền",
        "ask": "Nhà in vẫn giao đều. Nếu mRNA đích bị phân hủy nhanh hơn, kết quả nào hợp lý sau một thời gian?",
        "options": [
          "Số bản mRNA trưởng thành giảm dù lượng tạo mới vẫn giữ nguyên",
          "Phiên mã buộc phải ngừng trước",
          "Càng mất nhiều mRNA, số bản còn lại càng tăng"
        ],
        "key": 0,
        "end": "Lan bắt gặp những mẩu giấy vụn ở cuối quầy. Nhà in chẳng trễ chuyến nào, chỉ có từng tờ công thức phải rời bếp sớm hơn.",
        "why": "Với cùng tốc độ tạo mRNA trưởng thành, tốc độ mất tăng làm số bản giảm tới một mức cân bằng thấp hơn. Ít khuôn hơn cũng có thể khiến lượng protein mới giảm."
      }
    ],
    "reverse": {
      "ask": "Chỉ biết lượng protein mới giảm một nửa. Có thể xác định ngay miRNA đã làm mRNA kém bền không?",
      "options": [
        "Có, vì mỗi protein bị thiếu ứng với một mRNA bị mất",
        "Có, vì miRNA chỉ phân hủy RNA đích",
        "Chưa, cần phân biệt số khuôn còn lại và hiệu suất dịch trên mỗi khuôn"
      ],
      "key": 2,
      "why": "Một nửa số khuôn với hiệu suất cũ hoặc số khuôn cũ với nửa hiệu suất đều có thể cho cùng lượng protein mới. Cả hai tác động cũng có thể cùng xuất hiện."
    },
    "limit": "Hai kết cục tách riêng hai tác động để dễ suy luận. miRNA có thể vừa làm giảm dịch mã vừa làm RNA đích kém bền."
  },
  "trp": {
    "code": "shpt-ch-03",
    "part": 3,
    "topic": "Operon trp và chất đồng ức chế",
    "title": "Người gác xưởng cần một chiếc nhẫn",
    "intro": "Cuối phố Đường, Trí nhận việc gác xưởng đúc nhẫn. Khi kho trống trơn, anh cố ghì cánh cổng đến đỏ tay mà cổng vẫn trượt mở. Đến hôm đầy kho, một chiếc nhẫn lại giúp anh giữ được cổng.",
    "turn": "An bên xưởng lactose chạy sang hỏi “Bên em có thẻ thì bác gác cổng buông tay. Sao ở đây lại ngược vậy?”",
    "cast": [
      [
        "Nhẫn của xưởng",
        "Tryptophan, sản phẩm của tuyến sinh tổng hợp"
      ],
      [
        "Trí",
        "TrpR, protein ức chế của operon trp"
      ],
      [
        "Chốt cổng",
        "Operator, vùng DNA mà TrpR nhận diện"
      ],
      [
        "Phiếu sản xuất mới",
        "Bản RNA mã hóa các enzyme tổng hợp tryptophan"
      ]
    ],
    "forks": [
      {
        "label": "Tryptophan dồi dào",
        "ask": "Dư sản phẩm sẽ tác động thế nào đến khởi đầu phiên mã trong mô hình trp?",
        "options": [
          "Tryptophan trực tiếp chiếm operator thay TrpR",
          "TrpR rời operator như LacI khi có allolactose",
          "TrpR gắn tryptophan dễ giữ operator hơn, nên ít lượt phiên mã khởi đầu"
        ],
        "key": 2,
        "end": "Trí xỏ nhẫn, chốt cổng vừa khít tay. Phiếu mới thưa dần. Bên trong, thợ vẫn làm nốt những đơn đã nhận.",
        "why": "Tryptophan là chất đồng ức chế. Khi gắn vào TrpR, nó giúp protein này bám operator và hạn chế khởi đầu phiên mã. Các enzyme đã có vẫn có thể tồn tại."
      },
      {
        "label": "Tryptophan khan hiếm",
        "ask": "Trí vẫn đứng đó, nhưng không có đủ nhẫn. Điều gì thay đổi ở operator?",
        "options": [
          "TrpR khó bám, sự ức chế giảm",
          "TrpR gắn chặt hơn vì xưởng cần tiết kiệm",
          "RNA polymerase phải gắn tryptophan mới đọc được DNA"
        ],
        "key": 0,
        "end": "Trí giữ nguyên ca trực, chỉ tháo chiếc nhẫn cuối cùng. Cổng trượt ra, cô thủ kho lại nhận được những phiếu đặt hàng.",
        "why": "Thiếu chất đồng ức chế làm giảm tỷ lệ TrpR ở dạng bám operator hiệu quả. Phiên mã các gen tổng hợp tryptophan dễ khởi đầu hơn. Khi sản phẩm tích lại, tín hiệu ức chế có thể trở về."
      }
    ],
    "reverse": {
      "ask": "Một phân tử nhỏ gắn vào protein ức chế, sau đó protein rời operator. Cặp nào khớp với dấu hiệu ấy?",
      "options": [
        "Tryptophan và TrpR",
        "Allolactose và LacI",
        "cAMP và CAP"
      ],
      "key": 1,
      "why": "Allolactose làm giảm khả năng bám operator của LacI. Tryptophan lại hỗ trợ TrpR bám DNA. CAP là protein hoạt hóa trong ví dụ lac."
    },
    "limit": "Chuyện chỉ xét tầng khởi đầu phiên mã. Số phiếu mới giảm chưa cho biết lượng enzyme cũ mất nhanh đến đâu."
  },
  "luan-chuyen": {
    "code": "shpt-ch-06",
    "part": 4,
    "topic": "Điều hòa tổng hợp và phân giải protein",
    "title": "Một trăm chiếc đèn không chịu già",
    "intro": "Trước lễ hội, Phương viết tên mình dưới đáy cả 100 chiếc đèn trên cầu. Đúng một tháng sau, ảnh chụp cầu vẫn có 100 đốm sáng. Có người bảo đội thay đèn đã nghỉ suốt tháng ấy.",
    "turn": "Phương trượt xuống gầm cầu, rọi đèn pin lên từng chữ ký. “Thử đếm xem còn bao nhiêu chiếc của tháng trước.”",
    "cast": [
      [
        "Đèn có chữ ký",
        "Protein hiện diện lúc đầu"
      ],
      [
        "Đèn mới treo",
        "Protein được tổng hợp trong kỳ"
      ],
      [
        "Đèn cũ dỡ xuống",
        "Protein ban đầu bị phân giải"
      ],
      [
        "Cả dãy đèn",
        "Tổng lượng protein tại thời điểm quan sát"
      ]
    ],
    "forks": [
      {
        "label": "Thay 10 chiếc",
        "ask": "Nếu dỡ 10 đèn cũ và treo 10 đèn mới, cuối tháng có bao nhiêu chiếc còn chữ ký?",
        "options": [
          "90 chiếc trong tổng số 100",
          "100 chiếc trong tổng số 110",
          "10 chiếc trong tổng số 100"
        ],
        "key": 0,
        "end": "Phương nhận ra 90 nét chữ quen. Mười đáy đèn còn thơm mùi sơn là bằng chứng đã có người làm việc trên cầu.",
        "why": "Tổng cuối kỳ bằng 100 + 10 − 10 = 100. Phần có từ đầu chỉ còn 100 − 10 = 90. Cân bằng tổng lượng vẫn cho phép có cả tổng hợp lẫn phân giải."
      },
      {
        "label": "Thay 60 chiếc",
        "ask": "Nếu 60 đèn cũ được thay trong cùng một tháng, kết luận nào đúng khi so với lượt thay 10 chiếc?",
        "options": [
          "Cầu phải sáng hơn sáu lần",
          "Tổng số đèn giảm còn 40",
          "Cả tốc độ tạo và mất trung bình đều gấp sáu lần, tổng số vẫn là 100"
        ],
        "key": 2,
        "end": "Càng đi xa, Phương càng ít thấy chữ mình. Chỉ 40 chiếc đèn cũ còn trên cầu. Đội thay đèn đã làm việc nhiều gấp sáu lần mà bức ảnh chẳng để lộ điều gì.",
        "why": "Trong cùng khoảng thời gian, tổng hợp và phân giải đều tăng từ 10 lên 60 đơn vị. Hiệu hai lượng vẫn bằng 0. Tốc độ luân chuyển cao có thể đi cùng tổng lượng ổn định."
      }
    ],
    "reverse": {
      "ask": "Tổng protein giữ nguyên và tín hiệu mTORC1 tăng. Có đủ dữ kiện để chọn giữa hai đội thay đèn không?",
      "options": [
        "Có, tín hiệu tăng đồng nghĩa đúng 60 chiếc được thay",
        "Chưa, cần biết lượng protein mới tạo hoặc lượng đã mất trong kỳ",
        "Có, tổng không đổi thì cả hai đội đều nghỉ"
      ],
      "key": 1,
      "why": "mTORC1 tham gia điều hòa tổng hợp và tự thực, nhưng tín hiệu này chưa cho biết riêng một protein được tạo bao nhiêu. Tổng ổn định trong hệ kín chỉ cho biết lượng tạo bù lượng mất."
    },
    "limit": "Trong câu chuyện, chỉ đèn cũ bị dỡ và cầu không nhận đèn từ nơi khác. Protein mới cũng có thể bị phân giải hoặc chuyển sang khoang khác."
  },
  "tham": {
    "code": "shpt-ch-08",
    "part": 1,
    "topic": "Độ thấm và độ biểu hiện",
    "title": "Mười bông hoa thêu cùng một mẫu",
    "intro": "Câu lạc bộ của Hạnh nhận mười áo, mỗi áo thêu một bông hoa bằng chỉ phát sáng. Trong ảnh chụp sân khấu, có bông sáng rực, bông chỉ le lói. Hạnh muốn biết người thợ đã bỏ quên mấy chiếc.",
    "turn": "Bác thợ đưa Hạnh một quy ước. “Thấy dù chỉ một nét sáng cũng tính là có. Rồi cháu hãy chấm độ sáng.”",
    "cast": [
      [
        "Mười chiếc áo cùng mẫu",
        "Mười cây đã biết cùng mang kiểu gen G"
      ],
      [
        "Hoa thêu hiện ít nhất một nét sáng",
        "Cây có hoa mang sắc tố, dù chỉ rất nhạt"
      ],
      [
        "Đếm số áo hiện nét",
        "Đếm số cây có màu hoa để tính độ thấm"
      ],
      [
        "Chấm sáng mạnh hay yếu",
        "Mức độ đậm nhạt của màu hoa ở những cây có biểu hiện"
      ]
    ],
    "forks": [
      {
        "label": "Chỉ bốn áo hiện nét",
        "ask": "Bốn trong mười cá thể mang G có biểu hiện. Có thể tính ngay đại lượng nào?",
        "options": [
          "Độ biểu hiện của mỗi cá thể bằng 40%",
          "Độ thấm quan sát bằng 40%",
          "Tần suất kiểu gen G bằng 40%"
        ],
        "key": 1,
        "end": "Hạnh đánh bốn dấu vào cột “có”. Đến cột “sáng đến đâu”, cô dừng bút. Bốn dấu ấy chẳng kể gì về độ sáng từng chiếc.",
        "why": "Độ thấm dùng cả nhóm mang G làm mẫu số, nên 4/10 = 40%. Để mô tả độ biểu hiện cần thêm dữ liệu mức độ ở bốn cá thể có kiểu hình."
      },
      {
        "label": "Cả mười áo đều sáng",
        "ask": "Cả mười đều có nét sáng, nhưng mức độ khác nhau. Mô tả nào phù hợp?",
        "options": [
          "Độ thấm 100%, độ biểu hiện thay đổi",
          "Độ thấm giảm vì có áo sáng yếu",
          "Độ thấm và độ biểu hiện đều đồng nhất"
        ],
        "key": 0,
        "end": "Hạnh tắt bớt đèn sân khấu. Ngay cả chiếc áo nhạt nhất cũng hiện một nét. Cả mười cùng được đánh dấu “có”, còn thang sáng thì trải dài.",
        "why": "Với cùng tiêu chí, 10/10 cá thể đạt ngưỡng. Độ thấm quan sát là 100%. Khác biệt về cường độ thuộc độ biểu hiện."
      }
    ],
    "reverse": {
      "ask": "Người chấm đổi tiêu chí, chỉ tính áo sáng mạnh. Sáu chiếc đạt ngưỡng mới. Từ 100% xuống 60% có chứng minh kiểu gen đã đổi?",
      "options": [
        "Có, bốn cá thể đã mất G",
        "Có, vì độ biểu hiện và kiểu gen là một",
        "Chưa, riêng việc thay ngưỡng cũng đủ đổi tỷ lệ quan sát"
      ],
      "key": 2,
      "why": "Mười người vẫn mặc những chiếc áo cũ. Ngưỡng mới thay đổi cách xếp kiểu hình. Muốn so hai tỷ lệ phải dùng cùng tiêu chí và cùng nhóm đối tượng thích hợp."
    },
    "limit": "Nét sáng trên áo gợi màu hoa trong hình. Độ thấm phụ thuộc tiêu chí, nhóm cá thể và điều kiện xét. Mười cây chưa đại diện cho mọi quần thể."
  },
  "bat-hoat-x": {
    "code": "shpt-ch-09",
    "part": 4,
    "topic": "Bất hoạt X và biểu hiện khảm",
    "title": "Hai con dấu trong mỗi xưởng gốm",
    "intro": "Mỗi xưởng gốm ở ngõ Mây đều giữ hai con dấu gia truyền, số 1 và số 2. Mỗi xưởng chỉ dùng một dấu, các chi nhánh mở về sau tiếp tục dùng đúng dấu của xưởng mẹ.",
    "turn": "Vy thấy cả một dãy phố chỉ in dấu số 1. “Có ai đã lấy trộm những con dấu số 2?”",
    "cast": [
      [
        "Hai con dấu",
        "Hai allele phân biệt được ở cùng một locus trên X₁ và X₂"
      ],
      [
        "Con dấu đang dùng",
        "Bản sao trên nhiễm sắc thể X hoạt động tại locus đang xét"
      ],
      [
        "Các chi nhánh",
        "Dòng tế bào duy trì lựa chọn X hoạt động qua nguyên phân"
      ],
      [
        "Mười xưởng",
        "Mười tế bào XX dị hợp trong vùng mô khảo sát"
      ]
    ],
    "forks": [
      {
        "label": "Hai nhóm chia đều",
        "ask": "Năm xưởng dùng dấu 1, năm xưởng dùng dấu 2. DNA của một tế bào thuộc nhóm thứ nhất có gì?",
        "options": [
          "Chỉ có allele trên X₁",
          "Mỗi allele chỉ còn nửa bản",
          "Vẫn có cả hai allele, dù chỉ một bản được biểu hiện tại locus này"
        ],
        "key": 2,
        "end": "Vy mở tủ một xưởng in dấu 1. Dấu 2 còn nguyên dưới lớp vải nhung. Cô đi thêm năm nhà mới thấy họa tiết của nó trên bình gốm.",
        "why": "Bất hoạt X thay đổi bản sao được biểu hiện tại locus chịu bất hoạt. Mỗi tế bào XX dị hợp vẫn giữ cả hai allele trong DNA. Các dòng tế bào tạo nên những mảng biểu hiện khác nhau."
      },
      {
        "label": "Nhóm thứ nhất lấn át",
        "ask": "Tám tế bào dùng X₁, hai tế bào dùng X₂. Mỗi tế bào vẫn có đủ hai X. Trong tổng số bản DNA tại locus này, allele trên X₁ chiếm tỷ lệ nào?",
        "options": [
          "8/10 = 80%",
          "10/20 = 50%",
          "8/20 = 40%"
        ],
        "key": 1,
        "end": "Tám xưởng cùng in một kiểu, nhưng kiểm kê cả ngõ vẫn đủ mười dấu số 1 và mười dấu số 2. Vy trả chìa khóa tủ cho bà chủ xưởng.",
        "why": "Tỷ lệ 8/10 dùng tế bào làm mẫu số. Tần suất allele trong DNA dùng 20 bản sao của locus. Vì mỗi tế bào có một X₁, tổng cộng có 10 bản thuộc X₁."
      }
    ],
    "reverse": {
      "ask": "Mẫu mô có đúng 80% RNA của locus bắt nguồn từ X₁. Điều kiện nào còn cần để suy ra 80% tế bào dùng X₁?",
      "options": [
        "Mỗi tế bào chỉ biểu hiện một bản và tạo cùng lượng RNA của locus ấy",
        "Chỉ cần các tế bào có chung kiểu gen XX",
        "Chỉ cần mỗi tế bào có một thể Barr"
      ],
      "key": 0,
      "why": "Tỷ lệ RNA còn phụ thuộc lượng RNA mỗi tế bào đóng góp. Một nhóm ít tế bào nhưng tạo nhiều RNA có thể chiếm phần lớn tín hiệu. Đếm thể Barr cũng chưa cho biết X nào đang hoạt động."
    },
    "limit": "Mô hình xét một locus chịu bất hoạt X. Một số gen có thể thoát bất hoạt. Tỷ lệ biểu hiện ở vùng mô không cho biết xác suất truyền allele cho con."
  },
  "can-tro": {
    "code": "shpt-ch-10",
    "part": 4,
    "topic": "Trao đổi kép và hệ số cản trở",
    "title": "Vé đổi màu ở hai bến phà",
    "intro": "Nhi nhặt đủ 1.000 vé qua hai bến phà. Mười phần trăm vé có dấu đổi tuyến ở bến đầu, hai mươi phần trăm có dấu ở bến sau. Vé mang cả hai dấu được đổi một chiếc còi.",
    "turn": "Nhi đặt sẵn 20 chiếc còi trên quầy. Bác lái phà hỏi “Cháu vừa đếm vé hai dấu, hay mới tính xem đáng lẽ có bao nhiêu?”",
    "cast": [
      [
        "Một nghìn vé",
        "Tổng số sản phẩm được phân loại trong bài toán bản đồ ba điểm"
      ],
      [
        "Dấu ở mỗi bến",
        "Tái tổ hợp ở khoảng thứ nhất hoặc thứ hai"
      ],
      [
        "Vé hai dấu",
        "Lớp tái tổ hợp kép quan sát được (DCO)"
      ],
      [
        "Số còi đặt sẵn",
        "Số DCO kỳ vọng theo giả thiết độc lập"
      ]
    ],
    "forks": [
      {
        "label": "Có 12 vé hai dấu",
        "ask": "Kỳ vọng 20, quan sát 12. Hệ số trùng hợp C và mức cản trở I bằng bao nhiêu?",
        "options": [
          "C = 0,60 và I = 0,40",
          "C = 0,40 và I = 0,60",
          "C = 1,67 và I = −0,67"
        ],
        "key": 0,
        "end": "Sau chuyến phà cuối, tám chiếc còi còn trên quầy. Nhi cất chúng vào hộp, ghi lên nắp “Thiếu tám trên hai mươi dự kiến”.",
        "why": "Nếu hai khoảng độc lập, số DCO kỳ vọng là 1.000 × 0,10 × 0,20 = 20. Hệ số trùng hợp C = 12/20 = 0,60. Mức cản trở I = 1 − C = 0,40. Số DCO quan sát thấp hơn kỳ vọng 40%."
      },
      {
        "label": "Có 20 vé hai dấu",
        "ask": "Phát vừa hết 20 chiếc còi. Điều nào mô tả đúng bộ số liệu?",
        "options": [
          "I = 1, mọi trao đổi kép đều bị ngăn",
          "I = 0, không có vé hai dấu",
          "I = 0, số trao đổi kép quan sát bằng kỳ vọng"
        ],
        "key": 2,
        "end": "Còi cuối cùng tới tay khách cuối cùng. Bác lái phà cười “Khớp một ngày chưa đủ biết hai bến sẽ luôn vận hành độc lập đâu cháu.”",
        "why": "C = 20/20 = 1 và I = 1 − 1 = 0. Mẫu này có đúng 20 DCO. Giá trị bằng 0 mô tả độ lệch so với kỳ vọng trong mẫu, chưa chứng minh quy luật chung."
      }
    ],
    "reverse": {
      "ask": "Một sổ khác ghi I = −0,25 với cùng kỳ vọng 20. Nhi phải chuẩn bị bao nhiêu còi nếu phát đúng số DCO quan sát?",
      "options": [
        "15 chiếc",
        "25 chiếc",
        "5 chiếc"
      ],
      "key": 1,
      "why": "C = 1 − I = 1,25 nên số quan sát bằng 1,25 × 20 = 25. Cản trở âm tương ứng với số quan sát cao hơn kỳ vọng. Phát 15 chiếc sẽ ứng với I dương 0,25."
    },
    "limit": "Vé chỉ ghi tổ hợp allele quan sát được. Mức cản trở ước tính còn phụ thuộc cỡ mẫu và các giả thiết của bài toán."
  }
});
