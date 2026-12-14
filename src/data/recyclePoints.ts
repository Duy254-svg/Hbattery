export interface CollectionPoint {
  id: string;
  name: string;
  city: 'all' | 'hcm' | 'hanoi' | 'danang' | 'haiphong' | 'cantho' | 'binhduong';
  cityName: string;
  district: string;
  address: string;
  phone: string;
  openingHours: string;
  type: 'flagship' | 'partner' | 'supermarket' | 'university';
  acceptedBatteries: string[];
  reward: string;
  isPopular?: boolean;
}

export interface EnvironmentalFact {
  id: string;
  title: string;
  stat: string;
  highlight: string;
  description: string;
  iconName: 'droplet' | 'shield' | 'recycle' | 'flame' | 'leaf' | 'zap';
}

export const ENVIRONMENTAL_FACTS: EnvironmentalFact[] = [
  {
    id: 'water-pollution',
    title: 'Ô Nhiễm Nguồn Nước Ngầm',
    stat: '500 Lít Nước',
    highlight: 'Nguy cơ từ 1 viên pin nhỏ',
    description: 'Chỉ 1 viên pin cúc áo hoặc pin kiềm vứt ra môi trường tự nhiên có thể làm ô nhiễm 500 lít nước ngầm hoặc 1m³ đất trong suốt 50 năm do rò rỉ kim loại nặng.',
    iconName: 'droplet'
  },
  {
    id: 'bio-accumulation',
    title: 'Nhiễm Độc Kim Loại Nặng',
    stat: '0% Hg & 0% Cd',
    highlight: 'Cam kết chuẩn xanh HBattery',
    description: 'Chì (Pb), Thủy ngân (Hg) và Cadmium (Cd) khi ngấm vào chuỗi thức ăn sẽ tích tụ sinh học trong gan, thận và hệ thần kinh con người. HBattery cam kết 100% không chứa thủy ngân & cadmium.',
    iconName: 'shield'
  },
  {
    id: 'metal-recovery',
    title: 'Tái Sinh 95% Khoáng Chất',
    stat: '95% Vật Liệu',
    highlight: 'Kinh tế tuần hoàn khép kín',
    description: 'Quy trình nhiệt phân và chiết xuất thủy luyện tiên tiến thu hồi 95% Cobalt, Niken, Đồng, Kẽm và Thép, tiết kiệm 80% năng lượng so với việc khai thác quặng thô từ lòng đất.',
    iconName: 'recycle'
  },
  {
    id: 'landfill-fire',
    title: 'Ngăn Chặn Cháy Nổ Bãi Rác',
    stat: '100% An Toàn',
    highlight: 'Triệt tiêu nguy cơ hỏa hoạn',
    description: 'Pin Lithium và LiPo hỏng khi bị xe ép rác nén chặt có nguy cơ đoản mạch phát nổ gây cháy lớn. Việc dán kín cực và thu gom riêng biệt giúp bảo vệ công nhân vệ sinh và môi trường.',
    iconName: 'flame'
  }
];

export const SAFE_RECYCLING_STEPS = [
  {
    step: '01',
    title: 'Dán băng dính cách điện 2 cực',
    desc: 'Dùng băng dính trong hoặc băng keo cách điện dán bịt 2 đầu cực âm (-) và cực dương (+), đặc biệt với pin Lithium, pin vuông 9V và pin cúc áo để ngừa đoản mạch.',
    tips: 'Tránh chạm hai đầu cực vào nhau khi cất giữ.'
  },
  {
    step: '02',
    title: 'Bảo quản trong hộp nhựa hoặc thủy tinh',
    desc: 'Bỏ pin đã qua sử dụng vào lọ thủy tinh hoặc hộp nhựa khô ráo có nắp đậy kín. Tuyệt đối không dùng hộp kim loại dẫn điện và để nơi cao ráo, xa tầm tay trẻ nhỏ.',
    tips: 'Tránh ẩm ướt và ánh nắng trực tiếp.'
  },
  {
    step: '03',
    title: 'Phân loại theo nhóm hóa học',
    desc: 'Gom riêng pin dùng 1 lần (Alkaline/Than kẽm), pin cúc áo đồng hồ, pin sạc Lithium (18650, Li-ion, LiPo) và bình ắc quy khô VRLA để trung tâm tái chế xử lý tối ưu.',
    tips: 'Nếu pin bị phồng hoặc ướt dịch, bọc thêm 1 lớp túi zipper.'
  },
  {
    step: '04',
    title: 'Chuyển đến trạm HBattery hoặc đưa Shipper',
    desc: 'Mang trực tiếp đến hơn 300 trạm thu gom đối tác của HBattery toàn quốc, hoặc gửi lại cho nhân viên giao hàng khi nhận đơn hàng mới của HBattery tại nhà.',
    tips: 'Được tặng ngay voucher tích lũy năng lượng xanh.'
  }
];

export const COLLECTION_POINTS: CollectionPoint[] = [
  // TP. Hồ Chí Minh
  {
    id: 'hcm-hub-01',
    name: 'HBattery Flagship Innovation Hub Quận 1',
    city: 'hcm',
    cityName: 'TP. Hồ Chí Minh',
    district: 'Quận 1',
    address: 'Tòa nhà HBattery Tower, 128 Đường Võ Văn Kiệt, P. Cầu Ông Lãnh, Quận 1',
    phone: '1900 8866',
    openingHours: '08:00 - 21:30 (Cả Thứ 7, CN)',
    type: 'flagship',
    acceptedBatteries: ['Tất cả pin kiềm AA/AAA', 'Pin cúc áo', 'Pin sạc Li-ion/18650', 'Ắc quy VRLA AGM', 'Ắc quy Lithium/Natri'],
    reward: 'Tặng túi vải Canvas HBattery Eco + Voucher 20,000₫',
    isPopular: true
  },
  {
    id: 'hcm-aeon-tanphu',
    name: 'Trạm Thu Gom Xanh - AEON Mall Tân Phú Celadon',
    city: 'hcm',
    cityName: 'TP. Hồ Chí Minh',
    district: 'Tân Phú',
    address: 'Tầng Trệt (Khu vực Dịch vụ Khách hàng & Siêu thị), 30 Bờ Bao Tân Thắng, Sơn Kỳ',
    phone: '028 6288 7733',
    openingHours: '08:30 - 22:00 Hàng ngày',
    type: 'supermarket',
    acceptedBatteries: ['Pin AA, AAA, C, D', 'Pin 9V', 'Pin cúc áo CR2032/LR44', 'Pin máy ảnh'],
    reward: 'Đổi pin cũ nhận phiếu tích điểm xanh Win Eco',
    isPopular: true
  },
  {
    id: 'hcm-q7-crescent',
    name: 'HBattery Experience Center Crescent Mall Phú Mỹ Hưng',
    city: 'hcm',
    cityName: 'TP. Hồ Chí Minh',
    district: 'Quận 7',
    address: 'Tầng B1, 101 Tôn Dật Tiên, Tân Phú, Quận 7',
    phone: '028 5413 7373',
    openingHours: '09:00 - 22:00',
    type: 'partner',
    acceptedBatteries: ['Tất cả pin gia đình', 'Pin sạc USB-C', 'Pin Flycam LiPo', 'Ắc quy xe điện'],
    reward: 'Tặng voucher giảm giá 10% đơn hàng HBattery',
    isPopular: true
  },
  {
    id: 'hcm-bku',
    name: 'Trạm Xanh Đại Học Bách Khoa TP.HCM (Ký Túc Xá & Giảng Đường)',
    city: 'hcm',
    cityName: 'TP. Hồ Chí Minh',
    district: 'Quận 10',
    address: 'Sảnh Nhà A1 & Cổng KTX 497 Hòa Hảo, Phường 7, Quận 10',
    phone: '028 3864 7256',
    openingHours: '07:00 - 18:00 (T2 - T7)',
    type: 'university',
    acceptedBatteries: ['Pin laptop, 18650, AA/AAA, pin mạch Arduino/IoT'],
    reward: 'Đổi pin cũ nhận quà lưu niệm sinh thái & điểm rèn luyện xanh'
  },
  {
    id: 'hcm-gigamall-thuduc',
    name: 'Trạm Thu Gom Gigamall Phạm Văn Đồng',
    city: 'hcm',
    cityName: 'TP. Hồ Chí Minh',
    district: 'TP. Thủ Đức',
    address: 'Tầng 1 (Cạnh lối vào Co.opXtra), 240-242 Phạm Văn Đồng, Hiệp Bình Chánh',
    phone: '028 7100 3838',
    openingHours: '08:00 - 21:30',
    type: 'supermarket',
    acceptedBatteries: ['Pin đồ chơi, remote, pin cúc áo, pin sạc gia đình'],
    reward: 'Voucher mua pin HBattery trực tiếp tại siêu thị'
  },

  // Hà Nội
  {
    id: 'hn-hub-hoankiem',
    name: 'HBattery Flagship Store Hoàn Kiếm',
    city: 'hanoi',
    cityName: 'Hà Nội',
    district: 'Hoàn Kiếm',
    address: '68 Phố Hai Bà Trưng, Phường Cửa Nam, Quận Hoàn Kiếm',
    phone: '1900 8866',
    openingHours: '08:00 - 21:30 (Mở cửa tất cả các ngày)',
    type: 'flagship',
    acceptedBatteries: ['Mọi chủng loại pin HBattery & pin hãng khác', 'Ắc quy xe máy/ô tô', 'Pin thể rắn', 'Tấm pin mặt trời'],
    reward: 'Tặng bình nước giữ nhiệt Eco hoặc Voucher 25,000₫',
    isPopular: true
  },
  {
    id: 'hn-lotte-tayho',
    name: 'Trạm Xanh Lotte Mall West Lake Tây Hồ',
    city: 'hanoi',
    cityName: 'Hà Nội',
    district: 'Tây Hồ',
    address: 'Tầng B1 Lotte Mart, 272 Đường Võ Chí Công, Phú Thượng',
    phone: '024 3333 6000',
    openingHours: '08:30 - 22:00 Hàng ngày',
    type: 'supermarket',
    acceptedBatteries: ['Pin cúc áo, pin AA/AAA kiềm, pin 9V, pin micro karaoke'],
    reward: 'Phiếu quà tặng năng lượng xanh'
  },
  {
    id: 'hn-caugiay-fpt',
    name: 'HBattery Green Station Cầu Giấy (Chuỗi Công Nghệ)',
    city: 'hanoi',
    cityName: 'Hà Nội',
    district: 'Cầu Giấy',
    address: '139 Đường Xuân Thủy, Dịch Vọng Hậu, Quận Cầu Giấy',
    phone: '024 7300 6600',
    openingHours: '08:00 - 21:00',
    type: 'partner',
    acceptedBatteries: ['Pin chuột bàn phím, pin sạc dự phòng, pin cell 18650, pin máy ảnh'],
    reward: 'Voucher 15,000₫ mua pin sạc HBattery'
  },
  {
    id: 'hn-bkhn',
    name: 'Trạm Tiếp Nhận Đại Học Bách Khoa Hà Nội',
    city: 'hanoi',
    cityName: 'Hà Nội',
    district: 'Hai Bà Trưng',
    address: 'Thư viện Tạ Quang Bửu & Sảnh Nhà C1, Số 1 Đại Cồ Việt',
    phone: '024 3869 4242',
    openingHours: '07:30 - 17:30 (T2 - T6)',
    type: 'university',
    acceptedBatteries: ['Tất cả pin điện tử, pin đồ án, pin máy tính cầm tay'],
    reward: 'Sticker năng lượng HBattery & Móc khóa lưu niệm'
  },

  // Đà Nẵng
  {
    id: 'dn-hub-haichau',
    name: 'HBattery Trung Tâm Đà Nẵng - Hải Châu',
    city: 'danang',
    cityName: 'Đà Nẵng',
    district: 'Hải Châu',
    address: '215 Đường Nguyễn Văn Linh, Phường Vĩnh Trung, Quận Hải Châu',
    phone: '0236 388 9988',
    openingHours: '08:00 - 21:00',
    type: 'flagship',
    acceptedBatteries: ['Tất cả các dòng pin gia đình & ắc quy tàu thuyền, du lịch'],
    reward: 'Voucher mua sắm 20,000₫ & Sổ tay hướng dẫn an toàn pin',
    isPopular: true
  },
  {
    id: 'dn-vincom-ngoquyen',
    name: 'Trạm Thu Gom Vincom Plaza Ngô Quyền Đà Nẵng',
    city: 'danang',
    cityName: 'Đà Nẵng',
    district: 'Sơn Trà',
    address: '910A Ngô Quyền, An Hải Bắc, Quận Sơn Trà',
    phone: '0236 399 6688',
    openingHours: '09:00 - 21:30',
    type: 'partner',
    acceptedBatteries: ['Pin smartkey, pin flycam, pin điều khiển, pin cúc áo'],
    reward: 'Phiếu giảm giá 15% khi đổi trên 10 viên pin'
  },

  // Hải Phòng
  {
    id: 'hp-hub-lechan',
    name: 'HBattery Điểm Tiếp Nhận Hải Phòng - AEON Mall Lê Chân',
    city: 'haiphong',
    cityName: 'Hải Phòng',
    district: 'Lê Chân',
    address: 'Số 10 Đường Võ Nguyên Giáp, Phường Kênh Dương, Quận Lê Chân',
    phone: '0225 352 8888',
    openingHours: '08:30 - 22:00',
    type: 'supermarket',
    acceptedBatteries: ['Pin máy móc công nghiệp, pin gia đình, ắc quy khô VRLA'],
    reward: 'Túi vải Canvas bảo vệ môi trường HBattery'
  },

  // Cần Thơ & Miền Tây
  {
    id: 'ct-hub-ninhkieu',
    name: 'HBattery Trung Tâm Miền Tây - Cần Thơ',
    city: 'cantho',
    cityName: 'Cần Thơ',
    district: 'Ninh Kiều',
    address: '84 Đường 30 Tháng 4, Phường An Phú, Quận Ninh Kiều',
    phone: '0292 388 7766',
    openingHours: '08:00 - 21:00',
    type: 'flagship',
    acceptedBatteries: ['Pin ghe tàu, pin năng lượng mặt trời Solar, pin cúc áo, pin kiềm'],
    reward: 'Voucher 20,000₫ & Áo mưa tiện lợi HBattery'
  },

  // Bình Dương
  {
    id: 'bd-aeon-binhduong',
    name: 'Trạm Thu Gom AEON Mall Canary Bình Dương',
    city: 'binhduong',
    cityName: 'Bình Dương',
    district: 'Thuận An',
    address: 'Số 1 Đại lộ Bình Dương, Khu phố Bình Giao, Thuận Giao, Thuận An',
    phone: '0274 625 9999',
    openingHours: '08:30 - 21:30',
    type: 'supermarket',
    acceptedBatteries: ['Tất cả pin điện tử gia dụng & công xưởng sản xuất'],
    reward: 'Voucher 15,000₫ áp dụng toàn quốc'
  }
];
