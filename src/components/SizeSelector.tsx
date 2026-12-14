import React from 'react';
import { BatterySize, BatteryProduct, ChemistryType } from '../types/battery';
import { CircleDot, Layers, Box, Watch, Zap, BatteryCharging, Sun, Flame, Sparkles, Shield, Camera, Cpu, Factory } from 'lucide-react';

export interface SizeItemConfig {
  size: BatterySize;
  label: string;
  sublabel: string;
  voltage: string;
  commonUse: string;
  chemistries?: ChemistryType[];
}

export interface SizeGroup {
  id: string;
  name: string;
  shortName: string;
  icon: React.ReactNode;
  description: string;
  defaultChemistry?: ChemistryType | 'all';
  groupChemistries?: ChemistryType[];
  sizes: SizeItemConfig[];
}

export const SIZE_GROUPS: SizeGroup[] = [
  {
    id: 'cylindrical',
    name: '1. Pin Trụ Tròn Dùng 1 Lần (AA / AAA / AAAA / C / D / FR20 / N)',
    shortName: 'Pin Trụ 1 Lần (AA/AAA/C/D/FR20)',
    icon: <CircleDot className="w-4 h-4 text-sky-500" />,
    description: 'Pin kiềm Alkaline, Than kẽm Heavy Duty và Lithium 1.5V (FR6, FR03, FR20) lưu trữ 20 năm',
    groupChemistries: ['alkaline', 'carbon-zinc', 'lithium-primary'],
    sizes: [
      { size: 'AA', label: 'AA (LR6 / FR6)', sublabel: 'Ø14.5 × 50.5 mm • Kiềm / Than / Lithium', voltage: '1.5V', commonUse: 'Khóa vân tay, Chuột máy tính', chemistries: ['alkaline', 'carbon-zinc', 'lithium-primary'] },
      { size: 'AAA', label: 'AAA (LR03 / FR03)', sublabel: 'Ø10.5 × 44.5 mm • Kiềm / Than / Lithium', voltage: '1.5V', commonUse: 'Remote TV, Điều hòa', chemistries: ['alkaline', 'carbon-zinc', 'lithium-primary'] },
      { size: 'AAAA', label: 'AAAA (LR8D425)', sublabel: 'Ø8.3 × 42.5 mm • Bút cảm ứng', voltage: '1.5V', commonUse: 'Surface Pen, Đèn khám', chemistries: ['alkaline'] },
      { size: 'FR20', label: 'FR20 (Size D Lithium)', sublabel: 'Li-FeS2 18,000mAh • Nhẹ 50% • Bền 20 năm', voltage: '1.5V', commonUse: 'Bếp gas cao cấp, Cứu hộ -40°C', chemistries: ['lithium-primary'] },
      { size: 'D', label: 'Size D (LR20 / R20)', sublabel: 'Ø34.2 × 61.5 mm • 17,500mAh', voltage: '1.5V', commonUse: 'Bếp gas âm, Bình nước nóng', chemistries: ['alkaline', 'carbon-zinc'] },
      { size: 'C', label: 'Size C (LR14 / R14)', sublabel: 'Ø26.2 × 50 mm • 8,200mAh', voltage: '1.5V', commonUse: 'Đèn pin tuần tra, Đài radio', chemistries: ['alkaline', 'carbon-zinc'] },
      { size: 'N', label: 'Size N (LR1 / E90)', sublabel: 'Ø12 × 30.2 mm • 1,000mAh', voltage: '1.5V', commonUse: 'Thiết bị y tế cầm tay', chemistries: ['alkaline'] }
    ]
  },
  {
    id: 'li-socl2-group',
    name: '2. Pin Công Nghiệp Li-SOCl2 3.6V (ER14250 / ER14505 / ER26500 / ER34615)',
    shortName: 'Pin Li-SOCl2 3.6V (PLC/IoT)',
    icon: <Factory className="w-4 h-4 text-rose-500" />,
    description: 'Pin Lithium Thionyl Chloride 3.6V nuôi nhớ PLC CNC, đồng hồ nước/điện thông minh và trạm quan trắc',
    defaultChemistry: 'li-socl2',
    groupChemistries: ['li-socl2'],
    sizes: [
      { size: 'ER14250', label: 'ER14250 (1/2 AA)', sublabel: '3.6V · 1,200mAh · Nuôi nhớ CNC/PLC', voltage: '3.6V', commonUse: 'PLC Fanuc, Mitsubishi, Siemens', chemistries: ['li-socl2'] },
      { size: 'ER14505', label: 'ER14505 (AA PLC)', sublabel: '3.6V · 2,700mAh · Bền 10 năm', voltage: '3.6V', commonUse: 'Công tơ điện tử, Đồng hồ nước', chemistries: ['li-socl2'] },
      { size: 'ER26500', label: 'ER26500 (Size C)', sublabel: '3.6V · 9,000mAh · LoRaWAN / Phao biển', voltage: '3.6V', commonUse: 'Cảm biến IoT, Đồng hồ khí', chemistries: ['li-socl2'] },
      { size: 'ER34615', label: 'ER34615 (Size D)', sublabel: '3.6V · 19,000mAh · Bền 15 năm', voltage: '3.6V', commonUse: 'Trạm quan trắc, Hải đăng, GPS', chemistries: ['li-socl2'] }
    ]
  },
  {
    id: 'coin',
    name: '3. Pin Cúc Áo Smartkey 3V (14 Mã Chìa Khóa Xe & CMOS)',
    shortName: 'Cúc Áo Smartkey 3V',
    icon: <Layers className="w-4 h-4 text-sky-500" />,
    description: 'Trọn bộ 14 kích cỡ pin đồng xu Lithium 3V cho chìa khóa ô tô, xe máy, cảm biến TPMS',
    defaultChemistry: 'lithium-coin',
    groupChemistries: ['lithium-coin'],
    sizes: [
      { size: 'CR2032', label: 'CR2032', sublabel: 'Ø20 × 3.2 mm • 240mAh', voltage: '3.0V', commonUse: 'Smartkey Honda SH, PC CMOS' },
      { size: 'CR2025', label: 'CR2025', sublabel: 'Ø20 × 2.5 mm • 165mAh', voltage: '3.0V', commonUse: 'Mercedes, Audi, Mazda' },
      { size: 'CR2016', label: 'CR2016', sublabel: 'Ø20 × 1.6 mm • 90mAh', voltage: '3.0V', commonUse: 'Casio G-Shock, Remote ô tô' },
      { size: 'CR1632', label: 'CR1632', sublabel: 'Ø16 × 3.2 mm • 140mAh', voltage: '3.0V', commonUse: 'Toyota Camry, Lexus' },
      { size: 'CR2450', label: 'CR2450', sublabel: 'Ø24.5 × 5.0 mm • 620mAh', voltage: '3.0V', commonUse: 'Chìa BMW, Cảm biến TPMS' },
      { size: 'CR2430', label: 'CR2430', sublabel: 'Ø24.5 × 3.0 mm • 300mAh', voltage: '3.0V', commonUse: 'Volvo XC60/XC90, Đồng hồ lặn' },
      { size: 'CR1620', label: 'CR1620', sublabel: 'Ø16 × 2.0 mm', voltage: '3.0V', commonUse: 'Honda Civic, Mitsubishi' },
      { size: 'CR1616', label: 'CR1616', sublabel: 'Ø16 × 1.6 mm', voltage: '3.0V', commonUse: 'Honda Accord, Casio Baby-G' },
      { size: 'CR1625', label: 'CR1625', sublabel: 'Ø16 × 2.5 mm', voltage: '3.0V', commonUse: 'Chìa ô tô nhập khẩu' },
      { size: 'CR1220', label: 'CR1220', sublabel: 'Ø12.5 × 2.0 mm', voltage: '3.0V', commonUse: 'BIOS Laptop, Nhiệt kế' },
      { size: 'CR2012', label: 'CR2012', sublabel: 'Ø20 × 1.2 mm', voltage: '3.0V', commonUse: 'Thẻ OTP, Đồng hồ siêu mỏng' },
      { size: 'CR2354', label: 'CR2354', sublabel: 'Ø23 × 5.4 mm • 560mAh', voltage: '3.0V', commonUse: 'Cảm biến Garmin, Công nghiệp' },
      { size: 'CR2477', label: 'CR2477', sublabel: 'Ø24.5 × 7.7 mm • 1,000mAh', voltage: '3.0V', commonUse: 'Cảm biến Zigbee Aqara' },
      { size: 'CR2412', label: 'CR2412', sublabel: 'Ø24.5 × 1.2 mm', voltage: '3.0V', commonUse: 'Thẻ chìa khóa Lexus Smart Card' }
    ]
  },
  {
    id: 'accumulator',
    name: '4. Bình Ắc Quy Khô VRLA AGM (6V & 12V)',
    shortName: 'Ắc Quy Khô VRLA 6V/12V',
    icon: <Zap className="w-4 h-4 text-emerald-500" />,
    description: '17 mức dung lượng ắc quy khô VRLA AGM từ 4.5Ah đến 200Ah cho xe máy, xe điện, UPS và trạm BTS',
    defaultChemistry: 'lead-acid-vrla',
    groupChemistries: ['lead-acid-vrla'],
    sizes: [
      { size: '12V-5Ah', label: '12V-5Ah', sublabel: 'Xe máy phổ thông', voltage: '12.0V', commonUse: 'Wave, Vision, AirBlade' },
      { size: '12V-7Ah', label: '12V-7Ah', sublabel: 'Xe tay ga lớn', voltage: '12.0V', commonUse: 'Honda SH, Vespa' },
      { size: '12V-7.2Ah', label: '12V-7.2Ah', sublabel: 'Cửa cuốn & UPS', voltage: '12.0V', commonUse: 'UPS APC/Santak, Cửa cuốn' },
      { size: '12V-12Ah', label: '12V-12Ah', sublabel: 'Xe đạp điện', voltage: '12.0V', commonUse: 'Asama/Nijia, Loa kéo' },
      { size: '12V-14Ah', label: '12V-14Ah', sublabel: '6-DZM-14', voltage: '12.0V', commonUse: 'Xe đạp điện, Bình xịt' },
      { size: '12V-20Ah', label: '12V-20Ah', sublabel: '6-DZM-20', voltage: '12.0V', commonUse: 'Xe máy điện Xmen, Dibao' },
      { size: '12V-22Ah-Graphene', label: '12V-22Ah Graphene', sublabel: '1,300 chu kỳ', voltage: '12.0V', commonUse: 'VinFast, Pega, Yadea' },
      { size: '12V-30Ah', label: '12V-30Ah', sublabel: '360Wh', voltage: '12.0V', commonUse: 'Xe 3 bánh, Loa kéo' },
      { size: '12V-35Ah', label: '12V-35Ah', sublabel: '420Wh', voltage: '12.0V', commonUse: 'Xe lăn điện, Máy chà sàn' },
      { size: '12V-50Ah', label: '12V-50Ah', sublabel: '600Wh', voltage: '12.0V', commonUse: 'Kích điện, Điện mặt trời' },
      { size: '12V-70Ah-AGM', label: '12V-70Ah AGM', sublabel: 'DIN70 Start-Stop', voltage: '12.0V', commonUse: 'Ô tô Mazda, Mercedes' },
      { size: '12V-100Ah', label: '12V-100Ah', sublabel: '1.2kWh • Bền 10 năm', voltage: '12.0V', commonUse: 'Inverter, Tàu thuyền, UPS' },
      { size: '12V-150Ah', label: '12V-150Ah', sublabel: '1,800Wh', voltage: '12.0V', commonUse: 'UPS bệnh viện, Resort' },
      { size: '12V-200Ah', label: '12V-200Ah', sublabel: '2,400Wh • Viễn thông', voltage: '12.0V', commonUse: 'Trạm BTS, UPS 100kVA' },
      { size: '6V-4.5Ah', label: '6V-4.5Ah', sublabel: 'Đèn khẩn cấp', voltage: '6.0V', commonUse: 'Đèn Exit, Quạt sạc mini' },
      { size: '6V-10Ah', label: '6V-10Ah', sublabel: 'Xe điện trẻ em', voltage: '6.0V', commonUse: 'Ô tô trẻ em, Cân bàn' },
      { size: '6V-12Ah', label: '6V-12Ah', sublabel: '72Wh', voltage: '6.0V', commonUse: 'Xe trẻ em 2 động cơ' }
    ]
  },
  {
    id: 'blocks',
    name: '5. Pin Vuông 9V & Pin Cửa Cuốn 12V',
    shortName: 'Pin Vuông 9V & Cửa Cuốn 12V',
    icon: <Box className="w-4 h-4 text-sky-500" />,
    description: 'Pin vuông 9V và pin trụ 12V cho remote cửa cuốn',
    groupChemistries: ['alkaline', 'carbon-zinc', 'lithium-primary'],
    sizes: [
      { size: '9V', label: '9V (6LR61 / 6F22)', sublabel: 'Kiềm / Than kẽm / Lithium 10 năm', voltage: '9.0V', commonUse: 'Micro, Guitar, Báo khói', chemistries: ['alkaline', 'carbon-zinc', 'lithium-primary'] },
      { size: 'A23', label: 'A23 (23A / MN21)', sublabel: 'Ø10 × 28.5 mm', voltage: '12V', commonUse: 'Remote cửa cuốn Austdoor', chemistries: ['alkaline'] },
      { size: 'A27', label: 'A27 (27A / MN27)', sublabel: 'Ø8 × 28.2 mm', voltage: '12V', commonUse: 'Remote cổng tự động', chemistries: ['alkaline'] }
    ]
  },
  {
    id: 'button-watch',
    name: '6. Pin Đồng Hồ Oxit Bạc & Pin Nút 1.5V',
    shortName: 'Đồng Hồ Oxit Bạc & LR44',
    icon: <Watch className="w-4 h-4 text-indigo-500" />,
    description: 'Trọn bộ 7 mã pin Oxit Bạc 1.55V Thụy Sĩ và pin nút 1.5V',
    groupChemistries: ['silver-oxide', 'alkaline'],
    sizes: [
      { size: 'SR626SW', label: 'SR626SW (377)', sublabel: 'Oxit bạc 1.55V', voltage: '1.55V', commonUse: 'Đồng hồ Quartz 3 kim' },
      { size: 'SR621SW', label: 'SR621SW (364)', sublabel: 'Mỏng 2.1mm', voltage: '1.55V', commonUse: 'Đồng hồ nữ DW, Tissot' },
      { size: 'SR920SW', label: 'SR920SW (371)', sublabel: '6 kim Chronograph', voltage: '1.55V', commonUse: 'Tissot, Edifice' },
      { size: 'SR936SW', label: 'SR936SW (394)', sublabel: '80mAh ETA', voltage: '1.55V', commonUse: 'Tissot PRC200, Longines' },
      { size: 'SR1130SW', label: 'SR1130SW (389)', sublabel: '85mAh', voltage: '1.55V', commonUse: 'Swatch, Victorinox' },
      { size: 'SR726SW', label: 'SR726SW (397)', sublabel: 'Ø7.9 × 2.6 mm', voltage: '1.55V', commonUse: 'Citizen, Bulova, Fossil' },
      { size: 'SR521SW', label: 'SR521SW (379)', sublabel: 'Ø5.8 × 2.15 mm', voltage: '1.55V', commonUse: 'Đồng hồ lắc tay nữ' },
      { size: 'LR44', label: 'LR44 (AG13)', sublabel: 'Ø11.6 × 5.4 mm', voltage: '1.5V', commonUse: 'Thước kẹp, Máy tính' },
      { size: 'LR41', label: 'LR41 (AG3)', sublabel: 'Ø7.9 × 3.6 mm', voltage: '1.5V', commonUse: 'Nhiệt kế điện tử' },
      { size: 'LR1130', label: 'LR1130 (AG10)', sublabel: 'Ø11.6 × 3.1 mm', voltage: '1.5V', commonUse: 'Sách điện tử, Máy tính' }
    ]
  },
  {
    id: 'li-ion-rechargeable',
    name: '7. Pin Sạc Li-ion (18650 / 21700 / 26650 / USB-C)',
    shortName: 'Pin Sạc Li-ion (18650/21700...)',
    icon: <BatteryCharging className="w-4 h-4 text-sky-500" />,
    description: 'Cell Pin Sạc Li-ion 3.7V dòng xả cao (10A - 30A) và Pin Sạc Li-ion Type-C 1.5V/9V',
    defaultChemistry: 'li-ion',
    groupChemistries: ['li-ion'],
    sizes: [
      { size: '18650', label: '18650 Li-ion', sublabel: '3,500mAh & VTC6 30A', voltage: '3.7V', commonUse: 'Đèn pin, Quạt, Máy khoan', chemistries: ['li-ion'] },
      { size: '21700', label: '21700 Li-ion', sublabel: '5,000mAh • Xả 15A', voltage: '3.7V', commonUse: 'Đèn tác chiến, Sạc dự phòng', chemistries: ['li-ion'] },
      { size: '26650', label: '26650 Li-ion', sublabel: '5,500mAh • Xả 20A', voltage: '3.7V', commonUse: 'Đèn lặn biển sâu', chemistries: ['li-ion'] },
      { size: '14500', label: '14500 Li-ion', sublabel: '1,000mAh (Cỡ AA 3.7V)', voltage: '3.7V', commonUse: 'Tông đơ, Đèn mini', chemistries: ['li-ion'] },
      { size: '16340', label: '16340 (RCR123A)', sublabel: '850mAh có mạch PCB', voltage: '3.7V', commonUse: 'Olight Baton, Fenix', chemistries: ['li-ion'] },
      { size: '18350', label: '18350 Li-ion', sublabel: '1,200mAh • Xả 10A', voltage: '3.7V', commonUse: 'Đèn EDC ống ngắn', chemistries: ['li-ion'] },
      { size: 'AA', label: 'AA Li-ion Type-C', sublabel: '3,400mWh USB-C', voltage: '1.5V', commonUse: 'Khóa vân tay, Micro', chemistries: ['li-ion'] },
      { size: 'AAA', label: 'AAA Li-ion Type-C', sublabel: '1,200mWh USB-C', voltage: '1.5V', commonUse: 'Chuột, Huyết áp, Remote', chemistries: ['li-ion'] },
      { size: '9V', label: '9V Li-ion Type-C', sublabel: '650mAh USB-C', voltage: '9.0V', commonUse: 'Micro hội trường, Guitar', chemistries: ['li-ion'] }
    ]
  },
  {
    id: 'nimh-nicd-rechargeable',
    name: '8. Pin Sạc Ni-MH & Ni-Cd (1.2V Tái Sạc 2,500 Lần)',
    shortName: 'Pin Sạc Ni-MH & Ni-Cd',
    icon: <Cpu className="w-4 h-4 text-indigo-500" />,
    description: 'Pin Sạc Ni-MH (AA, AAA, C, D) bền 2,500 lần và Ni-Cd Sub-C xả 15C máy khoan',
    defaultChemistry: 'nimh',
    groupChemistries: ['nimh', 'nicd'],
    sizes: [
      { size: 'AA', label: 'AA Ni-MH', sublabel: '2,600mAh & 2,000mAh', voltage: '1.2V', commonUse: 'Đèn Flash, Micro, Đồ chơi', chemistries: ['nimh'] },
      { size: 'AAA', label: 'AAA Ni-MH', sublabel: '1,100mAh', voltage: '1.2V', commonUse: 'Điện thoại bàn, Máy cạo râu', chemistries: ['nimh'] },
      { size: 'C', label: 'Size C Ni-MH', sublabel: '5,000mAh (HR14)', voltage: '1.2V', commonUse: 'Đèn tuần tra, Đài radio', chemistries: ['nimh'] },
      { size: 'D', label: 'Size D Ni-MH', sublabel: '10,000mAh (HR20)', voltage: '1.2V', commonUse: 'Bếp gas âm, Bình nước nóng', chemistries: ['nimh'] },
      { size: 'Sub-C', label: 'Sub-C Ni-Cd', sublabel: '2,200mAh • Xả 15C', voltage: '1.2V', commonUse: 'Khối pin máy khoan Makita', chemistries: ['nicd'] }
    ]
  },
  {
    id: 'sodium',
    name: '9. Pin & Ắc Quy Natri-ion (Na-ion Chịu -40°C)',
    shortName: 'Pin & Ắc Quy Natri-ion',
    icon: <Shield className="w-4 h-4 text-teal-500" />,
    description: 'Natri-ion sạc siêu tốc 15 phút, xả kiệt 0V an toàn, hoạt động ở -40°C',
    defaultChemistry: 'na-ion',
    groupChemistries: ['na-ion'],
    sizes: [
      { size: 'Na-18650', label: 'Na-18650', sublabel: '1,600mAh • Sạc 15 phút', voltage: '3.1V', commonUse: 'Đèn xứ lạnh, Pack xe điện', chemistries: ['na-ion'] },
      { size: 'Na-32140', label: 'Na-32140', sublabel: '10,000mAh • Ốc M6', voltage: '3.1V', commonUse: 'Đóng bình xe điện, DIY', chemistries: ['na-ion'] },
      { size: 'Na-12V-25Ah', label: 'Na-12V-25Ah', sublabel: 'CCA 650A • -40°C', voltage: '12.0V', commonUse: 'Mô tô PKL, Máy phát', chemistries: ['na-ion'] },
      { size: 'Na-12V-50Ah', label: 'Na-12V-50Ah', sublabel: '600Wh • Nhẹ 5.5kg', voltage: '12.0V', commonUse: 'Thuyền hơi, Quan trắc', chemistries: ['na-ion'] },
      { size: 'Na-12V-100Ah', label: 'Na-12V-100Ah', sublabel: '1.2kWh • Xả 0V', voltage: '12.0V', commonUse: 'Xe sân golf, Inverter', chemistries: ['na-ion'] },
      { size: 'Na-24V-100Ah', label: 'Na-24V-100Ah', sublabel: '2.4kWh • Xe đông lạnh', voltage: '24.0V', commonUse: 'Xe tải đông lạnh 24V', chemistries: ['na-ion'] },
      { size: 'Na-12V-1000Ah', label: 'Na-12V-1000Ah', sublabel: '1kAh • Bền 40 năm', voltage: '12.0V', commonUse: 'Kho lạnh, Trạm phát sóng', chemistries: ['na-ion'] }
    ]
  },
  {
    id: 'lipo',
    name: '10. Pin LiPo Xả Siêu Cao 180C (1S - 6S)',
    shortName: 'Pin LiPo Xả Cao 180C',
    icon: <Flame className="w-4 h-4 text-rose-500" />,
    description: '19 mẫu pin Polymer xả khủng 180C và đầy đủ các dòng 1S từ 300mAh đến 10Ah',
    defaultChemistry: 'lipo',
    groupChemistries: ['lipo'],
    sizes: [
      { size: 'LiPo-1S', label: 'LiPo-1S (300mAh-10Ah)', sublabel: '15 mức dung lượng 180C', voltage: '3.7V / 3.8V', commonUse: 'FPV Tiny Whoop, Tàu RC' },
      { size: 'LiPo-2S', label: 'LiPo-2S (7.4V)', sublabel: '2,200mAh xả 60C', voltage: '7.4V', commonUse: 'Xe đua RC 1/10' },
      { size: 'LiPo-3S', label: 'LiPo-3S (11.1V)', sublabel: '2,200mAh xả 45C', voltage: '11.1V', commonUse: 'Cánh bằng SU-27, Cano' },
      { size: 'LiPo-4S', label: 'LiPo-4S (14.8V)', sublabel: '1,500mAh xả 120C', voltage: '14.8V', commonUse: 'Freestyle FPV 5-inch' },
      { size: 'LiPo-6S', label: 'LiPo-6S (22.2V)', sublabel: '1,300mAh xả 150C', voltage: '22.2V', commonUse: 'Drone đua MultiGP' }
    ]
  },
  {
    id: 'lifepo4',
    name: '11. Ắc Quy Lưu Điện LiFePO4 & Powerwall',
    shortName: 'LiFePO4 & Powerwall',
    icon: <Zap className="w-4 h-4 text-emerald-500" />,
    description: 'Powerwall 51.2V-200Ah, tủ Rack 48V, bình 24V và siêu ắc quy 12V-1000Ah',
    defaultChemistry: 'lifepo4',
    groupChemistries: ['lifepo4'],
    sizes: [
      { size: 'LiFePO4-48V-200Ah', label: 'Powerwall 51.2V-200Ah', sublabel: '10.24kWh • Smart BMS', voltage: '51.2V', commonUse: 'Điện mặt trời, Viễn thông' },
      { size: 'LiFePO4-12V-1000Ah', label: 'LiFePO4 12V-1000Ah', sublabel: '1kAh • Bền 40 năm', voltage: '12.0V', commonUse: 'Tàu đánh cá, Motorhome' },
      { size: 'LiFePO4-12V', label: 'LiFePO4 12.8V-100Ah', sublabel: '1.28kWh • 6,000 chu kỳ', voltage: '12.8V', commonUse: 'Thuyền câu, Loa kéo, UPS' },
      { size: 'LiFePO4-24V', label: 'LiFePO4 25.6V-100Ah', sublabel: '2.56kWh (Hệ 24V)', voltage: '25.6V', commonUse: 'Điều hòa 24V xe đầu kéo' },
      { size: 'LiFePO4-48V', label: 'Rack 51.2V-100Ah', sublabel: '5.12kWh • Chuẩn 3U', voltage: '51.2V', commonUse: 'Hybrid, Data Center' }
    ]
  },
  {
    id: 'solid-state',
    name: '12. Ắc Quy Thể Rắn Solid-State (Bền 40 Năm)',
    shortName: 'Pin Thể Rắn (ASSB)',
    icon: <Sparkles className="w-4 h-4 text-cyan-500" />,
    description: 'Ắc quy điện dịch gốm thể rắn ASSB 1kAh, siêu nhẹ chống cháy nổ',
    defaultChemistry: 'solid-state',
    groupChemistries: ['solid-state'],
    sizes: [
      { size: 'SolidState-12V-1000Ah', label: 'SolidState 12V-1000Ah', sublabel: '1kAh • 20,000 chu kỳ', voltage: '12.0V', commonUse: 'Biệt thự, Du thuyền' },
      { size: 'SolidState-12V', label: 'SolidState 12V-100Ah', sublabel: '1.2kWh • Siêu nhẹ 4.8kg', voltage: '12.0V', commonUse: 'Dã ngoại, Y tế lưu động' },
      { size: 'SolidState-24V', label: 'SolidState 24V-200Ah', sublabel: '4.8kWh • Hàng hải 16kg', voltage: '24.0V', commonUse: 'Du thuyền, Motorhome' },
      { size: 'SolidState-48V', label: 'SolidState 48V-200Ah', sublabel: '10.24kWh • Bền 35 năm', voltage: '51.2V', commonUse: 'Biệt thự, Phòng Server' },
      { size: 'SolidState-Cell', label: 'SolidState Cell 50Ah', sublabel: '500 Wh/kg • Gốm Oxide', voltage: '3.8V', commonUse: 'Drone, Robot AI' }
    ]
  },
  {
    id: 'solar',
    name: '13. Tấm Pin Năng Lượng Mặt Trời SolarPro',
    shortName: 'Pin Mặt Trời SolarPro',
    icon: <Sun className="w-4 h-4 text-amber-500" />,
    description: 'Tấm quang điện Monocrystalline hiệu suất 24.8% và tấm gập Type-C',
    defaultChemistry: 'solar',
    groupChemistries: ['solar'],
    sizes: [
      { size: 'Solar-60W', label: 'Solar-60W (Gấp gọn)', sublabel: 'Type-C PD 45W + USB', voltage: '18V', commonUse: 'Cắm trại, Sạc Laptop' },
      { size: 'Solar-100W', label: 'Solar-100W Mono', sublabel: 'Kháng nước IP68', voltage: '18.5V', commonUse: 'Nạp bình 12V, Tàu thuyền' },
      { size: 'Solar-200W', label: 'Solar-200W MPPT', sublabel: 'Kèm sạc MPPT', voltage: '19.8V', commonUse: 'Nạp trạm LiFePO4' },
      { size: 'Solar-450W', label: 'Solar-450W Bifacial', sublabel: '2 mặt kính 144 cells', voltage: '41.5V', commonUse: 'Áp mái hòa lưới' }
    ]
  },
  {
    id: 'eco-special',
    name: '14. Pin Sinh Thái Zn-Fe Gel & Pin Máy Trợ Thính',
    shortName: 'Zn-Fe Gel & Trợ Thính',
    icon: <CircleDot className="w-4 h-4 text-emerald-500" />,
    description: 'Pin điện dịch gel kẽm - sắt lưu kho 8 tháng và pin kẽm khí trợ thính',
    groupChemistries: ['zn-fe-gel', 'zinc-air'],
    sizes: [
      { size: 'AA', label: 'AA Zn-Fe Gel', sublabel: '400mAh • Lưu 8 tháng', voltage: '1.5V', commonUse: 'Đồng hồ, Đồ chơi', chemistries: ['zn-fe-gel'] },
      { size: 'AAA', label: 'AAA Zn-Fe Gel', sublabel: '360mAh • Lưu 8 tháng', voltage: '1.5V', commonUse: 'Remote, Đèn trang trí', chemistries: ['zn-fe-gel'] },
      { size: 'AAAA', label: 'AAAA Zn-Fe Gel', sublabel: '145mAh • Lưu 8 tháng', voltage: '1.5V', commonUse: 'Bút cảm ứng Stylus', chemistries: ['zn-fe-gel'] },
      { size: 'A10', label: 'A10 (Tem Vàng PR70)', sublabel: 'Ø5.8mm • Dùng 7 ngày', voltage: '1.45V', commonUse: 'Trợ thính siêu nhỏ CIC', chemistries: ['zinc-air'] },
      { size: 'A312', label: 'A312 (Tem Nâu PR41)', sublabel: 'Bền 14 ngày', voltage: '1.45V', commonUse: 'Trợ thính vành tai RIC', chemistries: ['zinc-air'] },
      { size: 'A13', label: 'A13 (Tem Cam PR48)', sublabel: '310mAh • Bền 20 ngày', voltage: '1.45V', commonUse: 'Trợ thính ITC/BTE', chemistries: ['zinc-air'] },
      { size: 'A675', label: 'A675 (Tem Xanh PR44)', sublabel: '650mAh công suất đại', voltage: '1.45V', commonUse: 'Ốc tai điện tử Cochlear', chemistries: ['zinc-air'] }
    ]
  },
  {
    id: 'specialty-vintage',
    name: '15. Pin Máy Ảnh Film, Đèn Chiến Thuật & Pin 3R12',
    shortName: 'Máy Ảnh Film & 3R12',
    icon: <Camera className="w-4 h-4 text-amber-500" />,
    description: 'Pin dẹp 3R12 4.5V và các mã pin máy ảnh film Canon/Nikon, đèn pin chiến thuật',
    groupChemistries: ['lithium-primary', 'alkaline'],
    sizes: [
      { size: '3R12', label: '3R12 Liên Xô', sublabel: '4.5V • 2 lá đồng', voltage: '4.5V', commonUse: 'Đèn vuông Liên Xô, Cổ điển' },
      { size: '4LR44', label: '4LR44 (PX28A)', sublabel: 'Trụ mini 6V', voltage: '6.0V', commonUse: 'Canon AE-1, Vòng cổ chó' },
      { size: '2CR5', label: '2CR5 (EL2CR5)', sublabel: 'Khối đôi 6V 1,500mAh', voltage: '6.0V', commonUse: 'Canon EOS, Nikon SLR' },
      { size: 'CRP2', label: 'CR-P2 (223A)', sublabel: 'Lithium 6V 1,500mAh', voltage: '6.0V', commonUse: 'Nikon film, Van cảm ứng' },
      { size: 'CR-V3', label: 'CR-V3 (3,300mAh)', sublabel: 'Thay 2 viên AA 3V', voltage: '3.0V', commonUse: 'Máy ảnh KTS, Trắc địa' },
      { size: 'CR123A', label: 'CR123A (1,600mAh)', sublabel: 'Chịu -40°C', voltage: '3.0V', commonUse: 'Đèn SureFire, Olympus' },
      { size: 'CR2', label: 'CR2 (850mAh)', sublabel: 'Hồi flash nhanh', voltage: '3.0V', commonUse: 'Instax Mini, Máy đo golf' }
    ]
  }
];

export function matchesSizeItem(product: BatteryProduct, item: SizeItemConfig, group: SizeGroup): boolean {
  if (product.size !== item.size) return false;
  const allowedChems = item.chemistries || group.groupChemistries;
  if (allowedChems && allowedChems.length > 0) {
    return allowedChems.includes(product.chemistry);
  }
  return true;
}

export function matchesSizeGroup(product: BatteryProduct, groupId: string): boolean {
  const group = SIZE_GROUPS.find((g) => g.id === groupId);
  if (!group) return true;
  return group.sizes.some((item) => matchesSizeItem(product, item, group));
}

interface SizeSelectorProps {
  selectedSize: BatterySize | 'all';
  onSelectSize: (size: BatterySize | 'all') => void;
  selectedChemistry?: string;
  onSelectChemistry?: (chem: string) => void;
  selectedGroupId?: string;
  onSelectGroupId?: (groupId: string) => void;
  onOpenAllCatalog?: () => void;
  onSelectGroupAndSize?: (groupId: string, size: BatterySize | 'all') => void;
  products: BatteryProduct[];
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  selectedSize,
  onSelectSize,
  selectedGroupId = 'all',
  onSelectGroupId,
  onOpenAllCatalog,
  onSelectGroupAndSize,
  products
}) => {
  const getItemCount = React.useCallback(
    (item: SizeItemConfig, group: SizeGroup) => {
      return products.filter((p) => matchesSizeItem(p, item, group)).length;
    },
    [products]
  );

  const handleGroupClick = (groupId: string) => {
    if (onSelectGroupAndSize) {
      onSelectGroupAndSize(groupId, 'all');
    } else {
      onSelectSize('all');
      onSelectGroupId?.(groupId);
    }
  };

  const handleSizeCardClick = (groupId: string, size: BatterySize) => {
    if (onSelectGroupAndSize) {
      onSelectGroupAndSize(groupId, size);
    } else {
      onSelectGroupId?.(groupId);
      onSelectSize(size);
    }
  };

  return (
    <section className="bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-xl text-white space-y-5">
      {/* Header Row matching dark Phân Loại Kích Cỡ & Chuẩn Quy Cách UI */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Box className="w-5 h-5 text-sky-400 shrink-0" />
            <h3 className="text-base sm:text-lg font-black text-white">
              Phân Loại Kích Cỡ &amp; Chuẩn Quy Cách
            </h3>
            <span className="text-sky-400 font-black text-sm">• HBattery</span>
            <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
              {SIZE_GROUPS.length} Nhóm Tiêu Chuẩn
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Chọn nhóm hoặc kích cỡ chính xác để hiển thị ngay danh mục pin và ắc quy phù hợp ở đầu trang.
          </p>
        </div>

        {onOpenAllCatalog && (
          <button
            type="button"
            onClick={onOpenAllCatalog}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-sky-500 hover:text-slate-950 text-sky-300 border border-slate-700 hover:border-sky-400 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Xem tất cả {products.length} sản phẩm →
          </button>
        )}
      </div>

      {/* Group Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        <button
          type="button"
          onClick={() => onOpenAllCatalog?.()}
          className="px-4 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-[0_0_20px_rgba(14,165,233,0.35)]"
        >
          <span>Tất cả {SIZE_GROUPS.length} nhóm</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950/20 text-slate-950 tabular-nums font-black">
            {products.length}
          </span>
        </button>

        {SIZE_GROUPS.map((group) => {
          const isGroupActive = selectedGroupId === group.id;
          const groupCount = products.filter((p) => matchesSizeGroup(p, group.id)).length;

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => handleGroupClick(group.id)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer border ${
                isGroupActive
                  ? 'bg-sky-500 text-slate-950 border-sky-400 font-black'
                  : 'bg-slate-800/80 hover:bg-slate-800 text-slate-200 border-slate-700/90 hover:border-sky-500/60'
              }`}
            >
              <span className="shrink-0">{group.icon}</span>
              <span>{group.shortName}</span>
              <span
                className={`px-2 py-0.5 rounded-lg text-[11px] tabular-nums font-extrabold ${
                  isGroupActive
                    ? 'bg-slate-950/20 text-slate-950'
                    : 'bg-slate-950/70 text-slate-300'
                }`}
              >
                {groupCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped Size Cards Grid */}
      <div className="space-y-4">
        {SIZE_GROUPS.map((group) => {
          const groupCount = products.filter((p) => matchesSizeGroup(p, group.id)).length;
          return (
            <div
              key={group.id}
              className="bg-slate-950/75 rounded-2xl p-4 sm:p-5 border border-slate-800/90 space-y-4"
            >
              {/* Group Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center shrink-0">
                    {group.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-white">
                      {group.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {group.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleGroupClick(group.id)}
                  className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-sky-500 hover:text-slate-950 text-sky-400 border border-slate-700 hover:border-sky-400 text-xs font-bold tabular-nums transition-colors cursor-pointer shrink-0"
                >
                  Xem cả nhóm ({groupCount} SP) →
                </button>
              </div>

              {/* Dark Size Sub-Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {group.sizes.map((item) => {
                  const count = getItemCount(item, group);
                  if (count === 0) return null;
                  const isActive = selectedGroupId === group.id && selectedSize === item.size;

                  return (
                    <button
                      key={`${group.id}-${item.size}`}
                      type="button"
                      onClick={() => handleSizeCardClick(group.id, item.size)}
                      className={`text-left rounded-2xl p-3.5 border transition-all flex flex-col justify-between cursor-pointer ${
                        isActive
                          ? 'bg-slate-800 border-sky-400 ring-1 ring-sky-400/50 shadow-md'
                          : 'bg-slate-900/90 hover:bg-slate-800/90 border-slate-800 hover:border-sky-400/80'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-black text-white tabular-nums leading-snug">
                            {item.label}
                          </span>
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/40 text-[11px] font-bold tabular-nums">
                            {item.voltage}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                          {item.sublabel}
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-400 truncate">
                          {item.commonUse}
                        </span>
                        <span className="text-sky-400 font-extrabold tabular-nums shrink-0">
                          {count} SP
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
