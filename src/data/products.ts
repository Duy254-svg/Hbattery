import { BatteryProduct, DeviceRecommendation } from '../types/battery';

const RAW_PRODUCTS: BatteryProduct[] = [
  // --- 1. PIN TIỂU AA & PIN ĐŨA AAA KIỀM ALKALINE (PHỔ BIẾN NHẤT THỊ TRƯỜNG) ---
  {
    id: 'h-aa-alkaline',
    name: 'HBattery Ultra Alkaline AA (LR6)',
    series: 'Ultra Alkaline Series',
    tagline: 'Pin tiểu 1.5V kiềm cao cấp - Bền gấp 12 lần pin thường',
    code: 'LR6 / MN1500 / AM3',
    size: 'AA',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '2,950 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 54°C',
    badge: 'Bán chạy số 1',
    description: 'Dòng pin kiềm AA cao cấp bán chạy số 1 của HBattery. Ứng dụng công nghệ lõi High-Density Zinc và màng ngăn ion mật độ cao, giúp cung cấp điện áp ổn định liên tục cho khóa cửa vân tay, chuột máy tính không dây, micro karaoke gia đình và đồ chơi cao cấp.',
    features: [
      'Công nghệ chống rò rỉ PowerLock kép 10 năm không chảy nước rỉ sét',
      'Thời hạn lưu kho bảo quản lên tới 10 năm trong điều kiện tiêu chuẩn',
      'Không chứa Thủy ngân (0% Hg) và Cadmium (0% Cd) - an toàn gia đình',
      'Đạt chuẩn kiểm định an toàn quốc tế IEC 60086'
    ],
    recommendedDevices: [
      'Khóa cửa thông minh vân tay (Kaadas, Yale, Bosch, Samsung, Philips)',
      'Chuột máy tính không dây & Bàn phím Bluetooth (Logitech, Microsoft)',
      'Micro hát karaoke gia đình & Sân khấu',
      'Đồ chơi xe điều khiển từ xa có động cơ tốc độ cao',
      'Đèn pin dã ngoại & Máy đo huyết áp điện tử'
    ],
    warningNote: 'Pin dùng 1 lần (Primary Battery). Tuyệt đối không cắm vào dock sạc pin.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên', count: 2, price: 32000 },
      { id: 'p-4', name: 'Vỉ 4 viên (Khuyên dùng)', count: 4, price: 59000, isPopular: true },
      { id: 'p-10', name: 'Hộp 10 viên (Tiết kiệm)', count: 10, price: 139000 },
      { id: 'p-40', name: 'Thùng 40 viên (Công trình / Đại lý)', count: 40, price: 499000 }
    ],
    rating: 4.95,
    reviewCount: 3850,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-600 to-blue-800',
      accent: '#0284c7',
      border: 'border-sky-500/30'
    }
  },
  {
    id: 'h-aaa-alkaline',
    name: 'HBattery Ultra Alkaline AAA (LR03)',
    series: 'Ultra Alkaline Series',
    tagline: 'Pin đũa 1.5V kích thước nhỏ - Chuyên Remote Tivi, Điều hòa & Nhiệt kế',
    code: 'LR03 / MN2400 / Micro',
    size: 'AAA',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '1,250 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 54°C',
    badge: 'Khuyên dùng cho Remote',
    description: 'Dòng pin đũa kiềm AAA bán chạy nhất cho các loại điều khiển từ xa Remote Tivi giọng nói, điều hòa không khí, chuột không dây và nhiệt kế điện tử. Điện áp 1.5V mạnh mẽ và không bao giờ rỉ nước làm hỏng lò xo điều khiển.',
    features: [
      'Vỏ thép dập nguyên khối chống gỉ sét và chống rò rỉ dung dịch kiềm',
      'Tuổi thọ lưu kho 10 năm vẫn giữ nguyên 95% năng lượng',
      'Dòng xả tức thời mạnh mẽ cho Remote giọng nói có kết nối Bluetooth',
      'Đạt chuẩn xuất khẩu an toàn quốc tế'
    ],
    recommendedDevices: [
      'Remote Smart TV (Samsung, Sony Voice, LG Magic Remote)',
      'Điều khiển điều hòa nhiệt độ (Panasonic, Daikin, Casper, LG, Toshiba)',
      'Nhiệt kế điện tử kẹp nách & Đo trán (Microlife, Omron)',
      'Chuột máy tính quang học không dây',
      'Đèn pin mini móc chìa khóa'
    ],
    warningNote: 'Pin dùng 1 lần (Primary Battery). Không cắm sạc.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên', count: 2, price: 30000 },
      { id: 'p-4', name: 'Vỉ 4 viên (Khuyên dùng)', count: 4, price: 55000, isPopular: true },
      { id: 'p-10', name: 'Hộp 10 viên', count: 10, price: 129000 },
      { id: 'p-40', name: 'Thùng 40 viên', count: 40, price: 460000 }
    ],
    rating: 4.94,
    reviewCount: 3620,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-600 to-blue-800',
      accent: '#0284c7',
      border: 'border-sky-500/30'
    }
  },

  // --- 2. PIN CÚC ÁO LITHIUM 3V (CHÌA KHÓA SMARTKEY XE HƠI, XE MÁY & CMOS) ---
  {
    id: 'h-cr2032-coin',
    name: 'HBattery Coin Master CR2032 3V',
    series: 'Coin Master Series',
    tagline: 'Vua pin cúc áo 3V cho chìa khóa Smartkey xe máy, Ô tô & PC CMOS',
    code: 'CR2032 / DL2032 / ECR2032',
    size: 'CR2032',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '240 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Chìa khóa xe khuyên dùng',
    description: 'Mẫu pin cúc áo phổ biến nhất toàn cầu. Chuyên dụng cho chìa khóa thông minh Smartkey xe máy Honda (SH, Vision, Lead, AirBlade), Smartkey ô tô (Toyota, Hyundai, Kia, Mazda, Ford), pin bo mạch chủ máy tính PC CMOS và cân sức khỏe điện tử.',
    features: [
      'Điện áp 3.0V chuẩn Lithium cung cấp khoảng cách phát sóng tìm xe xa trên 20 mét',
      'Hạn bảo quản 10 năm tại nhiệt độ phòng',
      'Mép pin dập inox SUS304 chống oxy hóa và rò rỉ dung môi bảo vệ bo mạch khóa xe',
      'Hoạt động nhạy bén trong mọi điều kiện thời tiết mưa nắng'
    ],
    recommendedDevices: [
      'Smartkey xe máy Honda (SH 150/350, Vision, AirBlade, Lead, Vario, Winner X)',
      'Smartkey xe hơi (Toyota Vios/Cross/Fortuner, Hyundai Accent/SantaFe, Kia K3/Seltos)',
      'Pin CMOS máy tính bàn PC & Laptop (giữ giờ hệ thống BIOS)',
      'Cân điện tử sức khỏe gia đình & Cân nhà bếp',
      'Cảm biến cửa thông minh Zigbee / Apple HomeKit'
    ],
    warningNote: 'Để xa tầm tay trẻ em. Không được nuốt hoặc làm ngắn mạch 2 mặt cực.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 18000 },
      { id: 'p-5', name: 'Vỉ 5 viên (Khuyên dùng)', count: 5, price: 79000, isPopular: true },
      { id: 'p-20', name: 'Hộp 20 viên cho thợ khóa / gara', count: 20, price: 280000 }
    ],
    rating: 4.96,
    reviewCount: 3410,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 to-sky-900',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2025-coin',
    name: 'HBattery Coin Master CR2025 3V',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo mỏng 2.5mm cho chìa khóa xe Mercedes, Audi, Mazda & Remote quạt',
    code: 'CR2025 / DL2025 / ECR2025',
    size: 'CR2025',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '165 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Chìa khóa xe Đức',
    description: 'Độ mỏng 2.5mm vừa vặn hoàn hảo cho các chìa khóa remote xe hơi mỏng của Mercedes-Benz, Audi, Mazda, Nissan và các loại remote mỏng dẹt điều khiển quạt, đèn led trang trí.',
    features: [
      'Độ mỏng 2.5mm thiết kế chuẩn xác không kẹt khay chìa khóa mỏng',
      'Điện thế 3.0V Lithium ổn định cao',
      'Chống rò rỉ dung môi hóa học bảo vệ bo mạch chìa khóa đắt tiền',
      'Bảo quản lưu kho 10 năm'
    ],
    recommendedDevices: [
      'Chìa khóa xe Mercedes-Benz (C-Class, E-Class, GLC, S-Class)',
      'Chìa khóa xe Audi (A4, A6, Q5, Q7)',
      'Chìa khóa xe Mazda 3, Mazda CX-5 đời mới',
      'Remote điều khiển quạt trần Panasonic, KDK, quạt đứng Mitsubishi'
    ],
    warningNote: 'Kiểm tra kỹ mã số CR2025 in trên viên pin cũ trước khi đặt mua.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 18000 },
      { id: 'p-5', name: 'Vỉ 5 viên (Khuyên dùng)', count: 5, price: 79000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 1900,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 to-sky-900',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2016-coin',
    name: 'HBattery Coin Master CR2016 3V',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo siêu mỏng 1.6mm cho đồng hồ Casio G-Shock & Remote xe',
    code: 'CR2016 / DL2016 / ECR2016',
    size: 'CR2016',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '90 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Đồng hồ Casio G-Shock',
    description: 'Dòng pin cúc áo 3V siêu mỏng chỉ 1.6mm, được sử dụng phổ biến nhất trong các dòng đồng hồ thể thao điện tử Casio G-Shock, Baby-G và chìa khóa remote xe hơi.',
    features: [
      'Độ mỏng chuẩn xác 1.6mm cho khe pin hẹp',
      'Khả năng chống chấn động và chống thấm cao',
      'Tuổi thọ sử dụng 2 - 3 năm trong đồng hồ G-Shock'
    ],
    recommendedDevices: [
      'Đồng hồ thể thao Casio G-Shock, Baby-G, Data Bank',
      'Chìa khóa remote xe hơi Toyota đời cũ, Lexus',
      'Thẻ từ kiểm soát thang máy và gửi xe chung cư'
    ],
    warningNote: 'Để xa tầm tay trẻ em.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 18000 },
      { id: 'p-5', name: 'Vỉ 5 viên', count: 5, price: 79000, isPopular: true }
    ],
    rating: 4.9,
    reviewCount: 1550,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 to-sky-900',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr1632-coin',
    name: 'HBattery Coin Master CR1632 3V',
    series: 'Coin Master Series',
    tagline: 'Chuyên dụng chìa khóa Smartkey Toyota Camry, Lexus, Hilux, Altis',
    code: 'CR1632 / DL1632 / ECR1632',
    size: 'CR1632',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '140 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Smartkey Toyota/Lexus',
    description: 'Kích thước đường kính 16mm và dày 3.2mm, chuẩn chìa khóa nguyên bản cho các dòng xe Toyota và Lexus tại Việt Nam.',
    features: [
      'Chuẩn chân khay chìa khóa Toyota/Lexus không bị lỏng lẻo',
      'Sóng phát xa, nhận diện nổ máy tức thì',
      'Chống chảy nước 100%'
    ],
    recommendedDevices: [
      'Chìa khóa Smartkey Toyota Camry, Hilux, Corolla Altis, Land Cruiser Prado',
      'Chìa khóa Lexus RX350, NX200t, ES250, GX460',
      'Cảm biến áp suất lốp ô tô TPMS'
    ],
    warningNote: 'Kiểm tra đúng mã CR1632 trước khi thay.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 22000 },
      { id: 'p-5', name: 'Vỉ 5 viên', count: 5, price: 95000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 1420,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 to-sky-900',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-lr44-micro',
    name: 'HBattery Micro Alkaline LR44 (AG13 / A76)',
    series: 'Micro Alkaline Series',
    tagline: 'Pin cúc áo 1.5V quốc dân - Thước kẹp, máy tính học sinh & đồ chơi',
    code: 'LR44 / AG13 / A76 / L1154',
    size: 'LR44',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '150 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 50°C',
    badge: 'Phổ biến cho đồ chơi',
    description: 'Mẫu pin cúc áo 1.5V thông dụng nhất cho thước kẹp cơ khí điện tử, máy tính bỏ túi học sinh Casio, đồ chơi trẻ em phát nhạc, đèn laser và bút thử điện.',
    features: [
      'Điện áp 1.5V chuẩn mực, dòng điện ổn định',
      'Vỏ mạ niken sáng bóng chống rỉ sét',
      'Chống rò rỉ dung dịch bảo vệ khay pin thiết bị'
    ],
    recommendedDevices: [
      'Thước kẹp cơ khí điện tử kỹ thuật số Mitutoyo',
      'Máy tính bỏ túi học sinh Casio fx-570, fx-580VNX',
      'Đồ chơi trẻ em phát sáng, xe mô hình phát nhạc',
      'Bút soi laser & Nhiệt kế điện tử'
    ],
    warningNote: 'Để xa tầm tay trẻ nhỏ để tránh nuốt phải.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên lẻ', count: 2, price: 16000 },
      { id: 'p-10', name: 'Vỉ 10 viên (Khuyên dùng)', count: 10, price: 49000, isPopular: true }
    ],
    rating: 4.9,
    reviewCount: 2200,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 to-blue-900',
      accent: '#0284c7',
      border: 'border-blue-400/30'
    }
  },

  // --- 3. BÌNH ẮC QUY KHÔ XE MÁY & XE ĐẠP ĐIỆN VRLA (CỰC KỲ PHỔ BIẾN) ---
  {
    id: 'h-accu-12v-5ah',
    name: 'HBattery Motorcycle VRLA 12V-5Ah',
    series: 'Motorcycle Pro Series',
    tagline: 'Ắc quy khô xe máy miễn bảo dưỡng - Chuyên Honda Wave, Vision, Lead, AirBlade & Yamaha',
    code: '12V-5Ah / YTX5L-BS',
    size: '12V-5Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '5,000 mAh (5Ah)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuyên Xe Máy Phổ Thông',
    description: 'Dòng ắc quy khô VRLA AGM xe máy bán chạy số 1. Dành cho 90% dòng xe máy phổ thông tại Việt Nam: Honda Wave Alpha/RSX, Vision, Lead 125, AirBlade 125/150, Future, Yamaha Exciter 135/150, Sirius, Grande. Đề nổ nhạy bén ngay cả buổi sáng lạnh.',
    features: [
      'Công nghệ sợi thủy tinh AGM thấm hút axit 100% không lo trào axit làm mục sườn xe',
      'Dòng khởi động tức thời CCA 95A đề nổ cực nhạy, tiếng máy êm ái',
      'Bản cực chì-canxi siêu bền chống tự phóng điện, để xe cả tháng không hết bình',
      'Thiết kế lắp đặt chuẩn zin, không cần châm nước định kỳ'
    ],
    recommendedDevices: [
      'Honda Wave Alpha, Wave RSX, Future 125 Fi, Blade 110',
      'Honda Vision (tất cả các đời), Lead 125, AirBlade 125/150',
      'Yamaha Exciter 135 / 150, Sirius Fi, Jupiter Fi, Grande, Janus',
      'Suzuki Viva, Axelo, Raider 150'
    ],
    warningNote: 'Ắc quy nạp sạc lại được. Điện áp sạc tiêu chuẩn 13.8V - 14.4V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình ắc quy 12V-5Ah chính hãng (Bảo hành 9 tháng)', count: 1, price: 295000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 2980,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-900 to-sky-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-12v-7ah',
    name: 'HBattery Motorcycle VRLA 12V-7Ah',
    series: 'Motorcycle Pro Series',
    tagline: 'Ắc quy khô dung lượng lớn 7Ah - Dành cho Honda SH 150i/350i, Vespa GTS & môtô PKL',
    code: '12V-7Ah / YTX7L-BS',
    size: '12V-7Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '7,000 mAh (7Ah)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuyên Xe Ga Lớn & SH',
    description: 'Ắc quy khởi động công suất lớn 7Ah chuyên dụng cho xe tay ga hạng sang phân khối lớn như Honda SH 150i, SH 300i/350i, Vespa GTS, Sprint 150, Yamaha NVX 155 và các dòng xe có hệ thống Idling Stop đèn LED công suất cao.',
    features: [
      'Dòng phóng CCA 125A khởi động tức thì động cơ nén cao',
      'Dung lượng 7Ah dồi dào, cấp điện ổn định cho khóa Smartkey và đèn pha LED',
      'Miễn bảo dưỡng hoàn toàn, kín khí 100%'
    ],
    recommendedDevices: [
      'Honda SH 125i, SH 150i, SH 300i, SH 350i (tất cả các đời)',
      'Vespa GTS 150/300, Vespa Sprint 150, Primavera 150',
      'Yamaha NVX 155, TFX 150, R15 V3, MT-15',
      'Honda CBR150R, CB150R'
    ],
    warningNote: 'Đảm bảo sạc đầy bình trước khi lắp ráp vào xe.',
    packOptions: [
      { id: 'p-1', name: '1 Bình ắc quy 12V-7Ah chính hãng (Bảo hành 9 tháng)', count: 1, price: 385000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 1650,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-900 to-sky-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-12v-12ah',
    name: 'HBattery Electric Vehicle VRLA 12V-12Ah',
    series: 'EV Deep Cycle Series',
    tagline: 'Ắc quy xả sâu cho xe đạp điện 48V, loa kéo karaoke & xe điện trẻ em',
    code: '12V-12Ah / 6-DZF-12',
    size: '12V-12Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '12,000 mAh (12Ah)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuyên Xe Đạp Điện',
    description: 'Bình ắc quy công nghệ Deep Cycle xả sâu chuyên dùng ghép bộ 4 bình (48V-12Ah) cho xe đạp điện Asama, Nijia, Cap-A, Giant và cấp nguồn cho loa kéo hát karaoke dã ngoại.',
    features: [
      'Bản cực chì dày chuyên dụng cho chu kỳ nạp xả sâu trên 550 lần',
      'Quãng đường di chuyển 45 - 55km mỗi lần sạc đầy',
      'Chống chai phù bình khi sạc qua đêm'
    ],
    recommendedDevices: [
      'Xe đạp điện Nijia, Asama, Giant 133S, Cap-A (bộ 4 bình 48V)',
      'Loa kéo di động hát karaoke công suất lớn',
      'Xe ô tô điện trẻ em 2 chỗ ngồi',
      'Bộ lưu điện dự phòng gia đình'
    ],
    warningNote: 'Nên sạc ngay sau khi đi xe về, không để ắc quy cạn kiệt trong thời gian dài.',
    packOptions: [
      { id: 'p-1', name: '1 Bình lẻ 12V-12Ah', count: 1, price: 360000 },
      { id: 'p-4', name: 'Trọn bộ 4 bình cho xe đạp điện 48V (Tặng dây cầu nối)', count: 4, price: 1390000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 2150,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-500/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-12v-20ah',
    name: 'HBattery Graphene PowerMax EV 12V-22Ah',
    series: 'EV Graphene Deep Cycle',
    tagline: 'Ắc quy xe máy điện Graphene siêu bền - Chuyên VinFast, Pega, Yadea, Dibao',
    code: '12V-22Ah / 6-DZF-22 Graphene',
    size: '12V-22Ah-Graphene',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '22,000 mAh (22Ah)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuyên Xe Máy Điện 60V-72V',
    description: 'Ắc quy xe máy điện công nghệ phủ Graphene siêu dẫn thế hệ mới. Ghép bộ 5 bình (60V) hoặc 6 bình (72V) cho xe máy điện VinFast Klara S, Feliz, Pega Aura, Yadea G5, Xmen, Dibao Pansy. Tuổi thọ tăng gấp 2.5 lần ắc quy thông thường.',
    features: [
      'Điện cực Graphene nano chịu hơn 1,300 chu kỳ nạp xả sâu',
      'Quãng đường di chuyển lên tới 80 - 95km cho mỗi lần sạc',
      'Hỗ trợ dòng sạc nhanh 3A - 4A an toàn không nóng bình',
      'Vỏ nhựa ABS chịu nhiệt và chống rung chấn mặt đường'
    ],
    recommendedDevices: [
      'Xe máy điện VinFast Feliz, Klara S (bản ắc quy), Tempest',
      'Xe máy điện Pega Newtech, Aura, Xmen, Vespa Dibao',
      'Xe máy điện Yadea G5, Ulike, BuyE',
      'Hệ thống lưu trữ điện mặt trời và kích điện Inverter 220V'
    ],
    warningNote: 'Sử dụng sạc xe máy điện thông minh tự ngắt đúng điện áp của bộ bình.',
    packOptions: [
      { id: 'p-1', name: '1 Bình lẻ 12V-22Ah Graphene', count: 1, price: 490000 },
      { id: 'p-5', name: 'Bộ 5 bình 60V cho xe máy điện (Khuyên dùng)', count: 5, price: 2350000, isPopular: true },
      { id: 'p-6', name: 'Bộ 6 bình 72V cho xe máy điện phân khối lớn', count: 6, price: 2790000 }
    ],
    rating: 4.97,
    reviewCount: 1600,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/50'
    },
    isRechargeable: true,
    rechargeCycles: 1300
  },
  {
    id: 'h-accu-12v-7-2ah',
    name: 'HBattery Standby VRLA AGM 12V-7.2Ah',
    series: 'UPS & Security Series',
    tagline: 'Ắc quy lưu điện chuyên dụng cho Bộ lưu điện UPS & Motor cửa cuốn Austdoor',
    code: '12V-7.2Ah / F2 Terminal',
    size: '12V-7.2Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '7,200 mAh (7.2Ah)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Chuyên Cửa Cuốn & UPS',
    description: 'Mẫu ắc quy tiêu chuẩn trong mọi bộ lưu điện máy vi tính UPS (APC, Santak, Eaton) và hộp lưu điện cửa cuốn gia đình Austdoor, Bossdoor, Titadoor. Hoạt động chế độ sạc đệm Standby liên tục 3-5 năm không giảm hiệu suất.',
    features: [
      'Được thiết kế tối ưu cho chế độ sạc đệm Float Charge 24/7',
      'Đầu cọc F2 (6.35mm) cắm chuẩn khay UPS và hộp cửa cuốn',
      'Chống rò rỉ khí độc, an toàn đặt trong phòng làm việc'
    ],
    recommendedDevices: [
      'Bộ lưu điện UPS máy tính APC, Santak 500VA / 1000VA',
      'Hộp lưu điện cửa cuốn Austdoor, Bossdoor, Hanotech',
      'Hệ thống báo động chống trộm & Camera giám sát dự phòng',
      'Thang máy cứu hộ tự động ARD'
    ],
    warningNote: 'Thay thế định kỳ sau 3 - 4 năm để đảm bảo cửa cuốn luôn mở được khi cúp điện.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-7.2Ah chính hãng', count: 1, price: 285000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 bình (Thay cho bộ lưu điện 24V)', count: 2, price: 550000 }
    ],
    rating: 4.94,
    reviewCount: 1700,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-900 to-sky-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-agm-car-12v-70ah',
    name: 'HBattery Ô Tô AGM Start-Stop 12V 70Ah (LN3 / DIN70)',
    series: 'Automotive AGM Start-Stop',
    tagline: 'Ắc quy ô tô AGM cao cấp CCA 760A - Chuyên Mercedes, BMW, Audi, Mazda i-Stop',
    code: 'DIN70 / LN3 / 12V-70Ah AGM',
    size: '12V-70Ah-AGM',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '70,000 mAh (70Ah)',
    shelfLifeYears: 6,
    operatingTemp: '-30°C đến 75°C',
    badge: 'Ắc Quy Ô Tô Start-Stop',
    description: 'Ắc quy công nghệ sợi thủy tinh AGM cao cấp cho xe hơi có hệ thống ngắt động cơ tạm thời Start-Stop (Mazda i-Stop, Mercedes ECO Start/Stop, BMW, Audi, Hyundai, Kia, Ford). Khởi động cực mạnh CCA 760A và tuổi thọ gấp 3 lần ắc quy nước.',
    features: [
      'Công nghệ AGM VRLA tiếp nhận dòng sạc nhanh gấp 4 lần khi xe phanh tái sinh',
      'Dòng khởi động lạnh cực đại CCA 760A nổ máy êm ru trong 0.3 giây',
      'Độ bền chịu hơn 300,000 lần khởi động Start-Stop',
      'Kín khí hoàn toàn 100%, có thể đặt trong cốp sau xe sang mà không mùi axit'
    ],
    recommendedDevices: [
      'Mazda 3, Mazda 6, Mazda CX-5, CX-8 (bản i-Stop)',
      'Mercedes-Benz C200, C300, E200, E300, GLC 200/300',
      'BMW 320i, 520i, X3, X5',
      'Hyundai SantaFe, Tucson, Kia Sorento, Carnival, Ford Everest'
    ],
    warningNote: 'Trọng lượng 20.5kg. Cần kỹ thuật viên hỗ trợ cài đặt lại cảm biến BMS trên xe ô tô sau khi thay thế.',
    packOptions: [
      { id: 'p-1', name: '1 Bình ắc quy AGM 12V-70Ah (Bảo hành chính hãng 18 tháng)', count: 1, price: 2950000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 850,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-950 via-sky-950 to-black',
      accent: '#38bdf8',
      border: 'border-sky-400/50'
    },
    isRechargeable: true,
    rechargeCycles: 1500
  },

  // --- 4. PIN SẠC LI-ION 18650, 21700 & SẠC NI-MH (RẤT PHỔ BIẾN) ---
  {
    id: 'h-18650-li-ion',
    name: 'HBattery Pro Li-ion 18650 3.7V 3,500mAh (Dòng Xả 10A)',
    series: 'Li-ion Pro Series',
    tagline: 'Pin sạc 18650 dung lượng thật 3,500mAh - Đèn pin siêu sáng, quạt tích điện & loa',
    code: '18650-3.7V-3500mAh',
    size: '18650',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '3,500 mAh (10A Drain)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Pin Sạc 18650 Bán Chạy',
    description: 'Dòng pin sạc Lithium-ion 18650 dung lượng cao nhất 3,500mAh. Chuyên dùng cho đèn pin tuần tra siêu sáng, quạt tích điện mini cầm tay, loa Bluetooth kéo, micro không dây sạc lại và phục hồi pin laptop, máy khoan.',
    features: [
      'Dung lượng chuẩn xác 3,500mAh không báo ảo',
      'Dòng xả liên tục 10A không sụt áp khi đèn pin bật nấc Turbo',
      'Tái sạc hơn 1,000 lần, tiết kiệm hàng triệu đồng mua pin',
      'Tích hợp van xả áp an toàn chống cháy nổ'
    ],
    recommendedDevices: [
      'Đèn pin siêu sáng dã ngoại (Convoy, Fenix, Sofirn, Nitecore)',
      'Quạt tích điện để bàn mini & Quạt cầm tay mùa hè',
      'Loa Bluetooth di động và micro sạc karaoke',
      'Máy khoan pin, máy vặn vít cầm tay'
    ],
    warningNote: 'Sử dụng bộ sạc pin Li-ion chuẩn 4.2V tự ngắt. Không để pin cạn kiệt dưới 2.5V.',
    packOptions: [
      { id: 'p-1', name: '1 Viên lẻ 18650 (Đầu lồi Button-top)', count: 1, price: 95000 },
      { id: 'p-2', name: 'Cặp 2 viên + Tặng hộp bảo vệ pin (Khuyên dùng)', count: 2, price: 180000, isPopular: true },
      { id: 'p-4', name: 'Hộp 4 viên cho đèn pin chuyên nghiệp', count: 4, price: 340000 }
    ],
    rating: 4.96,
    reviewCount: 2750,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-600 via-blue-700 to-slate-900',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },
  {
    id: 'h-aa-nimh',
    name: 'HBattery ReCharge Pro Ni-MH AA 1.2V 2,600mAh',
    series: 'Ni-MH Eco Rechargeable',
    tagline: 'Pin sạc AA tái sử dụng 2,100 lần - Hồi đèn Flash cực nhanh, giữ 85% pin sau 1 năm',
    code: 'HR6 / AA Ni-MH 2600mAh',
    size: 'AA',
    chemistry: 'nimh',
    voltage: '1.2V',
    capacity: '2,600 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 50°C',
    badge: 'Tái Sạc 2,100 Lần',
    description: 'Pin sạc Ni-MH kích thước AA thế hệ mới với công nghệ tự xả thấp LSD (Low Self-Discharge). Hồi đèn flash máy ảnh cực nhanh, chạy micro karaoke bền bỉ cả ngày. Thay thế hoàn toàn hàng trăm vỉ pin dùng 1 lần, bảo vệ môi trường.',
    features: [
      'Dung lượng thực 2,600 mAh xả dòng tải cao cực kỳ ổn định',
      'Tái sạc lại hơn 2,100 lần nạp xả',
      'Công nghệ LSD giữ 85% điện tích sau 1 năm không sử dụng',
      'Không bị hiệu ứng nhớ (Memory effect), có thể sạc nhồi bất cứ lúc nào'
    ],
    recommendedDevices: [
      'Đèn Flash máy ảnh chuyên nghiệp (Canon, Nikon, Godox)',
      'Tay cầm chơi game không dây Xbox One / Series X',
      'Micro karaoke sân khấu và gia đình hát nhiều giờ',
      'Đồ chơi xe điều khiển từ xa cao cấp'
    ],
    warningNote: 'Sử dụng bộ sạc chuyên dụng cho pin Ni-MH (1.2V).',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên sạc AA', count: 2, price: 120000 },
      { id: 'p-4', name: 'Vỉ 4 viên sạc AA (Khuyên dùng)', count: 4, price: 220000, isPopular: true },
      { id: 'p-combo', name: 'Bộ 4 viên AA + Kèm đốc sạc thông minh 4 cổng LCD', count: 4, price: 420000 }
    ],
    rating: 4.95,
    reviewCount: 2420,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-600 via-teal-700 to-slate-900',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 2100
  },
  {
    id: 'h-aaa-nimh',
    name: 'HBattery ReCharge Pro Ni-MH AAA 1.2V 1,100mAh',
    series: 'Ni-MH Eco Rechargeable',
    tagline: 'Pin sạc đũa AAA sạc lại 2,100 lần - Máy cạo râu, đồ chơi & Remote',
    code: 'HR03 / AAA Ni-MH 1100mAh',
    size: 'AAA',
    chemistry: 'nimh',
    voltage: '1.2V',
    capacity: '1,100 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 50°C',
    badge: 'Tái Sạc 2,100 Lần',
    description: 'Pin đũa AAA sạc lại dung lượng cao 1,100mAh. Giải pháp kinh tế tuyệt đối cho máy cạo râu, máy tỉa lông mũi, bàn chải điện, đồ chơi trẻ em và các loại điều khiển sử dụng thường xuyên.',
    features: [
      'Tái sạc 2,100 lần bền bỉ trên 8 năm',
      'Dung lượng 1,100mAh duy trì lực quay động cơ mạnh mẽ',
      'Giữ pin lâu dài không tự tiêu hao'
    ],
    recommendedDevices: [
      'Máy cạo râu điện Philips, Panasonic',
      'Bàn chải đánh răng điện Oral-B',
      'Đồ chơi tàu hỏa, ô tô điều khiển dùng pin đũa',
      'Chuột máy tính văn phòng sử dụng hàng ngày'
    ],
    warningNote: 'Sử dụng bộ sạc pin Ni-MH tiêu chuẩn.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên sạc AAA', count: 2, price: 110000 },
      { id: 'p-4', name: 'Vỉ 4 viên sạc AAA (Khuyên dùng)', count: 4, price: 195000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 1750,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-600 via-teal-700 to-slate-900',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 2100
  },

  // --- 5. PIN VUÔNG 9V & PIN ĐẠI D BẾP GAS (THIẾT YẾU CHO MỌI NHÀ) ---
  {
    id: 'h-9v-alkaline',
    name: 'HBattery Ultra Alkaline 9V (6LR61)',
    series: 'Ultra Alkaline Series',
    tagline: 'Pin vuông 9V kiềm cao cấp - Micro không dây, Đàn Guitar & Báo cháy',
    code: '6LR61 / 9V Block / MN1604',
    size: '9V',
    chemistry: 'alkaline',
    voltage: '9.0V',
    capacity: '650 mAh',
    shelfLifeYears: 7,
    operatingTemp: '-20°C đến 54°C',
    badge: 'Pin Vuông 9V Cao Cấp',
    description: 'Pin khối vuông 9.0V công nghệ kiềm Alkaline xả dòng ổn định cho micro không dây sân khấu, bộ tiền khuếch đại Equalizer đàn guitar thùng/guitar điện, thiết bị đo đồng hồ vạn năng VOM và đầu báo khói PCCC.',
    features: [
      'Điện áp 9.0V mạnh mẽ không gây rè tiếng micro khi hát to',
      'Chống rỉ sét cọc bấm 9V bằng lớp mạ niken kép',
      'Tuổi thọ lưu kho 7 năm'
    ],
    recommendedDevices: [
      'Micro không dây Shure, Sennheiser, BBS karaoke',
      'Đàn guitar acoustic gắn EQ (Fishman, Fender)',
      'Đồng hồ đo vạn năng VOM (Kyoritsu, Sanwa, Fluke)',
      'Đầu báo khói, báo cháy gia đình và tòa nhà PCCC'
    ],
    warningNote: 'Lắp đúng cọc dương tròn (+) và cọc âm lục giác (-).',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 42000, isPopular: true },
      { id: 'p-2', name: 'Vỉ 2 viên (Tiết kiệm)', count: 2, price: 79000 },
      { id: 'p-10', name: 'Hộp 10 viên cho phòng thu / phòng karaoke', count: 10, price: 360000 }
    ],
    rating: 4.92,
    reviewCount: 2310,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-700 to-slate-900',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-d-alkaline',
    name: 'HBattery Max Power D (LR20)',
    series: 'Max Power Series',
    tagline: 'Pin đại Size D 1.5V - Bếp gas âm cao cấp, bình nóng lạnh & đài radio',
    code: 'LR20 / Size D / MN1300',
    size: 'D',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '17,500 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 54°C',
    badge: 'Chuyên Bếp Gas Âm',
    description: 'Pin đại size D dung lượng cực lớn 17,500mAh. Chuyên dùng đánh lửa điện tử cho các loại bếp gas âm gia đình (Rinnai, Bosch, Teka, Paloma, Electrolux), bình nước nóng gas và đài radio cassette cổ điển. 1 viên dùng bền bỉ 2-3 năm.',
    features: [
      'Dung lượng khổng lồ 17,500 mAh đánh lửa nhạy bén từ 2 đến 3 năm',
      'Công nghệ chống rò rỉ dung môi 100% không lo ố rỉ hộc pin dưới gầm bếp gas',
      'Thời hạn lưu kho 10 năm'
    ],
    recommendedDevices: [
      'Bếp gas âm cao cấp Rinnai, Bosch, Teka, Paloma, Sunhouse, Malloca',
      'Bình nóng lạnh đun nước bằng gas',
      'Đèn pin tuần tra bảo vệ bóng halogen cỡ lớn',
      'Đài radio cassette cổ điển Sony, Panasonic'
    ],
    warningNote: 'Pin đại cỡ lớn (đường kính 34.2mm). Kiểm tra đúng khay pin size D trước khi mua.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên pin đại (Khuyên dùng cho bếp gas)', count: 2, price: 85000, isPopular: true },
      { id: 'p-6', name: 'Hộp 6 viên tiết kiệm', count: 6, price: 240000 }
    ],
    rating: 4.95,
    reviewCount: 1950,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-700 to-slate-950',
      accent: '#0284c7',
      border: 'border-blue-400/40'
    }
  },
  {
    id: 'h-c-alkaline',
    name: 'HBattery Max Power C (LR14)',
    series: 'Max Power Series',
    tagline: 'Pin trung Size C 1.5V - Đèn pin tuần tra, đài radio & đồ chơi công suất lớn',
    code: 'LR14 / Size C / MN1400',
    size: 'C',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '8,200 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 54°C',
    badge: 'Pin Trung Size C Siêu Bền',
    description: 'Pin trung kích thước C (đường kính 26.2mm, cao 50mm) công nghệ kiềm Alkaline. Dung lượng 8,200mAh xả dòng ổn định cho đèn pin bảo vệ tuần tra, đồ chơi robot trẻ em, đồng hồ treo tường cỡ đại và đài radio.',
    features: [
      'Dung lượng cao 8,200mAh bền gấp 8 lần pin than thông thường',
      'Công nghệ chống rò rỉ dung môi an toàn tuyệt đối',
      'Lưu trữ bảo quản 10 năm không hao hụt điện năng'
    ],
    recommendedDevices: [
      'Đèn pin tuần tra bảo vệ, đèn cứu hộ công trình',
      'Đài radio FM/AM cầm tay, máy nghe nhạc cassette',
      'Đồ chơi mô hình điều khiển chạy motor cỡ trung'
    ],
    warningNote: 'Đường kính 26.2mm (nhỏ hơn pin đại D 34.2mm và lớn hơn pin tiểu AA 14.5mm).',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên pin trung Size C', count: 2, price: 65000, isPopular: true },
      { id: 'p-6', name: 'Hộp 6 viên tiết kiệm', count: 6, price: 185000 }
    ],
    rating: 4.93,
    reviewCount: 980,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-700 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },

  // --- 6. PIN ĐỒNG HỒ ĐEO TAY OXIT BẠC (CHÍNH XÁC TỪNG GIÂY) ---
  {
    id: 'h-sr626sw-silver',
    name: 'HBattery Watch Silver Oxide SR626SW (Mã 377)',
    series: 'Swiss Silver Precision',
    tagline: 'Pin đồng hồ đeo tay oxit bạc 1.55V - Chuẩn xác Casio, Seiko, Citizen, DW',
    code: 'SR626SW / 377 / AG4 / SR66',
    size: 'SR626SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '28 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Pin Đồng Hồ Bán Chạy Nhất',
    description: 'Mẫu pin đồng hồ đeo tay phổ biến nhất thế giới (chiếm hơn 70% các dòng đồng hồ kim máy quartz). Sử dụng hóa chất Oxit Bạc nguyên chất Thụy Sĩ giúp giữ điện áp phẳng tuyệt đối 1.55V, đồng hồ chạy chính xác từng giây suốt 2-3 năm mà không làm kẹt bánh răng.',
    features: [
      'Điện thế phẳng 1.55V không sụt áp dần như pin kiềm, giữ độ chính xác tuyệt đối',
      'Mép dập viền vàng chống chảy hóa chất ăn mòn máy đồng hồ đắt tiền',
      'Bảo quản lưu kho 5 năm không bị oxy hóa'
    ],
    recommendedDevices: [
      'Đồng hồ máy Quartz 3 kim Casio, Seiko, Citizen, Orient',
      'Đồng hồ thời trang Daniel Wellington (DW), Tissot, Fossil, Michael Kors',
      'Nhiệt kế đo trán siêu nhạy'
    ],
    warningNote: 'Nên dùng nhíp nhựa khi gắp pin thay đồng hồ để tránh ngắn mạch.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ có tem niêm phong', count: 1, price: 25000 },
      { id: 'p-5', name: 'Vỉ 5 viên cho thợ sửa đồng hồ (Khuyên dùng)', count: 5, price: 99000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 2050,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-slate-800 to-black',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },
  {
    id: 'h-sr621sw-silver',
    name: 'HBattery Watch Silver Oxide SR621SW (Mã 364)',
    series: 'Swiss Silver Precision',
    tagline: 'Pin đồng hồ nữ siêu mỏng 2.1mm - Oxit bạc 1.55V Thụy Sĩ',
    code: 'SR621SW / 364 / AG1',
    size: 'SR621SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '20 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Chuyên Đồng Hồ Nữ Mỏng',
    description: 'Độ mỏng chỉ 2.1mm chuyên dụng cho các dòng đồng hồ nữ thanh mảnh cao cấp (Daniel Wellington Petite, Citizen Eco-Drive Quartz, Casio nữ, Tissot Lady).',
    features: [
      'Độ mỏng 2.1mm vừa khít nắp đáy đồng hồ nữ mỏng nhẹ',
      'Hệ hóa học oxit bạc chống rỉ nước 100%',
      'Hoạt động bền bỉ từ 2 đến 3 năm'
    ],
    recommendedDevices: [
      'Đồng hồ nữ Daniel Wellington Classic Petite 28mm/32mm',
      'Đồng hồ nữ Casio Sheen, LTP, Baby-G kim',
      'Đồng hồ Thụy Sĩ nữ Tissot, Longines, Calvin Klein'
    ],
    warningNote: 'Tránh chạm tay trần vào 2 mặt pin gây nhờn bám.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 25000 },
      { id: 'p-5', name: 'Vỉ 5 viên', count: 5, price: 99000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 1350,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-slate-800 to-black',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },

  // --- 7. PIN CỬA CUỐN & CHUÔNG KHÔNG DÂY 12V (A23 & A27) ---
  {
    id: 'h-a23-alkaline',
    name: 'HBattery High Voltage A23 12V',
    series: 'High Voltage Alkaline',
    tagline: 'Pin trụ 12V chuyên Remote cửa cuốn Austdoor & Chuông cửa không dây',
    code: 'A23 / 23A / MN21 / V23GA',
    size: 'A23',
    chemistry: 'alkaline',
    voltage: '12V',
    capacity: '55 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Chuyên Remote Cửa Cuốn',
    description: 'Pin trụ điện áp cao 12.0V kích thước nhỏ (10 × 28.5 mm). Cung cấp nguồn sóng phát cực mạnh cho remote điều khiển cửa cuốn Austdoor, Bossdoor, Smartdoor, chuông gọi cửa không dây và còi báo động ô tô.',
    features: [
      'Điện áp 12V phát sóng điều khiển xa trên 30 mét xuyên tường',
      'Chống rỉ sét bảo vệ mạch điện tử remote cửa cuốn',
      'Thời hạn sử dụng từ 1 đến 2 năm'
    ],
    recommendedDevices: [
      'Remote điều khiển cửa cuốn Austdoor, Bossdoor, Eurodoor, CH-S555',
      'Chuông bấm cửa không dây thông minh',
      'Bộ báo động chống trộm gắn cửa'
    ],
    warningNote: 'Phân biệt rõ pin A23 (đường kính 10mm) với pin A27 (đường kính 8mm mỏng hơn).',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 20000 },
      { id: 'p-5', name: 'Vỉ 5 viên (Khuyên dùng dự phòng)', count: 5, price: 85000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 1850,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 to-slate-900',
      accent: '#f59e0b',
      border: 'border-amber-500/30'
    }
  },
  {
    id: 'h-a27-alkaline',
    name: 'HBattery High Voltage A27 12V',
    series: 'High Voltage Alkaline',
    tagline: 'Pin trụ 12V mảnh 8mm - Remote cổng tự động, cửa cuốn mini & chìa khóa xe',
    code: 'A27 / 27A / MN27 / L828',
    size: 'A27',
    chemistry: 'alkaline',
    voltage: '12V',
    capacity: '28 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Chuyên Cổng Tự Động',
    description: 'Pin 12V dạng thanh mảnh đường kính 8mm. Sử dụng trong các loại remote cổng tự động mở cánh/cổng lùa nhập khẩu Ý (BFT, FAAC, Beninca), remote cửa cuốn mini và chìa khóa báo động xe máy.',
    features: [
      'Đường kính nhỏ 8.0mm chuẩn xác cho remote mini',
      'Điện thế 12.0V ổn định phát sóng nhạy bén',
      'Độ bền bảo quản 5 năm'
    ],
    recommendedDevices: [
      'Remote cổng tự động mở cánh tay đòn, cổng lùa FAAC, BFT, Beninca',
      'Remote cửa cuốn mẫu nhỏ gọn',
      'Khóa chống trộm xe máy có kèn hú'
    ],
    warningNote: 'Kiểm tra đúng ký hiệu A27 hoặc 27A trên pin cũ.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên lẻ', count: 1, price: 20000 },
      { id: 'p-5', name: 'Vỉ 5 viên', count: 5, price: 85000, isPopular: true }
    ],
    rating: 4.9,
    reviewCount: 1200,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 to-slate-900',
      accent: '#f59e0b',
      border: 'border-amber-500/30'
    }
  },

  // --- 8. PIN THAN KẼM SIÊU TIẾT KIỆM CHO ĐỒNG HỒ TREO TƯỜNG (CARBON-ZINC) ---
  {
    id: 'h-aa-carbon',
    name: 'HBattery Super Heavy Duty AA (1.5V)',
    series: 'Heavy Duty Zinc Series',
    tagline: 'Pin than kẽm tiết kiệm - Khuyên dùng số 1 cho đồng hồ treo tường kim trôi',
    code: 'R6P / AA Carbon-Zinc',
    size: 'AA',
    chemistry: 'carbon-zinc',
    voltage: '1.5V',
    capacity: '1,050 mAh',
    shelfLifeYears: 3,
    operatingTemp: '0°C đến 45°C',
    badge: 'Khuyên Dùng Cho Đồng Hồ',
    description: 'Dòng pin than kẽm (Carbon-Zinc) có dòng xả chậm, êm dịu. Là lựa chọn khuyên dùng hàng đầu của các hãng sản xuất đồng hồ treo tường (Seiko, Rhythm, Gimiko) vì dòng điện không bị quá mạnh gây cháy cuộn dây đồng cơ kim trôi.',
    features: [
      'Dòng xả êm dịu bảo vệ bánh răng và IC đồng hồ treo tường bền bỉ nhiều năm',
      'Chi phí siêu tiết kiệm cho các thiết bị tiêu hao điện năng cực thấp',
      'Thân thiện với môi trường, không chứa chất độc hại'
    ],
    recommendedDevices: [
      'Đồng hồ treo tường kim trôi & Đồng hồ quả lắc',
      'Đồng hồ báo thức để bàn',
      'Đèn nến điện tử trang trí cúng Phật'
    ],
    warningNote: 'Nên thay pin định kỳ sau 9 - 12 tháng khi đồng hồ có dấu hiệu chạy chậm.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên (Tiết kiệm)', count: 4, price: 24000, isPopular: true },
      { id: 'p-20', name: 'Hộp 20 viên kinh tế gia đình', count: 20, price: 99000 }
    ],
    rating: 4.9,
    reviewCount: 1800,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-700 to-slate-950',
      accent: '#64748b',
      border: 'border-slate-600/40'
    }
  },
  {
    id: 'h-aaa-carbon',
    name: 'HBattery Super Heavy Duty AAA (1.5V)',
    series: 'Heavy Duty Zinc Series',
    tagline: 'Pin đũa than kẽm giá rẻ - Cho điều khiển cơ bản & đồ chơi nhẹ điện',
    code: 'R03P / AAA Carbon-Zinc',
    size: 'AAA',
    chemistry: 'carbon-zinc',
    voltage: '1.5V',
    capacity: '480 mAh',
    shelfLifeYears: 3,
    operatingTemp: '0°C đến 45°C',
    badge: 'Siêu Tiết Kiệm',
    description: 'Pin đũa than kẽm giá rẻ kinh tế cho các thiết bị ít tốn điện như remote quạt, nhiệt ẩm kế nhỏ, đồ chơi nhẹ điện của trẻ em.',
    features: [
      'Giá thành rẻ nhất thị trường',
      'Dòng điện ổn định cho mạch vi điều khiển tiêu thụ thấp',
      'Không chứa chì và thủy ngân'
    ],
    recommendedDevices: [
      'Remote quạt điện gia đình',
      'Nhiệt ẩm kế phòng ngủ',
      'Đồ chơi trẻ em tiêu thụ điện ít'
    ],
    warningNote: 'Pin dùng 1 lần, không cắm sạc.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên', count: 4, price: 22000, isPopular: true },
      { id: 'p-20', name: 'Hộp 20 viên', count: 20, price: 89000 }
    ],
    rating: 4.88,
    reviewCount: 1600,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-700 to-slate-950',
      accent: '#64748b',
      border: 'border-slate-600/40'
    }
  },

  // --- 9. PIN SẠC CỔNG TYPE-C THỜI THƯỢNG (TIỆN LỢI KHÔNG CẦN ĐỐC SẠC) ---
  {
    id: 'h-aa-typec-constant',
    name: 'HBattery Constant 1.5V AA Li-ion USB-C (3,400mWh)',
    series: 'Constant Voltage Series',
    tagline: 'Cắm sạc trực tiếp cổng Type-C - Điện áp luôn giữ 1.5V từ đầu đến cuối',
    code: 'AA-USB-C / 1.5V Constant',
    size: 'AA',
    chemistry: 'li-ion',
    voltage: '1.5V',
    capacity: '2,260 mAh (3,400 mWh)',
    shelfLifeYears: 8,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Sạc Cổng Type-C Tiện Lợi',
    description: 'Pin sạc công nghệ đột phá tích hợp cổng sạc Type-C ngay trên thân pin. Có đèn LED báo sạc, cắm trực tiếp vào sạc điện thoại dự phòng không cần dock sạc cồng kềnh. Mạch Buck-Converter giữ điện áp phẳng 1.5V liên tục đến khi hết pin.',
    features: [
      'Cổng sạc Type-C cắm sạc mọi nơi bằng củ sạc điện thoại hoặc sạc dự phòng',
      'Điện áp phẳng 1.5V không bao giờ sụt áp giúp micro và đèn pin luôn sáng mạnh nhất',
      'Tái sạc hơn 1,500 lần chu kỳ',
      'Đèn LED đổi màu báo sạc thông minh (Đỏ: đang sạc, Xanh: đầy)'
    ],
    recommendedDevices: [
      'Micro hát karaoke không dây gia đình & Phòng trà',
      'Khóa cửa vân tay thông minh gia đình',
      'Tay cầm chơi game Xbox, chuột máy tính văn phòng',
      'Máy ảnh du lịch và đèn pin dã ngoại'
    ],
    warningNote: 'Chỉ cắm cáp Type-C vào cổng trên thân pin. Tuyệt đối KHÔNG đặt vào bộ sạc truyền thống.',
    packOptions: [
      { id: 'p-2', name: 'Hộp 2 viên + Tặng cáp sạc đôi Type-C', count: 2, price: 165000, isPopular: true },
      { id: 'p-4', name: 'Hộp 4 viên + Tặng cáp sạc 4 đầu Type-C', count: 4, price: 310000 }
    ],
    rating: 4.97,
    reviewCount: 1400,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-600 to-blue-900',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1500
  },
  {
    id: 'h-aaa-typec-constant',
    name: 'HBattery Constant 1.5V AAA Li-ion USB-C (1,200mWh)',
    series: 'Constant Voltage Series',
    tagline: 'Pin đũa AAA cắm sạc Type-C - Điện áp 1.5V đều đặn không sụt áp',
    code: 'AAA-USB-C / 1.5V Constant',
    size: 'AAA',
    chemistry: 'li-ion',
    voltage: '1.5V',
    capacity: '800 mAh (1,200 mWh)',
    shelfLifeYears: 8,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Sạc Cổng Type-C Tiện Lợi',
    description: 'Pin đũa AAA sạc lại cổng Type-C siêu tiện lợi. Giúp các thiết bị cầm tay nhỏ gọn luôn hoạt động với hiệu suất tối đa 1.5V.',
    features: [
      'Cổng Type-C trên thân pin, sạc đầy trong 1.5 giờ',
      'Tái nạp 1,500 lần',
      'Đèn LED báo trạng thái pin thông minh'
    ],
    recommendedDevices: [
      'Remote tivi thông minh, remote máy lạnh',
      'Máy cạo râu du lịch, nhiệt kế điện tử',
      'Chuột máy tính quang học văn phòng'
    ],
    warningNote: 'Cắm sạc qua cáp Type-C đi kèm.',
    packOptions: [
      { id: 'p-2', name: 'Hộp 2 viên kèm cáp sạc đôi', count: 2, price: 155000, isPopular: true },
      { id: 'p-4', name: 'Hộp 4 viên kèm cáp sạc 4 đầu', count: 4, price: 290000 }
    ],
    rating: 4.95,
    reviewCount: 1150,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-600 to-blue-900',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1500
  },

  // --- 10. ẮC QUY THỂ RẮN SOLID-STATE (BỀN 40 NĂM, 1 KILOAMPE/GIỜ) ---
  {
    id: 'h-accu-solid-state-1000ah',
    name: 'HBattery Ắc Quy Thể Rắn Solid-State 12V 1,000Ah (1 kiloampe/giờ)',
    series: 'Solid-State ASSB Series',
    tagline: '12V 1,000Ah (1kAh) • Bền 40 năm • Chống cháy nổ tuyệt đối • Giá 15.340.000Đ',
    code: 'ASSB-12V-1000Ah / Solid-State',
    size: 'SolidState-12V-1000Ah',
    chemistry: 'solid-state',
    voltage: '12.0V',
    capacity: '1,000,000 mAh (1,000 Ah / 1 kiloampe/giờ)',
    shelfLifeYears: 40,
    shelfLifeText: '40 năm',
    operatingTemp: '-50°C đến 85°C',
    badge: 'Bền 40 Năm • 1 Kiloampe/giờ',
    description: 'Đỉnh cao công nghệ lưu trữ năng lượng: ắc quy điện dịch thể rắn ASSB (All-Solid-State Battery) với dung lượng cực đại 1,000Ah (1 kiloampe/giờ) ở điện áp 12V. Tuổi thọ thiết kế lên đến 40 năm với hơn 20,000 chu kỳ nạp xả. Điện dịch gốm vô cơ không chứa dung môi lỏng dễ cháy, chịu được va đập, khoan thủng hay ngập nước mà không bắt lửa.',
    features: [
      'Dung lượng siêu khủng 1,000Ah (1 kiloampe/giờ) tích trữ 12,000 Wh năng lượng',
      'Tuổi thọ siêu việt 40 năm - 20,000 chu kỳ nạp xả sâu DOD 95%',
      'Chất điện phân thể rắn ceramic-polymer chống cháy nổ tuyệt đối 100%',
      'Hoạt động bền bỉ từ vùng băng tuyết -50°C đến sa mạc +85°C'
    ],
    recommendedDevices: [
      'Biệt thự cao cấp lưu trữ điện mặt trời độc lập Off-Grid',
      'Du thuyền hạng sang, tàu viễn dương chạy động cơ điện',
      'Trạm viễn thông hải đảo, trạm nghiên cứu khí tượng vùng sâu',
      'Hệ thống lưu điện UPS công nghiệp cho bệnh viện, trung tâm dữ liệu'
    ],
    warningNote: 'Trọng lượng trạm ắc quy khoảng 62kg. Cần kỹ thuật viên đấu nối thanh cái đồng mạ bạc đúng tiêu chuẩn.',
    packOptions: [
      { id: 'p-1', name: '1 Khối ắc quy thể rắn 12V-1000Ah (Bảo hành 20 năm)', count: 1, price: 15340000, isPopular: true }
    ],
    rating: 4.99,
    reviewCount: 380,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-950 via-slate-900 to-black',
      accent: '#22d3ee',
      border: 'border-cyan-400/60'
    },
    isRechargeable: true,
    rechargeCycles: 20000
  },
  {
    id: 'h-solidstate-cell-3-8v',
    name: 'HBattery Solid-State Pouch Cell 3.8V 50Ah',
    series: 'Solid-State ASSB Series',
    tagline: 'Cell pin thể rắn dạng túi mỏng - Mật độ năng lượng kỷ lục 500 Wh/kg',
    code: 'ASSB-Cell-3.8V-50Ah',
    size: 'SolidState-Cell',
    chemistry: 'solid-state',
    voltage: '3.8V',
    capacity: '50,000 mAh (50Ah)',
    shelfLifeYears: 25,
    operatingTemp: '-40°C đến 80°C',
    badge: 'Mật Độ 500 Wh/kg',
    description: 'Cell pin thể rắn mỏng nhẹ với mật độ năng lượng đạt 500 Wh/kg (gấp đôi pin lithium truyền thống). Chuyên dùng đóng pack cho xe bay eVTOL, robot hình người và vệ tinh quỹ đạo.',
    features: [
      'Mật độ năng lượng 500 Wh/kg siêu nhẹ',
      'Không phồng rộp, chịu áp suất chân không vũ trụ',
      'Tái sạc 8,000 chu kỳ'
    ],
    recommendedDevices: [
      'Robot hình người AI, thiết bị bay không người lái tầm xa',
      'Xe điện hiệu năng cao độ pack thể rắn',
      'Hệ thống quân sự và thiết bị y tế cứu hộ'
    ],
    warningNote: 'Sử dụng mạch sạc BMS chuyên dụng cho cell thể rắn 4.25V max.',
    packOptions: [
      { id: 'p-1', name: '1 Cell đơn lẻ 3.8V 50Ah', count: 1, price: 1250000, isPopular: true },
      { id: 'p-4', name: 'Bộ 4 cell (15.2V)', count: 4, price: 4700000 }
    ],
    rating: 4.96,
    reviewCount: 220,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 to-slate-950',
      accent: '#22d3ee',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 8000
  },

  // --- 11. BÌNH ẮC QUY LIFEPO4 POWERWALL & LƯU ĐIỆN ---
  {
    id: 'h-lifepo4-powerwall-51-2v-200ah',
    name: 'HBattery Powerwall LiFePO4 51.2V 200Ah (10.24kWh)',
    series: 'Solar Storage Powerwall',
    tagline: 'Ắc quy lưu điện gia đình 10.24kWh - Giá sốc rẻ cong 5.680.000Đ - BMS thông minh giao tiếp Inverter',
    code: 'LiFePO4-51.2V-200Ah / 10.24kWh',
    size: 'LiFePO4-48V-200Ah',
    chemistry: 'lifepo4',
    voltage: '51.2V',
    capacity: '200,000 mAh (200Ah / 10.24kWh)',
    shelfLifeYears: 15,
    operatingTemp: '-15°C đến 60°C',
    badge: 'Giá Siêu Rẻ 5.680.000Đ',
    description: 'Bộ ắc quy treo tường Powerwall lưu trữ điện mặt trời LiFePO4 thế hệ mới 51.2V 200Ah (dung lượng thực 10.24 kWh) với mức giá trợ giá kỷ lục chỉ 5.680.000Đ. Cell LiFePO4 loại A đạt hơn 6,000 chu kỳ nạp xả, tích hợp sẵn BMS 200A màn hình màu cảm ứng LCD, cổng giao tiếp RS485/CAN tương thích với mọi Inverter Hybrid (Deye, Luxpower, Growatt, Sofar).',
    features: [
      'Trữ lượng điện 10.24 kWh đủ cho cả gia đình dùng máy lạnh, tủ lạnh, tivi suốt đêm',
      'Mức giá đột phá 5.680.000Đ không đối thủ trên thị trường',
      'Độ bền hơn 6,000 chu kỳ tương đương 15 năm sử dụng liên tục',
      'Màn hình LCD hiển thị từng cell và kết nối Bluetooth theo dõi trên điện thoại'
    ],
    recommendedDevices: [
      'Hệ thống điện mặt trời áp mái hòa lưới có lưu trữ Hybrid',
      'Trạm sạc xe máy điện VinFast tại nhà',
      'Bộ lưu điện dự phòng cúp điện cho nhà thuốc, phòng khám, biệt thự'
    ],
    warningNote: 'Trọng lượng 78kg. Bộ sản phẩm đã kèm giá treo tường chịu lực và cáp nguồn 25mm2.',
    packOptions: [
      { id: 'p-1', name: '1 Bộ Powerwall 51.2V 200Ah treo tường (Kèm giá treo & cáp)', count: 1, price: 5680000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 920,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-teal-950 to-black',
      accent: '#10b981',
      border: 'border-emerald-400/60'
    },
    isRechargeable: true,
    rechargeCycles: 6000
  },
  {
    id: 'h-lifepo4-12v-1000ah',
    name: 'HBattery Ắc Quy LiFePO4 12V 1,000Ah (1 kiloampe/giờ)',
    series: 'Industrial Storage Series',
    tagline: '12V 1,000Ah (1kAh) • Bền 40 năm • Bền bỉ 12.8kWh • Giá 15.340.000Đ',
    code: 'LiFePO4-12V-1000Ah / 1kAh',
    size: 'LiFePO4-12V-1000Ah',
    chemistry: 'lifepo4',
    voltage: '12.0V',
    capacity: '1,000,000 mAh (1,000Ah / 1 kiloampe/giờ)',
    shelfLifeYears: 40,
    shelfLifeText: '40 năm',
    operatingTemp: '-20°C đến 65°C',
    badge: 'Bền 40 Năm • 1 Kiloampe/giờ',
    description: 'Ắc quy sắt LiFePO4 thế hệ mới với dung lượng cực đại 1,000Ah (1 kiloampe/giờ) ở điện áp 12V. Độ bền thiết kế đạt 40 năm với hơn 15,000 chu kỳ nạp xả, mức giá ưu đãi đúng 15.340.000Đ. Trữ lượng điện 12.8kWh chuyên dụng cho du thuyền, trạm điện mặt trời biệt thự và xe motorhome.',
    features: [
      'Dung lượng 1,000Ah (1 kiloampe/giờ) tích trữ 12.8 kWh năng lượng',
      'Độ bền 40 năm - 15,000 chu kỳ nạp xả sâu DOD 90%',
      'Cell pin LiFePO4 loại A chống cháy nổ tuyệt đối',
      'BMS 300A thông minh chịu tải kích điện Inverter 3,500W'
    ],
    recommendedDevices: [
      'Tàu thuyền câu mực, du thuyền du lịch cao cấp',
      'Trạm điện mặt trời độc lập biệt thự, trang trại',
      'Xe ô tô dã ngoại Camping RV Motorhome'
    ],
    warningNote: 'Trọng lượng thùng ắc quy 68kg. Kèm bánh xe chịu lực và cọc đồng M8.',
    packOptions: [
      { id: 'p-1', name: '1 Thùng ắc quy LiFePO4 12V 1000Ah (Bảo hành 15 năm)', count: 1, price: 15340000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 450,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 15000
  },

  // --- 12. PIN LIPO XẢ SIÊU CAO 180C & CÁC DÒNG 1S DƯỚI 10AH ---
  {
    id: 'h-lipo-1s-5000mah-180c',
    name: 'HBattery Ultra Super Premium LiPo 1S 3.7V 5000mAh (Xả Siêu Cao 180C)',
    series: 'Hyper-Drain Racing Series',
    tagline: 'Xả liên tục 180C (900A tức thời) • Cell Graphene Nano • Chuyên FPV Racing & Xuồng Cao Tốc',
    code: 'LiPo-1S-5000mAh-180C / Graphene',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '5,000 mAh (Xả 180C / 900A Peak)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 70°C',
    badge: 'Xả Siêu Siêu Cao 180C (900A)',
    description: 'Dòng pin Polymer cao cấp nhất dành cho giới chơi mô hình tốc độ cao. Dòng xả liên tục lên đến 180C, phóng dòng tức thời cực đại 900A mà không hề tụt điện áp. Công nghệ điện cực Graphene Nano làm mát siêu tốc, dây silicone 8AWG chống cháy và giắc đồng mạ vàng XT60U.',
    features: [
      'Dòng xả siêu siêu khủng 180C (xả xung 300C), đẩy tốc độ mô hình lên trên 200km/h',
      'Điện cực Graphene tản nhiệt cực nhanh, không phù khi ép ga hết cỡ',
      'Dung lượng thực 5,000mAh, bay lượn lâu hơn 30% so với pin thông thường',
      'Đầu cắm Amass mạ vàng và vỏ bọc co nhiệt chống mài mòn'
    ],
    recommendedDevices: [
      'Drone đua tốc độ cao FPV Racing Drone, Drone nhào lộn 3D',
      'Xe đua điều khiển từ xa RC Buggy, Truggy tỉ lệ 1/8, 1/10',
      'Cano xuồng máy tốc độ cao, máy bay cánh bằng phản lực EDF Jet'
    ],
    warningNote: 'Dòng xả cực mạnh. Không chập 2 đầu dây. Luôn sạc bằng bộ sạc cân bằng chuyên dụng (Balance Charger).',
    packOptions: [
      { id: 'p-1', name: '1 Cục pin LiPo 1S 5000mAh 180C (Giắc XT60)', count: 1, price: 420000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 cục (Tặng túi sạc chống cháy nổ)', count: 2, price: 790000 }
    ],
    rating: 4.99,
    reviewCount: 680,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-red-950 to-black',
      accent: '#f43f5e',
      border: 'border-rose-500/60'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-10000mah',
    name: 'HBattery Endurance LiPo 1S 3.7V 10,000mAh (10Ah) Xả 45C',
    series: 'High Capacity 1S Series',
    tagline: 'Dung lượng cực đại 10Ah (10,000mAh) 3.7V - Bay khảo sát và thiết bị viễn thông',
    code: 'LiPo-1S-10000mAh-45C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '10,000 mAh (10Ah / 45C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '10Ah Khủng Nhất 1S',
    description: 'Pin LiPo 1S dung lượng 10Ah (10,000mAh) tối đa. Thích hợp cho các máy bay cánh bằng khảo sát bay liên tục 2 giờ, thiết bị phát sóng telemetry và xe robot thám hiểm.',
    features: [
      'Dung lượng thật 10,000mAh xả dòng 45C bền bỉ',
      'Trọng lượng tối ưu chỉ 165g',
      'Tái nạp 600 chu kỳ'
    ],
    recommendedDevices: [
      'Máy bay cánh bằng khảo sát nông nghiệp, đo đạc trắc địa',
      'Robot bánh xích di động, trạm phát sóng di động tầm xa'
    ],
    warningNote: 'Bảo quản ở mức điện áp lưu trữ 3.85V khi không sử dụng trên 3 ngày.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 10,000mAh', count: 1, price: 580000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 390,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-lipo-1s-8000mah',
    name: 'HBattery Power LiPo 1S 3.7V 8,000mAh (8Ah) Xả 60C',
    series: 'High Capacity 1S Series',
    tagline: '8,000mAh (8Ah) dòng xả 60C - Cho xe trượt điện mini và tàu mô hình',
    code: 'LiPo-1S-8000mAh-60C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '8,000 mAh (8Ah / 60C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '8Ah Xả 60C Mạnh Mẽ',
    description: 'Pin LiPo 1S 8,000mAh mang lại sự cân bằng hoàn hảo giữa dung lượng lớn và kích thước gọn.',
    features: [
      'Dung lượng 8,000mAh xả liên tục 480A',
      'Trở kháng trong cực thấp dưới 1.2 mOhm'
    ],
    recommendedDevices: [
      'Mô hình tàu thuyền đua, xe điện tự chế'
    ],
    warningNote: 'Sạc ở dòng tối đa 2C (16A).',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 8,000mAh', count: 1, price: 490000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-3800mah',
    name: 'HBattery Pro LiPo 1S 3.7V 3,800mAh (3.8Ah) Xả 75C',
    series: 'High Capacity 1S Series',
    tagline: '3,800mAh 75C - Chuẩn form cho xe mô hình tỉ lệ 1/12 và máy bay',
    code: 'LiPo-1S-3800mAh-75C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '3,800 mAh (3.8Ah / 75C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '3.8Ah Nhẹ Gọn',
    description: 'Kích thước chuẩn thi đấu cho xe đua track 1/12, nhẹ chỉ 88g.',
    features: ['Xả liên tục 285A', 'Đầu cắm Deans hoặc XT60'],
    recommendedDevices: ['Xe mô hình 1/12 RC, Tàu bay glider'],
    warningNote: 'Không xả dưới 3.2V.',
    packOptions: [
      { id: 'p-1', name: '1 Cục 3,800mAh', count: 1, price: 290000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 260,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-1200mah',
    name: 'HBattery Micro LiPo 1S 3.7V 1,200mAh Xả 50C',
    series: 'Compact 1S Series',
    tagline: '1,200mAh 50C - Cho drone mini, kính FPV và tay cầm điều khiển',
    code: 'LiPo-1S-1200mAh-50C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '1,200 mAh (50C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Drone Mini & Kính FPV',
    description: 'Pin LiPo 1S nhỏ gọn dung lượng 1,200mAh dùng cho kính FPV goggle và máy bay mô hình mini.',
    features: ['Nhẹ 28g', 'Giắc JST hoặc PH2.0'],
    recommendedDevices: ['Kính FPV, Drone mini, Flycam đồ chơi'],
    warningNote: 'Bảo quản cẩn thận chống thủng vỏ.',
    packOptions: [
      { id: 'p-1', name: '1 Cục 1,200mAh', count: 1, price: 145000, isPopular: true }
    ],
    rating: 4.91,
    reviewCount: 420,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-450mah',
    name: 'HBattery Tiny LiPo 1S 3.8V 450mAh (LiHV 80C)',
    series: 'Tiny Whoop Series',
    tagline: 'LiHV 3.8V 450mAh 80C - Cho Tiny Whoop Drone bay lượn trong nhà',
    code: 'LiHV-1S-450mAh-80C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.8V',
    capacity: '450 mAh (80C)',
    shelfLifeYears: 3,
    operatingTemp: '0°C đến 50°C',
    badge: 'Chuyên Tiny Whoop',
    description: 'Pin LiHV điện áp cao 4.35V cho drone mini bay trong nhà siêu linh hoạt.',
    features: ['Siêu nhẹ chỉ 13g', 'Đầu cắm BT2.0 hoặc A30'],
    recommendedDevices: ['Drone bay trong nhà Tiny Whoop, Mobula6/7'],
    warningNote: 'Sạc chế độ LiHV 4.35V.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 cục pin Whoop (Kèm khay đựng)', count: 4, price: 320000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 550,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 400
  },

  // --- 13. PIN KẼM - SẮT (ZN-FE GEL BATTERY LƯU KHO 8 THÁNG) ---
  {
    id: 'h-znfe-gel-aa',
    name: 'HBattery Eco Zn-Fe Gel AA (400mAh • Hạn 8 Tháng)',
    series: 'Eco Gel Series',
    tagline: 'Pin Kẽm - Sắt dạng Gel sinh thái • Dung lượng 400mAh • Hạn lưu kho 8 tháng',
    code: 'Zn-Fe-AA-400mAh / Gel',
    size: 'AA',
    chemistry: 'zn-fe-gel',
    voltage: '1.5V',
    capacity: '400 mAh',
    shelfLifeYears: 0.67,
    shelfLifeText: '8 tháng',
    operatingTemp: '5°C đến 40°C',
    badge: 'Zn-Fe Gel • Hạn 8 Tháng',
    description: 'Dòng pin Kẽm - Sắt công nghệ điện dịch gel sinh thái hoàn toàn mới. Dung lượng 400mAh, điện thế chuẩn 1.5V, thời hạn lưu kho 8 tháng. Vật liệu gel kẽm - sắt tự phân hủy thân thiện tuyệt đối với môi trường.',
    features: [
      'Điện dịch Gel Kẽm - Sắt sinh thái, không chứa kim loại nặng hay axit độc hại',
      'Dung lượng chuẩn 400mAh xả dòng êm ái, điện thế ổn định 1.5V',
      'Hạn sử dụng lưu kho chuẩn 8 tháng, vỏ pin tự phân hủy sinh học trong đất'
    ],
    recommendedDevices: [
      'Đồng hồ treo tường kim trôi, đài nghe radio học sinh',
      'Đồ chơi giáo dục trẻ em trường học',
      'Đèn LED trang trí lễ hội dùng ngắn ngày'
    ],
    warningNote: 'Hạn lưu kho chuẩn xác là 8 tháng kể từ ngày sản xuất in trên thân pin. Vui lòng sử dụng trước hạn.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên pin Zn-Fe Gel AA', count: 4, price: 48000, isPopular: true },
      { id: 'p-10', name: 'Hộp 10 viên sinh thái', count: 10, price: 110000 }
    ],
    rating: 4.88,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-green-900 to-slate-950',
      accent: '#22c55e',
      border: 'border-green-400/40'
    }
  },
  {
    id: 'h-znfe-gel-aaa',
    name: 'HBattery Eco Zn-Fe Gel AAA (360mAh • Hạn 8 Tháng)',
    series: 'Eco Gel Series',
    tagline: 'Pin đũa Kẽm - Sắt Gel sinh thái • Dung lượng 360mAh • Hạn lưu kho 8 tháng',
    code: 'Zn-Fe-AAA-360mAh / Gel',
    size: 'AAA',
    chemistry: 'zn-fe-gel',
    voltage: '1.5V',
    capacity: '360 mAh',
    shelfLifeYears: 0.67,
    shelfLifeText: '8 tháng',
    operatingTemp: '5°C đến 40°C',
    badge: 'Zn-Fe Gel • Hạn 8 Tháng',
    description: 'Pin đũa AAA Kẽm - Sắt điện dịch gel dung lượng 360mAh, điện thế 1.5V, hạn lưu kho 8 tháng. Không gây hại đất và nước ngầm khi thải bỏ.',
    features: [
      'Dung lượng 360mAh cho remote và đồ chơi',
      'Điện dịch gel chống rò rỉ 100%',
      'Hạn bảo quản lưu kho 8 tháng'
    ],
    recommendedDevices: [
      'Remote quạt, remote máy lạnh',
      'Đèn pin đồ chơi, thí nghiệm trường học'
    ],
    warningNote: 'Hạn lưu kho 8 tháng. Dùng tốt nhất trong vòng 8 tháng kể từ ngày sản xuất.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên pin Zn-Fe Gel AAA', count: 4, price: 40000, isPopular: true },
      { id: 'p-10', name: 'Hộp 10 viên', count: 10, price: 95000 }
    ],
    rating: 4.87,
    reviewCount: 290,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-green-900 to-slate-950',
      accent: '#22c55e',
      border: 'border-green-400/40'
    }
  },
  {
    id: 'h-znfe-gel-aaaa',
    name: 'HBattery Eco Zn-Fe Gel AAAA (145mAh • Hạn 8 Tháng)',
    series: 'Eco Gel Series',
    tagline: 'Pin mini AAAA Kẽm - Sắt Gel • Dung lượng 145mAh • Hạn lưu kho 8 tháng',
    code: 'Zn-Fe-AAAA-145mAh / Gel',
    size: 'AAAA',
    chemistry: 'zn-fe-gel',
    voltage: '1.5V',
    capacity: '145 mAh',
    shelfLifeYears: 0.67,
    shelfLifeText: '8 tháng',
    operatingTemp: '5°C đến 40°C',
    badge: 'Zn-Fe Gel • Hạn 8 Tháng',
    description: 'Pin siêu mảnh AAAA Kẽm - Sắt điện dịch gel dung lượng 145mAh, điện thế 1.5V, hạn lưu kho 8 tháng. Dùng cho bút cảm ứng và đèn y tế.',
    features: [
      'Kích thước thanh mảnh AAAA Ø8.3 × 42.5 mm',
      'Dung lượng 145mAh chuẩn xác',
      'Thời hạn lưu kho 8 tháng'
    ],
    recommendedDevices: [
      'Bút cảm ứng Surface Stylus, bút bảng vẽ',
      'Đèn soi tai mũi họng y tế'
    ],
    warningNote: 'Hạn lưu kho 8 tháng.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên AAAA Gel', count: 2, price: 30000, isPopular: true },
      { id: 'p-6', name: 'Hộp 6 viên AAAA', count: 6, price: 80000 }
    ],
    rating: 4.86,
    reviewCount: 210,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-green-900 to-slate-950',
      accent: '#22c55e',
      border: 'border-green-400/40'
    }
  },

  // --- 14. NHÓM NATRI-ION (NA-ION CHỊU LẠNH -40°C, 1 KILOAMPE/GIỜ) ---
  {
    id: 'h-na-ion-12v-1000ah',
    name: 'HBattery Ắc Quy Natri-ion 12V 1,000Ah (1 kiloampe/giờ)',
    series: 'Sodium-ion Extreme Series',
    tagline: '12V 1,000Ah (1kAh) • Bền 40 năm • Chịu âm -40°C • Giá 15.340.000Đ',
    code: 'Na-ion-12V-1000Ah / Salt-Battery',
    size: 'Na-12V-1000Ah',
    chemistry: 'na-ion',
    voltage: '12.0V',
    capacity: '1,000,000 mAh (1,000Ah / 1 kiloampe/giờ)',
    shelfLifeYears: 40,
    shelfLifeText: '40 năm',
    operatingTemp: '-40°C đến 65°C',
    badge: 'Bền 40 Năm • 1 Kiloampe/giờ',
    description: 'Ắc quy ion Natri (Na-ion) nguồn nguyên liệu muối ăn dồi dào, thân thiện môi trường và siêu bền 40 năm. Dung tích 1,000Ah (1 kiloampe/giờ) ở điện áp 12V, mức giá ưu đãi đúng 15.340.000Đ. Sạc nhanh 80% chỉ trong 20 phút và hoạt động xuất sắc ở -40°C mà không bị đông đá điện dịch.',
    features: [
      'Dung lượng 1,000Ah (1 kiloampe/giờ) chịu lạnh -40°C cực đỉnh cho kho đông lạnh và vùng núi tuyết',
      'Độ bền thiết kế 40 năm với hơn 10,000 chu kỳ nạp xả',
      'Sạc siêu tốc dòng 3C đầy 80% chỉ trong 20 phút',
      'Xả cạn về 0V vận chuyển an toàn tuyệt đối'
    ],
    recommendedDevices: [
      'Kho đông lạnh thực phẩm công nghiệp, cảng biển xứ lạnh',
      'Trạm phát sóng viễn thông vùng cao Fansipan, Sa Pa',
      'Hệ thống lưu điện xe buýt điện, xe nâng hàng kho lạnh'
    ],
    warningNote: 'Điện áp sạc max 15.2V. Cần bộ sạc tương thích hóa học Natri-ion.',
    packOptions: [
      { id: 'p-1', name: '1 Thùng ắc quy Natri 12V 1000Ah (Bảo hành 15 năm)', count: 1, price: 15340000, isPopular: true }
    ],
    rating: 4.97,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-slate-900 to-black',
      accent: '#14b8a6',
      border: 'border-teal-400/50'
    },
    isRechargeable: true,
    rechargeCycles: 10000
  },
  {
    id: 'h-na-ion-18650',
    name: 'HBattery Sodium Cell 18650 3.1V 1,600mAh',
    series: 'Sodium-ion Extreme Series',
    tagline: 'Cell pin Natri-ion 18650 - Sạc siêu tốc 15 phút, chịu lạnh -40°C',
    code: 'Na-18650-3.1V-1600mAh',
    size: 'Na-18650',
    chemistry: 'na-ion',
    voltage: '3.1V',
    capacity: '1,600 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 60°C',
    badge: 'Cell Natri Sạc 15 Phút',
    description: 'Cell pin muối Natri 18650 thế hệ mới, sạc siêu tốc đạt 80% chỉ trong 15 phút.',
    features: ['Sạc siêu tốc 15 phút', 'Xả dòng 10C liên tục', 'Chống cháy nổ khi đâm thủng'],
    recommendedDevices: ['Xe máy điện thế hệ mới, Thiết bị thám hiểm vùng lạnh'],
    warningNote: 'Điện áp danh định 3.1V.',
    packOptions: [
      { id: 'p-1', name: '1 Cell pin Natri 18650', count: 1, price: 68000, isPopular: true },
      { id: 'p-4', name: 'Vỉ 4 cell pin Natri', count: 4, price: 250000 }
    ],
    rating: 4.92,
    reviewCount: 280,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 3000
  },

  // --- 15. TẤM PIN NĂNG LƯỢNG MẶT TRỜI SOLARPRO ---
  {
    id: 'h-solar-100w',
    name: 'HBattery SolarPro Mono 100W IP68 (18.5V)',
    series: 'SolarPro Photovoltaic Series',
    tagline: 'Tấm pin mặt trời đơn tinh thể Monocrystalline 100W - Hiệu suất 24.8% chống bão',
    code: 'Solar-100W / Mono IP68',
    size: 'Solar-100W',
    chemistry: 'solar',
    voltage: '18.5V',
    capacity: '100 Watt Peak (5.41A)',
    shelfLifeYears: 25,
    operatingTemp: '-40°C đến 85°C',
    badge: 'Solar Mono 100W Bán Chạy',
    description: 'Tấm pin quang điện năng lượng mặt trời đơn tinh thể Monocrystalline 100W. Hiệu suất chuyển đổi quang năng 24.8%, kính cường lực chống mưa đá 3.2mm, khung nhôm anodized chống ăn mòn muối biển và hộp đấu nối chống nước IP68. Chuyên dùng sạc bình ắc quy 12V xe dã ngoại, tàu bè và camera an ninh.',
    features: [
      'Công nghệ tế bào quang điện PERC 9 busbar hiệu suất cao 24.8%',
      'Tạo ra điện ngay cả khi trời râm mát, có bóng râm che một phần',
      'Tuổi thọ phát điện trên 25 năm, suy hao dưới 0.5%/năm',
      'Tích hợp sẵn diode chặn chống dòng điện chảy ngược vào ban đêm'
    ],
    recommendedDevices: [
      'Nạp bình ắc quy 12V xe cắm trại, ô tô dã ngoại Motorhome',
      'Tàu cá, thuyền câu biển duy trì nguồn điện 24/7',
      'Hệ thống camera giám sát vườn rẫy, ao tôm độc lập'
    ],
    warningNote: 'Kèm theo bộ điều khiển sạc MPPT/PWM để nạp an toàn vào bình ắc quy.',
    packOptions: [
      { id: 'p-1', name: '1 Tấm Solar 100W (Dây 0.9m + Giắc MC4 đực cái)', count: 1, price: 980000, isPopular: true },
      { id: 'p-combo', name: 'Bộ Combo: 1 Tấm 100W + Bộ sạc MPPT 20A + Dây 5m', count: 1, price: 1390000 }
    ],
    rating: 4.95,
    reviewCount: 780,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-orange-800 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/50'
    }
  },
  {
    id: 'h-solar-450w',
    name: 'HBattery SolarPro Bifacial 450W (2 Mặt Kính)',
    series: 'SolarPro Photovoltaic Series',
    tagline: 'Tấm pin mặt trời 2 mặt kính 450W Half-Cell - Thu quang năng 2 mặt tăng 25%',
    code: 'Solar-450W / Bifacial',
    size: 'Solar-450W',
    chemistry: 'solar',
    voltage: '41.5V',
    capacity: '450 Watt Peak (10.85A)',
    shelfLifeYears: 30,
    operatingTemp: '-40°C đến 85°C',
    badge: 'Solar 2 Mặt Kính 450W',
    description: 'Tấm pin mặt trời công suất lớn 450W công nghệ 2 mặt kính kép Bifacial. Mặt sau hấp thụ ánh sáng phản xạ từ mặt đất tăng thêm tới 25% sản lượng điện. Khung hợp kim nhôm cứng cáp, bảo hành hiệu suất 30 năm.',
    features: [
      'Công suất cực đại 450W, tăng thêm đến 110W từ mặt sau',
      '2 mặt kính cường lực chống cháy, chống ăn mòn amoniac',
      'Hiệu suất 30 năm'
    ],
    recommendedDevices: [
      'Mái nhà gia đình, biệt thự, nhà xưởng công nghiệp',
      'Dự án điện mặt trời trang trại, ao tôm, sân thượng'
    ],
    warningNote: 'Kích thước tấm 2094 × 1038 mm, nặng 27.5kg. Cần khung giàn chắc chắn.',
    packOptions: [
      { id: 'p-1', name: '1 Tấm Solar 450W Bifacial chính hãng', count: 1, price: 2450000, isPopular: true }
    ],
    rating: 4.97,
    reviewCount: 420,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },
  {
    id: 'h-solar-60w',
    name: 'HBattery SolarFold 60W Di Động Cổng Type-C PD 45W',
    series: 'SolarPro Portable Series',
    tagline: 'Tấm pin mặt trời gấp gọn 4 nếp di động - Sạc trực tiếp laptop, điện thoại, trạm sạc',
    code: 'Solar-60W / Foldable Type-C',
    size: 'Solar-60W',
    chemistry: 'solar',
    voltage: '18.0V',
    capacity: '60 Watt Peak',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 70°C',
    badge: 'Gấp Gọn Tiện Lợi',
    description: 'Tấm pin mặt trời gấp gọn vải dù Oxford chống nước. Tích hợp cổng sạc nhanh Type-C Power Delivery 45W sạc trực tiếp MacBook, iPad và trạm sạc dự phòng khi đi cắm trại.',
    features: ['Gấp gọn như chiếc cặp xách nhẹ 1.8kg', 'Cổng Type-C PD 45W + USB Quick Charge 3.0', 'Treo balo khi leo núi trekking'],
    recommendedDevices: ['Dã ngoại cắm trại, đi phượt, sạc trạm điện di động'],
    warningNote: 'Tránh để cổng sạc tiếp xúc trực tiếp dưới trời mưa lớn.',
    packOptions: [
      { id: 'p-1', name: '1 Tấm sạc Solar 60W gấp gọn', count: 1, price: 1250000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 510,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },

  // --- 16. PIN MÁY TRỢ THÍNH KẼM KHÍ (ZINC-AIR) ---
  {
    id: 'h-a312-zincair',
    name: 'HBattery Hearing Pro Zinc-Air A312 (Màu Nâu PR41)',
    series: 'Hearing Pro Series',
    tagline: 'Pin máy trợ thính kẽm khí A312 1.45V - Âm thanh trong trẻo, kích hoạt bằng oxy',
    code: 'A312 / PR41 / Brown Tab',
    size: 'A312',
    chemistry: 'zinc-air',
    voltage: '1.45V',
    capacity: '180 mAh',
    shelfLifeYears: 4,
    operatingTemp: '0°C đến 50°C',
    badge: 'Chuyên Máy Trợ Thính',
    description: 'Pin kẽm khí (Zinc-Air) chuyên dùng cho máy trợ thính người cao tuổi. Kích hoạt phản ứng hóa học bằng oxy không khí khi bóc tem niêm phong màu nâu. Cung cấp nguồn điện 1.45V đều đặn, không có tạp âm rè tiếng trong loa trợ thính.',
    features: [
      'Nguồn điện cực sạch không sinh tiếng rít trong loa tai nghe',
      'Dung lượng cao duy trì hoạt động liên tục 10 đến 14 ngày/viên',
      'Tem dán tiện lợi dễ cầm nắm đối với người lớn tuổi mắt kém'
    ],
    recommendedDevices: [
      'Máy trợ thính vành tai RIC, BTE của Phonak, Signia, Oticon, Widex, Resound'
    ],
    warningNote: 'Sau khi bóc tem niêm phong, để pin tiếp xúc với không khí 1 phút trước khi lắp vào máy trợ thính.',
    packOptions: [
      { id: 'p-6', name: 'Vỉ xoay 6 viên (Tem nâu chuẩn)', count: 6, price: 85000, isPopular: true },
      { id: 'p-60', name: 'Hộp 10 vỉ (60 viên) tiết kiệm cho cả năm', count: 60, price: 750000 }
    ],
    rating: 4.96,
    reviewCount: 890,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-700 via-amber-900 to-slate-950',
      accent: '#d97706',
      border: 'border-amber-500/40'
    }
  },

  // --- 17. BỔ SUNG PIN LIPO ĐA DẠNG 1S - 6S (ĐỦ DUNG LƯỢNG) ---
  {
    id: 'h-lipo-2s-7-4v',
    name: 'HBattery Pro LiPo 2S 7.4V 2,200mAh (60C)',
    series: 'RC Performance 2S',
    tagline: 'LiPo 2S 7.4V 2,200mAh 60C - Cho xe điều khiển từ xa RC 1/10 & Tàu cano tốc độ',
    code: 'LiPo-2S-2200mAh-60C',
    size: 'LiPo-2S',
    chemistry: 'lipo',
    voltage: '7.4V',
    capacity: '2,200 mAh (60C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Xả 60C RC 1/10',
    description: 'Pin LiPo 2S điện thế 7.4V ghép 2 cell cân bằng cao cấp. Dòng xả tức thời lên đến 130A giúp xe RC bốc ga vọt lẹ, vỏ bọc chống trầy chống va đập.',
    features: ['2 cell LiPo ghép nối tiếp chuẩn cân bằng', 'Dòng xả liên tục 60C (132A)', 'Giắc cắm T-Plug (Deans) & đầu cân bằng JST-XH'],
    recommendedDevices: ['Xe đua RC 1/10 Traxxas, HSP, Wltoys 144001, Tàu cano điều khiển từ xa'],
    warningNote: 'Dùng sạc cân bằng chuyên dụng (B6). Không để pin tụt áp dưới 3.5V/cell.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 2S 2,200mAh 60C', count: 1, price: 245000, isPopular: true },
      { id: 'p-2', name: 'Combo 2 Cục LiPo 2S', count: 2, price: 470000 }
    ],
    rating: 4.95,
    reviewCount: 380,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-red-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-4s-14-8v',
    name: 'HBattery Racing LiPo 4S 14.8V 1,500mAh (120C Freestyle)',
    series: 'FPV Freestyle 4S',
    tagline: 'LiPo 4S 14.8V 1,500mAh 120C - Dòng xả đỉnh 180A cho Drone đua FPV 5 inch',
    code: 'LiPo-4S-1500mAh-120C',
    size: 'LiPo-4S',
    chemistry: 'lipo',
    voltage: '14.8V',
    capacity: '1,500 mAh (120C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'FPV Freestyle 120C',
    description: 'Pin LiPo 4S chuẩn mực cho các tay đua Drone FPV Freestyle 5-inch. Điện áp 14.8V, xả tức thời 120C không lo sụt áp khi nhồi ga drift lộn nhào.',
    features: ['Cell Graphene tản nhiệt cực nhanh', 'Xả liên tục 120C (180A) nhồi ga không hụt công suất', 'Đầu cắm Amass XT60 nguyên khối kèm dây silicon 12AWG'],
    recommendedDevices: ['Drone đua FPV Quadcopter 5-inch Nazgul5, Mark4, Apex5, iFlight'],
    warningNote: 'Bảo quản ở mức điện áp lưu trữ 3.85V/cell khi không sử dụng quá 3 ngày.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 4S 1,500mAh 120C', count: 1, price: 480000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 Cục LiPo 4S Đua FPV', count: 2, price: 920000 }
    ],
    rating: 4.97,
    reviewCount: 460,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 400
  },
  {
    id: 'h-lipo-3s-11-1v',
    name: 'HBattery Aero LiPo 3S 11.1V 2,200mAh (45C)',
    series: 'Aero Model 3S',
    tagline: 'LiPo 3S 11.1V 2,200mAh 45C - Dành cho máy bay cánh bằng, xuồng RC, flycam tự chế',
    code: 'LiPo-3S-2200mAh-45C',
    size: 'LiPo-3S',
    chemistry: 'lipo',
    voltage: '11.1V',
    capacity: '2,200 mAh (45C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Máy Bay Cánh Bằng',
    description: 'Pin 3S 11.1V thông dụng nhất cho dân chơi máy bay cánh bằng xốp dẻo EPP, su27, cessna và tàu thuyền mô hình.',
    features: ['Dung lượng 2,200mAh bay 15-20 phút', 'Dòng xả ổn định 45C (99A)', 'Giắc XT60 mạ vàng truyền điện êm'],
    recommendedDevices: ['Máy bay xốp cánh bằng SU-27, F-22, Cessna 182, Tàu cano RC'],
    warningNote: 'Tuyệt đối không để chập hai cực hoặc thủng màng pin.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 3S 2,200mAh', count: 1, price: 320000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 390,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-red-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-6s-22-2v',
    name: 'HBattery Master LiPo 6S 22.2V 1,300mAh (150C)',
    series: 'FPV Racing Master 6S',
    tagline: 'LiPo 6S 22.2V 1,300mAh 150C - Sức mạnh xe gió không độ trễ cho giải đua FPV chuyên nghiệp',
    code: 'LiPo-6S-1300mAh-150C',
    size: 'LiPo-6S',
    chemistry: 'lipo',
    voltage: '22.2V',
    capacity: '1,300 mAh (150C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'FPV Racing 150C Đỉnh Cao',
    description: 'Đỉnh cao pin 6S cho FPV drone chuyên nghiệp. Điện áp 22.2V kết hợp xả 150C tạo gia tốc tức thì từ 0-160km/h chỉ trong 1 giây.',
    features: ['6 cell ghép chính xác từng mili-volt', 'Dòng xả cực đại 195A', 'Độ bền chu kỳ cao, cell không bị phồng'],
    recommendedDevices: ['Quadcopter 6S Racing Pro, Flycam đua tốc độ MultiGP'],
    warningNote: 'Yêu cầu ESC và motor chịu được hệ điện áp 6S 22.2V.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 6S 1,300mAh 150C', count: 1, price: 690000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 290,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 400
  },
  {
    id: 'h-lipo-1s-6000mah',
    name: 'HBattery Max LiPo 1S 3.7V 6,000mAh (6Ah) Xả 50C',
    series: 'High Capacity 1S Series',
    tagline: '6,000mAh (6Ah) 50C - Dung lượng lớn cho đèn trợ sáng, loa di động, xe địa hình',
    code: 'LiPo-1S-6000mAh-50C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '6,000 mAh (6Ah / 50C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '6Ah Dung Lượng Cao',
    description: 'Pin LiPo 1S 6,000mAh dòng xả mạnh 50C (300A), điện áp 3.7V xả ổn định đến tận giọt năng lượng cuối cùng.',
    features: ['Dung lượng thực 6,000mAh', 'Trọng lượng nhẹ chỉ 110g', 'Dây silicon chịu nhiệt 14AWG'],
    recommendedDevices: ['Xe địa hình RC Rock Crawler, Đèn trợ sáng công suất lớn, Trạm phát wifi 4G'],
    warningNote: 'Không sạc dòng vượt quá 2C.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 6,000mAh', count: 1, price: 360000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-2500mah',
    name: 'HBattery Slim LiPo 1S 3.7V 2,500mAh Xả 60C',
    series: 'Compact 1S Series',
    tagline: '2,500mAh 60C - Thiết kế mỏng dẹp cho kính thực tế ảo, tay cầm flycam, thiết bị IoT',
    code: 'LiPo-1S-2500mAh-60C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '2,500 mAh (60C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '2.5Ah Siêu Mỏng',
    description: 'Pin LiPo 1S bản mỏng dạng tấm tiện lợi, dung lượng 2,500mAh xả 60C dùng cho tay cầm điều khiển flycam và kính FPV.',
    features: ['Dày chỉ 6.5mm', 'Xả liên tục 150A', 'Dung lượng ổn định sau 500 chu kỳ'],
    recommendedDevices: ['Kính FPV FatShark / Skyzone, Tay cầm RadioMaster TX12 / Boxer'],
    warningNote: 'Tránh va chạm mạnh hoặc gập gãy thân pin.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 2,500mAh', count: 1, price: 195000, isPopular: true }
    ],
    rating: 4.91,
    reviewCount: 280,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-850mah',
    name: 'HBattery Micro LiPo 1S 3.7V 850mAh Xả 70C',
    series: 'Micro 1S Series',
    tagline: '850mAh 70C - Dành cho Toothpick drone và máy bay mini 75mm',
    code: 'LiPo-1S-850mAh-70C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '850 mAh (70C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Toothpick Drone',
    description: 'Pin LiPo 1S 850mAh siêu nhẹ chỉ 19g xả 70C cho các dòng drone Toothpick nhỏ gọn bay ngoài trời.',
    features: ['Trọng lượng cực nhẹ 19g', 'Giắc PH2.0 hoặc GNB27', 'Xả dòng 60A tức thì'],
    recommendedDevices: ['Drone bay Toothpick 75mm-85mm, Micro heli'],
    warningNote: 'Không xả cạn dưới 3.3V.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 Cục LiPo 850mAh', count: 2, price: 210000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 330,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 400
  },
  {
    id: 'h-lipo-1s-300mah',
    name: 'HBattery Nano LiHV 1S 3.8V 300mAh Xả 45C',
    series: 'Nano 1S Series',
    tagline: '300mAh LiHV 3.8V - Dành riêng cho Tiny Whoop 65mm bay lách trong nhà',
    code: 'LiHV-1S-300mAh-45C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.8V',
    capacity: '300 mAh (45C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Nano 300mAh Siêu Nhẹ',
    description: 'Pin nano LiHV 3.8V sạc tới 4.35V cho drone Whoop 65mm bay siêu nhạy trong phòng ngủ hay văn phòng.',
    features: ['Chỉ nặng 8.2g', 'Đầu nối BT2.0 giảm nội trở', 'Thời gian bay lơ lửng 4-5 phút'],
    recommendedDevices: ['Tiny Whoop 65mm, Meteor65, Mobula6'],
    warningNote: 'Sạc bằng sạc LiHV chuyên dụng 4.35V.',
    packOptions: [
      { id: 'p-4', name: 'Hộp 4 Cục Nano Whoop 300mAh', count: 4, price: 240000, isPopular: true }
    ],
    rating: 4.90,
    reviewCount: 220,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 400
  },

  // --- 18. ẮC QUY LIFEPO4 12V 100AH & NATRI 12V 100AH ---
  {
    id: 'h-lifepo4-12v-100ah',
    name: 'HBattery SolarPro LiFePO4 12.8V 100Ah (Bền 6,000 Lần)',
    series: 'SolarPro Storage Series',
    tagline: 'Ắc quy Lithium Sắt Photphat 12.8V 100Ah (1,280Wh) - Nhẹ 11kg, bền 6,000 lần sạc (15 năm)',
    code: 'LiFePO4-12.8V-100Ah',
    size: 'LiFePO4-12V',
    chemistry: 'lifepo4',
    voltage: '12.8V',
    capacity: '100 Ah (1,280 Wh)',
    shelfLifeYears: 15,
    operatingTemp: '-20°C đến 65°C',
    badge: 'Bền 6,000 Chu Kỳ • 11kg',
    description: 'Bình LiFePO4 12.8V 100Ah thay thế hoàn hảo ắc quy chì 12V 150Ah cồng kềnh. Trọng lượng nhẹ chỉ 11kg (bằng 1/3 ắc quy chì), tích hợp BMS thông minh chống đoản mạch, chống quá nhiệt, tuổi thọ lên đến 15 năm.',
    features: [
      '6,000 chu kỳ nạp xả sâu DOD 80% (tuổi thọ bền bỉ 15 năm)',
      'Tích hợp BMS thông minh bảo vệ cân bằng cell và ngắt tự động',
      'Cực cọc bằng đồng M8 dẫn dòng 100A liên tục không nóng',
      'Nhẹ 11kg dễ dàng mang vác lên thuyền hoặc xe cắm trại'
    ],
    recommendedDevices: [
      'Hệ thống điện mặt trời gia đình hòa lưới có lưu trữ',
      'Thuyền câu, cano gắn động cơ điện chạy êm ru không tiếng ồn',
      'Loa kéo công suất khủng chơi nhạc liên tục 24 giờ',
      'Bộ lưu điện UPS kích điện Inverter sóng sin chuẩn'
    ],
    warningNote: 'Dùng bộ sạc chuẩn LiFePO4 với điện áp ngắt 14.6V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình LiFePO4 12.8V 100Ah chính hãng', count: 1, price: 4850000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 680,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-teal-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 6000
  },
  {
    id: 'h-na-ion-12v-100ah',
    name: 'HBattery Arctic Sodium Na-ion 12V 100Ah (Chịu -40°C)',
    series: 'Arctic Sodium Series',
    tagline: 'Ắc quy Natri ion 12V 100Ah (1,200Wh) - Hoạt động băng giá -40°C, xả sâu 0V an toàn tuyệt đối',
    code: 'Na-ion-12V-100Ah',
    size: 'Na-12V-100Ah',
    chemistry: 'na-ion',
    voltage: '12.0V',
    capacity: '100 Ah (1,200 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-40°C đến 60°C',
    badge: 'Xả Sâu 0V • -40°C',
    description: 'Ắc quy hóa học ion Natri (muối ăn) thân thiện môi trường không dùng Lithium hay Coban. Chịu được nhiệt độ âm sâu -40°C không bị đông kết điện dịch, có thể xả kiệt về 0V vận chuyển hàng không an toàn 100%.',
    features: [
      'Công nghệ ion muối Natri không lo cháy nổ khi thủng vỏ',
      'Hoạt động bền bỉ từ -40°C đến 60°C không suy giảm công suất',
      'Hỗ trợ sạc nhanh 1C nạp đầy 80% chỉ trong 45 phút',
      '4,000 chu kỳ nạp xả bền bỉ hơn 10 năm'
    ],
    recommendedDevices: [
      'Kho lạnh công nghiệp bảo quản thực phẩm và dược phẩm',
      'Trạm phát sóng viễn thông 4G/5G đỉnh núi vùng cao',
      'Xe điện sân golf, xe nâng điện nhà xưởng',
      'Lưu trữ điện mặt trời gia đình chi phí tiết kiệm'
    ],
    warningNote: 'Sử dụng bộ sạc tương thích hóa học Natri ion dải áp 8.0V - 16.0V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình Natri-ion 12V 100Ah', count: 1, price: 2850000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 420,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-cyan-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 4000
  },

  // --- 19. TẤM PIN NĂNG LƯỢNG MẶT TRỜI SOLAR-200W MONO MPPT ---
  {
    id: 'h-solar-200w',
    name: 'HBattery SolarPro 200W Monocrystalline Kèm Bộ Sạc MPPT',
    series: 'SolarPro Portable Series',
    tagline: 'Tấm quang điện Mono 200W kèm sạc MPPT thông minh - Nạp trạm pin LiFePO4 & ắc quy',
    code: 'Solar-200W / MPPT Controller',
    size: 'Solar-200W',
    chemistry: 'solar',
    voltage: '19.8V',
    capacity: '200 Watt Peak',
    shelfLifeYears: 25,
    operatingTemp: '-40°C đến 85°C',
    badge: 'Kèm Sạc MPPT Thông Minh',
    description: 'Tấm pin năng lượng mặt trời đơn tinh thể Monocrystalline 200W kèm bộ điều khiển sạc thông minh MPPT hiệu suất chuyển đổi 99%. Kính cường lực chịu va đập mưa đá, khung nhôm Anodized siêu bền chống ăn mòn muối biển.',
    features: [
      'Hiệu suất tế bào quang điện Silicon đơn tinh thể 24.5%',
      'Tặng kèm bộ sạc thông minh MPPT nhận diện tự động bình 12V/24V',
      'Chống nước tiêu chuẩn IP68 hoạt động tốt dưới mưa bão',
      'Kẹp cọc bình ắc quy và đầu nối tiêu chuẩn MC4 chống nước'
    ],
    recommendedDevices: [
      'Nạp trạm pin dự phòng LiFePO4, trạm sạc điện thoại cắm trại',
      'Bình ắc quy 12V xe ô tô dã ngoại, xe motorhome camping',
      'Hệ thống camera an ninh giám sát nông trại độc lập'
    ],
    warningNote: 'Đặt tấm pin góc nghiêng 12-15 độ hướng về phía nam để đạt hiệu suất quang điện cực đại.',
    packOptions: [
      { id: 'p-1', name: '1 Tấm Solar Mono 200W + Bộ sạc MPPT', count: 1, price: 1750000, isPopular: true },
      { id: 'p-2', name: 'Bộ 2 Tấm 400W kèm dây cáp MC4 10m', count: 2, price: 3350000 }
    ],
    rating: 4.97,
    reviewCount: 490,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-yellow-700 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    },
    isSolar: true,
    solarWattage: '200W',
    efficiency: '24.5%'
  },

  // --- 20. TRỌN BỘ PIN MÁY TRỢ THÍNH KẼM KHÍ (A10, A13, A675) ---
  {
    id: 'h-a10-zincair',
    name: 'HBattery Hearing Pro Zinc-Air A10 (Màu Vàng PR70)',
    series: 'Hearing Pro Series',
    tagline: 'Pin máy trợ thính kẽm khí A10 1.45V - Nhỏ gọn cho máy lọt sâu trong tai CIC/IIC',
    code: 'A10 / PR70 / Yellow Tab',
    size: 'A10',
    chemistry: 'zinc-air',
    voltage: '1.45V',
    capacity: '105 mAh',
    shelfLifeYears: 4,
    operatingTemp: '0°C đến 50°C',
    badge: 'Chuyên Máy CIC Siêu Nhỏ',
    description: 'Pin kẽm khí siêu nhỏ A10 tem vàng cho máy trợ thính nằm lọt sâu trong ống tai (CIC/IIC). Kích hoạt bằng oxy không khí, cho chất âm trung thực, lọc ồn tốt.',
    features: ['Kích thước siêu nhỏ Ø5.8 × 3.6 mm', 'Âm thanh trong trẻo, không bị hú rít', 'Dung lượng 105mAh dùng 5-7 ngày liên tục'],
    recommendedDevices: ['Máy trợ thính siêu nhỏ lọt trong tai CIC, IIC của Phonak, Signia, Oticon'],
    warningNote: 'Bóc tem niêm phong màu vàng và đợi 1 phút trước khi gắn vào máy trợ thính.',
    packOptions: [
      { id: 'p-6', name: 'Vỉ xoay 6 viên (Tem vàng)', count: 6, price: 85000, isPopular: true },
      { id: 'p-60', name: 'Hộp 10 vỉ (60 viên) tiết kiệm', count: 60, price: 750000 }
    ],
    rating: 4.97,
    reviewCount: 650,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-yellow-700 to-slate-950',
      accent: '#eab308',
      border: 'border-yellow-400/40'
    }
  },
  {
    id: 'h-a13-zincair',
    name: 'HBattery Hearing Pro Zinc-Air A13 (Màu Cam PR48)',
    series: 'Hearing Pro Series',
    tagline: 'Pin máy trợ thính kẽm khí A13 1.45V - Bền 15-20 ngày cho máy ITC và BTE vừa',
    code: 'A13 / PR48 / Orange Tab',
    size: 'A13',
    chemistry: 'zinc-air',
    voltage: '1.45V',
    capacity: '310 mAh',
    shelfLifeYears: 4,
    operatingTemp: '0°C đến 50°C',
    badge: 'Tem Cam Bền 20 Ngày',
    description: 'Pin máy trợ thính tem cam A13 dung lượng 310mAh vượt trội, cấp nguồn ổn định cho các dòng máy trợ thính công suất trung bình và lớn.',
    features: ['Dung lượng 310mAh cho thời lượng 15-20 ngày/viên', 'Nguồn điện sạch không tạp âm', 'Vỏ thép chống gỉ sét tuyệt đối'],
    recommendedDevices: ['Máy trợ thính vành tai BTE, ITC của Signia, Widex, Bernafon'],
    warningNote: 'Đợi 1 phút sau khi bóc tem cam để oxy kích hoạt tối đa.',
    packOptions: [
      { id: 'p-6', name: 'Vỉ xoay 6 viên (Tem cam)', count: 6, price: 85000, isPopular: true },
      { id: 'p-60', name: 'Hộp 10 vỉ (60 viên) tiết kiệm', count: 60, price: 750000 }
    ],
    rating: 4.96,
    reviewCount: 710,
    inStock: true,
    colorScheme: {
      primary: 'from-orange-700 via-orange-900 to-slate-950',
      accent: '#f97316',
      border: 'border-orange-500/40'
    }
  },
  {
    id: 'h-a675-zincair',
    name: 'HBattery Hearing Pro Zinc-Air A675 (Màu Xanh Lam PR44)',
    series: 'Hearing Pro Series',
    tagline: 'Pin máy trợ thính kẽm khí A675 1.45V - Công suất cực đại cho người điếc nặng & ốc tai điện tử',
    code: 'A675 / PR44 / Blue Tab',
    size: 'A675',
    chemistry: 'zinc-air',
    voltage: '1.45V',
    capacity: '650 mAh',
    shelfLifeYears: 4,
    operatingTemp: '0°C đến 50°C',
    badge: 'Ốc Tai & Công Suất Lớn',
    description: 'Dòng pin trợ thính kích cỡ lớn nhất A675 dung lượng 650mAh xả dòng khỏe cho người khiếm thính nặng, máy trợ thính Super Power và bộ xử lý âm thanh cấy ghép ốc tai điện tử.',
    features: ['Dung lượng cực đại 650mAh', 'Chịu tải dòng cao không sụt áp khi khuếch đại âm lượng lớn', 'Tem niêm phong màu xanh lam cao cấp'],
    recommendedDevices: ['Máy trợ thính công suất lớn BTE Super Power, Thiết bị cấy ghép ốc tai điện tử Cochlear'],
    warningNote: 'Bóc tem xanh và tiếp xúc không khí 1 phút trước khi gắn vào máy.',
    packOptions: [
      { id: 'p-6', name: 'Vỉ xoay 6 viên (Tem xanh lam)', count: 6, price: 95000, isPopular: true },
      { id: 'p-60', name: 'Hộp 10 vỉ (60 viên) cả năm', count: 60, price: 850000 }
    ],
    rating: 4.98,
    reviewCount: 540,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-700 via-indigo-950 to-slate-950',
      accent: '#3b82f6',
      border: 'border-blue-500/40'
    }
  },

  // --- 21. PIN CHUYÊN DỤNG: PIN ĐẸP LIÊN XÔ 3R12, MÁY ẢNH FILM 4LR44, 2CR5, CR123A, CR2 ---
  {
    id: 'h-3r12-carbon',
    name: 'HBattery Vintage 3R12 4.5V (Pin Dẹp Đèn Pin Liên Xô)',
    series: 'Vintage Classic Series',
    tagline: 'Pin dẹp 3R12 4.5V (3 cell R12 ghép dẹp) - Đèn pin vuông Liên Xô, đồng hồ cổ, thiết bị điện lực',
    code: '3R12 / 3LR12 / 4.5V Flat Block',
    size: '3R12',
    chemistry: 'carbon-zinc',
    voltage: '4.5V',
    capacity: '2,800 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 50°C',
    badge: 'Pin Dẹp Liên Xô 4.5V',
    description: 'Pin dẹp 3R12 huyền thoại điện áp 4.5V gồm 3 thỏi pin ghép dẹp với 2 lá đồng cực âm cực dương dẻo trên đỉnh. Chuyên dùng cho đèn pin vuông Liên Xô cổ, đồng hồ cổ điển, thiết bị trắc địa và thí nghiệm vật lý trường học.',
    features: ['Điện thế 4.5V với 2 lá tiếp điểm đồng dẻo uốn gập tiện lợi', 'Dung lượng 2,800mAh xả êm dịu', 'Màng bảo vệ chống chảy nước bảo vệ vỏ đèn cổ đắt tiền'],
    recommendedDevices: ['Đèn pin vuông vỏ sắt Liên Xô / Đức cổ, Đồng hồ cơ cổ, Thí nghiệm vật lý trường học'],
    warningNote: 'Uốn nhẹ hai lá đồng tiếp xúc vừa khít với chấu của đèn pin.',
    packOptions: [
      { id: 'p-1', name: '1 Cục pin dẹp 3R12 chính hãng', count: 1, price: 45000, isPopular: true },
      { id: 'p-3', name: 'Hộp 3 cục pin dẹp', count: 3, price: 125000 }
    ],
    rating: 4.95,
    reviewCount: 410,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-900 via-slate-900 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },
  {
    id: 'h-4lr44-alkaline',
    name: 'HBattery Camera Pro 4LR44 6V (Pin Máy Ảnh Film Canon AE-1)',
    series: 'Camera Pro Series',
    tagline: 'Pin 6V trụ mini 4LR44 / A544 / PX28A - Dành cho máy ảnh film Canon AE-1, vòng cổ huấn luyện thú cưng',
    code: '4LR44 / PX28A / A544 / 6V',
    size: '4LR44',
    chemistry: 'alkaline',
    voltage: '6.0V',
    capacity: '165 mAh',
    shelfLifeYears: 7,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Máy Ảnh Film Canon AE-1',
    description: 'Pin trụ 6V 4LR44 chuẩn mực cho đo sáng và màn trập cơ điện tử của máy ảnh film huyền thoại Canon AE-1, AE-1 Program, Mamiya 645, Pentax 67 và vòng cổ phát tín hiệu huấn luyện chó.',
    features: ['Điện thế 6.0V chuẩn giữ tốc độ màn trập chuẩn xác từng bức ảnh', 'Công nghệ kiềm Alkaline xả dòng nhạy', 'Không rò rỉ hóa chất bảo vệ buồng máy film quý giá'],
    recommendedDevices: ['Máy ảnh film Canon AE-1, Canon AV-1, Pentax 67, Mamiya 645, Vòng cổ chống sủa chó'],
    warningNote: 'Lắp đúng chiều cực (+) và (-) theo ký hiệu bên trong khay máy ảnh.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên 4LR44 chính hãng', count: 1, price: 55000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên chụp film dài lâu', count: 5, price: 235000 }
    ],
    rating: 4.97,
    reviewCount: 520,
    inStock: true,
    colorScheme: {
      primary: 'from-red-900 via-neutral-900 to-slate-950',
      accent: '#ef4444',
      border: 'border-red-400/40'
    }
  },
  {
    id: 'h-2cr5-lithium',
    name: 'HBattery Camera Extreme 2CR5 6V (Lithium SLR)',
    series: 'Camera Extreme Series',
    tagline: 'Pin 2CR5 6V Lithium - Chuyên máy ảnh film chuyên nghiệp Canon EOS 1/5/50, Nikon, Minolta',
    code: '2CR5 / DL245 / EL2CR5 / 6V',
    size: '2CR5',
    chemistry: 'lithium-primary',
    voltage: '6.0V',
    capacity: '1,500 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 70°C',
    badge: 'Máy Ảnh Film SLR 6V',
    description: 'Pin đôi 2CR5 Lithium 6V nguyên khối cho các dòng máy ảnh film SLR tự động lấy nét và tua film tốc độ cao, hồi đèn flash tức thì.',
    features: ['Dung lượng 1,500mAh chụp hơn 1,000 kiểu ảnh kèm flash', 'Hóa học Lithium xả dòng mạnh ở nhiệt độ âm tuyết rơi', 'Bảo quản lên đến 10 năm không tự tiêu điện'],
    recommendedDevices: ['Máy ảnh film SLR Canon EOS 1N, EOS 5, EOS 50, Nikon F50, Minolta 7000'],
    warningNote: 'Pin Lithium dùng một lần, tuyệt đối không sạc lại.',
    packOptions: [
      { id: 'p-1', name: '1 Cục 2CR5 chính hãng', count: 1, price: 145000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 380,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-slate-900 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr123a-lithium',
    name: 'HBattery Tactical CR123A 3V (Đèn Pin Chiến Thuật & Máy Film)',
    series: 'Tactical Lithium Series',
    tagline: 'Pin Lithium CR123A 3V 1,600mAh - Đèn pin chiến thuật SureFire, máy ảnh film PnS, cảm biến thông minh',
    code: 'CR123A / CR17345 / 3V',
    size: 'CR123A',
    chemistry: 'lithium-primary',
    voltage: '3.0V',
    capacity: '1,600 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 70°C',
    badge: 'Đèn Pin Chiến Thuật',
    description: 'Pin Lithium CR123A 3V chuyên dùng cho đèn pin tuần tra vũ trang, thiết bị nhìn đêm, máy ảnh film PnS cao cấp Contax T2, Olympus Mju II và cảm biến chuyển động không dây.',
    features: ['Dung lượng 1,600mAh xả dòng xung 2.5A cực mạnh', 'Hoạt động xuất sắc từ vùng băng tuyết -40°C đến sa mạc +70°C', 'Màng PTC bảo vệ tự ngắt khi bị quá nhiệt'],
    recommendedDevices: ['Đèn pin chiến thuật SureFire, Olight, Streamlight, Máy ảnh film Olympus Mju II, Cảm biến nhà thông minh'],
    warningNote: 'Không sạc lại. Tránh trộn lẫn pin mới và pin cũ trong cùng thiết bị.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR123A', count: 2, price: 90000, isPopular: true },
      { id: 'p-10', name: 'Hộp 10 viên tác chiến', count: 10, price: 420000 }
    ],
    rating: 4.98,
    reviewCount: 890,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-600 via-neutral-900 to-slate-950',
      accent: '#f59e0b',
      border: 'border-amber-400/40'
    }
  },
  {
    id: 'h-cr2-lithium',
    name: 'HBattery Photo CR2 3V (Máy Ảnh Lấy Ngay Instax & Máy Đo Golf)',
    series: 'Photo Lithium Series',
    tagline: 'Pin Lithium CR2 3V 850mAh - Máy ảnh chụp lấy liền Fujifilm Instax, máy đo khoảng cách chơi Golf',
    code: 'CR2 / CR15H270 / 3V',
    size: 'CR2',
    chemistry: 'lithium-primary',
    voltage: '3.0V',
    capacity: '850 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Máy Ảnh Instax & Đo Golf',
    description: 'Pin Lithium CR2 nhỏ gọn điện thế 3V xả tức thì giúp máy ảnh Fujifilm Instax đẩy ảnh và đánh flash cực nhanh, máy đo khoảng cách laser chơi golf nhận diện mục tiêu chính xác.',
    features: ['Kích thước ngắn Ø15.6 × 27 mm', 'Dung lượng 850mAh nạp đèn flash tức thì', 'Lưu trữ 10 năm không hao hụt điện năng'],
    recommendedDevices: ['Máy ảnh chụp lấy liền Fujifilm Instax Mini 25, 50S, 70, Máy đo khoảng cách chơi golf Bushnell, Nikon'],
    warningNote: 'Pin Lithium nguyên sinh dùng 1 lần, không được sạc lại.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR2 chính hãng', count: 2, price: 85000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 460,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-700 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    }
  },

  // --- 22. PIN CÚC ÁO ĐẶC BIỆT: CR2477 (1000MAH) & CR2412 (THẺ XE SANG LEXUS) ---
  {
    id: 'h-cr2477-coin',
    name: 'HBattery Mega Coin CR2477 3V (Dung Lượng Khủng 1,000mAh)',
    series: 'Mega Coin Series',
    tagline: 'Pin cúc áo dày 7.7mm dung lượng 1,000mAh - Cảm biến nhiệt ẩm Zigbee, thẻ theo dõi tài sản',
    code: 'CR2477 / DL2477 / 3V',
    size: 'CR2477',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '1,000 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 70°C',
    badge: 'Dung Lượng Khủng 1000mAh',
    description: 'Pin cúc áo Lithium đường kính 24.5mm dày 7.7mm với dung lượng khổng lồ 1,000mAh (gấp 4 lần pin CR2032 thông thường). Dành cho cảm biến nhà thông minh Zigbee hoạt động liên tục 4 đến 5 năm không cần thay pin.',
    features: ['Dung lượng cực khủng 1,000mAh', 'Thân pin dày chắc chắn dập viền kép', 'Bền bỉ 10 năm lưu trữ'],
    recommendedDevices: ['Cảm biến nhiệt độ độ ẩm Xiaomi Aqara Zigbee, Thẻ theo dõi hành lý tài sản, Thiết bị đo y tế'],
    warningNote: 'Độ dày pin là 7.7mm, kiểm tra đúng khay đựng pin trước khi mua.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên CR2477', count: 1, price: 55000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên CR2477', count: 5, price: 245000 }
    ],
    rating: 4.97,
    reviewCount: 510,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-neutral-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2412-coin',
    name: 'HBattery Slim SmartKey CR2412 3V (Thẻ Chìa Khóa Lexus & Mazda)',
    series: 'SmartKey Card Series',
    tagline: 'Pin cúc áo mỏng 1.2mm - Chuyên thẻ chìa khóa mỏng Card Key xe sang Lexus, Mazda, Subaru',
    code: 'CR2412 / 3V Ultra Slim',
    size: 'CR2412',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '100 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 65°C',
    badge: 'Thẻ Chìa Khóa Lexus Card',
    description: 'Pin cúc áo siêu mỏng chỉ 1.2mm đường kính 24.5mm chuyên dụng cho các loại thẻ Smartkey mỏng như thẻ ATM của xe Lexus RX/LX/LS, Mazda Card Key và Subaru Smart Card.',
    features: ['Độ mỏng ấn tượng chỉ 1.2mm vừa khít khay thẻ', 'Chất lượng Thụy Sĩ/Nhật Bản không bị xỉn oxy hóa', 'Sóng tìm xe mở cửa nhận diện nhạy bén'],
    recommendedDevices: ['Thẻ chìa khóa mỏng Lexus Smart Card Key, Mazda Smart Card, Subaru Card'],
    warningNote: 'Tuyệt đối không dùng vật kim loại nhọn cạy làm cong móp pin.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên CR2412 chính hãng', count: 1, price: 65000, isPopular: true },
      { id: 'p-2', name: 'Vỉ 2 viên dự phòng', count: 2, price: 120000 }
    ],
    rating: 4.96,
    reviewCount: 430,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-slate-900 to-slate-950',
      accent: '#38bdf8',
      border: 'border-slate-500/40'
    }
  },

  // --- 23. PIN CÔNG NGHIỆP LITHIUM THIONYL CHLORIDE LI-SOCL2 3.6V (ER14250, ER14505, ER26500, ER34615) ---
  {
    id: 'h-er14250-plc',
    name: 'HBattery Industrial Li-SOCl2 ER14250 3.6V (Nuôi Nhớ PLC 1/2 AA)',
    series: 'PLC Industrial Li-SOCl2',
    tagline: 'Pin Lithium Thionyl Chloride 3.6V size 1/2 AA - Nuôi nhớ bộ điều khiển PLC máy CNC Fanuc, Mitsubishi, Siemens',
    code: 'ER14250 / 1/2 AA / 3.6V',
    size: 'ER14250',
    chemistry: 'li-socl2',
    voltage: '3.6V',
    capacity: '1,200 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-55°C đến 85°C',
    badge: 'Pin PLC 1/2 AA 3.6V',
    description: 'Pin công nghiệp Li-SOCl2 điện thế cao 3.6V kích thước 1/2 AA nuôi nhớ tham số bộ điều khiển máy cắt gọt kim loại CNC, robot công nghiệp và đồng hồ đo khí gas.',
    features: ['Điện thế cao 3.6V ổn định suốt vòng đời', 'Tỷ lệ tự phóng điện cực thấp dưới 1%/năm', 'Dải nhiệt độ chịu đựng khắc nghiệt từ -55°C đến 85°C'],
    recommendedDevices: ['Máy CNC Fanuc, Mitsubishi, Omron, Siemens S7, Đồng hồ đo khí gas AMR'],
    warningNote: 'Pin 3.6V chuyên dụng cho PLC, KHÔNG lắp vào đồ chơi hoặc thiết bị dùng pin AA 1.5V thông thường.',
    packOptions: [
      { id: 'p-1', name: '1 Cục ER14250 cọc chuẩn', count: 1, price: 65000, isPopular: true },
      { id: 'p-1-wire', name: '1 Cục có sẵn dây giắc cắm PLC Fanuc', count: 1, price: 85000 }
    ],
    rating: 4.98,
    reviewCount: 570,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-950 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-blue-400/40'
    }
  },
  {
    id: 'h-er14505-plc',
    name: 'HBattery Industrial Li-SOCl2 ER14505 3.6V (Nuôi Nhớ PLC Size AA)',
    series: 'PLC Industrial Li-SOCl2',
    tagline: 'Pin Lithium Thionyl Chloride 3.6V size AA - Đồng hồ nước thông minh, công tơ điện tử, hệ thống báo động',
    code: 'ER14505 / AA Size / 3.6V',
    size: 'ER14505',
    chemistry: 'li-socl2',
    voltage: '3.6V',
    capacity: '2,700 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-55°C đến 85°C',
    badge: 'Pin PLC Size AA 3.6V',
    description: 'Pin Li-SOCl2 size AA 3.6V dung lượng cao 2,700mAh chuyên dùng cho đồng hồ nước điện tử, công tơ điện thông minh, cảm biến không dây IoT công nghiệp và bộ nhớ lưu trữ server.',
    features: ['Dung lượng cao 2,700mAh hoạt động 8-10 năm liên tục', 'Vỏ inox hàn kín chống ẩm, chống cháy nổ', 'Điện áp 3.6V duy trì phẳng lì'],
    recommendedDevices: ['Đồng hồ nước điện tử thông minh, Công tơ điện tử EVN, Cảm biến rung động trạm biến áp'],
    warningNote: 'Điện áp 3.6V. Tuyệt đối không thay thế cho pin tiểu 1.5V thông thường tránh làm cháy thiết bị gia đình.',
    packOptions: [
      { id: 'p-1', name: '1 Cục ER14505 chuẩn', count: 1, price: 75000, isPopular: true },
      { id: 'p-1-wire', name: '1 Cục có dây giắc cắm tiện dụng', count: 1, price: 95000 }
    ],
    rating: 4.97,
    reviewCount: 480,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-950 via-indigo-950 to-slate-950',
      accent: '#0284c7',
      border: 'border-blue-400/40'
    }
  },
  {
    id: 'h-er26500-plc',
    name: 'HBattery Industrial Li-SOCl2 ER26500 3.6V (Size C Công Nghiệp 9,000mAh)',
    series: 'PLC Industrial Li-SOCl2',
    tagline: 'Pin Li-SOCl2 Size C 3.6V 9,000mAh - Chuyên cảm biến IoT LoRaWAN, phao định vị hàng hải, đồng hồ khí công nghiệp',
    code: 'ER26500 / C Size / 3.6V',
    size: 'ER26500',
    chemistry: 'li-socl2',
    voltage: '3.6V',
    capacity: '9,000 mAh',
    shelfLifeYears: 12,
    operatingTemp: '-55°C đến 85°C',
    badge: 'Li-SOCl2 Size C 9,000mAh',
    description: 'Cell pin công nghiệp Lithium Thionyl Chloride (Li-SOCl2) kích cỡ trung Size C (Ø26 × 50 mm) đạt dung lượng 9,000mAh, tự xả dưới 1%/năm giúp các trạm đo đạc tự động chạy bền 10–12 năm không cần bảo trì.',
    features: ['Dung lượng thực 9,000mAh điện áp phẳng 3.6V', 'Chịu dải nhiệt khắc nghiệt -55°C đến +85°C', 'Vỏ thép không gỉ hàn laser kín khí tuyệt đối'],
    recommendedDevices: ['Cảm biến IoT LoRaWAN / NB-IoT, Đồng hồ lưu lượng khí công nghiệp, Phao định vị hàng hải'],
    warningNote: 'Pin sơ cấp Li-SOCl2 3.6V dùng 1 lần, tuyệt đối không sạc lại hoặc chập mạch.',
    packOptions: [
      { id: 'p-1', name: '1 Viên ER26500 chuẩn', count: 1, price: 185000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 viên ER26500 hàn tai niken', count: 2, price: 350000 }
    ],
    rating: 4.98,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-slate-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    }
  },
  {
    id: 'h-er34615-plc',
    name: 'HBattery Industrial Li-SOCl2 ER34615 3.6V (Size D Khủng 19,000mAh)',
    series: 'PLC Industrial Li-SOCl2',
    tagline: 'Pin Li-SOCl2 Size D 3.6V dung lượng kỷ lục 19,000mAh - Trạm quan trắc tự động, đèn hải đăng, định vị GPS 15 năm',
    code: 'ER34615 / D Size / 3.6V',
    size: 'ER34615',
    chemistry: 'li-socl2',
    voltage: '3.6V',
    capacity: '19,000 mAh',
    shelfLifeYears: 15,
    operatingTemp: '-55°C đến 85°C',
    badge: 'Li-SOCl2 Size D 19Ah',
    description: 'Pin Lithium Thionyl Chloride (Li-SOCl2) cỡ đại Size D (Ø34.2 × 61.5 mm) đạt dung lượng siêu khủng 19,000mAh ở mức 3.6V (68.4Wh). Lý tưởng cho trạm quan trắc thời tiết rừng sâu, phao báo hiệu biển và thiết bị định vị dài ngày.',
    features: ['Mật độ năng lượng cao nhất nhóm pin sơ cấp (68.4Wh)', 'Lưu trữ & vận hành liên tục tới 15 năm', 'Chống rò rỉ và chống ăn mòn muối biển IP68'],
    recommendedDevices: ['Trạm quan trắc khí tượng thủy văn, Đèn báo hiệu hàng hải, Bộ định vị container GPS'],
    warningNote: 'Pin dùng 1 lần điện áp 3.6V công nghiệp, không dùng thay pin đại D 1.5V dân dụng.',
    packOptions: [
      { id: 'p-1', name: '1 Viên ER34615 (19,000mAh)', count: 1, price: 295000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 viên ER34615', count: 2, price: 560000 }
    ],
    rating: 4.99,
    reviewCount: 280,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-950 via-slate-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    }
  },

  // --- 24. PIN SẠC CÔNG NGHIỆP: SUB-C NI-CD (MÁY KHOAN PIN) & 26650 LI-ION ---
  {
    id: 'h-subc-nicd',
    name: 'HBattery Power Sub-C Ni-Cd 1.2V 2,200mAh (Xả Cao 15C)',
    series: 'Power Tools Sub-C Series',
    tagline: 'Pin sạc Sub-C Ni-Cd 1.2V xả khủng 15C (33A) - Đóng khối pin máy khoan, máy siết bu lông Makita, Bosch',
    code: 'Sub-C / SC 1.2V / 15C',
    size: 'Sub-C',
    chemistry: 'nicd',
    voltage: '1.2V',
    capacity: '2,200 mAh (Xả 15C)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuyên Máy Khoan Pin 15C',
    description: 'Cell pin Sub-C Ni-Cd chuyên dụng để đóng lại khối pin cho máy khoan tay, máy mài, máy bắn vít Makita, Bosch, DeWalt. Khả năng xả dòng cực mạnh 15C (33A) không ngắt điện khi tải nặng.',
    features: ['Xả dòng siêu cao 15C chuyên khoan tường sắt', 'Chịu sạc nhanh và chịu dòng quá tải vượt trội', 'Có sẵn tai hàn niken bấm điểm dễ dàng hàn nối'],
    recommendedDevices: ['Máy khoan pin, máy vặn bu lông Makita, Bosch, Hitachi, Máy cắt cỏ cầm tay'],
    warningNote: 'Đóng khối đúng kỹ thuật và sạc bằng sạc chuyên dụng cho Ni-Cd / Ni-MH.',
    packOptions: [
      { id: 'p-1', name: '1 Cell Sub-C có tai hàn niken', count: 1, price: 45000, isPopular: true },
      { id: 'p-10', name: 'Bộ 10 cell đóng khối 12V máy khoan', count: 10, price: 420000 }
    ],
    rating: 4.93,
    reviewCount: 390,
    inStock: true,
    colorScheme: {
      primary: 'from-amber-800 via-orange-950 to-slate-950',
      accent: '#d97706',
      border: 'border-amber-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },
  {
    id: 'h-26650-li-ion',
    name: 'HBattery Pro Li-ion 26650 3.7V 5,500mAh (Xả 20A Đèn Lặn Biển)',
    series: 'Pro High Drain 26650',
    tagline: 'Pin sạc Li-ion 26650 3.7V dung lượng thật 5,500mAh - Đèn pin lặn biển, đèn tuần tra công suất cao',
    code: '26650 / 3.7V / 20A Drain',
    size: '26650',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '5,500 mAh (Xả 20A)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Đèn Pin Lặn Biển 5500mAh',
    description: 'Cell pin Li-ion kích thước lớn 26650 đường kính 26mm dài 65mm. Dung lượng cực đại 5,500mAh cùng dòng xả liên tục 20A duy trì chùm sáng đèn pin lặn biển và đèn tìm kiếm cứu nạn.',
    features: ['Dung lượng thực chuẩn xác 5,500mAh', 'Xả dòng liên tục 20A không tụt áp', 'Hơn 1,000 chu kỳ nạp xả bền bỉ'],
    recommendedDevices: ['Đèn pin lặn biển sâu Sofirn, Wurkkos, Đèn tuần tra cảnh sát biển, Loa kéo Bluetooth công suất lớn'],
    warningNote: 'Sử dụng khay sạc tương thích với kích cỡ pin 26650.',
    packOptions: [
      { id: 'p-1', name: '1 Viên 26650 5,500mAh', count: 1, price: 165000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 viên 26650 kèm hộp nhựa bảo vệ', count: 2, price: 310000 }
    ],
    rating: 4.97,
    reviewCount: 460,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-slate-900 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },

  // --- 25. ẮC QUY ĐẶC CHỦNG: 6V 4.5AH (ĐÈN SỰ CỐ) & 12V 200AH (VIỄN THÔNG BTS) ---
  {
    id: 'h-accu-6v-4-5ah',
    name: 'HBattery Emergency VRLA 6V-4.5Ah (Đèn Khẩn Cấp & Quạt Tích Điện)',
    series: 'Emergency VRLA Series',
    tagline: 'Ắc quy khô kín khí VRLA AGM 6V 4.5Ah - Đèn chiếu sáng sự cố khẩn cấp Kentom, quạt sạc mini',
    code: '6V-4.5Ah / VRLA AGM',
    size: '6V-4.5Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '6.0V',
    capacity: '4.5 Ah (27 Wh)',
    shelfLifeYears: 4,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Đèn Thoát Hiểm Khẩn Cấp',
    description: 'Ắc quy chì khô kín khí 6V 4.5Ah chuyên dụng cho đèn chiếu sáng khẩn cấp, đèn thoát hiểm Exit PCCC tòa nhà Kentom, Paragon và các loại quạt sạc tích điện gia đình.',
    features: ['Công nghệ AGM kín khí 100% không bay hơi axit', 'Khả năng nạp duy trì liên tục Float Charge 24/7 bền 4 năm', 'Tự động kích hoạt chiếu sáng khi mất điện lưới tòa nhà'],
    recommendedDevices: ['Đèn sự cố khẩn cấp Kentom, Paragon, Đèn chiếu sáng Exit thoát hiểm PCCC, Quạt tích điện mini'],
    warningNote: 'Định kỳ xả và sạc lại 3 tháng một lần nếu không xảy ra mất điện.',
    packOptions: [
      { id: 'p-1', name: '1 Bình ắc quy khô 6V-4.5Ah', count: 1, price: 120000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 bình 6V-4.5Ah', count: 2, price: 230000 }
    ],
    rating: 4.95,
    reviewCount: 620,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-neutral-900 to-slate-950',
      accent: '#94a3b8',
      border: 'border-slate-500/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-12v-200ah',
    name: 'HBattery Telecom Deep Cycle VRLA AGM 12V-200Ah',
    series: 'Telecom Deep Cycle Series',
    tagline: 'Ắc quy viễn thông VRLA AGM 12V 200Ah nặng 60kg - Trạm thu phát sóng BTS 5G, hệ thống UPS công nghiệp',
    code: '12V-200Ah / AGM Telecom',
    size: '12V-200Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '200 Ah (2,400 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Viễn Thông BTS • 60kg',
    description: 'Ắc quy viễn thông VRLA AGM xả sâu công nghiệp 12V 200Ah với bản cực chì - canxi - thiếc dày đặc, trọng lượng 60kg. Đáp ứng tiêu chuẩn khắt khe của trạm thu phát sóng di động viễn thông BTS, trạm điện lực và trung tâm dữ liệu Data Center.',
    features: ['Tuổi thọ thiết kế 10-12 năm ở chế độ nạp ngâm Float Charge', 'Dung lượng thực 200Ah chịu dòng phóng lớn', 'Cọc chì đúc M8 mạ bạc chịu tải cao không đánh lửa'],
    recommendedDevices: ['Trạm thu phát sóng viễn thông BTS Viettel, VNPT, MobiFone, Hệ thống lưu điện UPS công nghiệp 10kVA - 100kVA'],
    warningNote: 'Sản phẩm có trọng lượng nặng 60kg, lưu ý an toàn lao động khi bốc dỡ.',
    packOptions: [
      { id: 'p-1', name: '1 Bình ắc quy viễn thông 12V 200Ah', count: 1, price: 4950000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 370,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-900 via-zinc-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-500/40'
    },
    isRechargeable: true,
    rechargeCycles: 800
  },

  // --- 26. KHÔI PHỤC TRỌN BỘ HƠN 50 DÒNG PIN & ẮC QUY ĐẦY ĐỦ HỆ SINH THÁI HBATTERY (>120 SẢN PHẨM) ---
  {
    id: 'h-aa-lithium-iron',
    name: 'HBattery Lithium Extreme AA 1.5V (Li-FeS2 Siêu Nhẹ Chịu -40°C)',
    series: 'Lithium Extreme Series',
    tagline: 'Pin tiểu Lithium Sắt 1.5V 3,500mAh - Nhẹ hơn 33%, lưu trữ 20 năm, chuyên máy ảnh & khóa cửa cao cấp',
    code: 'FR6 / L91 / Lithium AA 1.5V',
    size: 'AA',
    chemistry: 'lithium-primary',
    voltage: '1.5V',
    capacity: '3,500 mAh',
    shelfLifeYears: 20,
    operatingTemp: '-40°C đến 60°C',
    badge: 'Lưu Trữ 20 Năm • Chịu -40°C',
    description: 'Pin tiểu Lithium Sắt (Li-FeS2) cao cấp nhất thế giới với dung lượng 3,500mAh, cam kết không rò rỉ 100% suốt 20 năm lưu kho. Chuyên trị các thiết bị ngốn điện và môi trường băng giá -40°C.',
    features: ['Dung lượng kỷ lục 3,500mAh bền gấp 15 lần pin thường', 'Trọng lượng siêu nhẹ chỉ 15g/viên', 'Không chứa chất lỏng axit nên tuyệt đối không bao giờ chảy nước'],
    recommendedDevices: ['Khóa cửa vân tay biệt thự, Đèn flash máy ảnh, Bẫy ảnh rừng sâu, Thiết bị leo núi'],
    warningNote: 'Pin dùng 1 lần công nghệ Lithium 1.5V, tuyệt đối không sạc lại.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên Lithium Extreme AA', count: 4, price: 165000, isPopular: true },
      { id: 'p-8', name: 'Hộp 8 viên (Chuyên khóa cửa vân tay)', count: 8, price: 310000 }
    ],
    rating: 4.99,
    reviewCount: 740,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-blue-950 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/50'
    }
  },
  {
    id: 'h-aaa-lithium-iron',
    name: 'HBattery Lithium Extreme AAA 1.5V (Li-FeS2 Lưu Trữ 20 Năm)',
    series: 'Lithium Extreme Series',
    tagline: 'Pin đũa Lithium Sắt 1.5V 1,350mAh - Chống chảy nước tuyệt đối cho thiết bị y tế & âm thanh',
    code: 'FR03 / L92 / Lithium AAA 1.5V',
    size: 'AAA',
    chemistry: 'lithium-primary',
    voltage: '1.5V',
    capacity: '1,350 mAh',
    shelfLifeYears: 20,
    operatingTemp: '-40°C đến 60°C',
    badge: 'Chống Rò Rỉ Tuyệt Đối',
    description: 'Pin đũa AAA công nghệ Lithium Li-FeS2 giữ nguyên điện năng 20 năm, bảo vệ an toàn các thiết bị ghi âm chuyên nghiệp và máy đo y tế đắt tiền.',
    features: ['Lưu kho 20 năm', 'Chịu lạnh -40°C đến +60°C', 'Nhẹ hơn 30% so với pin kiềm'],
    recommendedDevices: ['Máy ghi âm Zoom/Sony, Micro cài áo không dây, Đèn đeo trán leo núi'],
    warningNote: 'Không sạc lại.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên Lithium Extreme AAA', count: 4, price: 145000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 520,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-blue-950 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/50'
    }
  },
  {
    id: 'h-9v-lithium',
    name: 'HBattery Lithium Extreme 9V 1,200mAh (Bền 10 Năm Cho Báo Khói)',
    series: 'Lithium Extreme Series',
    tagline: 'Pin vuông 9V Lithium 1,200mAh - Bền gấp 5 lần cho đầu báo khói PCCC & micro sân khấu',
    code: 'L522 / 9V Lithium Block',
    size: '9V',
    chemistry: 'lithium-primary',
    voltage: '9.0V',
    capacity: '1,200 mAh',
    shelfLifeYears: 15,
    operatingTemp: '-40°C đến 60°C',
    badge: 'Báo Khói 10 Năm Không Thay',
    description: 'Pin vuông 9V Lithium dung lượng khủng 1,200mAh giúp đầu báo khói trần nhà hoạt động liên tục suốt 10 năm không cần bắc thang thay pin.',
    features: ['Dung lượng 1,200mAh gấp đôi pin kiềm 9V', 'Lưu trữ 15 năm', 'Cực tiếp xúc mạ vàng chống oxy hóa'],
    recommendedDevices: ['Đầu báo khói PCCC tòa nhà, Guitar Acoustic EQ, Micro không dây sân khấu'],
    warningNote: 'Không sạc lại.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên 9V Lithium 1200mAh', count: 1, price: 115000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 viên 9V Lithium', count: 2, price: 215000 }
    ],
    rating: 4.97,
    reviewCount: 410,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-blue-950 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/50'
    }
  },
  {
    id: 'h-fr20-lithium-d',
    name: 'HBattery Lithium Extreme FR20 1.5V (Size D Li-FeS2 18,000mAh)',
    series: 'Lithium Extreme Series',
    tagline: 'Pin đại Size D Lithium Sắt 1.5V (FR20) - Siêu nhẹ 50%, chịu -40°C, lưu kho 20 năm cho bếp gas & thiết bị cứu hộ',
    code: 'FR20 / L90 / Lithium D 1.5V',
    size: 'FR20',
    chemistry: 'lithium-primary',
    voltage: '1.5V',
    capacity: '18,000 mAh',
    shelfLifeYears: 20,
    operatingTemp: '-40°C đến 60°C',
    badge: 'FR20 Size D Lithium 1.5V',
    description: 'Pin đại cỡ D công nghệ Lithium-Sắt Disulfide (FR20 / Li-FeS2) chuẩn 1.5V mạnh nhất thế giới. Trọng lượng nhẹ chỉ bằng một nửa pin kiềm Size D nhưng đạt dung lượng 18,000mAh, chịu lạnh -40°C và chống rò rỉ tuyệt đối 20 năm.',
    features: ['Mã chuẩn IEC FR20 (Size D 1.5V Li-FeS2)', 'Lưu trữ 20 năm không tự xả, 0% chảy nước', 'Nhẹ hơn 50% so với pin đại D kiềm, phóng dòng cao ổn định'],
    recommendedDevices: ['Bếp gas âm cao cấp, Đèn pin cứu hộ Maglite, Phao đèn biển, Thiết bị dã ngoại xứ lạnh'],
    warningNote: 'Pin dùng 1 lần FR20 điện áp 1.5V, tuyệt đối không cắm sạc lại.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên FR20 (Size D Lithium)', count: 2, price: 290000, isPopular: true },
      { id: 'p-4', name: 'Hộp 4 viên FR20 tiết kiệm', count: 4, price: 550000 }
    ],
    rating: 4.99,
    reviewCount: 440,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-blue-950 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/50'
    }
  },
  {
    id: 'h-aaaa-alkaline',
    name: 'HBattery Ultra Alkaline AAAA (LR8D425 Chuyên Bút Surface)',
    series: 'Ultra Alkaline Series',
    tagline: 'Pin siêu mảnh AAAA 1.5V 650mAh - Chuẩn cho bút cảm ứng Microsoft Surface Pen & Bút laser',
    code: 'AAAA / LR8D425 / E96',
    size: 'AAAA',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '650 mAh',
    shelfLifeYears: 7,
    operatingTemp: '-18°C đến 55°C',
    badge: 'Chuyên Bút Surface Pen',
    description: 'Pin kiềm siêu mảnh kích cỡ AAAA đường kính 8.3mm chuyên dụng cho bút cảm ứng Microsoft Surface Pro, bút Asus Active Stylus và đèn soi khám bệnh.',
    features: ['Đường kính chuẩn 8.3 × 42.5 mm vừa khít thân bút cảm ứng', 'Điện áp 1.5V nhận lực nhấn ngòi bút nhạy bén', 'Chống rò rỉ bảo vệ mạch bút cảm ứng đắt tiền'],
    recommendedDevices: ['Bút cảm ứng Microsoft Surface Pen, Asus Pen, HP Active Pen, Đèn soi y tế'],
    warningNote: 'Kiểm tra đúng mã AAAA (nhỏ hơn pin đũa AAA) trước khi đặt mua.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên AAAA Alkaline', count: 2, price: 45000, isPopular: true },
      { id: 'p-4', name: 'Vỉ 4 viên AAAA tiết kiệm', count: 4, price: 80000 }
    ],
    rating: 4.95,
    reviewCount: 610,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-800 via-slate-900 to-slate-950',
      accent: '#0ea5e9',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-n-alkaline',
    name: 'HBattery Ultra Alkaline Size N (LR1 / E90 1.5V)',
    series: 'Ultra Alkaline Series',
    tagline: 'Pin trụ ngắn Size N (LR1 / Lady) 1.5V 1,000mAh - Chuông cửa, thiết bị y tế, đèn pin mini',
    code: 'Size N / LR1 / MN9100 / E90',
    size: 'N',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '1,000 mAh',
    shelfLifeYears: 7,
    operatingTemp: '-18°C đến 55°C',
    badge: 'Pin Trụ Ngắn LR1 1.5V',
    description: 'Pin trụ ngắn Size N (mã LR1 / E90) điện thế chuẩn 1.5V (khác với pin cửa cuốn A23 12V có kích thước tương đương). Chuyên dùng cho máy đo đường huyết, đồng hồ để bàn và đèn laze.',
    features: ['Điện thế chuẩn 1.5V dung lượng 1,000mAh', 'Kích thước Ø12 × 30.2 mm', 'Bảo quản lưu kho 7 năm'],
    recommendedDevices: ['Thiết bị y tế cầm tay, Đồng hồ báo thức mini, Máy phát tín hiệu RF'],
    warningNote: 'Lưu ý: Pin N là 1.5V, không nhầm với pin cửa cuốn A23 (12V).',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên Size N (LR1)', count: 2, price: 42000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 280,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-800 via-slate-900 to-slate-950',
      accent: '#0ea5e9',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-c-carbon',
    name: 'HBattery Super Heavy Duty Size C (Pin Trung R14 1.5V)',
    series: 'Super Heavy Duty Series',
    tagline: 'Pin trung than kẽm R14 1.5V tiết kiệm - Đài radio người cao tuổi, đồng hồ quả lắc, đồ chơi',
    code: 'R14 / UM-2 / Size C Carbon',
    size: 'C',
    chemistry: 'carbon-zinc',
    voltage: '1.5V',
    capacity: '3,200 mAh',
    shelfLifeYears: 3,
    operatingTemp: '-10°C đến 50°C',
    badge: 'Chuyên Đài Radio & Đồng Hồ',
    description: 'Pin trung R14 công nghệ than kẽm dòng xả êm dịu, chi phí siêu tiết kiệm cho đài radio FM/AM của ông bà và đồng hồ treo tường phát nhạc.',
    features: ['Vỏ kẽm dày chống bục', 'Không chứa thủy ngân 0% Hg', 'Giá thành kinh tế'],
    recommendedDevices: ['Đài radio Sony/Panasonic, Đồng hồ quả lắc treo tường, Đèn pin gia đình'],
    warningNote: 'Tháo pin ra nếu không dùng thiết bị trong thời gian dài.',
    packOptions: [
      { id: 'p-2', name: 'Đôi 2 viên Pin Trung R14', count: 2, price: 28000, isPopular: true },
      { id: 'p-12', name: 'Hộp 12 viên Pin Trung', count: 12, price: 145000 }
    ],
    rating: 4.89,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    }
  },
  {
    id: 'h-d-carbon',
    name: 'HBattery Super Heavy Duty Size D (Pin Đại R20 1.5V)',
    series: 'Super Heavy Duty Series',
    tagline: 'Pin đại than kẽm R20 1.5V 6,500mAh - Đánh lửa bếp gas gia đình, đài cassette, đèn báo hiệu',
    code: 'R20 / UM-1 / Size D Carbon',
    size: 'D',
    chemistry: 'carbon-zinc',
    voltage: '1.5V',
    capacity: '6,500 mAh',
    shelfLifeYears: 3,
    operatingTemp: '-10°C đến 50°C',
    badge: 'Pin Đại Bếp Gas Tiết Kiệm',
    description: 'Pin đại R20 than kẽm truyền thống dùng cho bếp gas dương, bếp gas đôi gia đình và đèn pin cỡ lớn với mức giá bình dân.',
    features: ['Dung lượng 6,500mAh', 'Đánh lửa bếp gas nhạy', 'Vỏ bọc kim loại cứng cáp'],
    recommendedDevices: ['Bếp gas gia đình, Đài radio cassette lớn, Đèn cảnh báo công trường'],
    warningNote: 'Không sạc lại.',
    packOptions: [
      { id: 'p-2', name: 'Cặp 2 viên Pin Đại R20', count: 2, price: 38000, isPopular: true },
      { id: 'p-12', name: 'Hộp 12 viên Pin Đại R20', count: 12, price: 195000 }
    ],
    rating: 4.90,
    reviewCount: 490,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    }
  },
  {
    id: 'h-9v-carbon',
    name: 'HBattery Super Heavy Duty 9V (Pin Vuông 6F22 Tiết Kiệm)',
    series: 'Super Heavy Duty Series',
    tagline: 'Pin vuông 9V than kẽm 6F22 - Đồng hồ vạn năng của thợ điện, đồ chơi điều khiển từ xa',
    code: '6F22 / 9V Carbon-Zinc',
    size: '9V',
    chemistry: 'carbon-zinc',
    voltage: '9.0V',
    capacity: '350 mAh',
    shelfLifeYears: 3,
    operatingTemp: '-10°C đến 50°C',
    badge: 'Đồng Hồ Vạn Năng',
    description: 'Pin vuông 6F22 9V kinh tế chuyên dùng cho đồng hồ đo điện vạn năng VOM, bút thử mạng LAN và bộ đàm đồ chơi trẻ em.',
    features: ['Chuẩn chấu bấm 9V thông dụng', 'Vỏ thép cách điện an toàn', 'Giá rẻ tiết kiệm'],
    recommendedDevices: ['Đồng hồ đo điện VOM, Máy test cáp mạng, Đồ chơi RC'],
    warningNote: 'Không sạc lại.',
    packOptions: [
      { id: 'p-1', name: '1 Viên 9V 6F22', count: 1, price: 22000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên 9V 6F22', count: 5, price: 95000 }
    ],
    rating: 4.88,
    reviewCount: 380,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    }
  },
  {
    id: 'h-cr2450-coin',
    name: 'HBattery Coin Master CR2450 3V (620mAh Chuyên Cảm Biến Áp Suất Lốp & BMW)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo lớn CR2450 3V 620mAh - Chìa khóa BMW, Cảm biến áp suất lốp TPMS, Nhiệt kế thông minh',
    code: 'CR2450 / DL2450 / 3V',
    size: 'CR2450',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '620 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 70°C',
    badge: 'Chìa Khóa BMW & TPMS',
    description: 'Pin cúc áo CR2450 đường kính 24.5mm dày 5.0mm dung lượng cao 620mAh chuyên dùng cho chìa khóa xe BMW X3/X5/Series 3-5-7 và van cảm biến áp suất lốp ô tô.',
    features: ['Dung lượng lớn 620mAh', 'Chịu nhiệt độ lốp xe lên tới 70°C', 'Lưu trữ 10 năm'],
    recommendedDevices: ['Smartkey BMW, Volvo, Cảm biến áp suất lốp TPMS, Đèn nến điện tử'],
    warningNote: 'Tránh nuốt phải, để xa tầm tay trẻ em.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR2450', count: 2, price: 65000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR2450', count: 5, price: 145000 }
    ],
    rating: 4.97,
    reviewCount: 580,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2430-coin',
    name: 'HBattery Coin Master CR2430 3V (300mAh Chìa Khóa Volvo & Đồng Hồ Lặn)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo CR2430 3V 300mAh Ø24.5 × 3.0mm - Chìa khóa ô tô Volvo, Isuzu, Đồng hồ lặn biển',
    code: 'CR2430 / DL2430 / 3V',
    size: 'CR2430',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '300 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Chìa Khóa Volvo & Đồng Hồ',
    description: 'Pin cúc áo CR2430 đường kính 24.5mm dày 3.0mm cấp nguồn bền bỉ cho chìa khóa thông minh Volvo XC60/XC90 và máy đo nhịp tim thể thao.',
    features: ['Dung lượng 300mAh ổn định', 'Viền chống thấm rò rỉ', 'Bảo quản 10 năm'],
    recommendedDevices: ['Smartkey Volvo XC60, XC90, Đồng hồ Tissot T-Touch, Thiết bị y tế'],
    warningNote: 'Để xa tầm tay trẻ nhỏ.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR2430', count: 2, price: 58000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR2430', count: 5, price: 130000 }
    ],
    rating: 4.95,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr1620-coin',
    name: 'HBattery Coin Master CR1620 3V (Smartkey Honda Civic, CR-V & Mitsubishi)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo CR1620 3V Ø16 × 2.0mm - Chuyên chìa khóa gập Honda Civic, City, CR-V, Mitsubishi Xpander',
    code: 'CR1620 / DL1620 / 3V',
    size: 'CR1620',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '75 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Khóa Honda & Xpander',
    description: 'Pin cúc áo CR1620 chuẩn kích thước Ø16 × 2.0mm cho remote chìa khóa ô tô Mitsubishi Xpander, Outlander, Pajero và Honda đời chìa gập.',
    features: ['Đúng chuẩn chân tiếp xúc chìa khóa Nhật', 'Phát sóng mở cửa nhạy từ xa', 'Hạn dùng 10 năm'],
    recommendedDevices: ['Smartkey Mitsubishi Xpander, Attrage, Honda Civic, CR-V, Toyota Vios'],
    warningNote: 'Không dùng nhíp sắt kẹp trực tiếp hai mặt âm dương của pin.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR1620', count: 2, price: 45000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR1620', count: 5, price: 95000 }
    ],
    rating: 4.96,
    reviewCount: 640,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr1616-coin',
    name: 'HBattery Coin Master CR1616 3V (Chìa Khóa Honda Accord & Đồng Hồ Casio)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo mỏng CR1616 3V Ø16 × 1.6mm - Chìa khóa Honda Accord, CR-V, Đồng hồ Casio Baby-G',
    code: 'CR1616 / DL1616 / 3V',
    size: 'CR1616',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '55 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Khóa Honda & Casio Baby-G',
    description: 'Pin cúc áo mỏng CR1616 3V chuyên dùng cho chìa khóa Honda tích hợp nút bấm trên thân chìa, đồng hồ thể thao Casio Baby-G và băng game Boy Advance.',
    features: ['Độ mỏng 1.6mm chính xác', 'Điện thế 3.0V ổn định', 'Lưu kho 10 năm'],
    recommendedDevices: ['Chìa khóa Honda Accord, Civic, Odyssey, Đồng hồ Casio Baby-G, Edifice'],
    warningNote: 'Bảo quản nơi khô thoáng.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR1616', count: 2, price: 45000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR1616', count: 5, price: 95000 }
    ],
    rating: 4.95,
    reviewCount: 470,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr1220-coin',
    name: 'HBattery Coin Master CR1220 3V (Pin CMOS Laptop & Đồng Hồ Điện Tử)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo mini CR1220 3V Ø12.5 × 2.0mm - Nuôi nhớ BIOS Laptop, Nhiệt kế hồng ngoại, Đồng hồ Casio',
    code: 'CR1220 / DL1220 / 3V',
    size: 'CR1220',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '40 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'BIOS Laptop & Đồng Hồ',
    description: 'Pin cúc áo đường kính nhỏ 12.5mm CR1220 dùng giữ giờ BIOS cho bo mạch chủ laptop Dell/HP/Asus và các thiết bị đo y tế mini.',
    features: ['Kích thước chuẩn Ø12.5 × 2.0 mm', 'Không tự xả điện', 'Chống rò rỉ 100%'],
    recommendedDevices: ['Bo mạch BIOS Laptop, Đồng hồ Casio đèn LED, Thiết bị định vị mini'],
    warningNote: 'Tránh xa tầm tay trẻ em.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR1220', count: 2, price: 42000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR1220', count: 5, price: 89000 }
    ],
    rating: 4.94,
    reviewCount: 360,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2012-coin',
    name: 'HBattery Slim Coin CR2012 3V (Siêu Mỏng 1.2mm Cho Thẻ Từ & Đồng Hồ Mỏng)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo siêu mỏng CR2012 3V Ø20 × 1.2mm - Thẻ ngân hàng OTP, Đồng hồ siêu mỏng, Thẻ chìa khóa',
    code: 'CR2012 / 3V Ultra Thin',
    size: 'CR2012',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '55 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 65°C',
    badge: 'Siêu Mỏng 1.2mm',
    description: 'Pin cúc áo đường kính 20mm nhưng mỏng chỉ 1.2mm (bằng 1/3 viên CR2032), lắp vừa các khe thẻ siêu mỏng và đồng hồ cao cấp.',
    features: ['Độ mỏng 1.2mm', 'Điện áp 3.0V chuẩn xác', 'Lưu trữ 10 năm'],
    recommendedDevices: ['Thẻ bảo mật OTP, Thẻ chìa khóa thông minh mỏng, Đồng hồ đeo tay mỏng'],
    warningNote: 'Không bẻ cong thân pin.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR2012', count: 2, price: 55000, isPopular: true }
    ],
    rating: 4.93,
    reviewCount: 250,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr2354-coin',
    name: 'HBattery Coin Master CR2354 3V (560mAh Dày 5.4mm Chuyên Thiết Bị Cảm Biến)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo CR2354 3V 560mAh Ø23 × 5.4mm - Cảm biến tốc độ xe đạp Garmin, Remote điều khiển công nghiệp',
    code: 'CR2354 / DL2354 / 3V',
    size: 'CR2354',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '560 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Dung Lượng Cao 560mAh',
    description: 'Pin cúc áo Lithium CR2354 dung lượng lớn 560mAh cấp nguồn dài lâu cho đồng hồ thể thao Polar/Garmin và bộ điều khiển máy móc.',
    features: ['Dung lượng 560mAh bền bỉ', 'Chịu rung chấn cao', 'Lưu kho 10 năm'],
    recommendedDevices: ['Cảm biến xe đạp thể thao, Đồng hồ lặn chuyên nghiệp, Remote công nghiệp'],
    warningNote: 'Kiểm tra đúng mã CR2354 trước khi thay.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên CR2354', count: 1, price: 48000, isPopular: true },
      { id: 'p-5', name: 'Vỉ 5 viên CR2354', count: 5, price: 210000 }
    ],
    rating: 4.94,
    reviewCount: 230,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-cr1625-coin',
    name: 'HBattery Coin Master CR1625 3V (Chìa Khóa Ô Tô & Thiết Bị Định Vị)',
    series: 'Coin Master Series',
    tagline: 'Pin cúc áo CR1625 3V Ø16 × 2.5mm - Chìa khóa ô tô nhập khẩu & Thiết bị đo cầm tay',
    code: 'CR1625 / 3V Coin',
    size: 'CR1625',
    chemistry: 'lithium-coin',
    voltage: '3.0V',
    capacity: '90 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-30°C đến 65°C',
    badge: 'Chuẩn Ø16 × 2.5mm',
    description: 'Pin cúc áo CR1625 độ dày 2.5mm chuyên dùng cho remote ô tô nhập khẩu và đồng hồ thể thao.',
    features: ['Độ dày chuẩn 2.5mm', 'Viền chống rỉ sét', 'Bảo quản 10 năm'],
    recommendedDevices: ['Chìa khóa ô tô nhập khẩu, Đồng hồ đeo tay thể thao, Máy dịch ngôn ngữ'],
    warningNote: 'Để xa tầm tay trẻ em.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên CR1625', count: 2, price: 48000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 210,
    inStock: true,
    colorScheme: {
      primary: 'from-blue-900 via-slate-900 to-slate-950',
      accent: '#0284c7',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-crp2-lithium',
    name: 'HBattery Camera Extreme CR-P2 6V (223A Máy Ảnh Film & Vòi Nước Cảm Ứng)',
    series: 'Camera Extreme Series',
    tagline: 'Pin khối CR-P2 / 223A 6V 1,500mAh - Máy ảnh film Nikon/Pentax & Van cảm ứng bồn tiểu Toto/Inax',
    code: 'CR-P2 / 223A / DL223A / 6V',
    size: 'CRP2',
    chemistry: 'lithium-primary',
    voltage: '6.0V',
    capacity: '1,500 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 70°C',
    badge: 'Máy Ảnh & Van Cảm Ứng Toto',
    description: 'Pin Lithium 6V CR-P2 chuyên dụng cho máy ảnh film tự động và hệ thống mắt hồng ngoại vòi nước rửa tay / van xả bồn tiểu tự động Toto, Inax tại khách sạn, sân bay.',
    features: ['Điện thế 6.0V dung lượng cao 1,500mAh', 'Chống ẩm tuyệt đối trong môi trường nhà vệ sinh', 'Tuổi thọ lưu trữ 10 năm'],
    recommendedDevices: ['Van xả cảm ứng Toto, Inax, Máy ảnh film Nikon F801, Pentax, Đèn flash chuyên dụng'],
    warningNote: 'Pin Lithium dùng 1 lần, không sạc lại.',
    packOptions: [
      { id: 'p-1', name: '1 Cục CR-P2 6V chính hãng', count: 1, price: 145000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 320,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-slate-900 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-crv3-lithium',
    name: 'HBattery Photo Extreme CR-V3 3V (3,300mAh Khối Đôi Thay Thế 2 Pin AA)',
    series: 'Camera Extreme Series',
    tagline: 'Pin khối đôi CR-V3 3.0V 3,300mAh - Thay thế 2 viên AA cho máy ảnh kỹ thuật số & thiết bị quân sự',
    code: 'CR-V3 / ELCRV3 / 3.0V',
    size: 'CR-V3',
    chemistry: 'lithium-primary',
    voltage: '3.0V',
    capacity: '3,300 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Khối Đôi AA 3,300mAh',
    description: 'Pin khối đôi Lithium CR-V3 điện áp 3.0V dung lượng siêu khủng 3,300mAh lắp vừa khay 2 viên pin AA nối tiếp của máy ảnh Pentax, Olympus, Kodak và ống nhòm hồng ngoại.',
    features: ['Chụp tới 1,500 tấm ảnh mỗi cục pin', 'Lưu trữ 10 năm', 'Hoạt động tốt ở -40°C'],
    recommendedDevices: ['Máy ảnh kỹ thuật số dùng khay đôi AA, Ống nhòm đêm, Thiết bị đo đạc địa chất'],
    warningNote: 'Chỉ lắp vào khay 2 viên AA đặt ngược chiều nối tiếp (tạo 3V).',
    packOptions: [
      { id: 'p-1', name: '1 Cục CR-V3 3,300mAh', count: 1, price: 135000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 240,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-900 via-slate-900 to-slate-950',
      accent: '#38bdf8',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-lr41-micro',
    name: 'HBattery Micro Alkaline LR41 (AG3 / 192 Chuyên Nhiệt Kế Điện Tử)',
    series: 'Micro Alkaline Series',
    tagline: 'Pin cúc áo nhỏ LR41 / AG3 1.5V - Chuẩn pin thay thế cho nhiệt kế kẹp nách Omron, Microlife',
    code: 'LR41 / AG3 / 192 / 392',
    size: 'LR41',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '45 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 55°C',
    badge: 'Chuyên Nhiệt Kế Điện Tử',
    description: 'Pin nút áo nhỏ LR41 (mã AG3) 1.5V chuyên dùng cho mọi loại nhiệt kế điện tử đo sốt đầu mềm cho bé của Omron, Microlife, Beurer và bút thử điện thông minh.',
    features: ['Kích thước chuẩn Ø7.9 × 3.6 mm', 'Đo nhiệt độ chính xác không sai số', 'Không chứa thủy ngân an toàn cho gia đình có trẻ nhỏ'],
    recommendedDevices: ['Nhiệt kế điện tử Omron MC-246, Microlife, Bút thử điện cảm ứng, Đồ chơi mini'],
    warningNote: 'Bảo quản tránh xa tầm tay trẻ nhỏ.',
    packOptions: [
      { id: 'p-10', name: 'Vỉ 10 viên LR41 (AG3)', count: 10, price: 35000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 820,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-800 via-slate-900 to-slate-950',
      accent: '#0ea5e9',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-lr1130-micro',
    name: 'HBattery Micro Alkaline LR1130 (AG10 / 389 Máy Tính & Đồ Chơi)',
    series: 'Micro Alkaline Series',
    tagline: 'Pin cúc áo LR1130 / AG10 1.5V - Máy tính bỏ túi, sách âm thanh học tiếng Anh cho bé, đèn LED',
    code: 'LR1130 / AG10 / LR54',
    size: 'LR1130',
    chemistry: 'alkaline',
    voltage: '1.5V',
    capacity: '80 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 55°C',
    badge: 'Máy Tính & Sách Điện Tử',
    description: 'Pin cúc áo kiềm LR1130 (AG10) Ø11.6 × 3.1mm thông dụng cho sách điện tử phát nhạc, máy tính bỏ túi và đồng hồ để bàn.',
    features: ['Đường kính 11.6mm mỏng 3.1mm', 'Điện áp 1.5V ổn định', 'Chống rò rỉ hóa chất'],
    recommendedDevices: ['Sách điện tử thông minh cho bé, Máy tính bỏ túi, Đèn ngón tay phát sáng'],
    warningNote: 'Để xa tầm tay trẻ em.',
    packOptions: [
      { id: 'p-10', name: 'Vỉ 10 viên LR1130 (AG10)', count: 10, price: 38000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 540,
    inStock: true,
    colorScheme: {
      primary: 'from-sky-800 via-slate-900 to-slate-950',
      accent: '#0ea5e9',
      border: 'border-sky-400/40'
    }
  },
  {
    id: 'h-sr920sw-silver',
    name: 'HBattery Watch Silver Oxide SR920SW (Mã 371 Đồng Hồ Cao Cấp)',
    series: 'Swiss Watch Silver Series',
    tagline: 'Pin đồng hồ Oxit Bạc SR920SW (371) 1.55V - Chuyên đồng hồ 6 kim Chronograph Tissot, Seiko, Citizen',
    code: 'SR920SW / 371 / 370 / 1.55V',
    size: 'SR920SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '45 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Đồng Hồ 6 Kim Chronograph',
    description: 'Pin đồng hồ Oxit bạc SR920SW (mã 371) Ø9.5 × 2.05mm cung cấp dòng điện dồi dào cho các mẫu đồng hồ nhiều kim bấm giờ thể thao Chronograph của Tissot, Citizen, Casio Edifice.',
    features: ['Oxit bạc tinh khiết 1.55V', 'Không bao giờ chảy nước làm hỏng máy đồng hồ Thụy Sĩ', 'Tuổi thọ hoạt động 3-4 năm'],
    recommendedDevices: ['Đồng hồ Tissot, Casio Edifice, Seiko Chronograph, Orient, Citizen'],
    warningNote: 'Dùng nhíp nhựa khi gắp pin lắp vào máy đồng hồ.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên SR920SW (371)', count: 1, price: 38000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên cho thợ đồng hồ', count: 5, price: 165000 }
    ],
    rating: 4.98,
    reviewCount: 620,
    inStock: true,
    colorScheme: {
      primary: 'from-indigo-950 via-slate-900 to-slate-950',
      accent: '#818cf8',
      border: 'border-indigo-400/40'
    }
  },
  {
    id: 'h-sr1130sw-silver',
    name: 'HBattery Watch Silver Oxide SR1130SW (Mã 389 / 390 Đồng Hồ Thụy Sĩ)',
    series: 'Swiss Watch Silver Series',
    tagline: 'Pin đồng hồ Oxit Bạc cỡ lớn SR1130SW (389/390) 1.55V 85mAh - Đồng hồ có đèn & báo thức',
    code: 'SR1130SW / 389 / 390 / 1.55V',
    size: 'SR1130SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '85 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Mã 389/390 Dung Lượng Lớn',
    description: 'Pin đồng hồ Oxit bạc SR1130SW (389/390) dung lượng lớn 85mAh cho đồng hồ cổ điển và đồng hồ kim kết hợp màn hình điện tử.',
    features: ['Dung lượng 85mAh bền tới 5 năm', 'Chống rò rỉ 100%', 'Giữ nhịp thạch anh chính xác tuyệt đối'],
    recommendedDevices: ['Đồng hồ Thụy Sĩ Swatch, Wenger, Victorinox, Casio Analog-Digital'],
    warningNote: 'Thay đúng mã 389/390/SR1130SW.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên SR1130SW (389)', count: 1, price: 42000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên SR1130SW', count: 5, price: 185000 }
    ],
    rating: 4.97,
    reviewCount: 410,
    inStock: true,
    colorScheme: {
      primary: 'from-indigo-950 via-slate-900 to-slate-950',
      accent: '#818cf8',
      border: 'border-indigo-400/40'
    }
  },
  {
    id: 'h-sr726sw-silver',
    name: 'HBattery Watch Silver Oxide SR726SW (Mã 397 / 396 Đồng Hồ Đeo Tay)',
    series: 'Swiss Watch Silver Series',
    tagline: 'Pin đồng hồ Oxit Bạc SR726SW (397) 1.55V Ø7.9 × 2.6mm - Đồng hồ đeo tay nam nữ Nhật & Thụy Sĩ',
    code: 'SR726SW / 397 / 396 / 1.55V',
    size: 'SR726SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '32 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Mã 397 Chuẩn Thụy Sĩ',
    description: 'Pin đồng hồ Oxit bạc SR726SW (mã 397) chuyên dùng cho các dòng máy Miyota Nhật Bản và Ronda Thụy Sĩ.',
    features: ['Điện áp phẳng 1.55V', 'Màng chống thấm kép', '0% Thủy ngân'],
    recommendedDevices: ['Đồng hồ đeo tay Citizen, Bulova, Fossil, Michael Kors, Skagen'],
    warningNote: 'Lắp mặt chữ (+) hướng lên trên.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên SR726SW (397)', count: 1, price: 38000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên SR726SW', count: 5, price: 165000 }
    ],
    rating: 4.96,
    reviewCount: 350,
    inStock: true,
    colorScheme: {
      primary: 'from-indigo-950 via-slate-900 to-slate-950',
      accent: '#818cf8',
      border: 'border-indigo-400/40'
    }
  },
  {
    id: 'h-sr936sw-silver',
    name: 'HBattery Watch Silver Oxide SR936SW (Mã 394 Đồng Hồ Đa Chức Năng)',
    series: 'Swiss Watch Silver Series',
    tagline: 'Pin đồng hồ Oxit Bạc dày SR936SW (394) 1.55V 80mAh - Chuyên máy đồng hồ bấm giờ Thụy Sĩ ETA',
    code: 'SR936SW / 394 / 1.55V',
    size: 'SR936SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '80 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Chuyên Máy Thụy Sĩ ETA',
    description: 'Pin đồng hồ SR936SW (mã 394) Ø9.5 × 3.6mm là viên pin chuẩn mực cho máy đồng hồ bấm giờ 6 kim Thụy Sĩ ETA G10.211 trên Tissot PRC200, Certina, Longines.',
    features: ['Dung lượng lớn 80mAh nuôi 3 mô-tơ kim bấm giờ', 'Không sụt áp khi bấm Chronograph', 'Bảo vệ tuyệt đối máy đồng hồ chục triệu'],
    recommendedDevices: ['Đồng hồ Tissot PRC200, Couturier, Certina, Longines, Hamilton Quartz'],
    warningNote: 'Dùng nhíp nhựa khi thay pin.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên SR936SW (394)', count: 1, price: 45000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên SR936SW', count: 5, price: 195000 }
    ],
    rating: 4.99,
    reviewCount: 490,
    inStock: true,
    colorScheme: {
      primary: 'from-indigo-950 via-slate-900 to-slate-950',
      accent: '#818cf8',
      border: 'border-indigo-400/40'
    }
  },
  {
    id: 'h-sr521sw-silver',
    name: 'HBattery Watch Silver Oxide SR521SW (Mã 379 Siêu Nhỏ Đồng Hồ Nữ)',
    series: 'Swiss Watch Silver Series',
    tagline: 'Pin đồng hồ Oxit Bạc siêu nhỏ SR521SW (379) 1.55V Ø5.8 × 2.15mm - Đồng hồ lắc tay nữ mặt nhỏ',
    code: 'SR521SW / 379 / 1.55V',
    size: 'SR521SW',
    chemistry: 'silver-oxide',
    voltage: '1.55V',
    capacity: '16 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Siêu Nhỏ Đồng Hồ Nữ 379',
    description: 'Pin đồng hồ kích thước siêu nhỏ đường kính chỉ 5.8mm SR521SW (mã 379) dành riêng cho các mẫu đồng hồ lắc tay trang sức thanh mảnh của phái đẹp.',
    features: ['Kích thước vi mô Ø5.8 × 2.15 mm', 'Oxit bạc không rỉ nước', 'Độ bền 2-3 năm'],
    recommendedDevices: ['Đồng hồ nữ mặt nhỏ Gucci, Anne Klein, Citizen L, Seiko Lukia, Julius'],
    warningNote: 'Cẩn thận khi gắp vì viên pin rất nhỏ.',
    packOptions: [
      { id: 'p-1', name: 'Vỉ 1 viên SR521SW (379)', count: 1, price: 38000, isPopular: true },
      { id: 'p-5', name: 'Hộp 5 viên SR521SW', count: 5, price: 165000 }
    ],
    rating: 4.96,
    reviewCount: 390,
    inStock: true,
    colorScheme: {
      primary: 'from-indigo-950 via-slate-900 to-slate-950',
      accent: '#818cf8',
      border: 'border-indigo-400/40'
    }
  },
  {
    id: 'h-accu-12v-14ah',
    name: 'HBattery E-Bike Deep Cycle VRLA 12V-14Ah (Tăng Quãng Đường Xe Đạp Điện)',
    series: 'Electric Vehicle VRLA Series',
    tagline: 'Ắc quy xả sâu 12V 14Ah - Nâng cấp thêm 15km quãng đường cho xe đạp điện 48V (4 bình)',
    code: '12V-14Ah / 6-DZM-14',
    size: '12V-14Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '14 Ah (168 Wh)',
    shelfLifeYears: 5,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Nâng Cấp Xe Đạp Điện',
    description: 'Ắc quy khô xả sâu 6-DZM-14 (12V 14Ah) cùng kích thước hộc bình 12Ah nhưng dung lượng lớn hơn 20%, giúp xe đạp điện đi xa hơn 15km mỗi lần sạc.',
    features: ['Cùng kích thước 151 × 98 × 98 mm lắp vừa mọi hộc xe 12Ah', 'Bản cực dày chịu 650 chu kỳ xả sâu', 'Leo dốc khỏe không bị tụt vạch báo pin'],
    recommendedDevices: ['Xe đạp điện Honda, Yamaha, Asama, Nijia, Bình phun thuốc trừ sâu điện'],
    warningNote: 'Thay đồng bộ 4 bình khi lắp cho xe đạp điện 48V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình lẻ 12V-14Ah', count: 1, price: 420000, isPopular: true },
      { id: 'p-4', name: 'Bộ 4 bình 48V-14Ah (Xe đạp điện)', count: 4, price: 1590000 }
    ],
    rating: 4.96,
    reviewCount: 680,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 650
  },
  {
    id: 'h-accu-12v-20ah-std',
    name: 'HBattery E-Scooter Deep Cycle VRLA 12V-20Ah (6-DZM-20 Chuẩn Xe Máy Điện)',
    series: 'Electric Vehicle VRLA Series',
    tagline: 'Ắc quy khô xả sâu 12V 20Ah (6-DZM-20) - Chuẩn bình cho xe máy điện Xmen, Vespa, Gogo, Dibao',
    code: '12V-20Ah / 6-DZM-20',
    size: '12V-20Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '20 Ah (240 Wh)',
    shelfLifeYears: 5,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Chuẩn Xe Máy Điện Xmen/Vespa',
    description: 'Bình ắc quy 6-DZM-20 (12V 20Ah) tiêu chuẩn cho mọi dòng xe máy điện học sinh, sinh viên (bộ 5 bình 60V-20Ah), loa kéo kẹo kéo 4 tấc - 5 tấc.',
    features: ['Dung lượng chuẩn 20Ah đi được 70-80km/lần sạc', 'Vỏ nhựa ABS chống cháy chống phồng bình', 'Hơn 600 chu kỳ nạp xả'],
    recommendedDevices: ['Xe máy điện Xmen, Vespa điện, Dibao, Gogo, Loa kéo công suất lớn'],
    warningNote: 'Sử dụng bộ sạc đúng điện áp 48V-20Ah hoặc 60V-20Ah.',
    packOptions: [
      { id: 'p-1', name: '1 Bình lẻ 12V-20Ah', count: 1, price: 550000, isPopular: true },
      { id: 'p-5', name: 'Bộ 5 bình 60V-20Ah (Xe máy điện)', count: 5, price: 2620000 }
    ],
    rating: 4.97,
    reviewCount: 840,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-12v-30ah',
    name: 'HBattery Heavy Duty VRLA 12V-30Ah (Xe Điện 3 Bánh & Loa Kéo Đôi)',
    series: 'Electric Vehicle VRLA Series',
    tagline: 'Ắc quy khô xả sâu 12V 30Ah (360Wh) - Xe điện 3 bánh người cao tuổi, Loa kéo 2 bass 40, Kích điện',
    code: '12V-30Ah / 6-DZM-30',
    size: '12V-30Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '30 Ah (360 Wh)',
    shelfLifeYears: 5,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Xe Điện 3 Bánh & Loa Kéo',
    description: 'Ắc quy khô 12V 30Ah dung lượng lớn chuyên dùng cho xe điện ba bánh, xe lăn điện, xuồng chèo và dàn loa kéo 2 bass công suất lớn.',
    features: ['Dung lượng thực 30Ah nặng 9.2kg', 'Cọc vít đồng M6 chắc chắn', 'Xả sâu bền bỉ không hụt hơi'],
    recommendedDevices: ['Xe điện 3 bánh, Xe lăn điện, Loa kéo 2 bass 40, Quạt kẹp bình 12V'],
    warningNote: 'Sạc ngay sau khi sử dụng hết điện.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-30Ah', count: 1, price: 820000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 460,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-slate-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 650
  },
  {
    id: 'h-accu-12v-35ah',
    name: 'HBattery UPS & Mobility VRLA AGM 12V-35Ah',
    series: 'Backup Power AGM Series',
    tagline: 'Ắc quy khô kín khí AGM 12V 35Ah - Xe lăn điện y tế, Máy chà sàn nhà xưởng, Bộ lưu điện UPS',
    code: '12V-35Ah / AGM Deep Cycle',
    size: '12V-35Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '35 Ah (420 Wh)',
    shelfLifeYears: 7,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Xe Lăn Điện & UPS',
    description: 'Ắc quy AGM kín khí 12V 35Ah tiêu chuẩn quốc tế cho xe lăn điện nhập khẩu, thang nâng người và tủ lưu điện UPS phòng máy.',
    features: ['Đạt chuẩn an toàn vận chuyển hàng không cho xe lăn điện', 'Tuổi thọ thiết kế 5-7 năm', 'Có quai xách tiện lợi'],
    recommendedDevices: ['Xe lăn điện thông minh, Bộ lưu điện cửa cuốn lớn, Máy vệ sinh công nghiệp'],
    warningNote: 'Không làm chập hai cực ắc quy.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-35Ah AGM', count: 1, price: 980000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 bình 24V-35Ah (Xe lăn điện)', count: 2, price: 1890000 }
    ],
    rating: 4.95,
    reviewCount: 350,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-zinc-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 700
  },
  {
    id: 'h-accu-12v-50ah',
    name: 'HBattery Solar & Inverter VRLA AGM 12V-50Ah (600Wh)',
    series: 'Backup Power AGM Series',
    tagline: 'Ắc quy lưu điện VRLA AGM 12V 50Ah - Lưu trữ điện mặt trời, Kích điện gia đình mùa nắng nóng',
    code: '12V-50Ah / AGM Solar',
    size: '12V-50Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '50 Ah (600 Wh)',
    shelfLifeYears: 8,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Lưu Điện Gia Đình 600Wh',
    description: 'Ắc quy khô 12V 50Ah (600Wh) chạy quạt và đèn chiếu sáng liên tục 10-12 tiếng khi mất điện lưới mùa hè, miễn bảo dưỡng châm nước hoàn toàn.',
    features: ['Dung lượng 50Ah chạy 2 quạt bàn suốt đêm', 'Kín khí 100% đặt trong phòng ngủ không mùi axit', 'Tuổi thọ thiết kế 8 năm'],
    recommendedDevices: ['Bộ kích điện Inverter gia đình, Hệ thống điện mặt trời 12V, Tàu thuyền câu cá'],
    warningNote: 'Sạc đầy bình sau mỗi đợt mất điện.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-50Ah AGM', count: 1, price: 1380000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 510,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-zinc-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 750
  },
  {
    id: 'h-accu-12v-100ah',
    name: 'HBattery Home Backup VRLA AGM 12V-100Ah (1,200Wh Kinh Điển)',
    series: 'Backup Power AGM Series',
    tagline: 'Ắc quy khô kín khí VRLA AGM 12V 100Ah nặng 29kg - Lưu điện gia đình, UPS, Điện mặt trời, Tàu thuyền',
    code: '12V-100Ah / AGM Deep Cycle',
    size: '12V-100Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '100 Ah (1,200 Wh)',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Bình Lưu Điện Quốc Dân 100Ah',
    description: 'Bình ắc quy khô kín khí VRLA AGM 12V 100Ah (1,200Wh) phổ biến nhất cho bộ lưu điện kích điện gia đình, tủ viễn thông và hệ thống năng lượng mặt trời.',
    features: ['Trữ lượng 1,200Wh chạy quạt, tivi, wifi, đèn suốt 15-20 giờ', 'Bản cực hợp kim chì - canxi chống tự phóng điện', 'Tuổi thọ thiết kế 10 năm'],
    recommendedDevices: ['Kích điện Inverter gia đình, UPS сервер, Thuyền đánh cá, Điện mặt trời'],
    warningNote: 'Trọng lượng bình 29kg, có quai xách chịu lực.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-100Ah VRLA AGM', count: 1, price: 2450000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 bình 24V-100Ah', count: 2, price: 4750000 }
    ],
    rating: 4.98,
    reviewCount: 790,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-zinc-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 800
  },
  {
    id: 'h-accu-12v-150ah',
    name: 'HBattery Industrial Deep Cycle VRLA AGM 12V-150Ah (1,800Wh)',
    series: 'Telecom Deep Cycle Series',
    tagline: 'Ắc quy công nghiệp xả sâu 12V 150Ah nặng 44kg - Trạm điện mặt trời, UPS bệnh viện, Xe điện du lịch',
    code: '12V-150Ah / AGM Industrial',
    size: '12V-150Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '12.0V',
    capacity: '150 Ah (1,800 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-20°C đến 55°C',
    badge: 'Xả Sâu Công Nghiệp 150Ah',
    description: 'Ắc quy xả sâu VRLA AGM 12V 150Ah công suất lớn cho hệ thống lưu điện phòng mổ bệnh viện, xe điện chở khách khu du lịch và trạm năng lượng.',
    features: ['Dung lượng thực 150Ah (1,800Wh)', 'Tuổi thọ thiết kế 10-12 năm', 'Chịu dòng phóng khởi động Inverter lớn'],
    recommendedDevices: ['UPS bệnh viện & ngân hàng, Xe điện resort sân golf, Trạm điện mặt trời'],
    warningNote: 'Trọng lượng 44kg.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 12V-150Ah AGM', count: 1, price: 3650000, isPopular: true }
    ],
    rating: 4.97,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-900 via-zinc-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 800
  },
  {
    id: 'h-accu-6v-10ah',
    name: 'HBattery Kids Car & Scale VRLA 6V-10Ah (Ô Tô Điện Trẻ Em & Cân Bàn)',
    series: 'Emergency VRLA Series',
    tagline: 'Ắc quy khô 6V 10Ah - Xe ô tô điện trẻ em, Cân bàn điện tử nông sản, Đèn sạc tích điện lớn',
    code: '6V-10Ah / VRLA AGM',
    size: '6V-10Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '6.0V',
    capacity: '10 Ah (60 Wh)',
    shelfLifeYears: 5,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Xe Điện Trẻ Em & Cân Điện Tử',
    description: 'Ắc quy khô 6V 10Ah dung lượng gấp đôi bình 4.5Ah, giúp xe ô tô điện của bé chạy khỏe gấp 2 lần và cân bàn điện tử hoạt động cả tháng mới cần sạc.',
    features: ['Dung lượng 10Ah bền bỉ', 'Kín khí 100% an toàn cho trẻ em', 'Kích thước 151 × 50 × 94 mm'],
    recommendedDevices: ['Xe ô tô / mô tô điện trẻ em, Cân bàn điện tử 100kg-500kg, Quạt tích điện Sunhouse/Kangaroo'],
    warningNote: 'Dùng sạc đúng điện áp 6V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 6V-10Ah', count: 1, price: 215000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 bình 6V-10Ah', count: 2, price: 410000 }
    ],
    rating: 4.95,
    reviewCount: 480,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-neutral-900 to-slate-950',
      accent: '#94a3b8',
      border: 'border-slate-500/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-accu-6v-12ah',
    name: 'HBattery Heavy Kids Car VRLA 6V-12Ah (Siêu Trâu Cho Xe Điện & Đèn Pha)',
    series: 'Emergency VRLA Series',
    tagline: 'Ắc quy khô 6V 12Ah (72Wh) - Dòng dung lượng cao nhất hệ 6V cho xe địa hình trẻ em & đèn pha tuần tra',
    code: '6V-12Ah / VRLA AGM',
    size: '6V-12Ah',
    chemistry: 'lead-acid-vrla',
    voltage: '6.0V',
    capacity: '12 Ah (72 Wh)',
    shelfLifeYears: 5,
    operatingTemp: '-15°C đến 50°C',
    badge: 'Dung Lượng Max Hệ 6V',
    description: 'Ắc quy 6V 12Ah nâng cấp thời gian chơi xe điện cho bé lên đến 3 giờ liên tục, hoặc lắp nối tiếp 2 bình tạo hệ 12V-12Ah linh hoạt.',
    features: ['Dung lượng 12Ah mạnh mẽ', 'Chống rò rỉ axit 100%', 'Hơn 600 lần sạc xả'],
    recommendedDevices: ['Xe ô tô địa hình trẻ em 2 động cơ, Đèn pha soi ếch tuần tra, Cân điện tử công nghiệp'],
    warningNote: 'Sạc lại định kỳ mỗi tháng nếu ít sử dụng.',
    packOptions: [
      { id: 'p-1', name: '1 Bình 6V-12Ah', count: 1, price: 245000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-slate-800 via-neutral-900 to-slate-950',
      accent: '#94a3b8',
      border: 'border-slate-500/40'
    },
    isRechargeable: true,
    rechargeCycles: 600
  },
  {
    id: 'h-21700-li-ion',
    name: 'HBattery Pro Li-ion 21700 3.7V 5,000mAh (Xả Cao 15A)',
    series: 'Pro High Drain 21700',
    tagline: 'Pin sạc Li-ion 21700 3.7V 5,000mAh xả 15A - Đèn pin tác chiến Fenix/Nitecore, Đóng pin máy khoan & Sạc dự phòng',
    code: 'INR21700-50E / 3.7V 5000mAh',
    size: '21700',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '5,000 mAh (Xả 15A)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Chuẩn 21700 • 5,000mAh',
    description: 'Cell pin sạc Li-ion 21700 thế hệ mới (Ø21 × 70mm) dung lượng 5,000mAh gấp rưỡi pin 18650, dùng cho đèn pin chiến thuật cao cấp và khối pin máy công cụ.',
    features: ['Dung lượng thật 5,000mAh', 'Dòng xả liên tục 15A mạnh mẽ', 'Chu kỳ sống 1,200 lần sạc'],
    recommendedDevices: ['Đèn pin chiến thuật Fenix, Nitecore, Olight, Box sạc dự phòng, Đóng khối pin máy khoan'],
    warningNote: 'Dùng bộ sạc hỗ trợ chiều dài 70mm của cell 21700.',
    packOptions: [
      { id: 'p-1', name: '1 Viên 21700 5,000mAh', count: 1, price: 135000, isPopular: true },
      { id: 'p-2', name: 'Cặp 2 viên 21700 (Tặng hộp đựng)', count: 2, price: 255000 }
    ],
    rating: 4.98,
    reviewCount: 730,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-slate-900 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1200
  },
  {
    id: 'h-14500-li-ion',
    name: 'HBattery Pro Li-ion 14500 3.7V 1,000mAh (Cỡ AA Điện Áp Cao 3.7V)',
    series: 'Pro Li-ion Series',
    tagline: 'Pin sạc Li-ion 14500 3.7V 1,000mAh - Kích thước bằng viên AA cho đèn pin mini siêu sáng & tông đơ cắt tóc',
    code: '14500 / 3.7V Li-ion',
    size: '14500',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '1,000 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Đèn Pin Mini & Tông Đơ',
    description: 'Pin sạc Li-ion 14500 (Ø14 × 50mm) có ngoại hình giống pin tiểu AA nhưng điện áp mạnh 3.7V, chuyên dùng cho tông đơ cắt tóc salon và đèn pin EDC mini.',
    features: ['Điện áp 3.7V giúp mô-tơ tông đơ quay cực bốc', 'Sạc lại 1,000 lần', 'Van chống quá áp an toàn'],
    recommendedDevices: ['Tông đơ cắt tóc chuyên nghiệp, Đèn pin EDC Sofirn SP10, Convoy T3, Quạt mini'],
    warningNote: 'LƯU Ý: Điện áp 3.7V! Không lắp vào đồng hồ hay remote chỉ chạy 1.5V.',
    packOptions: [
      { id: 'p-2', name: 'Cặp 2 viên 14500 3.7V', count: 2, price: 95000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 380,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-slate-900 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },
  {
    id: 'h-16340-li-ion',
    name: 'HBattery Pro Li-ion 16340 (RCR123A) 3.7V 850mAh Sạc Lại',
    series: 'Pro Li-ion Series',
    tagline: 'Pin sạc Li-ion 16340 / RCR123A 3.7V 850mAh - Thay thế pin CR123A cho đèn pin tác chiến & ống ngắm đêm',
    code: '16340 / RCR123A / 3.7V',
    size: '16340',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '850 mAh',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Pin Sạc RCR123A 3.7V',
    description: 'Pin sạc 16340 (RCR123A) 3.7V tích hợp mạch bảo vệ PCB chuyên dùng cho đèn pin móc khóa siêu sáng Olight, Fenix và thiết bị quang học.',
    features: ['Mạch PCB chống sạc nhồi và xả cạn', 'Tái sạc 1,000 lần tiết kiệm chi phí mua CR123A', 'Đầu lồi Button Top tiếp xúc tốt'],
    recommendedDevices: ['Đèn pin Olight Baton, Fenix E16, Thiết bị hồng ngoại, Laser tiêu điểm'],
    warningNote: 'Kiểm tra thiết bị có hỗ trợ dải áp 3.7V (RCR123A) hay không trước khi lắp.',
    packOptions: [
      { id: 'p-2', name: 'Cặp 2 viên 16340 (RCR123A)', count: 2, price: 110000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 330,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-slate-900 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },
  {
    id: 'h-18350-li-ion',
    name: 'HBattery High Drain Li-ion 18350 3.7V 1,200mAh (Xả 10A Đèn Pin Ngắn)',
    series: 'Pro High Drain Series',
    tagline: 'Pin sạc Li-ion 18350 3.7V 1,200mAh xả 10A - Đèn pin EDC ống ngắn Convoy S2+, Sofirn SC31',
    code: 'IMR18350 / 3.7V 1200mAh 10A',
    size: '18350',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '1,200 mAh (Xả 10A)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Xả 10A Đèn Pin EDC',
    description: 'Pin sạc Li-ion thân ngắn 18350 (Ø18 × 35mm) dòng xả cao 10A giúp kích hoạt chế độ Turbo 2,000 Lumens trên các dòng đèn pin rút gọn.',
    features: ['Dòng xả cao 10A không ngắt mạch Turbo', 'Dung lượng thực 1,200mAh', 'Sạc lại 1,000 chu kỳ'],
    recommendedDevices: ['Đèn pin ống ngắn Convoy S2+ Shorty, Sofirn, Wurkkos TS11, Đèn gắn mũ bảo hiểm'],
    warningNote: 'Bảo quản trong hộp nhựa cách điện khi mang theo người.',
    packOptions: [
      { id: 'p-2', name: 'Cặp 2 viên 18350 1,200mAh 10A', count: 2, price: 125000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 290,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-slate-900 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  },
  {
    id: 'h-c-nimh',
    name: 'HBattery Eneloop Pro Ni-MH Size C 1.2V 5,000mAh (Pin Trung Sạc Lại)',
    series: 'Rechargeable Ni-MH Series',
    tagline: 'Pin trung sạc lại Ni-MH Size C 1.2V 5,000mAh - Tái sạc 1,500 lần cho đèn pin tuần tra & đàn đồ chơi',
    code: 'HR14 / Ni-MH Size C 5000mAh',
    size: 'C',
    chemistry: 'nimh',
    voltage: '1.2V',
    capacity: '5,000 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 50°C',
    badge: 'Pin Trung Sạc 5,000mAh',
    description: 'Pin trung Size C công nghệ Ni-MH dung lượng lớn 5,000mAh sạc lại 1,500 lần, giữ 85% điện sau 1 năm không sử dụng.',
    features: ['Dung lượng lớn 5,000mAh', 'Tái sạc 1,500 lần', 'Không hiệu ứng nhớ'],
    recommendedDevices: ['Đèn pin tuần tra bảo vệ, Đài radio công suất lớn, Ghế rung cho bé'],
    warningNote: 'Sử dụng bộ sạc hỗ trợ khay pin trung C.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên Pin Trung Sạc 5,000mAh', count: 2, price: 245000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 270,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-900 via-slate-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1500
  },
  {
    id: 'h-d-nimh',
    name: 'HBattery Eneloop Pro Ni-MH Size D 1.2V 10,000mAh (Pin Đại Sạc Lại)',
    series: 'Rechargeable Ni-MH Series',
    tagline: 'Pin đại sạc lại Ni-MH Size D 1.2V 10,000mAh - Tái sạc 1,500 lần cho bếp gas, máy nước nóng & đèn pha',
    code: 'HR20 / Ni-MH Size D 10000mAh',
    size: 'D',
    chemistry: 'nimh',
    voltage: '1.2V',
    capacity: '10,000 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 50°C',
    badge: 'Pin Đại Sạc 10,000mAh',
    description: 'Pin đại Size D sạc lại Ni-MH dung lượng thực 10,000mAh siêu bền bỉ, chấm dứt nỗi lo phải đi mua pin đại mới hay sợ pin chảy nước trong bếp gas.',
    features: ['Dung lượng thật 10,000mAh (10Ah)', 'Vỏ Niken không bao giờ chảy nước rỉ sét hộc bếp gas', 'Sạc lại 1,500 lần'],
    recommendedDevices: ['Bếp gas âm cao cấp, Bình nước nóng dùng gas, Đèn pin đại Maglite'],
    warningNote: 'Dùng bộ sạc pin Ni-MH cỡ lớn.',
    packOptions: [
      { id: 'p-2', name: 'Vỉ 2 viên Pin Đại Sạc 10,000mAh', count: 2, price: 360000, isPopular: true }
    ],
    rating: 4.97,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-900 via-slate-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 1500
  },
  {
    id: 'h-9v-nimh-usb',
    name: 'HBattery Smart 9V Li-ion USB Type-C 650mAh (Pin Vuông 9V Cắm Sạc Type-C)',
    series: 'USB-C Direct Charge Series',
    tagline: 'Pin vuông 9V sạc lại cổng USB Type-C trực tiếp - Chuyên micro không dây, guitar EQ & đồng hồ đo điện',
    code: '9V-USB-C / 650mAh Rechargeable',
    size: '9V',
    chemistry: 'li-ion',
    voltage: '9.0V',
    capacity: '650 mAh (5,850 mWh)',
    shelfLifeYears: 8,
    operatingTemp: '-15°C đến 55°C',
    badge: 'Cắm Sạc Cáp Điện Thoại Type-C',
    description: 'Pin vuông 9V thế hệ mới tích hợp cổng sạc USB Type-C ngay trên thân pin. Cắm sạc trực tiếp bằng củ sạc điện thoại đầy trong 1.5 giờ, tái sử dụng 1,200 lần.',
    features: ['Cổng Type-C tiện lợi kèm đèn LED báo đầy', 'Duy trì áp 9V ổn định cho micro không bị hụt sóng', 'Tiết kiệm hàng triệu đồng tiền mua pin vuông 9V'],
    recommendedDevices: ['Micro không dây hội trường, Đàn Guitar Acoustic/Bass, Máy đo nhiệt độ hồng ngoại'],
    warningNote: 'Chỉ sạc qua cổng USB Type-C trên thân pin, không bỏ vào dock sạc 9V kiểu cũ.',
    packOptions: [
      { id: 'p-1', name: '1 Viên 9V USB-C (Tặng cáp sạc)', count: 1, price: 125000, isPopular: true },
      { id: 'p-2', name: 'Hộp 2 viên 9V USB-C (Kèm cáp đôi)', count: 2, price: 235000 }
    ],
    rating: 4.98,
    reviewCount: 610,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-900 via-blue-950 to-slate-950',
      accent: '#06b6d4',
      border: 'border-cyan-400/50'
    },
    isRechargeable: true,
    rechargeCycles: 1200
  },
  {
    id: 'h-lifepo4-24v-100ah',
    name: 'HBattery SolarPro LiFePO4 25.6V 100Ah (Hệ 24V - 2,560Wh Bền 6,000 Lần)',
    series: 'SolarPro Storage Series',
    tagline: 'Ắc quy LiFePO4 25.6V (Hệ 24V) 100Ah 2.56kWh - Xe tải, Tàu đánh cá 24V, Hệ điện mặt trời 24V',
    code: 'LiFePO4-25.6V-100Ah / 2.56kWh',
    size: 'LiFePO4-24V',
    chemistry: 'lifepo4',
    voltage: '25.6V',
    capacity: '100 Ah (2,560 Wh)',
    shelfLifeYears: 15,
    operatingTemp: '-20°C đến 65°C',
    badge: 'Hệ 24V • 2.56kWh Bền 15 Năm',
    description: 'Bình LiFePO4 hệ 24V (25.6V 100Ah) công suất 2.56kWh chuyên dụng cho điều hòa điện 24V cabin xe tải đường dài, tàu cá đánh bắt xa bờ và Inverter 24V.',
    features: ['Trữ lượng 2,560Wh chạy điều hòa 24V xe tải suốt đêm không cần nổ máy', '6,000 chu kỳ nạp xả sâu', 'BMS 150A thông minh có màn hình LCD báo %'],
    recommendedDevices: ['Điều hòa 24V xe đầu kéo / xe tải, Tàu thuyền hệ điện 24V, Inverter năng lượng mặt trời 24V'],
    warningNote: 'Sử dụng sạc hoặc máy phát hệ 24V (áp sạc 28.8V - 29.2V).',
    packOptions: [
      { id: 'p-1', name: '1 Bình LiFePO4 25.6V 100Ah (Kèm sạc 29.2V)', count: 1, price: 8900000, isPopular: true }
    ],
    rating: 4.98,
    reviewCount: 410,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-teal-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 6000
  },
  {
    id: 'h-lifepo4-48v-100ah-rack',
    name: 'HBattery Server Rack LiFePO4 48V (51.2V) 100Ah 5.12kWh',
    series: 'SolarPro Storage Series',
    tagline: 'Module pin lưu trữ tủ Rack 48V (51.2V) 100Ah 5.12kWh - Ghép song song 16 bộ cho điện mặt trời & Server',
    code: 'LiFePO4-51.2V-100Ah-Rack',
    size: 'LiFePO4-48V',
    chemistry: 'lifepo4',
    voltage: '51.2V',
    capacity: '100 Ah (5,120 Wh)',
    shelfLifeYears: 15,
    operatingTemp: '-20°C đến 65°C',
    badge: 'Tủ Rack 5.12kWh • Giao Tiếp CAN',
    description: 'Bộ pin lưu trữ LiFePO4 chuẩn tủ Rack 19-inch 3U (51.2V 100Ah - 5.12kWh) giao tiếp tự động với biến tần Luxpower, Deye, Growatt.',
    features: ['Chuẩn tủ Rack 19 inch gọn đẹp', '6,000 chu kỳ sạc xả', 'Ghép nối song song tối đa 16 module (81.92kWh)'],
    recommendedDevices: ['Hệ thống điện mặt trời Hybrid gia đình, Tủ Rack Data Center, Trạm viễn thông'],
    warningNote: 'Đấu nối qua CB DC chuyên dụng.',
    packOptions: [
      { id: 'p-1', name: '1 Module Rack 51.2V 100Ah (5.12kWh)', count: 1, price: 11800000, isPopular: true }
    ],
    rating: 4.99,
    reviewCount: 360,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-950 via-teal-900 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 6000
  },
  {
    id: 'h-na-32140-cell',
    name: 'HBattery Sodium Cylindrical Cell Na-32140 3.1V 10Ah (Cell Trụ Lớn Natri)',
    series: 'Sodium-ion Extreme Series',
    tagline: 'Cell trụ lớn Natri-ion 32140 (Ø32 × 140mm) 3.1V 10,000mAh - Chuyên đóng bình xe điện & lưu trữ',
    code: 'Na-32140 / 3.1V 10Ah',
    size: 'Na-32140',
    chemistry: 'na-ion',
    voltage: '3.1V',
    capacity: '10,000 mAh (10Ah)',
    shelfLifeYears: 12,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Cell Trụ 10Ah • Sạc 15 Phút',
    description: 'Cell pin trụ lớn Natri-ion 32140 dung lượng 10Ah hai đầu vít M6 dễ dàng bắt thanh đồng ghép khối 12V/24V/48V/72V mà không cần máy hàn điểm.',
    features: ['Hai đầu ốc vít M6 bắt thanh cái đồng cực dễ', 'Sạc siêu tốc 3C (30A) đầy trong 15 phút', 'Hoạt động bền bỉ ở -40°C'],
    recommendedDevices: ['Tự đóng khối pin xe máy điện, Bình đề ô tô tải, Trạm lưu trữ năng lượng DIY'],
    warningNote: 'Ghép 4 cell nối tiếp để tạo hệ 12V.',
    packOptions: [
      { id: 'p-1', name: '1 Cell Na-32140 10Ah (Kèm ốc & thanh nối)', count: 1, price: 185000, isPopular: true },
      { id: 'p-4', name: 'Bộ 4 cell (Hệ 12.4V 10Ah)', count: 4, price: 710000 }
    ],
    rating: 4.96,
    reviewCount: 330,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-cyan-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 4500
  },
  {
    id: 'h-na-12v-25ah',
    name: 'HBattery Arctic Sodium Na-ion 12V 25Ah (Bình Đề Mô Tô PKL & Xe Điện)',
    series: 'Sodium-ion Extreme Series',
    tagline: 'Ắc quy Natri-ion 12V 25Ah dòng đề CCA 650A - Khởi động mô tô phân khối lớn, máy phát điện & xe điện',
    code: 'Na-12V-25Ah / CCA 650A',
    size: 'Na-12V-25Ah',
    chemistry: 'na-ion',
    voltage: '12.0V',
    capacity: '25 Ah (300 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Dòng Đề CCA 650A • -40°C',
    description: 'Ắc quy Natri-ion 12V 25Ah dòng phóng khởi động cực mạnh 650A CCA, đề nổ tức thì trong tiết trời sương muối băng giá vùng cao.',
    features: ['Dòng khởi động CCA 650A cực bốc', 'Xả cạn về 0V không hỏng bình', '4,500 chu kỳ nạp xả'],
    recommendedDevices: ['Mô tô phân khối lớn Harley/BMW/Ducati, Máy phát điện dự phòng, Xe máy điện'],
    warningNote: 'Tương thích hoàn toàn với củ sạc zin trên xe.',
    packOptions: [
      { id: 'p-1', name: '1 Bình Natri-ion 12V 25Ah', count: 1, price: 950000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 280,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-cyan-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 4500
  },
  {
    id: 'h-na-12v-50ah',
    name: 'HBattery Arctic Sodium Na-ion 12V 50Ah (Lưu Điện Xứ Lạnh & Cano)',
    series: 'Sodium-ion Extreme Series',
    tagline: 'Ắc quy Natri-ion 12V 50Ah (600Wh) - Hoạt động -40°C, nhẹ chỉ 5.5kg, sạc đầy trong 30 phút',
    code: 'Na-12V-50Ah / 600Wh',
    size: 'Na-12V-50Ah',
    chemistry: 'na-ion',
    voltage: '12.0V',
    capacity: '50 Ah (600 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Nhẹ 5.5kg • Sạc 30 Phút',
    description: 'Ắc quy Natri-ion 12V 50Ah siêu nhẹ chỉ 5.5kg, lý tưởng cho thuyền hơi câu cá, trạm quan trắc thời tiết vùng cao và lưu điện gia đình.',
    features: ['Nhẹ 5.5kg xách 1 tay nhẹ nhàng', 'Không bắt lửa khi va chạm mạnh', '4,500 chu kỳ sạc xả'],
    recommendedDevices: ['Động cơ thuyền câu điện, Trạm camera năng lượng mặt trời, Kích điện gia đình'],
    warningNote: 'Đóng gói chống nước IP65.',
    packOptions: [
      { id: 'p-1', name: '1 Bình Natri-ion 12V 50Ah', count: 1, price: 1650000, isPopular: true }
    ],
    rating: 4.96,
    reviewCount: 310,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-cyan-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 4500
  },
  {
    id: 'h-na-24v-100ah',
    name: 'HBattery Arctic Sodium Na-ion 24V 100Ah (2.4kWh Xe Tải Đông Lạnh & Tàu Cá)',
    series: 'Sodium-ion Extreme Series',
    tagline: 'Ắc quy Natri-ion 24V 100Ah (2,400Wh) - Chuyên xe tải thùng đông lạnh -40°C & Tàu biển',
    code: 'Na-24V-100Ah / 2.4kWh',
    size: 'Na-24V-100Ah',
    chemistry: 'na-ion',
    voltage: '24.0V',
    capacity: '100 Ah (2,400 Wh)',
    shelfLifeYears: 12,
    operatingTemp: '-40°C đến 65°C',
    badge: 'Hệ 24V Kho Đông Lạnh -40°C',
    description: 'Hệ ắc quy Natri-ion 24V 100Ah thiết kế riêng cho xe tải chở hàng đông lạnh, xe nâng trong kho cấp đông -35°C và tàu cá biển khơi.',
    features: ['Giữ trên 90% dung lượng ngay cả ở âm -35°C', 'Dòng đề nổ máy dầu 24V cực khỏe 1,200A', 'Tuổi thọ hơn 10 năm'],
    recommendedDevices: ['Xe tải đông lạnh 24V, Xe nâng hàng kho lạnh, Tàu đánh cá xa bờ'],
    warningNote: 'Đấu nối đúng hệ thống điện 24V.',
    packOptions: [
      { id: 'p-1', name: '1 Bình Natri-ion 24V 100Ah', count: 1, price: 5450000, isPopular: true }
    ],
    rating: 4.97,
    reviewCount: 260,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-950 via-cyan-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 4500
  },
  {
    id: 'h-solidstate-12v-100ah',
    name: 'HBattery Solid-State ASSB 12V 100Ah (1.2kWh Gọn Nhẹ Chống Cháy Nổ 100%)',
    series: 'Solid-State ASSB Series',
    tagline: 'Ắc quy thể rắn 12V 100Ah (1,200Wh) chỉ nặng 4.8kg - Mật độ năng lượng gấp đôi, bền 25 năm',
    code: 'ASSB-12V-100Ah / 1.2kWh',
    size: 'SolidState-12V',
    chemistry: 'solid-state',
    voltage: '12.0V',
    capacity: '100 Ah (1,200 Wh)',
    shelfLifeYears: 25,
    operatingTemp: '-45°C đến 80°C',
    badge: 'Siêu Nhẹ 4.8kg • Thể Rắn',
    description: 'Ắc quy thể rắn 12V 100Ah với trọng lượng kỷ lục chỉ 4.8kg (nhẹ bằng 1/6 ắc quy chì và 1/2 LiFePO4), lý tưởng cho cắm trại dã ngoại và thiết bị y tế lưu động.',
    features: ['Chỉ nặng 4.8kg cho 1,200Wh điện năng', 'Điện phân gốm rắn không bắt lửa ngay cả khi bị đâm xuyên', '12,000 chu kỳ nạp xả'],
    recommendedDevices: ['Xe cắm trại Camping RV, Trạm y tế dã chiến, Thuyền kayak gắn động cơ điện'],
    warningNote: 'Tích hợp BMS cân bằng chủ động.',
    packOptions: [
      { id: 'p-1', name: '1 Bình Thể Rắn 12V 100Ah (4.8kg)', count: 1, price: 6200000, isPopular: true }
    ],
    rating: 4.99,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-950 via-slate-900 to-black',
      accent: '#22d3ee',
      border: 'border-cyan-400/60'
    },
    isRechargeable: true,
    rechargeCycles: 12000
  },
  {
    id: 'h-solidstate-24v-200ah',
    name: 'HBattery Solid-State ASSB 24V 200Ah (4.8kWh Chuyên Du Thuyền & Xe RV)',
    series: 'Solid-State ASSB Series',
    tagline: 'Ắc quy thể rắn 24V 200Ah (4,800Wh) - Chống cháy nổ tuyệt đối cho khoang máy du thuyền & xe Motorhome',
    code: 'ASSB-24V-200Ah / 4.8kWh',
    size: 'SolidState-24V',
    chemistry: 'solid-state',
    voltage: '24.0V',
    capacity: '200 Ah (4,800 Wh)',
    shelfLifeYears: 30,
    operatingTemp: '-45°C đến 80°C',
    badge: '4.8kWh An Toàn Tuyệt Đối',
    description: 'Khối ắc quy thể rắn 24V 200Ah (4.8kWh) đạt chứng nhận an toàn hàng hải cao nhất, loại bỏ 100% nguy cơ cháy nổ trong khoang kín của du thuyền.',
    features: ['Trữ lượng 4.8kWh chỉ nặng 16kg', '15,000 chu kỳ nạp xả (30 năm)', 'Vỏ hợp kim nhôm hàng không IP68'],
    recommendedDevices: ['Du thuyền hạng sang, Xe nhà lưu động Motorhome, Hệ thống radar hàng hải'],
    warningNote: 'Hỗ trợ giao tiếp CAN/RS485.',
    packOptions: [
      { id: 'p-1', name: '1 Trạm Thể Rắn 24V 200Ah (4.8kWh)', count: 1, price: 11500000, isPopular: true }
    ],
    rating: 4.99,
    reviewCount: 250,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-950 via-slate-900 to-black',
      accent: '#22d3ee',
      border: 'border-cyan-400/60'
    },
    isRechargeable: true,
    rechargeCycles: 15000
  },
  {
    id: 'h-solidstate-48v-200ah',
    name: 'HBattery Solid-State ASSB 48V (51.2V) 200Ah 10.24kWh (Tủ Lưu Trữ Biệt Thự)',
    series: 'Solid-State ASSB Series',
    tagline: 'Hệ lưu trữ thể rắn 48V 200Ah (10.24kWh) - Bền 35 năm, mỏng nhẹ treo tường trong phòng khách biệt thự',
    code: 'ASSB-48V-200Ah / 10.24kWh',
    size: 'SolidState-48V',
    chemistry: 'solid-state',
    voltage: '51.2V',
    capacity: '200 Ah (10.24 kWh)',
    shelfLifeYears: 35,
    operatingTemp: '-45°C đến 80°C',
    badge: '10.24kWh Thể Rắn Bền 35 Năm',
    description: 'Tủ lưu trữ điện mặt trời thể rắn 48V 200Ah (10.24kWh) siêu mỏng nhẹ chỉ 28kg, an toàn tuyệt đối để lắp đặt ngay trong nhà ở mà không cần phòng kỹ thuật riêng.',
    features: ['10.24kWh chỉ nặng 28kg (nhẹ bằng 1/3 Powerwall thường)', '18,000 chu kỳ nạp xả bền 35 năm', 'Chống cháy nổ 100%'],
    recommendedDevices: ['Hệ thống điện mặt trời biệt thự, Phòng Server ngân hàng, Trung tâm chỉ huy'],
    warningNote: 'Tương thích mọi Inverter Hybrid 48V.',
    packOptions: [
      { id: 'p-1', name: '1 Bộ Thể Rắn 48V 200Ah (10.24kWh)', count: 1, price: 14800000, isPopular: true }
    ],
    rating: 4.99,
    reviewCount: 290,
    inStock: true,
    colorScheme: {
      primary: 'from-cyan-950 via-slate-900 to-black',
      accent: '#22d3ee',
      border: 'border-cyan-400/60'
    },
    isRechargeable: true,
    rechargeCycles: 18000
  },
  {
    id: 'h-lipo-1s-9000mah',
    name: 'HBattery Endurance LiPo 1S 3.7V 9,000mAh (9Ah) Xả 50C',
    series: 'High Capacity 1S Series',
    tagline: 'Pin LiPo 1S 9,000mAh (9Ah) 3.7V xả 50C - Bay khảo sát bản đồ & tàu mô hình tầm xa',
    code: 'LiPo-1S-9000mAh-50C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '9,000 mAh (9Ah / 50C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '9Ah Tầm Bay Xa',
    description: 'Pin LiPo 1S dung lượng 9Ah (9,000mAh) xả liên tục 450A cho thiết bị bay không người lái và robot tự hành.',
    features: ['Dung lượng thực 9,000mAh', 'Xả liên tục 50C (450A)', 'Nội trở cực thấp < 1.1 mOhm'],
    recommendedDevices: ['UAV khảo sát địa hình, Tàu câu mô hình thả thính xa bờ, Xe điện DIY'],
    warningNote: 'Bảo quản ở mức 3.85V khi không dùng.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 9,000mAh', count: 1, price: 530000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 240,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-7000mah',
    name: 'HBattery Power LiPo 1S 3.7V 7,000mAh (7Ah) Xả 65C',
    series: 'High Capacity 1S Series',
    tagline: 'Pin LiPo 1S 7,000mAh (7Ah) 3.7V xả 65C - Đèn pha công trình, tàu đua RC & trạm phát sóng',
    code: 'LiPo-1S-7000mAh-65C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '7,000 mAh (7Ah / 65C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '7Ah Xả 65C Khỏe',
    description: 'Pin LiPo 1S 7,000mAh (7Ah) dòng xả 65C (455A) mạnh mẽ cho tàu đua RC và máy hàn cell pin di động.',
    features: ['Dung lượng chuẩn 7,000mAh', 'Dòng xả đỉnh 455A dùng tốt cho cả máy hàn điểm mini', 'Giắc XT60 / XT90 tùy chọn'],
    recommendedDevices: ['Máy hàn cell pin mini cầm tay, Tàu cano RC, Xe địa hình'],
    warningNote: 'Không làm chập cực.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 7,000mAh', count: 1, price: 410000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 295,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-4200mah',
    name: 'HBattery Track LiPo 1S 3.7V 4,200mAh (4.2Ah) Xả 90C',
    series: 'High Capacity 1S Series',
    tagline: 'Pin LiPo 1S 4,200mAh (4.2Ah) xả 90C - Chuẩn thi đấu xe đua Pan Car 1/12 & Máy bay mô hình',
    code: 'LiPo-1S-4200mAh-90C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '4,200 mAh (4.2Ah / 90C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '4.2Ah Đua Track 90C',
    description: 'Pin LiPo 1S 4,200mAh xả cao 90C chuyên dùng cho giải đua xe RC 1/12 trong nhà đòi hỏi dòng xả tức thời cực lớn.',
    features: ['Xả liên tục 90C (378A)', 'Vỏ Hardcase chống va đập', '500 chu kỳ nạp xả'],
    recommendedDevices: ['Xe đua RC 1/12 Pan Car, Tàu đua F1 RC'],
    warningNote: 'Sạc cân bằng đúng điện áp 4.20V.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 4,200mAh 90C', count: 1, price: 315000, isPopular: true }
    ],
    rating: 4.94,
    reviewCount: 250,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-1800mah',
    name: 'HBattery Compact LiPo 1S 3.7V 1,800mAh Xả 55C',
    series: 'Compact 1S Series',
    tagline: 'Pin LiPo 1S 1,800mAh 3.7V 55C - Tay cầm điều khiển Flycam, Đèn đội đầu & Máy bay xốp',
    code: 'LiPo-1S-1800mAh-55C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.7V',
    capacity: '1,800 mAh (55C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: '1.8Ah Đa Năng',
    description: 'Pin LiPo 1S 1,800mAh gọn nhẹ chỉ 38g cấp nguồn cho máy bay cánh bằng cỡ nhỏ và thiết bị điều khiển từ xa.',
    features: ['Nhẹ 38g', 'Xả 55C (99A)', 'Giắc JST + XT30'],
    recommendedDevices: ['Máy bay mô hình sải cánh 60cm, Tay cầm điều khiển RC, Đèn dã ngoại'],
    warningNote: 'Không xả dưới 3.3V.',
    packOptions: [
      { id: 'p-1', name: '1 Cục LiPo 1S 1,800mAh', count: 1, price: 165000, isPopular: true }
    ],
    rating: 4.92,
    reviewCount: 270,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 500
  },
  {
    id: 'h-lipo-1s-650mah',
    name: 'HBattery Whoop LiHV 1S 3.8V 650mAh Xả 85C',
    series: 'Tiny Whoop Series',
    tagline: 'Pin LiHV 1S 3.8V 650mAh 85C - Drone Meteor75, Mobula7 bay nhào lộn ngoài trời',
    code: 'LiHV-1S-650mAh-85C',
    size: 'LiPo-1S',
    chemistry: 'lipo',
    voltage: '3.8V',
    capacity: '650 mAh (85C)',
    shelfLifeYears: 4,
    operatingTemp: '-10°C đến 60°C',
    badge: 'Whoop 75mm Xả 85C',
    description: 'Pin LiHV 1S 650mAh 85C đầu cắm BT2.0 tăng thời gian bay cho drone 75mm lên tới 6 phút.',
    features: ['Sạc áp cao 4.35V LiHV', 'Nhẹ 15.5g', 'Đầu BT2.0 chịu dòng cao'],
    recommendedDevices: ['Drone BetaFPV Meteor75, Happymodel Mobula7, Nanohawk'],
    warningNote: 'Sạc chế độ LiHV 4.35V.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 cục LiHV 650mAh 85C', count: 4, price: 350000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 340,
    inStock: true,
    colorScheme: {
      primary: 'from-rose-900 to-slate-950',
      accent: '#f43f5e',
      border: 'border-rose-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 450
  },
  {
    id: 'h-aa-nimh-lite',
    name: 'HBattery EcoCharge Ni-MH AA 1.2V 2,000mAh (Tiết Kiệm Tái Sạc 2,500 Lần)',
    series: 'Rechargeable Ni-MH Series',
    tagline: 'Pin tiểu sạc Ni-MH AA 2,000mAh - Siêu bền 2,500 chu kỳ sạc cho chuột máy tính, đồ chơi & điều khiển',
    code: 'HR6-2000 / EcoCharge AA',
    size: 'AA',
    chemistry: 'nimh',
    voltage: '1.2V',
    capacity: '2,000 mAh',
    shelfLifeYears: 10,
    operatingTemp: '-20°C đến 50°C',
    badge: 'Tái Sạc 2,500 Lần',
    description: 'Phiên bản pin sạc AA 2,000mAh tối ưu hóa số lần sạc lên tới 2,500 chu kỳ (tương đương 10 năm dùng liên tục) với mức giá cực kỳ dễ tiếp cận cho mọi gia đình.',
    features: ['Bền kỷ lục 2,500 chu kỳ sạc xả', 'Giữ 85% dung lượng sau 1 năm lưu trữ', 'Nạp sẵn bằng năng lượng mặt trời dùng được ngay khi bóc hộp'],
    recommendedDevices: ['Chuột không dây Logitech, Tay cầm chơi game Xbox, Đồ chơi trẻ em, Máy đo huyết áp'],
    warningNote: 'Dùng bộ sạc chuẩn Ni-MH.',
    packOptions: [
      { id: 'p-4', name: 'Vỉ 4 viên AA 2,000mAh (Tặng hộp nhựa)', count: 4, price: 145000, isPopular: true }
    ],
    rating: 4.95,
    reviewCount: 530,
    inStock: true,
    colorScheme: {
      primary: 'from-teal-900 via-slate-900 to-slate-950',
      accent: '#14b8a6',
      border: 'border-teal-400/40'
    },
    isRechargeable: true,
    rechargeCycles: 2500
  },
  {
    id: 'h-18650-high-drain-30a',
    name: 'HBattery VTC6 High-Drain 18650 3.7V 3,000mAh (Xả Dòng Đỉnh 30A)',
    series: 'Pro High Drain Series',
    tagline: 'Cell pin 18650 xả siêu cao 30A liên tục - Chuyên đóng khối pin máy khoan, máy mài, máy cắt cỏ không chổi than',
    code: 'US18650-30A / 3000mAh High Drain',
    size: '18650',
    chemistry: 'li-ion',
    voltage: '3.7V',
    capacity: '3,000 mAh (Xả 30A)',
    shelfLifeYears: 5,
    operatingTemp: '-20°C đến 60°C',
    badge: 'Xả Siêu Cao 30A Máy Khoan',
    description: 'Cell pin 18650 dòng xả cao 30A chuyên trị các dòng máy khoan bê tông, máy mài góc, máy siết bu lông Makita, Milwaukee, DeWalt không bao giờ bị ngắt mạch khi ép tải.',
    features: ['Xả dòng liên tục 30A cực khỏe', 'Nội trở siêu thấp 12 mOhm không nóng pin', 'Chuẩn đầu bằng Flat Top dễ hàn điểm'],
    recommendedDevices: ['Đóng pin máy khoan, máy mài góc Makita/Bosch/DeWalt, Xe trượt Scooter điện, Đèn pin Turbo'],
    warningNote: 'Sử dụng mạch BMS chịu tải tương ứng khi đóng khối.',
    packOptions: [
      { id: 'p-1', name: '1 Cell 18650 Xả 30A', count: 1, price: 105000, isPopular: true },
      { id: 'p-5', name: 'Combo 5 Cell đóng khối 18V/21V', count: 5, price: 490000 },
      { id: 'p-10', name: 'Combo 10 Cell đóng khối 2 hàng (5S2P)', count: 10, price: 950000 }
    ],
    rating: 4.99,
    reviewCount: 860,
    inStock: true,
    colorScheme: {
      primary: 'from-emerald-900 via-teal-950 to-slate-950',
      accent: '#10b981',
      border: 'border-emerald-400/50'
    },
    isRechargeable: true,
    rechargeCycles: 1000
  }
];

// Mapping sản phẩm chính hãng HBattery sạch sẽ, trung thực
export const PRODUCTS: BatteryProduct[] = RAW_PRODUCTS.map((product) => {
  const isRechargeableChem = [
    'lead-acid-vrla',
    'nimh',
    'nicd',
    'li-ion',
    'lipo',
    'lifepo4',
    'solid-state',
    'na-ion'
  ].includes(product.chemistry);
  const isSolar = product.isSolar ?? product.chemistry === 'solar';
  const isRechargeable = isSolar ? false : (product.isRechargeable ?? isRechargeableChem);
  const rechargeCycles = product.rechargeCycles ?? (
    product.chemistry === 'solid-state' ? 15000 :
    product.chemistry === 'lifepo4' ? 6000 :
    product.chemistry === 'na-ion' ? 4000 :
    product.chemistry === 'nimh' ? 2100 :
    product.chemistry === 'li-ion' ? 1200 :
    product.chemistry === 'nicd' ? 1000 :
    product.chemistry === 'lead-acid-vrla' ? 600 :
    product.chemistry === 'lipo' ? 500 :
    undefined
  );

  return {
    ...product,
    name: product.name.replace(/Hbattery/gi, 'HBattery'),
    tagline: product.tagline.replace(/Hbattery/gi, 'HBattery'),
    description: product.description.replace(/Hbattery/gi, 'HBattery'),
    series: product.series.replace(/Hbattery/gi, 'HBattery'),
    features: product.features.map(f => f.replace(/Hbattery/gi, 'HBattery')),
    warningNote: product.warningNote.replace(/Hbattery/gi, 'HBattery'),
    isSolar,
    isRechargeable,
    rechargeCycles,
    badge: product.badge?.replace(/Hbattery/gi, 'HBattery'),
    packOptions: product.packOptions.map((pack) => ({
      ...pack,
      price: pack.price,
      originalPrice: undefined
    }))
  };
});

export const DEVICE_FINDER_DATA: DeviceRecommendation[] = [
  {
    category: 'Chìa khóa xe Smartkey',
    deviceExample: 'Smartkey xe máy Honda (SH, Vision, Lead, AirBlade, Vario, Winner X)',
    recommendedBatteryId: 'h-cr2032-coin',
    batteryName: 'HBattery Coin Master CR2032 3V',
    batterySize: 'CR2032',
    reason: 'Chuẩn 3.0V xả mạnh giúp sóng tìm xe và nhận diện nổ máy nhạy từ xa 20m, tuổi thọ 2-3 năm.'
  },
  {
    category: 'Chìa khóa xe Smartkey',
    deviceExample: 'Smartkey ô tô Toyota Camry, Fortuner, Lexus (RX, ES, NX), Hilux',
    recommendedBatteryId: 'h-cr1632-coin',
    batteryName: 'HBattery Coin Master CR1632 3V',
    batterySize: 'CR1632',
    reason: 'Chuẩn chân khay chìa khóa Toyota/Lexus, viền dập kín không sợ hỏng mạch khóa vài chục triệu.'
  },
  {
    category: 'Chìa khóa xe Smartkey',
    deviceExample: 'Chìa khóa Mercedes-Benz, Audi, Mazda 3, CX-5 đời mới',
    recommendedBatteryId: 'h-cr2025-coin',
    batteryName: 'HBattery Coin Master CR2025 3V',
    batterySize: 'CR2025',
    reason: 'Độ mỏng 2.5mm vừa khít khay chìa khóa mỏng của xe Đức sang trọng, mở cốp và khóa cửa cực nhạy.'
  },
  {
    category: 'Thiết bị gia đình & Tiêu dùng',
    deviceExample: 'Khóa cửa thông minh vân tay Kaadas, Yale, Bosch, Samsung, Philips',
    recommendedBatteryId: 'h-aa-alkaline',
    batteryName: 'HBattery Ultra Alkaline AA (LR6)',
    batterySize: 'AA',
    reason: 'Công nghệ PowerLock chống rỉ axit 100%, bảo vệ an toàn tuyệt đối mạch khóa tiền triệu.'
  },
  {
    category: 'Thiết bị gia đình & Tiêu dùng',
    deviceExample: 'Điều khiển từ xa Remote Tivi giọng nói Sony/Samsung & Điều hòa Daikin/Panasonic',
    recommendedBatteryId: 'h-aaa-alkaline',
    batteryName: 'HBattery Ultra Alkaline AAA (LR03)',
    batterySize: 'AAA',
    reason: 'Nguồn điện 1.5V kiềm dồi dào cho chức năng bấm mic giọng nói Bluetooth không chập chờn.'
  },
  {
    category: 'Thiết bị gia đình & Tiêu dùng',
    deviceExample: 'Bếp gas âm cao cấp Rinnai, Bosch, Teka, Paloma & Bình nước nóng',
    recommendedBatteryId: 'h-d-alkaline',
    batteryName: 'HBattery Max Power D (LR20)',
    batterySize: 'D',
    reason: 'Dung lượng 17,500mAh đánh lửa nhạy bén từ 2 đến 3 năm mà không lo chảy nước rỉ sét hộc bếp.'
  },
  {
    category: 'Thiết bị gia đình & Tiêu dùng',
    deviceExample: 'Đồng hồ treo tường kim trôi phòng khách & Đồng hồ báo thức',
    recommendedBatteryId: 'h-aa-carbon',
    batteryName: 'HBattery Super Heavy Duty AA (1.5V)',
    batterySize: 'AA',
    reason: 'Dòng xả than kẽm êm dịu bảo vệ cuộn dây đồng hồ kim trôi chạy mượt mà nhiều năm.'
  },
  {
    category: 'Đồng hồ đeo tay & Vi cơ học',
    deviceExample: 'Đồng hồ đeo tay máy Quartz thông thường Casio, Seiko, Citizen, DW',
    recommendedBatteryId: 'h-sr626sw-silver',
    batteryName: 'HBattery Watch Silver Oxide SR626SW (377)',
    batterySize: 'SR626SW',
    reason: 'Điện áp 1.55V oxit bạc Thụy Sĩ giữ độ chính xác tuyệt đối từng giây, không lo trễ giờ.'
  },
  {
    category: 'Cửa cuốn & Chuông cửa',
    deviceExample: 'Remote điều khiển cửa cuốn Austdoor, Bossdoor & Chuông gọi cửa không dây',
    recommendedBatteryId: 'h-a23-alkaline',
    batteryName: 'HBattery High Voltage A23 12V',
    batterySize: 'A23',
    reason: 'Điện áp 12V phát sóng điều khiển cửa cuốn xuyên tường bê tông nhạy từ cự ly xa.'
  },
  {
    category: 'Ắc quy & Xe máy',
    deviceExample: 'Xe máy Honda (Wave, Vision, Lead, AirBlade) & Yamaha (Exciter, Sirius)',
    recommendedBatteryId: 'h-accu-12v-5ah',
    batteryName: 'HBattery Motorcycle VRLA 12V-5Ah',
    batterySize: '12V-5Ah',
    reason: 'Dòng đề nổ CCA 95A cực nhạy, khởi động tức thì buổi sáng lạnh, chống rung lắc hoàn hảo.'
  },
  {
    category: 'Ắc quy & Xe điện',
    deviceExample: 'Xe đạp điện Asama, Nijia & Loa kéo di động hát karaoke',
    recommendedBatteryId: 'h-accu-12v-12ah',
    batteryName: 'HBattery Electric Vehicle VRLA 12V-12Ah',
    batterySize: '12V-12Ah',
    reason: 'Ắc quy nạp xả sâu Deep Cycle chịu hơn 550 chu kỳ sạc, chạy êm và bền bỉ cả ngày.'
  },
  {
    category: 'Đèn pin & Pin sạc',
    deviceExample: 'Đèn pin tuần tra siêu sáng, quạt tích điện mini & loa Bluetooth',
    recommendedBatteryId: 'h-18650-li-ion',
    batteryName: 'HBattery Pro Li-ion 18650 3.7V 3,500mAh',
    batterySize: '18650',
    reason: 'Dung lượng thật 3,500mAh xả dòng 10A mạnh mẽ, sạc lại hơn 1,000 lần tiết kiệm chi phí.'
  }
];

export const CHEMISTRY_INFOS = {
  'alkaline': {
    title: 'Pin Kiềm Alkaline (1.5V / 9V / 12V)',
    summary: 'Công nghệ pin thông dụng và bền bỉ nhất cho thiết bị gia đình, khóa cửa vân tay, đồ chơi, remote và cửa cuốn.',
    lifespan: 'Bảo quản 7 - 10 năm',
    leakProof: 'Màng PowerLock bảo vệ kép 100%'
  },
  'lithium-coin': {
    title: 'Pin Cúc Áo Lithium 3V (Smartkey & CMOS)',
    summary: 'Chuyên dụng cho chìa khóa xe Smartkey Toyota, Lexus, Mazda, Honda, Mercedes, PC CMOS, Cân điện tử và cảm biến.',
    lifespan: 'Bảo quản 10 năm',
    leakProof: 'Viền dập inox SUS304 chống rỉ sét'
  },
  'silver-oxide': {
    title: 'Pin Đồng Hồ Oxit Bạc Silver Oxide (1.55V)',
    summary: 'Điện áp siêu phẳng cho máy đồng hồ đeo tay thạch anh đắt tiền Thụy Sĩ & Nhật Bản (Casio, Seiko, Citizen, DW, Tissot).',
    lifespan: 'Bảo quản 5 năm',
    leakProof: 'Không ăn mòn bánh răng đồng hồ đắt tiền'
  },
  'lead-acid-vrla': {
    title: 'Ắc Quy Khô Kín Khí VRLA AGM (12V / 6V)',
    summary: 'Ắc quy khởi động và lưu điện miễn bảo dưỡng chuyên dụng cho xe máy, xe đạp điện, xe máy điện, cửa cuốn và UPS.',
    lifespan: 'Tuổi thọ thiết kế 5 - 12 năm',
    leakProof: 'Công nghệ sợi thủy tinh AGM chống trào axit 100%'
  },
  'li-ion': {
    title: 'Pin Sạc Li-ion (18650, 21700, 26650 & Cắm Sạc Type-C)',
    summary: 'Mật độ năng lượng cao, dòng xả mạnh mẽ cho đèn pin siêu sáng, máy khoan và dòng pin cắm sạc trực tiếp qua cáp Type-C.',
    lifespan: '1,000 - 1,500 chu kỳ nạp',
    leakProof: 'Mạch bảo vệ thông minh tự ngắt khi quá áp'
  },
  'nimh': {
    title: 'Pin Sạc Ni-MH & Ni-Cd (1.2V Tái Sạc 2,500 Lần)',
    summary: 'Dung lượng cao sạc lại tới 2,500 lần, công nghệ LSD giữ 85% pin sau 1 năm, cùng cell Ni-Cd Sub-C xả 15C cho máy khoan.',
    lifespan: '1,500 - 2,500 chu kỳ nạp xả',
    leakProof: 'Vỏ phủ Niken chống rỉ sét & rò rỉ hóa chất'
  },
  'nicd': {
    title: 'Pin Sạc Công Nghiệp Ni-Cd Sub-C (1.2V Xả 15C)',
    summary: 'Chuyên đóng khối pin máy khoan, máy bắn vít công suất lớn với dòng xả tức thời lên tới 15C (33A).',
    lifespan: '1,000 chu kỳ nạp xả tải nặng',
    leakProof: 'Vỏ thép công nghiệp chịu nhiệt cao'
  },
  'na-ion': {
    title: 'Pin & Ắc Quy Sạc Natri-ion (Na-ion Chịu Lạnh -40°C)',
    summary: 'Công nghệ ion muối Natri an toàn tuyệt đối, sạc nhanh 15 phút, xả kiệt về 0V không hỏng và hoạt động ở -40°C.',
    lifespan: '4,000 - 10,000 chu kỳ (bền tới 40 năm)',
    leakProof: 'Chống cháy nổ ngay cả khi va đập hay xả 0V'
  },
  'carbon-zinc': {
    title: 'Pin Than Kẽm Siêu Tiết Kiệm (Heavy Duty 1.5V)',
    summary: 'Dòng xả chậm êm dịu, khuyên dùng số 1 cho đồng hồ treo tường kim trôi, chuông báo thức và đồ chơi nhẹ điện.',
    lifespan: 'Bảo quản 3 - 5 năm',
    leakProof: 'Không gây quá dòng làm cháy cuộn dây đồng hồ'
  },
  'lipo': {
    title: 'Pin Sạc LiPo Xả Cao 180C (1S - 6S)',
    summary: 'Pin Lithium Polymer dòng xả siêu cao tới 180C chuyên dụng cho FPV Drone đua, máy bay mô hình và tàu RC.',
    lifespan: '400 - 600 chu kỳ xả cao',
    leakProof: 'Cell Graphene Nano tản nhiệt nhanh'
  },
  'lifepo4': {
    title: 'Ắc Quy Lưu Trữ LiFePO4 & Powerwall (12V - 51.2V)',
    summary: 'Pin Lithium Sắt Photphat an toàn, tuổi thọ 6,000 - 15,000 chu kỳ cho lưu trữ điện mặt trời gia đình và viễn thông.',
    lifespan: '15 - 40 năm sử dụng',
    leakProof: 'Tích hợp Smart BMS chống quá tải'
  },
  'solid-state': {
    title: 'Ắc Quy Thể Rắn Solid-State ASSB (500 Wh/kg)',
    summary: 'Điện phân gốm thể rắn chống cháy nổ 100%, siêu nhẹ và độ bền lên tới 20,000 chu kỳ (40 năm).',
    lifespan: '25 - 40 năm sử dụng',
    leakProof: 'Điện dịch gốm rắn 0% rò rỉ'
  },
  'solar': {
    title: 'Tấm Pin Năng Lượng Mặt Trời SolarPro',
    summary: 'Tấm quang điện Monocrystalline hiệu suất 24.8% và tấm gấp gọn tích hợp cổng sạc nhanh Type-C PD.',
    lifespan: '25 - 30 năm phát điện',
    leakProof: 'Chuẩn kháng nước mưa bão IP68'
  },
  'zn-fe-gel': {
    title: 'Pin Sinh Thái Kẽm - Sắt (Zn-Fe Gel Lưu Kho 8 Tháng)',
    summary: 'Điện dịch gel kẽm - sắt sinh thái không độc hại, tự phân hủy sinh học, hạn lưu kho tiêu chuẩn 8 tháng.',
    lifespan: 'Hạn lưu kho 8 tháng',
    leakProof: 'Gel sinh thái chống chảy nước 100%'
  },
  'zinc-air': {
    title: 'Pin Máy Trợ Thính Kẽm Khí (Zinc-Air 1.45V)',
    summary: 'Kích hoạt bằng oxy không khí khi bóc tem, cho nguồn điện siêu sạch không gây tiếng ồn trong máy trợ thính.',
    lifespan: 'Bảo quản 4 năm',
    leakProof: 'Vỏ inox y tế an toàn tuyệt đối'
  },
  'lithium-primary': {
    title: 'Pin Lithium Nguyên Sinh 1.5V & 3V (FR6 / FR03 / FR20 / CR123A)',
    summary: 'Pin Lithium 1.5V (FR6, FR03, FR20), 3.0V và 6.0V lưu kho tới 20 năm cho khóa vân tay, bếp gas, máy ảnh film và đèn chiến thuật.',
    lifespan: 'Bảo quản 10 - 20 năm',
    leakProof: 'Không chứa axit nước, chống rò rỉ 100%'
  },
  'li-socl2': {
    title: 'Pin Công Nghiệp Lithium Thionyl Chloride (Li-SOCl2 3.6V)',
    summary: 'Pin ER14250, ER14505, ER26500, ER34615 điện áp phẳng 3.6V chịu -55°C đến 85°C cho PLC CNC, công tơ thông minh và IoT.',
    lifespan: 'Vận hành & lưu kho 10 - 15 năm',
    leakProof: 'Vỏ thép hàn laser kín khí tuyệt đối'
  }
};

