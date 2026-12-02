export type SceneType =
  | 'doi-a1'
  | 'pha-din'
  | 'pa-khoang'
  | 'muong-thanh'
  | 'a-pa-chai'
  | 'ban-phu'
  | 'cuisine';

export type SvgArtKey =
  | 'apachai'
  | 'banphu'
  | 'xoi'
  | 'ganuong'
  | 'canhbon'
  | 'banhday';

export interface CulinaryGuide {
  dishName: string;
  flavorProfile: string;
  simpleSteps: string[];
  howToEnjoy: string;
}

export interface DestinationItem {
  id: string;
  shortName: string;
  name: string;
  location: string;
  category: 'Di tích lịch sử' | 'Thiên nhiên & Đèo núi' | 'Văn hóa bản địa';
  bestSeason: string;
  coordinates: string;
  image?: string;
  svgArt?: SvgArtKey;
  sceneType: SceneType;
  sceneCaption: string;
  highlights: string[];
  mustTryDish: string;
  summary: string;
  historyCulture: string[];
  culinaryGuide: CulinaryGuide;
  travelTips: string[];
}

export interface LocalSpot {
  name: string;
  area: string;
  note: string;
}

export interface CuisineItem {
  id: string;
  name: string;
  origin: string;
  category: 'Món chính' | 'Đặc sản làm quà' | 'Bánh & Xôi';
  image?: string;
  svgArt?: SvgArtKey;
  sceneType: SceneType;
  sceneCaption: string;
  flavorShort: string;
  localSpots: LocalSpot[];
  culinaryGuide: CulinaryGuide;
  travelTips: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_dien_bien_hoa_ban_1796201454758.jpg';

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'doi-a1',
    shortName: 'Đồi A1 & Hầm Đờ Cát',
    name: 'Di tích Đồi A1 & Hầm Đờ Cát',
    location: 'Phường Mường Thanh, TP. Điện Biên Phủ',
    category: 'Di tích lịch sử',
    bestSeason: 'Tháng 3 – Tháng 5',
    coordinates: '21°23′02″N 103°01′22″E',
    image: '/src/assets/images/place_doi_a1_dien_bien_1796201455161.jpg',
    sceneType: 'doi-a1',
    sceneCaption: 'Mô hình không gian 3D Đồi A1, Đài Tưởng niệm và hệ thống giao thông hào',
    highlights: [
      'Hố bộc phá 960 kg đánh dấu giờ mở màn tổng công kích',
      'Chiếc xe tăng M24 Chaffee và hầm chỉ huy tướng De Castries',
      'Bảo tàng Chiến thắng Điện Biên Phủ với bức tranh Panorama khổng lồ'
    ],
    mustTryDish: 'Xôi nếp nương Điện Biên & Chẩm chéo',
    summary:
      'Ngọn đồi chiến lược được ví như "cuống họng" bảo vệ tập đoàn cứ điểm Điện Biên Phủ năm 1954, nay là không gian lịch sử trang nghiêm rợp bóng cây xanh và hoa ban trắng.',
    historyCulture: [
      'Đồi A1 (tên tiếng Pháp là Eliane 2) là cứ điểm then chốt nhất trong hệ thống phòng ngự phía Đông của quân đội Pháp tại Điện Biên Phủ. Trong suốt 39 ngày đêm chiến đấu quả cảm từ 30/3 đến rạng sáng 7/5/1954, quân và dân ta đã đào đường hầm xuyên lòng đồi để đặt khối bộc phá 960 kg, tạo nên tiếng nổ vang dội mở đường cho Chiến thắng lừng lẫy năm châu.',
      'Ngay gần chân đồi là Hầm Đờ Cát (Hầm chỉ huy của Tướng De Castries) nằm giữa lòng cánh đồng Mường Thanh với kết cấu mái vòm thép lượn sóng vững chắc, cùng Bảo tàng Chiến thắng lịch sử Điện Biên Phủ lưu giữ hàng nghìn hiện vật quý giá giúp học sinh hiểu sâu sắc lịch sử dân tộc.'
    ],
    culinaryGuide: {
      dishName: 'Xôi nếp nương Điện Biên & Chẩm chéo',
      flavorProfile:
        'Hạt xôi nếp nương dẻo mềm, bóng mượt, thơm dịu hương lúa mới cánh đồng Mường Thanh; khi chấm cùng Chẩm chéo có vị cay nồng ấm của ớt nướng, mùi thơm đặc trưng của hạt mắc khén và rau mùi tàu.',
      simpleSteps: [
        'Vo sạch gạo nếp nương Điện Biên, ngâm nước ấm từ 6–8 tiếng cho hạt nở đều rồi để ráo.',
        'Đồ xôi hai lần lửa trong chõ gỗ (hoặc xửng hấp) khoảng 35–40 phút để xôi chín tơi, không nát.',
        'Giã Chẩm chéo bằng cách rang sơ hạt mắc khén, giã nhuyễn với tỏi, ớt tươi nướng, gừng, rau mùi tàu và muối hạt.'
      ],
      howToEnjoy:
        'Nắm xôi ấm trong lòng bàn tay để cảm nhận độ dẻo mịn không dính tay, chấm nhẹ vào bát chẩm chéo ướt hoặc ăn kèm thịt nướng, gà bản.',
      
    },
    travelTips: [
      'Nên đi tham quan vào sáng sớm (7h30–9h30) để không khí mát mẻ, ánh nắng đẹp và tránh đông đúc.',
      'Mặc trang phục lịch sự, gọn gàng, đi giày thể thao nhẹ vì đường lên đỉnh đồi có nhiều bậc đá.',
      'Có thể mua vé tham quan liên tuyến các điểm Đồi A1 – Hầm Đờ Cát – Bảo tàng để tiết kiệm thời gian cho đoàn học sinh.'
    ]
  },
  {
    id: 'deo-pha-din',
    shortName: 'Đèo Pha Đin',
    name: 'Đỉnh đèo Pha Đin — Tứ đại đỉnh đèo',
    location: 'Ranh giới Tuần Giáo (Điện Biên) – Thuận Châu (Sơn La)',
    category: 'Thiên nhiên & Đèo núi',
    bestSeason: 'Tháng 10 – Tháng 3',
    coordinates: '21°34′41″N 103°30′53″E',
    image: '/src/assets/images/place_deo_pha_din_1796201455475.jpg',
    sceneType: 'pha-din',
    sceneCaption: 'Mô hình 3D cung đường đèo Pha Đin uốn lượn giữa biển mây bình minh',
    highlights: [
      'Dài 32 km với những khúc cua tay áo ngoạn mục ở độ cao trên 1.000m',
      'Khu du lịch Pha Đin Pass với đồi chong chóng và vườn hoa tam giác mạch',
      'Biển mây trắng bồng bềnh lúc bình minh giữa đại ngàn Tây Bắc'
    ],
    mustTryDish: 'Thịt trâu gác bếp Mắc Khén',
    summary:
      'Trong tiếng Thái, "Phạ Đin" nghĩa là "Trời và Đất" — nơi giao hòa kỳ vĩ giữa mây trời và núi non, từng là tuyến đường huyết mạch chở đạn gạo ra mặt trận Điện Biên Phủ.',
    historyCulture: [
      'Đèo Pha Đin dài 32 km nằm trên Quốc lộ 6, nối liền hai tỉnh Sơn La và Điện Biên. Tương truyền đây là ranh giới phân chia đất trời giữa hai tỉnh nên người Thái đặt tên là "Phạ Đin" (Trời – Đất).',
      'Trong chiến dịch Điện Biên Phủ năm 1954, hàng vạn dân công hỏa tuyến và thanh niên xung phong đã ngày đêm bám trụ dưới mưa bom bão đạn để mở đường, đưa từng đoàn xe thồ vượt đỉnh đèo mang lương thực và pháo lớn vào chiến trường.'
    ],
    culinaryGuide: {
      dishName: 'Thịt trâu gác bếp Mắc Khén',
      flavorProfile:
        'Bên ngoài sẫm màu đượm hương khói củi nhãn tự nhiên, bên trong thớ thịt đỏ hồng giữ trọn vị ngọt đậm đà, hòa quyện vị cay tê đầu lưỡi của ớt rừng và hạt mắc khén.',
      simpleSteps: [
        'Chọn phần thịt bắp trâu hoặc bò tươi thái dọc thớ thành từng miếng dài dày khoảng 3–4 cm.',
        'Ướp đều thịt với hỗn hợp gừng giã, tỏi, ớt bột, muối hạt và hạt mắc khén rang thơm trong 3–4 giờ.',
        'Treo thịt lên giàn bếp củi (hoặc sấy chậm ở nhiệt độ thấp với than gỗ tự nhiên) cho đến khi khô săn lại.'
      ],
      howToEnjoy:
        'Hấp cách thủy lại khoảng 10 phút cho thịt mềm ẩm, dùng chày gỗ đập nhẹ cho tơi thớ rồi xé sợi nhỏ, vắt thêm lát chanh và chấm tương ớt hoặc chẩm chéo.'
    },
    travelTips: [
      'Nhiệt độ trên đỉnh đèo thường thấp hơn trung tâm thành phố 5–7°C, cần mang theo áo khoác gió ấm.',
      'Nếu đi vào sáng sớm để săn mây, cần chú ý quan sát sương mù ở các khúc cua gắt.',
      'Dừng chân tại trạm nghỉ Pha Đin Pass để thưởng thức trà nóng và ngắm toàn cảnh thung lũng.'
    ]
  },
  {
    id: 'ho-pa-khoang',
    shortName: 'Hồ Pá Khoang',
    name: 'Hồ Pá Khoang & Sở Chỉ Huy Mường Phăng',
    location: 'Xã Mường Phăng, TP. Điện Biên Phủ',
    category: 'Thiên nhiên & Đèo núi',
    bestSeason: 'Tháng 1 – Tháng 4',
    coordinates: '21°25′48″N 103°09′24″E',
    image: '/src/assets/images/place_ho_pa_khoang_1796201455434.jpg',
    sceneType: 'pa-khoang',
    sceneCaption: 'Mô hình 3D mặt hồ Pá Khoang, đảo thông xanh và thuyền gỗ truyền thống',
    highlights: [
      'Hơn 20 hòn đảo xanh mướt giữa mặt hồ rộng gần 600 ha',
      'Đảo Hoa Anh Đào nở rộ sắc hồng vào mùa xuân',
      'Khu di tích Rừng Mường Phăng — nơi làm việc của Đại tướng Võ Nguyên Giáp'
    ],
    mustTryDish: 'Pa Pỉnh Tộp (Cá nướng gập kiểu Thái)',
    summary:
      'Được ví như "viên ngọc xanh" giữa núi rừng Điện Biên, hồ Pá Khoang mang vẻ đẹp tĩnh lặng, thơ mộng, kết nối liền mạch với khu di tích lịch sử Sở Chỉ huy chiến dịch Mường Phăng.',
    historyCulture: [
      'Trong tiếng Thái, "Pá Khoang" có nghĩa là "rừng trúc". Hồ nằm ở độ cao gần 900m so với mực nước biển, quanh năm sương bảng lảng soi bóng những dãy núi thông xanh và hoa ban nở trắng ven bờ.',
      'Cách mặt hồ chỉ vài cây số là khu rừng nguyên sinh Mường Phăng — nơi đặt Sở Chỉ huy Chiến dịch Điện Biên Phủ suốt 105 ngày đêm (31/1/1954 – 15/5/1954). Học sinh đến đây có thể trực tiếp bước qua căn hầm xuyên núi, lán làm việc của Đại tướng Võ Nguyên Giáp.'
    ],
    culinaryGuide: {
      dishName: 'Pa Pỉnh Tộp (Cá nướng gập kiểu Thái)',
      flavorProfile:
        'Thịt cá suối chắc ngọt không tanh, lớp da cháy xém giòn thơm quyện cùng mùi sả, lá chanh, rau thơm rừng và vị thơm nồng đặc trưng của mắc khén.',
      simpleSteps: [
        'Làm sạch cá chép hoặc cá trôi tươi, mổ dọc sống lưng thay vì mổ bụng để dễ gập đôi thân cá.',
        'Trộn nhân gồm sả băm, gừng, hành lá, rau mùi, húng quế, thì là, ớt và hạt mắc khén giã nhỏ.',
        'Nhồi hỗn hợp gia vị vào bụng cá, xát đều bên ngoài rồi gập đôi con cá kẹp chặt vào thanh tre tươi, nướng trên than hoa.'
      ],
      howToEnjoy:
        'Gỡ từng miếng thịt cá nóng hổi còn thơm mùi khói than, cuốn cùng rau sống bản địa, ăn kèm xôi nếp nương và chấm nước măng chua hoặc chẩm chéo.'
    },
    travelTips: [
      'Kết hợp tham quan Sở Chỉ huy Mường Phăng vào buổi sáng và đi thuyền vãn cảnh hồ Pá Khoang vào buổi chiều.',
      'Tháng 1–2 dương lịch có hoa anh đào nở rộ trên đảo giữa hồ; tháng 3 có hoa ban trắng quanh triền núi.',
      'Giữ gìn vệ sinh môi trường, không xả rác xuống mặt hồ và trong khu rừng di tích.'
    ]
  },
  {
    id: 'muong-thanh',
    shortName: 'Cánh đồng Mường Thanh',
    name: 'Cánh đồng Mường Thanh & Bản Mển',
    location: 'Thung lũng Điện Biên & Xã Thanh Nưa',
    category: 'Văn hóa bản địa',
    bestSeason: 'Tháng 3 & Tháng 9',
    coordinates: '21°24′10″N 103°00′35″E',
    image: '/src/assets/images/hero_dien_bien_hoa_ban_1796201454758.jpg',
    sceneType: 'muong-thanh',
    sceneCaption: 'Mô hình 3D thung lũng Mường Thanh, sông Nậm Rốm và nhà sàn dân tộc Thái',
    highlights: [
      'Cánh đồng rộng lớn nhất vùng Tây Bắc ("Nhất Thanh, nhì Lò, tam Than, tứ Tấc")',
      'Dòng sông Nậm Rốm hiền hòa chảy dọc lòng chảo',
      'Trải nghiệm nhà sàn, múa xòe Thái và lễ hội Hoa Ban tại Bản Mển'
    ],
    mustTryDish: 'Gà nướng Mắc Khén & Cơm lam',
    summary:
      'Vựa lúa trù phú bậc nhất núi rừng Tây Bắc, nơi hội tụ sắc vàng óng của những thửa ruộng trải dài bất tận và nét văn hóa nhà sàn nồng hậu của đồng bào dân tộc Thái.',
    historyCulture: [
      'Từ xưa, câu tục ngữ "Nhất Thanh, nhì Lò, tam Than, tứ Tấc" đã tôn vinh Mường Thanh là cánh đồng đẹp và rộng lớn đứng đầu bốn đại vựa lúa Tây Bắc. Trải dài hơn 20 km bên dòng sông Nậm Rốm, nơi đây tạo nên giống gạo tám thơm và nếp nương Điện Biên trứ danh.',
      'Bao quanh cánh đồng là các bản làng người Thái như Bản Mển, Bản Ten, Bản Him Lam với những nếp nhà sàn gỗ lợp ngói truyền thống, điệu múa xòe hoa uyển chuyển và trang phục áo cóm, khăn piêu rực rỡ.'
    ],
    culinaryGuide: {
      dishName: 'Gà nướng Mắc Khén & Cơm lam',
      flavorProfile:
        'Da gà vàng óng giòn nhẹ, thớ thịt săn chắc ngọt tự nhiên thấm đẫm hương sả, lá chanh và mắc khén; ăn cùng cơm lam dẻo thơm mùi ống nứa non nướng lửa.',
      simpleSteps: [
        'Làm sạch gà thả đồi nguyên con, khứa nhẹ các đường trên thân gà để gia vị thấm sâu.',
        'Ướp gà với hỗn hợp mắc khén rang giã nhỏ, sả, tỏi, nghệ tươi, mật ong rừng và chút muối trong 1 giờ.',
        'Kẹp gà bằng nẹp tre tươi và nướng xoay đều trên than hồng khoảng 40 phút cho đến khi vàng đều.'
      ],
      howToEnjoy:
        'Xé gà bằng tay ngay khi còn nóng, ăn kèm từng khoanh cơm lam bóc vỏ nứa mỏng để cảm nhận vị ngọt bùi hòa quyện.'
    },
    travelTips: [
      'Tháng 9 là mùa lúa chín vàng rực rỡ nhất; tháng 3 là mùa Lễ hội Hoa Ban sôi động.',
      'Khi vào thăm nhà sàn của người dân bản địa, hãy nhớ bỏ giày dép dưới chân cầu thang và chào hỏi thân thiện.',
      'Có thể thuê xe đạp dạo quanh đường bờ ruộng Mường Thanh vào lúc hoàng hôn.'
    ]
  },
  {
    id: 'a-pa-chai',
    shortName: 'Cực Tây A Pa Chải',
    name: 'Cực Tây Tổ quốc A Pa Chải',
    location: 'Xã Sín Thầu, Huyện Mường Nhé',
    category: 'Thiên nhiên & Đèo núi',
    bestSeason: 'Tháng 11 – Tháng 4',
    coordinates: '22°24′03″N 102°08′38″E',
    svgArt: 'apachai',
    sceneType: 'a-pa-chai',
    sceneCaption: 'Mô hình 3D Cột mốc số 0 ba mặt đá hoa cương trên đỉnh Khoan La San',
    highlights: [
      'Cột mốc số 0 bằng đá hoa cương khắc quốc huy 3 quốc gia Việt Nam – Lào – Trung Quốc',
      'Đỉnh Khoan La San cao 1.864m giữa đại ngàn biên giới',
      'Tìm hiểu đời sống văn hóa đặc sắc của đồng bào dân tộc Hà Nhì'
    ],
    mustTryDish: 'Xôi ngũ sắc & Thịt lợn bản nướng',
    summary:
      'Điểm cực Tây thiêng liêng của Tổ quốc — nơi được nhắc đến qua câu nói nổi tiếng "Một tiếng gà gáy ba nước cùng nghe", niềm mơ ước chinh phục của bao thế hệ trẻ Việt Nam.',
    historyCulture: [
      'Nằm trên đỉnh núi Khoan La San thuộc xã Sín Thầu, huyện Mường Nhé, cột mốc ngã ba biên giới A Pa Chải được khánh thành năm 2005 bằng đá hoa cương vững chãi, hình lăng trụ tam giác với ba mặt quay về lãnh thổ Việt Nam, Lào và Trung Quốc.',
      'Xã Sín Thầu là nơi sinh sống chủ yếu của người Hà Nhì — cộng đồng nổi tiếng với tinh thần giữ rừng, giữ mốc biên cương và lễ hội Tết Hồ Sự Chà đầy ấm áp.'
    ],
    culinaryGuide: {
      dishName: 'Xôi ngũ sắc & Thịt lợn bản nướng',
      flavorProfile:
        'Năm sắc màu tự nhiên từ lá cây rừng (trắng, đỏ, vàng, tím, xanh) tượng trưng cho ngũ hành; hạt xôi dẻo thơm thanh mát, kết hợp cùng thịt lợn bản nướng giòn bì đậm vị núi rừng.',
      simpleSteps: [
        'Chia gạo nếp nương thành 5 phần; giữ 1 phần màu trắng, 4 phần còn lại ngâm với nước lá cẩm tím, quả gấc đỏ, củ nghệ vàng và lá dứa xanh.',
        'Ngâm gạo qua đêm cho lên màu rực rỡ tự nhiên rồi vớt ra để ráo.',
        'Xếp từng lớp gạo cách nhau trong chõ gỗ và đồ chín bằng hơi nước trong 45 phút.'
      ],
      howToEnjoy:
        'Thưởng thức từng nắm xôi ngũ sắc cùng thịt lợn bản nướng lá móc mật hoặc muối vừng đen trong tiết trời se lạnh vùng biên.'
    },
    travelTips: [
      'Cần mang theo Căn cước công dân (hoặc giấy giới thiệu của nhà trường/đoàn thể) để làm thủ tục đăng ký tại Đồn Biên phòng A Pa Chải.',
      'Đoạn đường leo bộ lên cột mốc dốc và nhiều bậc, nên chuẩn bị nước uống, giày bám tốt và gậy leo núi.',
      'Đi vào mùa khô (tháng 11 – tháng 4) để đường biên giới khô ráo và dễ quan sát tầm nhìn xa.'
    ]
  },
  {
    id: 'thanh-ban-phu',
    shortName: 'Thành Bản Phủ',
    name: 'Thành Bản Phủ & Đền Hoàng Công Chất',
    location: 'Xã Noong Hẹt, Huyện Điện Biên',
    category: 'Di tích lịch sử',
    bestSeason: 'Tháng 2 – Tháng 4',
    coordinates: '21°19′44″N 103°00′18″E',
    svgArt: 'banphu',
    sceneType: 'ban-phu',
    sceneCaption: 'Mô hình 3D Đền thờ Hoàng Công Chất và lũy thành đất cổ thế kỷ XVIII',
    highlights: [
      'Thành đất cổ đắp từ thế kỷ XVIII với lũy tre gai bảo vệ vững chắc',
      'Đền thờ người anh hùng áo vải Hoàng Công Chất uy nghiêm giữa rặng cây cổ thụ',
      'Lễ hội Thành Bản Phủ (24–25/2 âm lịch) rộn ràng trò chơi dân gian'
    ],
    mustTryDish: 'Canh Bon da trâu & Măng đắng',
    summary:
      'Dấu ấn lịch sử hào hùng từ thế kỷ XVIII gắn liền với công lao đánh đuổi giặc Phẻ, bảo vệ bình yên cho đồng bào các dân tộc vùng Mường Thanh của thủ lĩnh Hoàng Công Chất.',
    historyCulture: [
      'Thành Bản Phủ được xây dựng từ năm 1758–1762 do nghĩa quân của Hoàng Công Chất cùng nhân dân các dân tộc Thái, Khơ Mú, Lào đắp đất, trồng tre gai làm phòng tuyến. Tổng chu vi thành dài hơn 2.000m, quay mặt về hướng Đông Nam nhìn ra sông Nậm Rốm.',
      'Bên trong khu thành là Đền thờ Hoàng Công Chất cùng 6 tướng lĩnh trung kiên. Hàng năm vào tháng 2 âm lịch, nhân dân Điện Biên tổ chức Lễ hội Thành Bản Phủ để tưởng nhớ công đức tiền nhân và gắn kết tình đoàn kết các dân tộc anh em.'
    ],
    culinaryGuide: {
      dishName: 'Canh Bon da trâu & Măng đắng',
      flavorProfile:
        'Vị béo ngậy, sánh mịn của dọc mùng rừng (cây bon) ninh nhừ hòa với vị giòn dai của da trâu nướng, điểm xuyết vị đắng thanh mát chuyển ngọt hậu từ măng rừng.',
      simpleSteps: [
        'Cây bon tước bỏ xơ, cắt khúc ngắn rồi đem luộc kỹ với nước vo gạo hoặc gừng để khử ngứa.',
        'Da trâu khô hơ lửa cho phồng giòn, cạo sạch rồi thái miếng nhỏ ninh mềm cùng xương.',
        'Cho cây bon, măng đắng thái lát, cà rừng và lá lốt, mắc khén vào đun lửa liu riu đến khi sánh quyện.'
      ],
      howToEnjoy:
        'Ăn nóng ngay trên mâm cơm gia đình người Thái, húp từng muỗng canh sánh đậm và cảm nhận hậu vị ngọt thanh nơi cổ họng.'
    },
    travelTips: [
      'Cách trung tâm TP. Điện Biên Phủ khoảng 9 km về phía Nam, rất thuận tiện di chuyển bằng xe máy hoặc xe du lịch.',
      'Nên ghé thăm vào dịp cuối tháng 2 âm lịch để trải nghiệm không khí lễ hội truyền thống và rước kiệu.',
      'Kết hợp ghé chợ Noong Hẹt gần đó để mua gạo Điện Biên và đặc sản địa phương.'
    ]
  }
];

export const CUISINES: CuisineItem[] = [
  {
    id: 'thit-trau-gac-bep',
    name: 'Thịt trâu gác bếp',
    origin: 'Đặc sản truyền thống người Thái Đen',
    category: 'Đặc sản làm quà',
    image: '/src/assets/images/food_thit_trau_gac_bep_1796201455568.jpg',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D mâm đặc sản Tây Bắc với thịt trâu gác bếp & bát chẩm chéo',
    flavorShort:
      'Thớ thịt săn chắc đượm hương khói củi nhãn, quyện vị cay nồng tê nhẹ của hạt mắc khén và ớt rừng.',
    localSpots: [
      {
        name: 'Chợ Trung tâm Mường Thanh',
        area: 'Phường Mường Thanh, TP. Điện Biên Phủ',
        note: 'Khu gian hàng đặc sản uy tín, có thể nếm thử trước khi mua làm quà.'
      },
      {
        name: 'Bản Ten & Bản Phiêng Lơi',
        area: 'Xã Thanh Minh, TP. Điện Biên Phủ',
        note: 'Hộ gia đình người Thái chế biến thủ công trực tiếp trên gác bếp củi.'
      }
    ],
    culinaryGuide: {
      dishName: 'Thịt trâu gác bếp Điện Biên',
      flavorProfile:
        'Lớp vỏ nâu sẫm thơm mùi khói gỗ tự nhiên, bên trong thớ thịt đỏ au mềm ngọt, đậm đà gia vị rừng mắc khén, gừng và tỏi.',
      simpleSteps: [
        'Thịt bắp trâu lọc sạch gân, thái miếng dài dọc thớ khoảng 15 cm.',
        'Tẩm ướp gừng, tỏi, sả, ớt bột, muối và hạt mắc khén rang giã mịn trong 3–4 giờ.',
        'Xiên que tre treo trên gác bếp củi nhãn từ 1–2 tháng hoặc sấy than hoa ở nhiệt độ thấp.'
      ],
      howToEnjoy:
        'Hấp cách thủy khoảng 8–10 phút, dùng chày đập dập nhẹ, xé sợi và chấm cùng chẩm chéo hoặc tương ớt Mường Khương.'
    },
    travelTips: [
      'Chọn mua loại thịt có mùi khói tự nhiên, khi xé thớ thịt có màu đỏ sẫm tự nhiên chứ không đen sạm.',
      'Bảo quản trong ngăn đá tủ lạnh nếu mang đi xa để giữ hương vị thơm ngon suốt nhiều tháng.'
    ]
  },
  {
    id: 'pa-pinh-top',
    name: 'Pa Pỉnh Tộp (Cá nướng gập)',
    origin: 'Món quý đãi khách của đồng bào Thái',
    category: 'Món chính',
    image: '/src/assets/images/food_pa_pinh_top_xoi_1796201457052.jpg',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D mâm cỗ Thái với cá nướng gập Pa Pỉnh Tộp và xôi ép khẩu',
    flavorShort:
      'Cá suối tươi mổ dọc sống lưng, nhồi đầy rau thơm, sả, gừng, mắc khén rồi gập đôi kẹp vỉ tre nướng than.',
    localSpots: [
      {
        name: 'Bản văn hóa du lịch Bản Mển',
        area: 'Xã Thanh Nưa, Huyện Điện Biên',
        note: 'Đặt mâm cơm nhà sàn thưởng thức cá nướng nóng hổi bên điệu xòe.'
      },
      {
        name: 'Nhà hàng Dân tộc Thái Mường Thanh',
        area: 'Đường Võ Nguyên Giáp, TP. Điện Biên Phủ',
        note: 'Phục vụ chuẩn vị Pa Pỉnh Tộp cùng xôi nếp nương và canh bon.'
      }
    ],
    culinaryGuide: {
      dishName: 'Pa Pỉnh Tộp (Cá nướng gập)',
      flavorProfile:
        'Vỏ cá vàng giòn thơm phức mùi than hoa và lá chuối, thịt cá ngọt mềm không hề tanh nhờ sự hòa quyện tinh tế của gần 10 loại rau thơm rừng.',
      simpleSteps: [
        'Mổ cá dọc theo sống lưng để giữ nguyên phần bụng chắc thịt, rửa sạch để ráo.',
        'Băm nhuyễn sả, gừng, hành, rau mùi, húng quế, thì là, ớt và mắc khén.',
        'Nhồi gia vị vào thân cá, gập đôi phần đầu và đuôi chạm nhau, kẹp vỉ tre nướng lửa vừa.'
      ],
      howToEnjoy:
        'Gỡ thịt cá chấm cùng chẩm chéo hoặc muối ớt xanh, ăn kèm xôi ngũ sắc hoặc cơm nếp nóng.'
    },
    travelTips: [
      'Nên đặt trước 1–2 tiếng nếu ăn tại các bản du lịch cộng đồng để người dân chuẩn bị cá tươi và nướng tại chỗ.',
      'Thưởng thức ngon nhất vào buổi trưa hoặc tối trong tiết trời mát mẻ.'
    ]
  },
  {
    id: 'xoi-nep-nuong-cham-cheo',
    name: 'Xôi nếp nương & Chẩm chéo',
    origin: 'Cánh đồng Mường Thanh · Ẩm thực Thái',
    category: 'Bánh & Xôi',
    svgArt: 'xoi',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D giỏ ép khẩu đựng xôi nếp nương và chén chẩm chéo',
    flavorShort:
      'Hạt nếp nương tròn mẩy dẻo thơm suốt ngày dài, ăn cùng bát chẩm chéo cay thơm quyến rũ.',
    localSpots: [
      {
        name: 'Chợ C13 & Chợ Noong Bua',
        area: 'TP. Điện Biên Phủ',
        note: 'Bán xôi nếp nương nóng hổi trong giỏ tre ép khẩu vào mỗi buổi sáng.'
      },
      {
        name: 'Bản Him Lam',
        area: 'Phường Him Lam, TP. Điện Biên Phủ',
        note: 'Trải nghiệm tự tay giã chẩm chéo và đồ xôi bằng chõ gỗ.'
      }
    ],
    culinaryGuide: {
      dishName: 'Xôi nếp nương & Chẩm chéo',
      flavorProfile:
        'Xôi có vị ngọt bùi tinh khiết của gạo nếp trồng trên nương cao và đồng Mường Thanh; chẩm chéo mang đủ vị mặn, cay, thơm nồng.',
      simpleSteps: [
        'Ngâm gạo nếp nương qua đêm 6–8 tiếng, trộn chút muối tinh.',
        'Đồ xôi bằng chõ gỗ khoảng 40 phút cho đến khi hạt xôi căng bóng, dẻo tơi.',
        'Giã nhuyễn ớt nướng, tỏi, gừng, rau mùi tàu, lá chanh và hạt mắc khén rang làm chẩm chéo.'
      ],
      howToEnjoy:
        'Đựng xôi trong giỏ tre ép khẩu để giữ ấm và không bị hấp hơi nước; khi ăn vê thành từng nắm nhỏ chấm chẩm chéo.'
    },
    travelTips: [
      'Gạo nếp nương Điện Biên hạt dài, màu trắng đục đặc trưng — là món quà rất được ưa chuộng mang về từ chuyến đi.'
    ]
  },
  {
    id: 'ga-nuong-mac-khen',
    name: 'Gà nướng Mắc Khén',
    origin: 'Ẩm thực núi rừng Tây Bắc',
    category: 'Món chính',
    svgArt: 'ganuong',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D gà nướng lá mắc khén thơm lừng trên mẹt tre',
    flavorShort:
      'Gà đồi thịt chắc, da giòn vàng mật ong, dậy hương mắc khén, hạt dổi và lá chanh rừng.',
    localSpots: [
      {
        name: 'Khu ẩm thực Hồ Pá Khoang',
        area: 'Xã Mường Phăng, TP. Điện Biên Phủ',
        note: 'Các nhà hàng ven hồ phục vụ gà nướng than hoa cùng cơm lam.'
      },
      {
        name: 'Quán ăn đặc sản khu vực Đồi A1',
        area: 'Đường Hoàng Công Chất, TP. Điện Biên Phủ',
        note: 'Phù hợp cho đoàn khách và học sinh dừng chân dùng bữa trưa.'
      }
    ],
    culinaryGuide: {
      dishName: 'Gà nướng Mắc Khén',
      flavorProfile:
        'Vị béo nhẹ từ lớp da vàng giòn, thịt bên trong mọng nước thơm lừng hương gia vị núi cao không lẫn với bất kỳ vùng miền nào.',
      simpleSteps: [
        'Chọn gà đồi nặng khoảng 1,2–1,5 kg, làm sạch và để nguyên con ép phẳng.',
        'Ướp đều với mắc khén, hạt dổi nướng, sả băm, nghệ và chút mật ong.',
        'Nướng chậm trên than hoa khoảng 40–45 phút đến khi lớp da săn vàng bóng.'
      ],
      howToEnjoy:
        'Xé miếng vừa ăn, chấm kèm muối chẩm chéo vắt chanh và thưởng thức với xôi hoặc cơm lam.'
    },
    travelTips: [
      'Gà nướng ngon nhất khi dùng ngay lúc vừa nhấc khỏi bếp than, tránh để nguội làm da mất độ giòn.'
    ]
  },
  {
    id: 'canh-bon-mang-dang',
    name: 'Canh Bon & Măng đắng',
    origin: 'Đặc sản dân tộc Thái Điện Biên',
    category: 'Món chính',
    svgArt: 'canhbon',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D bát canh bon truyền thống trên mâm cơm gỗ',
    flavorShort:
      'Sự kết hợp độc đáo giữa dọc cây bon sánh mịn, da trâu giòn sần sật và vị măng đắng thanh hậu ngọt.',
    localSpots: [
      {
        name: 'Bản Phiêng Lơi',
        area: 'Xã Thanh Minh, TP. Điện Biên Phủ',
        note: 'Nơi giữ nguyên công thức nấu canh bon gia truyền qua nhiều thế hệ.'
      },
      {
        name: 'Chợ phiên Tả Sìn Thàng',
        area: 'Huyện Tủa Chùa',
        note: 'Tìm mua măng đắng tươi và cây bon rừng vào các phiên chợ cuối tuần.'
      }
    ],
    culinaryGuide: {
      dishName: 'Canh Bon da trâu & Măng đắng',
      flavorProfile:
        'Ban đầu chạm đầu lưỡi là chút đắng dịu của măng rừng và cà đắng, nhưng ngay sau đó là vị bùi béo, ngọt thanh lan tỏa rất dễ chịu.',
      simpleSteps: [
        'Tước sạch vỏ cây bon, luộc kỹ để loại bỏ chất gây ngứa.',
        'Ninh da trâu nướng với nước xương cho thật mềm.',
        'Thả cây bon, măng đắng, cà rừng và rau thơm vào nấu nhừ thành dạng canh sánh.'
      ],
      howToEnjoy:
        'Múc canh vào bát nhỏ ăn kèm cơm tẻ hoặc xôi nếp trong những ngày se lạnh vùng cao.'
    },
    travelTips: [
      'Mùa măng đắng ngon nhất là khoảng tháng 2 đến tháng 4 dương lịch khi mưa xuân vừa xuống.'
    ]
  },
  {
    id: 'banh-day-nguoi-mong',
    name: 'Bánh dày người Mông',
    origin: 'Văn hóa vùng cao Tủa Chùa & Điện Biên Đông',
    category: 'Bánh & Xôi',
    svgArt: 'banhday',
    sceneType: 'cuisine',
    sceneCaption: 'Mô hình 3D chiếc bánh dày tròn trắng mịn trên lá chuối xanh',
    flavorShort:
      'Chiếc bánh trắng tròn tượng trưng cho mặt trăng, mặt trời; giã tay nhuyễn mịn, dẻo thơm lừng.',
    localSpots: [
      {
        name: 'Chợ phiên Tủa Chùa & Tả Sìn Thàng',
        area: 'Huyện Tủa Chùa, Điện Biên',
        note: 'Bánh dày mới giã nóng hổi, nướng trên bếp than hoặc rán giòn.'
      },
      {
        name: 'Chợ Mường Thanh',
        area: 'TP. Điện Biên Phủ',
        note: 'Có bán bánh dày truyền thống gói lá chuối mỗi sáng.'
      }
    ],
    culinaryGuide: {
      dishName: 'Bánh dày truyền thống người Mông',
      flavorProfile:
        'Vỏ bánh dẻo quánh, mịn màng, giữ trọn hương thơm nguyên chất của gạo nếp nương, khi nướng lên phồng giòn rụm bên ngoài mà vẫn mềm bên trong.',
      simpleSteps: [
        'Đồ chín xôi nếp nương thật dẻo bằng chõ gỗ.',
        'Đổ xôi nóng vào máng gỗ đẽo thủ công, dùng chày gỗ giã liên tục đến khi hạt nếp nhuyễn mịn hoàn toàn.',
        'Thoa chút lòng đỏ trứng hoặc dầu thực vật lên tay rồi nặn thành từng chiếc bánh tròn dẹt, gói trong lá chuối tươi.'
      ],
      howToEnjoy:
        'Có thể ăn trực tiếp với mật ong rừng, đường phên, hoặc cắt miếng nướng trên than hồng cho phồng giòn.'
    },
    travelTips: [
      'Ghé thăm vùng cao Tủa Chùa hoặc Mường Nhé dịp giáp Tết để xem người dân giã bánh dày bên cối gỗ truyền thống.'
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Loài hoa trắng tinh khôi nào được xem là biểu tượng mùa xuân của núi rừng Điện Biên, nở rộ nhất vào tháng 3 hàng năm?',
    options: ['Hoa Tam Giác Mạch', 'Hoa Ban trắng', 'Hoa Dã Quỳ', 'Hoa Đỗ Quyên'],
    correctIndex: 1,
    explanation:
      'Hoa Ban trắng là biểu tượng văn hóa gắn liền với truyền thuyết tình yêu thủy chung của đồng bào Thái và Lễ hội Hoa Ban nổi tiếng tại Điện Biên vào tháng 3.'
  },
  {
    id: 2,
    question: 'Cột mốc ngã ba biên giới cực Tây A Pa Chải (Việt Nam – Lào – Trung Quốc) nằm ở huyện nào của tỉnh Điện Biên?',
    options: ['Huyện Tuần Giáo', 'Huyện Tủa Chùa', 'Huyện Mường Nhé', 'Huyện Điện Biên Đông'],
    correctIndex: 2,
    explanation:
      'Cực Tây A Pa Chải tọa lạc trên đỉnh Khoan La San thuộc xã Sín Thầu, huyện Mường Nhé — nơi nổi tiếng với câu nói "Một tiếng gà gáy ba nước cùng nghe".'
  },
  {
    id: 3,
    question: 'Món "Pa Pỉnh Tộp" trứ danh của người Thái ở Điện Biên được chế biến theo cách đặc biệt nào?',
    options: [
      'Cá suối mổ dọc sống lưng, nhồi gia vị rồi gập đôi nướng than hoa',
      'Thịt lợn hun khói trên gác bếp củi nhãn suốt 2 tháng',
      'Gạo nếp nương ngâm lá rừng rồi đồ chín thành năm màu',
      'Măng đắng luộc chấm với tương ớt và gừng giã nhuyễn'
    ],
    correctIndex: 0,
    explanation:
      '"Pa Pỉnh Tộp" trong tiếng Thái nghĩa là cá nướng gập: cá suối được mổ dọc sống lưng, nhồi sả, rau thơm, mắc khén rồi gập đôi đầu – đuôi kẹp tre nướng than.'
  },
  {
    id: 4,
    question: 'Loại gia vị rừng đặc trưng nào được mệnh danh là "linh hồn" trong nước chấm Chẩm chéo và thịt trâu gác bếp Tây Bắc?',
    options: ['Hoa hồi Lạng Sơn', 'Hạt Mắc Khén', 'Quế Trà My', 'Tiêu Phú Quốc'],
    correctIndex: 1,
    explanation:
      'Hạt Mắc Khén có mùi thơm nồng ấm và vị tê nhẹ đặc trưng, tạo nên hương vị không thể trộn lẫn cho thịt trâu gác bếp, Pa Pỉnh Tộp và bát chẩm chéo.'
  },
  {
    id: 5,
    question: 'Cánh đồng lớn nhất vùng Tây Bắc nằm ngay tại lòng chảo Điện Biên Phủ bên dòng sông Nậm Rốm có tên là gì?',
    options: ['Cánh đồng Mường Lò', 'Cánh đồng Mường Thanh', 'Cánh đồng Mường Than', 'Cánh đồng Mường Tấc'],
    correctIndex: 1,
    explanation:
      'Theo câu truyền miệng "Nhất Thanh, nhì Lò, tam Than, tứ Tấc", cánh đồng Mường Thanh tại Điện Biên đứng đầu bốn đại vựa lúa của núi rừng Tây Bắc.'
  }
];
