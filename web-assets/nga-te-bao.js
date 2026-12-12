window.NgaRe=window.NgaRe||{};
Object.assign(window.NgaRe,{
  "plc": {
    "code": "vn09",
    "part": 7,
    "topic": "Gq · PLC, IP₃ và DAG",
    "title": "Lá cờ đã lên, sao kênh vẫn cạn?",
    "intro": "Đêm hội thả thuyền giấy ở Bến Sông, cô Lan tách đôi tấm lệnh. Đạt giữ nửa có móc, treo làm cờ trên thành. Ba mang nửa còn lại tới cửa hồ, nơi lũ trẻ đang chờ nước đẩy thuyền đi.",
    "turn": "Ba giơ lệnh lên. Liệu chỉ nhìn cờ của Đạt có biết thuyền đã trôi?",
    "cast": [
      [
        "Lan tách lệnh",
        "PLC được Gαq hoạt hóa, cắt PIP₂."
      ],
      [
        "Cờ của Đạt",
        "DAG giữ đuôi lipid nên ở lại màng."
      ],
      [
        "Lệnh trong tay Ba",
        "IP₃ tan trong bào tương, tới thụ thể IP₃ trên lưới nội chất."
      ],
      [
        "Cửa hồ và nước",
        "Thụ thể IP₃ là kênh cho Ca²⁺ từ kho nội bào đi ra."
      ]
    ],
    "forks": [
      {
        "label": "Kênh IP₃ mở",
        "ask": "Kho còn đầy Ca²⁺. Ngay khi kênh mở, điều gì xảy ra trước khi các bơm kịp bù?",
        "options": [
          "DAG rời màng để theo IP₃",
          "Ca²⁺ bào tương tăng, DAG vẫn ở màng",
          "Ca²⁺ đi từ bào tương vào kho"
        ],
        "key": 1,
        "end": "Nước ùa qua cửa. Thuyền của bé Mây trôi qua chân thành, ngay dưới lá cờ Đạt vẫn giữ nguyên tại chỗ.",
        "why": "Ca²⁺ đi theo gradient từ lòng lưới nội chất ra bào tương. DAG ở màng và Ca²⁺ vừa tăng có thể phối hợp hoạt hóa một số dạng protein kinase C (PKC)."
      },
      {
        "label": "Kênh vẫn đóng",
        "ask": "PLC vẫn cắt PIP₂ và IP₃ đã tới nơi. Nếu không có nguồn Ca²⁺ khác, ta dự đoán điều gì?",
        "options": [
          "IP₃ và DAG vẫn được tạo, thiếu xung Ca²⁺",
          "DAG mất vì kênh chưa mở",
          "Ca²⁺ tăng nhờ DAG đi vào kho"
        ],
        "key": 0,
        "end": "Ba chìa đúng nửa lệnh, nhưng cửa kẹt. Mây thấy cờ bay mà đáy thuyền vẫn chạm bùn. Cô chạy báo bác giữ cửa thay vì quay lại tìm Lan.",
        "why": "Kênh nằm sau bước PLC tạo hai chất truyền tin. Kênh đóng làm mất dòng Ca²⁺ qua đường này, còn tín hiệu DAG vẫn có thể hiện diện ở màng."
      }
    ],
    "reverse": {
      "ask": "IP₃ và DAG đều tăng. Ca²⁺ bào tương tăng thoáng qua rồi giảm ngay khi DAG còn cao. Lời giải thích nào phù hợp?",
      "options": [
        "PLC chưa từng hoạt động",
        "DAG đã chuyển hết thành IP₃",
        "Dòng Ca²⁺ vào bào tương giảm, các bơm thu hồi Ca²⁺ vẫn chạy"
      ],
      "key": 2,
      "why": "Lượng Ca²⁺ tự do phụ thuộc cả dòng vào và dòng thu hồi. DAG và IP₃ là hai sản phẩm cùng sinh ra khi PLC cắt PIP₂, nên DAG cao không ép kênh Ca²⁺ phải mở liên tục."
    },
    "limit": "Thuyền chỉ gợi thời điểm Ca²⁺ tăng. Đáp ứng của từng protein đích còn tùy dạng protein và những tín hiệu khác."
  },
  "akt": {
    "code": "vn09",
    "part": 8,
    "topic": "RTK · PI3K, PTEN và Akt",
    "title": "Bến nào còn chỗ cho đội Ánh?",
    "intro": "Chuyến tàu đêm cập bến, trạm gác vẫn báo đủ ba hồi chuông như tối qua. Thế mà đội thợ máy của Ánh hôm nay cứ đi vòng ngoài cầu cảng. Họ chỉ được ghé những cọc neo có vạch sơn thứ ba.",
    "turn": "Dưới đèn bão, Khoa đang kẻ vạch, còn cô Tên đi ngay sau lau vạch ấy.",
    "cast": [
      [
        "Chuông bến",
        "RTK nhận tín hiệu và huy động các protein truyền tin."
      ],
      [
        "Khoa kẻ vạch",
        "PI3K thêm phosphate ở vị trí 3 của PIP₂ để tạo PIP₃."
      ],
      [
        "Cô Tên lau vạch",
        "PTEN loại phosphate ở vị trí 3, chuyển PIP₃ về PIP₂."
      ],
      [
        "Đội Ánh cập bến",
        "PIP₃ giúp huy động Akt và các thành phần hoạt hóa tới màng."
      ]
    ],
    "forks": [
      {
        "label": "PIP₃ tích lũy",
        "ask": "Nếu các bước phía sau đều hoạt động, PIP₃ tích lũy làm tăng khả năng nào?",
        "options": [
          "RTK nhất thiết tăng số lượng",
          "Mọi nhánh của RTK cùng tăng như nhau",
          "Akt tập trung ở màng và được hoạt hóa"
        ],
        "key": 2,
        "end": "Khoa sơn liền sáu cọc trong lúc Tên mới lau kịp hai. Đội Ánh nhận ra những vạch sáng, cập bến rồi cùng thợ trực ca khởi động máy.",
        "why": "Số vị trí mà Akt có thể bám tăng khi PIP₃ tích lũy. Sự tập hợp này tạo thuận lợi cho các kinase hoạt hóa Akt mà không cần tăng số RTK."
      },
      {
        "label": "PTEN khử phosphate nhanh",
        "ask": "Hoạt tính RTK giữ nguyên, PTEN loại PIP₃ nhanh hơn PI3K tạo mới. Điều nào hợp lý?",
        "options": [
          "Akt tăng vì PIP₂ được thu hồi",
          "Tín hiệu tuyển Akt tới màng yếu đi",
          "Mọi tín hiệu qua Ras lập tức tắt"
        ],
        "key": 1,
        "end": "Tên vừa lau xong cọc cuối, con tàu của Ánh cũng vừa rẽ vào. Nghe đủ ba hồi chuông, đội thợ vẫn phải quay ra vì không tìm được chỗ buộc dây.",
        "why": "PTEN làm giảm số vị trí PIP₃ thuận lợi cho việc huy động Akt. Nhánh Ras–MAPK có thể vẫn truyền tin vì không dùng chính bước huy động Akt làm cổng bắt buộc."
      }
    ],
    "reverse": {
      "ask": "RTK đã nhận tín hiệu, PIP₃ ở màng tăng và Akt cũng tới màng. Tuy vậy, hoạt tính Akt vẫn thấp. Cần giải thích khâu nào trước?",
      "options": [
        "Hoạt hóa Akt sau khi được huy động",
        "Không có RTK ở màng",
        "PI3K hoàn toàn không tạo PIP₃"
      ],
      "key": 0,
      "why": "Đã thấy Akt tới màng nên khâu được huy động có thể diễn ra. Còn phải xét các bước hoạt hóa Akt, kể cả phosphoryl hóa. Chỉ nhìn vị trí của Akt chưa cho biết enzyme đã hoạt động mạnh đến đâu."
    },
    "limit": "Cọc neo gợi việc tập hợp tại màng. PTEN tác động lên lipid truyền tin, khác với việc trực tiếp lấy phosphate khỏi protein Akt."
  },
  "no": {
    "code": "vn09",
    "part": 9,
    "topic": "NO · Thời gian tồn tại của cGMP",
    "title": "Ngọn đèn cuối sau hồi còi",
    "intro": "Hễ nghe còi từ bờ bên kia, chú Giang lại thả đèn nổi. Đèn sáng dọc hai bờ là hiệu cho đội kéo dây nới lỏng vòng dây quanh bến. Tối qua, còi đã im từ lâu mà vòng dây vẫn chùng.",
    "turn": "Giang đã cất hết đèn mới. Linh nhìn xuống nước tìm chiếc xuồng vớt đèn.",
    "cast": [
      [
        "Tiếng còi qua sông",
        "NO khuếch tán từ tế bào lân cận vào tế bào cơ trơn mạch."
      ],
      [
        "Giang thả đèn",
        "Guanylyl cyclase hòa tan được NO hoạt hóa, tạo cGMP từ GTP."
      ],
      [
        "Xuồng của Linh",
        "Phosphodiesterase (PDE) thủy phân cGMP thành GMP."
      ],
      [
        "Vòng dây chùng",
        "Tín hiệu cGMP góp phần làm giãn cơ trơn mạch."
      ]
    ],
    "forks": [
      {
        "label": "PDE dọn nhanh",
        "ask": "Sau xung NO, dòng tạo cGMP đã về mức nền. PDE vẫn phân hủy nhanh phần cGMP dư. Điều gì xảy ra?",
        "options": [
          "cGMP sớm trở về gần mức nền",
          "cGMP tăng vì PDE tạo thêm GTP",
          "cGMP giữ nguyên đến xung NO kế tiếp"
        ],
        "key": 0,
        "end": "Linh chèo một vòng đã gom gần hết đèn. Dấu sáng cuối tắt trước lúc người gác cất còi vào túi. Đội kéo dây thôi nhận hiệu nới thêm.",
        "why": "Khi tốc độ loại cGMP lớn hơn tốc độ tạo, lượng cGMP giảm. Thành phần tín hiệu thúc đẩy giãn cơ do cGMP cũng suy yếu dần."
      },
      {
        "label": "PDE dọn chậm",
        "ask": "Hai bến có cùng mức cGMP lúc NO ngừng và cùng tốc độ tạo nền. Nếu cGMP ở một bến bị phân hủy chậm hơn thì sao?",
        "options": [
          "cGMP biến mất ngay khi hết NO",
          "cGMP luôn tăng dù ngừng tạo",
          "cGMP lưu lại trên mức nền lâu hơn"
        ],
        "key": 2,
        "end": "Mái chèo của Linh mắc một dải ruy băng. Đèn đã thả vẫn lập lòe trên sông. Bác gác bến tưởng có ai lén thổi còi lần nữa.",
        "why": "Tốc độ tạo đã hạ nhưng phần cGMP có sẵn cần thời gian để bị loại đi. Trong mô hình này, giảm phân hủy kéo dài tín hiệu mà không cần thêm một xung NO."
      }
    ],
    "reverse": {
      "ask": "Ở tế bào que, ánh sáng làm cGMP giảm. Sự thay đổi điện thế nào phù hợp với việc các kênh cation phụ thuộc cGMP đóng bớt?",
      "options": [
        "Khử cực do có thêm điện tích dương đi vào",
        "Tăng phân cực do ít điện tích dương đi vào",
        "Không đổi vì cGMP chỉ có ở cơ trơn"
      ],
      "key": 1,
      "why": "Khi dòng cation đi vào giảm, trong khi dòng điện tích dương đi ra vẫn còn, mặt trong màng âm hơn. Đích của cGMP trong tế bào que khác đích của cGMP ở cơ trơn mạch."
    },
    "limit": "Đèn còn sáng chỉ phản ánh lượng cGMP còn lại. Dữ kiện đó riêng lẻ chưa phân biệt được tăng tạo, giảm phân hủy hay thay đổi vận chuyển."
  },
  "chet": {
    "code": "vn09",
    "part": 5,
    "topic": "Apoptosis · Hai tín hiệu khởi phát",
    "title": "Ai cho hạ màn ở rạp Sao?",
    "intro": "Sáng nay, Nhi thấy mọi phông cảnh của rạp Sao đã được gỡ xuống, gấp thành từng gói nhỏ. Thợ tháo sân khấu bảo họ nhận lệnh hợp lệ, nhưng hai cuốn sổ trực lại kể hai chuyện khác nhau.",
    "turn": "Nhi lật về dòng đầu tiên, trước cả lúc đội tháo phông đến rạp.",
    "cast": [
      [
        "Kho hậu đài",
        "Ty thể có thể giải phóng cytochrome c ra bào tương."
      ],
      [
        "Chuông ngoài cổng",
        "Thụ thể chết trên màng nhận tín hiệu ngoại bào."
      ],
      [
        "Hai đội trực ca",
        "Caspase-9 và caspase-8 là các caspase khởi phát điển hình của hai nhánh."
      ],
      [
        "Thợ tháo phông",
        "Các caspase thực thi cắt protein đích, góp phần làm tế bào biến đổi hình thái."
      ]
    ],
    "forks": [
      {
        "label": "Thư từ hậu đài",
        "ask": "Cytochrome c xuất hiện sớm trong bào tương và cùng Apaf-1 tạo apoptosome. Caspase khởi phát nào được gợi ý?",
        "options": [
          "Caspase-8 ở thụ thể chết",
          "Caspase-9 ở apoptosome",
          "Caspase-3 trực tiếp nhận thư từ ty thể"
        ],
        "key": 1,
        "end": "Một lá thư mang dấu kho lọt ra hậu đài. Nhi ghép nó với phiếu của tổ số 9. Thì ra họ đã họp đủ người và gọi đội tháo phông từ trong rạp.",
        "why": "Ở nhánh nội sinh, màng ngoài ty thể tăng tính thấm cho phép cytochrome c thoát ra. Apoptosome giúp hoạt hóa caspase-9, rồi tín hiệu truyền tới caspase thực thi."
      },
      {
        "label": "Chuông ngoài cổng",
        "ask": "Ligand hoạt hóa thụ thể chết trước khi thấy tín hiệu từ ty thể. Trong nhánh ngoại sinh điển hình, điều gì đến tiếp?",
        "options": [
          "Phức hợp tại thụ thể hoạt hóa caspase-8",
          "Thụ thể đi vào ty thể để tạo apoptosome",
          "Cytochrome c phải tới ngoài màng tế bào"
        ],
        "key": 0,
        "end": "Sổ cổng có vết mực nhòe ngay hồi chuông đầu. Tổ số 8 ký nhận, chạy vào gọi chính đội thợ mà Nhi vừa gặp. Phông màn cuối cùng vẫn được gói y như cũ.",
        "why": "Thụ thể chết đã hoạt hóa có thể huy động phức hợp khởi phát caspase-8. Tín hiệu này có thể đi tới caspase thực thi và cũng có thể liên hệ với nhánh ty thể."
      }
    ],
    "reverse": {
      "ask": "Hai tế bào đều co nhỏ và tăng hoạt tính caspase-3. Chỉ từ hai dấu hiệu ấy có phân biệt được đường khởi phát không?",
      "options": [
        "Có, co nhỏ chỉ gặp ở nhánh nội sinh",
        "Có, caspase-3 chỉ nhận lệnh từ caspase-8",
        "Chưa, cả hai đều là dấu hiệu sau chỗ hội tụ"
      ],
      "key": 2,
      "why": "Caspase-3 là một caspase thực thi mà cả hai nhánh đều có thể hoạt hóa. Cần lần lại các dấu hiệu sớm và thứ tự xuất hiện của chúng để suy ra nguồn tín hiệu."
    },
    "limit": "Hai sổ trực giúp nhớ hai điểm bắt đầu. Trong một tế bào, tín hiệu từ thụ thể chết có thể huy động cả ty thể nên hai nhánh không luôn độc lập."
  },
  "thoi": {
    "code": "vn08",
    "part": 3,
    "topic": "Điểm kiểm soát thoi · APC/C",
    "title": "Một chỗ trống giữ cả đoàn thuyền",
    "intro": "Trở lại hội đua Bến Sông, An thấy các cặp thuyền chị em đã xếp thành một hàng đẹp đến mức ban nhạc bắt đầu nổi trống. Bỗng một chiếc cờ đỏ nhô lên giữa hàng. Bác Tách vẫn chưa được lấy kéo ra khỏi hộp.",
    "turn": "An chèo dọc hàng thuyền. Chỉ một móc trống cũng đủ hoãn cuộc đua sao?",
    "cast": [
      [
        "Móc trên thuyền",
        "Kinetochore là nơi vi ống thoi bám vào nhiễm sắc thể."
      ],
      [
        "Cờ đỏ",
        "Tín hiệu điểm kiểm soát thoi kìm hoạt tính APC/C–Cdc20."
      ],
      [
        "An cho dỡ khóa",
        "APC/C đánh dấu securin để protein này bị phân hủy."
      ],
      [
        "Kéo và đai",
        "Separase cắt thành phần của cohesin đang giữ hai chromatid chị em."
      ]
    ],
    "forks": [
      {
        "label": "Một móc chưa gắn",
        "ask": "Còn một kinetochore chưa gắn vi ống, điểm kiểm soát hoạt động tốt. Những cặp đã gắn đúng sẽ ra sao?",
        "options": [
          "Tách trước, cặp còn lỗi tách sau",
          "Được cắt cohesin ngay khi xếp thành hàng",
          "Cùng chờ vì APC/C–Cdc20 còn bị kìm"
        ],
        "key": 2,
        "end": "An tìm được một móc trống sau mạn thuyền. Anh lái thuyền bên cạnh đã cầm chắc dây nhưng cũng phải ngồi xuống. Cờ của một thuyền giữ khóa kéo của cả bến.",
        "why": "Kinetochore chưa gắn duy trì tín hiệu ức chế APC/C–Cdc20 trong tế bào. Securin chưa bị phân hủy đủ để giải phóng separase, nên các chromatid chị em vẫn được giữ cùng nhau."
      },
      {
        "label": "Hai cực đã gắn đúng",
        "ask": "Mọi cặp chị em đã gắn đúng về hai cực đối diện và điểm kiểm soát đã được thỏa mãn. Trình tự nào mở đường vào kỳ sau?",
        "options": [
          "Separase cắt securin rồi hoạt hóa APC/C",
          "APC/C đánh dấu securin, securin bị hủy, separase cắt cohesin",
          "APC/C trực tiếp cắt đai cohesin rồi mới hủy securin"
        ],
        "key": 1,
        "end": "Hai bên bờ cùng xác nhận đã nối đúng dây. An cho dỡ khóa hộp. Bác Tách lấy kéo cắt đai và lần đầu tiên hai mũi thuyền tách về hai bờ.",
        "why": "APC/C là enzyme gắn dấu ubiquitin lên các đích như securin. Khi securin bị proteasome phân hủy, separase thoát ức chế và có thể cắt cohesin để hai chị em phân ly."
      }
    ],
    "reverse": {
      "ask": "Securin đã giảm mạnh, thoi vẫn kéo được, nhưng cohesin ở tâm động còn nguyên và hai chị em chưa tách. Nút nào đáng nghi nhất?",
      "options": [
        "Hoạt tính separase hoặc khả năng cohesin bị cắt",
        "Không có bản sao DNA từ pha S",
        "APC/C chưa từng hoạt động vì còn một móc trống"
      ],
      "key": 0,
      "why": "Securin giảm mạnh gợi ý bước tháo kìm đã diễn ra. Nếu chỉ quy cho điểm kiểm soát còn chặn APC/C thì khó giải thích vì sao securin đã mất trong mô hình này."
    },
    "limit": "Thuyền đã đứng thành hàng chưa chứng minh các móc gắn đúng. Điểm kiểm soát cũng không bảo đảm phát hiện được mọi kiểu gắn sai."
  },
  "co": {
    "code": "vn07",
    "part": 6,
    "topic": "Co cơ vân · Ca²⁺ và ATP",
    "title": "Cây cầu ngắn lại mà dây vẫn dài",
    "intro": "Một nhịp cầu xếp ở Bến Sông phải thu ngắn về phía bờ để chừa lối cho tàu lớn. Cô Trâm căng thước đo trước lễ mở cầu. Cầu rút ngắn thật, nhưng vạch sơn trên từng sợi cáp lại cách nhau y hệt ban đầu.",
    "turn": "Nếu cáp không co, những bàn tay dưới sàn cầu đã làm gì?",
    "cast": [
      [
        "Trâm nhận tín hiệu",
        "Ca²⁺ gắn vào troponin trên sợi mảnh."
      ],
      [
        "Thanh chắn trên cáp",
        "Tropomyosin có thể che vùng gắn myosin trên actin."
      ],
      [
        "Những bàn tay kéo",
        "Đầu myosin bám, kéo và nhả actin trong chu kỳ sử dụng ATP."
      ],
      [
        "Hai đầu cầu",
        "Hai vạch Z giới hạn một sarcomere."
      ]
    ],
    "forks": [
      {
        "label": "Ca²⁺ gắn troponin",
        "ask": "Nếu ATP đầy đủ và tải cho phép cơ ngắn lại, tổ hợp thay đổi nào đúng?",
        "options": [
          "Hai vạch Z tiến gần, băng A gần như giữ nguyên",
          "Hai vạch Z đứng yên, sợi myosin ngắn lại",
          "Vùng chồng lấp giảm và băng I hẹp lại"
        ],
        "key": 0,
        "end": "Trâm gạt thanh chắn. Từng bàn tay chuyền nhau kéo hai hàng cáp trượt sâu vào giữa. Hai đầu cầu đã gần nhau hơn, còn khoảng giữa các vạch sơn trên mỗi sợi vẫn nguyên vẹn.",
        "why": "Ca²⁺ gắn troponin làm tropomyosin dịch khỏi vùng gắn myosin trên actin. Khi các sợi trượt, vùng chồng lấp tăng, băng I và vùng H hẹp lại, còn băng A ứng với chiều dài sợi dày nên gần như không đổi."
      },
      {
        "label": "Ca²⁺ trở về kho",
        "ask": "Kích thích đã dứt, ATP còn đủ. Khi Ca²⁺ được bơm về lưới cơ tương, điều gì giúp cơ giãn?",
        "options": [
          "ATP cạn làm đầu myosin tự rời actin",
          "Ca²⁺ bám chặt troponin hơn và tăng kéo",
          "Tropomyosin che lại vị trí gắn, ít cầu nối mới hình thành"
        ],
        "key": 2,
        "end": "Tàu vừa qua thì Trâm trả thẻ trực. Thanh chắn khép dần. Những bàn tay còn bám lần lượt nhả cáp, không còn lượt kéo mới để giữ cầu căng.",
        "why": "Ca²⁺ tự do trong bào tương giảm nên Ca²⁺ rời troponin và vị trí gắn trên actin bị che trở lại. ATP vẫn cần cho bơm thu hồi Ca²⁺ và cho đầu myosin tách khỏi actin. Khi lực co giảm, lực đàn hồi hoặc tải ngoài có thể kéo hai vạch Z xa nhau trở lại."
      }
    ],
    "reverse": {
      "ask": "Vùng gắn đã lộ, một đầu myosin đang bám chặt actin. Nếu không có ATP mới gắn vào đầu này, bước nào gặp khó trực tiếp?",
      "options": [
        "Ca²⁺ nhận biết troponin",
        "Đầu myosin tách khỏi actin",
        "Sợi dày tự co ngắn"
      ],
      "key": 1,
      "why": "ATP gắn vào đầu myosin làm giảm ái lực với actin và giúp đầu nhả ra. Ca²⁺ điều chỉnh vị trí gắn có lộ hay không. Hai vai trò đó không thay thế được nhau."
    },
    "limit": "Ở cơ vân, có thể sinh lực dù chiều dài cơ gần như cố định. Cây cầu minh họa riêng trường hợp tải cho phép sarcomere ngắn lại."
  },
  "proton": {
    "code": "vn05",
    "part": 9,
    "topic": "Hô hấp · Ghép cặp và rò proton",
    "title": "Trạm điện tối đèn giữa mùa nước",
    "intro": "Cả dãy phố phụt tắt. Ở trạm điện, chú Hải nhìn đồng hồ phát điện gần chạm đáy dù máy bơm vẫn có nhiên liệu. Cô thợ học việc nghe tiếng nước dội sau tường, còn ông trực ca nghi cửa vào tuabin bị kẹt.",
    "turn": "Hải bảo hai người cùng nhìn mực nước và đồng hồ bơm thêm một lúc.",
    "cast": [
      [
        "Dàn bơm",
        "Chuỗi hô hấp chuyển electron đến O₂ và bơm H⁺ từ chất nền ra khoang gian màng."
      ],
      [
        "Chênh lệch hai mực nước",
        "Gradient điện hóa H⁺ qua màng trong ty thể."
      ],
      [
        "Tuabin phát điện",
        "ATP synthase dùng dòng H⁺ trở về chất nền để tổng hợp ATP."
      ],
      [
        "Đồng hồ bơm",
        "Tốc độ tiêu thụ O₂ phản ánh dòng electron ở cuối chuỗi hô hấp."
      ]
    ],
    "forks": [
      {
        "label": "H⁺ rò qua đường bên",
        "ask": "Có đủ cơ chất, O₂, ADP và phosphate. Nếu H⁺ về chất nền mà bỏ qua ATP synthase, dấu hiệu nào phù hợp?",
        "options": [
          "Gradient tăng mạnh, tiêu thụ O₂ buộc phải dừng",
          "Gradient yếu, O₂ vẫn có thể bị tiêu thụ nhanh dù ATP giảm",
          "ATP tạo ra trên mỗi O₂ tăng vì H⁺ về nhanh"
        ],
        "key": 1,
        "end": "Hải mở cửa sau trạm. Nước ào qua khe tường, bơm chạy rầm rầm mà hồ trên vẫn vơi. Đèn đường chỉ chớp yếu vì dòng nước đã đi vòng qua tuabin.",
        "why": "Khi H⁺ rò về chất nền, chuỗi hô hấp có thể tiếp tục bơm H⁺ và chuyển electron đến O₂. Phần năng lượng được giữ dưới dạng gradient giảm nên lượng ATP tạo trên mỗi O₂ cũng giảm."
      },
      {
        "label": "ATP synthase bị chặn",
        "ask": "Màng trong ít rò, đường H⁺ qua ATP synthase bị chặn. Sau khi hệ đã đáp ứng, điều gì có xu hướng xảy ra?",
        "options": [
          "Gradient cao làm bơm thêm H⁺ khó, tốc độ dùng O₂ giảm",
          "Gradient mất ngay vì tuabin không quay",
          "O₂ được dùng nhanh hơn vì H⁺ khó trở về"
        ],
        "key": 0,
        "end": "Lần này tường khô ráo. Nước dâng cao phía hồ trên, cửa vào tuabin kẹt cứng. Dàn bơm càng lúc càng ì dù kho nhiên liệu chưa hề vơi.",
        "why": "H⁺ tích lũy ở phía khoang gian màng làm tăng lực cản điện hóa đối với việc bơm thêm. Dòng electron chậm lại nên tốc độ khử O₂ giảm theo, dù O₂ vẫn có sẵn."
      }
    ],
    "reverse": {
      "ask": "Trong cùng một khoảng thời gian, số đơn vị ATP giảm từ 30 còn 10, O₂ tiêu thụ tăng từ 10 lên 20 đơn vị. Hiệu suất ATP/O₂ còn bao nhiêu so với đầu?",
      "options": [
        "Còn 1/3",
        "Còn 1/2",
        "Còn 1/6"
      ],
      "key": 2,
      "why": "Ban đầu thu 30/10 = 3 đơn vị ATP trên mỗi đơn vị O₂. Sau đó thu 10/20 = 0,5. Tỷ số 0,5/3 bằng 1/6. Chỉ lấy 10/30 sẽ bỏ qua thay đổi ở mẫu số O₂."
    },
    "limit": "Hai mực nước chỉ gợi độ chênh năng lượng. Gradient H⁺ còn có thành phần điện thế. Các số minh họa dùng để so tương đối giữa hai thời điểm."
  },
  "anh": {
    "code": "vn06",
    "part": 4,
    "topic": "Quang hợp · Dòng electron thẳng và vòng",
    "title": "Chuyến phà quay lại ga Một",
    "intro": "Ở bưu cục Lá, cô Diệp phát hiện hai tờ biên lai thu phí mà chỉ một phong thư tới bến nhận. Người chèo phà thề không đánh rơi thư. Bản đồ lại ghi một đường đi từ ga Hai tới ga Một, một đường vòng về chính ga Một.",
    "turn": "Diệp quyết định đi theo phong thư từ lúc nó rời ga Một.",
    "cast": [
      [
        "Thư qua hai ga",
        "Electron trên dòng thẳng đi từ nước qua PSII rồi PSI."
      ],
      [
        "Bến nhận thư",
        "NADP⁺ nhận electron và H⁺ để tạo NADPH."
      ],
      [
        "Chuyến phà vòng",
        "Electron từ phía nhận của PSI quay lại chuỗi truyền rồi trở về PSI."
      ],
      [
        "Phí qua bến",
        "Dòng electron góp phần xây gradient H⁺, cung cấp năng lượng để tổng hợp ATP."
      ]
    ],
    "forks": [
      {
        "label": "Từ nước tới NADP⁺",
        "ask": "Theo riêng dòng electron thẳng ở lục lạp, nguồn của O₂ và nơi electron kết thúc hành trình là gì?",
        "options": [
          "O₂ từ CO₂, electron dừng ở PSI",
          "O₂ từ PSI, electron quay lại nước",
          "O₂ từ nước ở PSII, electron được chuyển tới NADP⁺"
        ],
        "key": 2,
        "end": "Diệp theo thư từ bến nước qua ga Hai rồi ga Một. Tại bến nhận, cô thấy dấu giao thư cạnh biên lai thu phí. Bong bóng khí nổi ở bến nước đầu tuyến.",
        "why": "Sự oxy hóa nước tại PSII cung cấp electron và giải phóng O₂. Electron được kích thích lại ở PSI rồi góp phần khử NADP⁺ thành NADPH. Dòng thẳng cũng góp vào gradient H⁺ để tạo ATP."
      },
      {
        "label": "Electron vòng quanh PSI",
        "ask": "Lục lạp cần thêm ATP so với NADPH. Riêng dòng vòng quanh PSI đóng góp được điều gì?",
        "options": [
          "Thêm NADPH ròng nhưng không có gradient H⁺",
          "Góp tạo ATP mà không trực tiếp tạo NADPH ròng hay O₂",
          "Tách thêm nước ở PSI để giải phóng O₂"
        ],
        "key": 1,
        "end": "Phà vòng trở lại ga Một, phong thư vẫn trên tay người chèo. Diệp hiểu ra vì sao sổ thu phí có thêm một dòng mà bến nhận chẳng có dấu giao thư thứ hai.",
        "why": "Electron quay về chuỗi truyền, qua các chất mang góp phần củng cố gradient H⁺ và trở lại PSI. Tuyến này không lấy thêm electron ròng từ nước và không chuyển electron ròng sang NADP⁺."
      }
    ],
    "reverse": {
      "ask": "Một chiếc lá vẫn giải phóng O₂ trong lúc dòng vòng quanh PSI tăng. Có mâu thuẫn không?",
      "options": [
        "Không, dòng thẳng và dòng vòng có thể cùng hoạt động",
        "Có, mọi electron trong lá đều phải đi theo một đường duy nhất",
        "Không, vì PSI vừa chuyển sang tách nước"
      ],
      "key": 0,
      "why": "O₂ vẫn có thể do PSII ở dòng thẳng giải phóng. Việc tăng phần electron đi vòng cho phép điều chỉnh tỷ lệ ATP và NADPH, không buộc toàn bộ dòng thẳng phải dừng."
    },
    "limit": "Mỗi biên lai chỉ gợi đóng góp vào gradient. Số thư trong truyện không cho tỷ lệ định lượng giữa electron, ATP và NADPH."
  }
});

