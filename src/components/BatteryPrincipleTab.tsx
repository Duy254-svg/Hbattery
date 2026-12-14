import React from 'react';
import {
  Atom,
  Zap,
  BatteryCharging,
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Sun,
  ShieldCheck,
  Sparkles,
  Flame,
  RefreshCw,
  ShoppingBag,
  Info,
  CheckCircle2,
  FlaskConical
} from 'lucide-react';
import { ChemistryType } from '../types/battery';

interface BatteryPrincipleTabProps {
  onSelectChemistryAndShop: (chemistry: string) => void;
  onBackToCatalog: () => void;
}

interface ChemistryPrincipleItem {
  id: string;
  chemistryKey: ChemistryType;
  name: string;
  shortName: string;
  category: 'primary' | 'rechargeable' | 'solar';
  voltage: string;
  anodeMaterial: string;
  cathodeMaterial: string;
  electrolyte: string;
  mobileIon: string;
  ionDirectionDischarge: 'anode-to-cathode' | 'cathode-to-anode' | 'photon';
  anodeReaction: string;
  anodeNote: string;
  cathodeReaction: string;
  cathodeNote: string;
  overallEquation: string;
  chargeSummary?: string;
  sideReactionWarning?: string;
  howItWorks: string[];
  realWorldTip: string;
  accentColor: string;
  badgeText: string;
}

/**
 * Renders balanced chemical formulas & equations cleanly with HTML subscripts/superscripts
 * using Plus Jakarta Sans typography (no broken monospace glyphs).
 */
const ChemText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  // Split strictly on whitespace so +, -, ^{...}, _{...} inside chemical formulas remain intact
  const tokens = text.trim().split(/\s+/);

  const renderToken = (token: string, idx: number) => {
    if (!token) return null;
    if (token === '->' || token === '\u2192') {
      return (
        <span key={idx} className="font-black text-sky-400">
          →
        </span>
      );
    }
    if (token === '<=>' || token === '\u21CC') {
      return (
        <span key={idx} className="font-black text-emerald-400">
          ⇌
        </span>
      );
    }
    if (token === '+') {
      return (
        <span key={idx} className="text-slate-400 font-bold">
          +
        </span>
      );
    }

    const parts: React.ReactNode[] = [];
    let keyPart = 0;

    // Match braced _{...} or ^{...}, or unbraced numeric subscript _2, or simple charge ^+, ^2-
    const regex = /(_\{[^}]+\}|\^\{[^}]+\}|_[0-9]+|\^[0-9]*[+-])/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(token)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={keyPart++}>{token.slice(lastIndex, match.index)}</span>);
      }
      const raw = match[0];
      const isSub = raw.startsWith('_');
      const inner = raw.slice(1).replace(/^\{|\}$/g, '');
      if (isSub) {
        parts.push(
          <sub key={keyPart++} className="text-[0.72em] font-bold leading-none align-baseline relative top-[0.22em]">
            {inner}
          </sub>
        );
      } else {
        parts.push(
          <sup key={keyPart++} className="text-[0.72em] font-bold leading-none align-baseline relative -top-[0.38em]">
            {inner}
          </sup>
        );
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < token.length) {
      parts.push(<span key={keyPart++}>{token.slice(lastIndex)}</span>);
    }

    return (
      <span key={idx} className="whitespace-nowrap">
        {parts}
      </span>
    );
  };

  return <span className={`inline-flex flex-wrap items-baseline gap-x-1.5 gap-y-1 leading-relaxed ${className}`}>{tokens.map(renderToken)}</span>;
};

export const BATTERY_PRINCIPLES: ChemistryPrincipleItem[] = [
  {
    id: 'alkaline',
    chemistryKey: 'alkaline',
    name: 'Pin Kiềm Alkaline (AA / AAA / 9V / C / D)',
    shortName: 'Kiềm Alkaline',
    category: 'primary',
    voltage: '1.5V',
    anodeMaterial: 'Bột Kẽm tinh khiết (Zn)',
    cathodeMaterial: 'Mangan Đioxit (MnO₂)',
    electrolyte: 'Dung dịch kiềm Kali Hydroxit (KOH)',
    mobileIon: 'OH⁻',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: 'Zn + 2OH^{-} -> ZnO + H_2O + 2e^{-}',
    anodeNote: 'Kẽm bị oxi hóa trong môi trường kiềm KOH, giải phóng 2 electron chạy ra mạch ngoài về cực dương.',
    cathodeReaction: '2MnO_2 + H_2O + 2e^{-} -> Mn_2O_3 + 2OH^{-}',
    cathodeNote: 'MnO₂ tại cực dương nhận 2 electron từ mạch ngoài và khử thành Mn₂O₃, đồng thời tái sinh ion OH⁻.',
    overallEquation: 'Zn + 2MnO_2 -> ZnO + Mn_2O_3',
    sideReactionWarning: '2H_2O + 2e^{-} -> H_2↑ + 2OH^{-}',
    howItWorks: [
      'Cực âm (Anode) là lõi bột kẽm trộn gel KOH có diện tích tiếp xúc cực lớn giúp phóng dòng mạnh và ổn định.',
      'Ion OH⁻ di chuyển qua màng ngăn xốp từ cực dương sang cực âm để khép kín mạch điện bên trong viên pin.',
      'Phản ứng chuyển hóa Zn thành ZnO là phản ứng một chiều (không đảo ngược hiệu quả), nên pin kiềm chỉ dùng 1 lần.'
    ],
    realWorldTip: 'Nếu cố cắm sạc pin Alkaline, nước trong dung dịch KOH bị điện phân sinh khí Hydro (H₂) gây tăng áp suất, phồng vỏ và rò rỉ kiềm ăn mòn bo mạch.',
    accentColor: 'sky',
    badgeText: 'Dùng 1 Lần (1 Chiều →)'
  },
  {
    id: 'carbon-zinc',
    chemistryKey: 'carbon-zinc',
    name: 'Pin Than Kẽm (Carbon-Zinc Heavy Duty)',
    shortName: 'Than Kẽm',
    category: 'primary',
    voltage: '1.5V',
    anodeMaterial: 'Vỏ Kẽm (Zn)',
    cathodeMaterial: 'Thanh Than chì + MnO₂',
    electrolyte: 'Amoni Clorua (NH₄Cl) & Kẽm Clorua (ZnCl₂)',
    mobileIon: 'NH₄⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Zn -> Zn^{2+} + 2e^{-}',
    anodeNote: 'Chính lớp vỏ kẽm đóng vai trò cực âm bị ăn mòn dần để nhường electron.',
    cathodeReaction: '2MnO_2 + 2NH_4^{+} + 2e^{-} -> Mn_2O_3 + 2NH_3 + H_2O',
    cathodeNote: 'Thanh carbon ở tâm thu electron truyền cho hỗn hợp MnO₂ và ion NH₄⁺ tạo ra khí amoniac (bị ZnCl₂ hấp thụ).',
    overallEquation: 'Zn + 2MnO_2 + 2NH_4Cl -> Zn(NH_3)_2Cl_2 + Mn_2O_3 + H_2O',
    sideReactionWarning: '2NH_4^{+} + 2e^{-} -> 2NH_3↑ + H_2↑',
    howItWorks: [
      'Là cấu trúc pin Leclanché cổ điển: lõi than chì đặt giữa, bao quanh bởi bột MnO₂ và chất điện phân ẩm NH₄Cl.',
      'Vì vỏ kẽm bị tiêu hao trực tiếp trong phản ứng, khi pin cạn kiệt vỏ kẽm mỏng đi rất dễ rỉ nước nếu để quên trong thiết bị.'
    ],
    realWorldTip: 'Chỉ nên dùng pin Than Kẽm cho thiết bị dòng nhỏ như đồng hồ treo tường hoặc remote TV cơ bản; không lắp vào khóa cửa vân tay.',
    accentColor: 'slate',
    badgeText: 'Dùng 1 Lần (1 Chiều →)'
  },
  {
    id: 'lithium-coin',
    chemistryKey: 'lithium-coin',
    name: 'Pin Cúc Áo & Lithium 1 Lần (CR2032 / Li-MnO₂ / Li-FeS₂)',
    shortName: 'Lithium 1 Lần',
    category: 'primary',
    voltage: '3.0V / 1.5V',
    anodeMaterial: 'Kim loại Liti tinh khiết (Li)',
    cathodeMaterial: 'Mangan Đioxit nhiệt luyện (MnO₂)',
    electrolyte: 'Muối Liti trong dung môi hữu cơ khan (không nước)',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Li -> Li^{+} + e^{-}',
    anodeNote: 'Nguyên tử Liti có thế điện cực âm sâu nhất (-3.04V), dễ dàng nhường electron tạo dòng điện áp cao 3.0V.',
    cathodeReaction: 'MnO_2 + Li^{+} + e^{-} -> LiMnO_2',
    cathodeNote: 'Ion Li⁺ chạy qua dung môi hữu cơ để xen kẽ vào mạng tinh thể MnO₂ tại cực dương.',
    overallEquation: 'Li + MnO_2 -> LiMnO_2',
    sideReactionWarning: '2Li + 2H_2O -> 2LiOH + H_2↑',
    howItWorks: [
      'Thế điện hóa cao của kim loại Liti cho phép 1 viên pin cúc áo siêu mỏng đạt ngay 3.0V (gấp đôi pin kiềm 1.5V).',
      'Dung môi hữu cơ hoàn toàn không chứa nước giúp pin không bị đóng băng ở -40°C và tự xả cực thấp, lưu kho 10–20 năm.'
    ],
    realWorldTip: 'Các dòng FR6 (AA), FR03 (AAA) và FR20 (Size D) Lithium 1.5V dùng phản ứng 4Li + FeS₂ → 2Li₂S + Fe để đạt chuẩn 1.5V nhưng vẫn nhẹ hơn 50%, chịu -40°C và lưu kho 20 năm.',
    accentColor: 'sky',
    badgeText: 'Dùng 1 Lần (1 Chiều →)'
  },
  {
    id: 'li-socl2',
    chemistryKey: 'li-socl2',
    name: 'Pin Công Nghiệp Li-SOCl₂ 3.6V (ER14250 / ER14505 / ER26500 / ER34615)',
    shortName: 'Li-SOCl₂ (3.6V)',
    category: 'primary',
    voltage: '3.6V',
    anodeMaterial: 'Kim loại Liti tinh khiết (Li)',
    cathodeMaterial: 'Thionyl Clorua lỏng (SOCl₂) trên Carbon xốp',
    electrolyte: 'Muối LiAlCl₄ hòa tan trực tiếp trong SOCl₂ (Cathode lỏng)',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: '4Li -> 4Li^{+} + 4e^{-}',
    anodeNote: 'Liti cực âm bị oxi hóa mạnh tạo thế điện cực cao 3.6V ổn định gần như phẳng tuyệt đối suốt 10–15 năm.',
    cathodeReaction: '2SOCl_2 + 4e^{-} -> 4Cl^{-} + S + SO_2',
    cathodeNote: 'Dung môi SOCl₂ vừa làm chất điện phân vừa đóng vai trò chất oxi hóa nhận 4 electron trên bề mặt carbon xốp.',
    overallEquation: '4Li + 2SOCl_2 -> 4LiCl + S + SO_2',
    sideReactionWarning: 'SOCl_2 + H_2O -> SO_2↑ + 2HCl↑',
    howItWorks: [
      'Một lớp màng thụ động siêu mỏng LiCl tự hình thành trên bề mặt Liti khi chưa xả, giữ tỷ lệ tự xả dưới 1%/năm.',
      'Điện áp định mức 3.6V giữ phẳng suốt 90% dung lượng và chịu dải nhiệt -55°C đến +85°C cho PLC CNC Fanuc, công tơ điện và trạm IoT.'
    ],
    realWorldTip: 'Pin Li-SOCl₂ (ER14250 1/2AA, ER14505 AA, ER26500 C, ER34615 D 19,000mAh) có áp 3.6V dùng 1 lần — tuyệt đối không sạc và không lắp vào thiết bị 1.5V.',
    accentColor: 'rose',
    badgeText: 'Công Nghiệp 3.6V (1 Chiều →)'
  },
  {
    id: 'silver-oxide',
    chemistryKey: 'silver-oxide',
    name: 'Pin Đồng Hồ Oxit Bạc (Silver Oxide · SR626SW)',
    shortName: 'Oxit Bạc',
    category: 'primary',
    voltage: '1.55V',
    anodeMaterial: 'Bột Kẽm vi mô (Zn)',
    cathodeMaterial: 'Bạc Oxit (Ag₂O)',
    electrolyte: 'Kiềm KOH hoặc NaOH nồng độ ổn định',
    mobileIon: 'OH⁻',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: 'Zn + 2OH^{-} -> ZnO + H_2O + 2e^{-}',
    anodeNote: 'Kẽm phản ứng êm ái với ion OH⁻ giải phóng 2 electron đều đặn.',
    cathodeReaction: 'Ag_2O + H_2O + 2e^{-} -> 2Ag + 2OH^{-}',
    cathodeNote: 'Oxit bạc bị khử thành Bạc kim loại (Ag) dẫn điện cực tốt, khiến nội trở pin không tăng khi gần hết.',
    overallEquation: 'Zn + Ag_2O -> ZnO + 2Ag',
    sideReactionWarning: '2H_2O + 2e^{-} -> H_2↑ + 2OH^{-}',
    howItWorks: [
      'Khi phản ứng xảy ra, Ag₂O biến thành Bạc kim loại có độ dẫn điện cao hơn hẳn chất ban đầu, giữ đường cong điện áp 1.55V phẳng tuyệt đối đến tận phút cuối.',
      'Nhờ điện áp không tụt dần như pin kiềm, kim giây đồng hồ Thụy Sĩ chạy chuẩn xác tới khi dừng hẳn mà không chạy chậm dần.'
    ],
    realWorldTip: 'Đồng hồ đeo tay đắt tiền luôn yêu cầu đúng mã SR (Silver Oxide) thay vì LR (Kiềm) để bảo vệ cuộn dây thạch anh.',
    accentColor: 'indigo',
    badgeText: 'Dùng 1 Lần (1 Chiều →)'
  },
  {
    id: 'zinc-air',
    chemistryKey: 'zinc-air',
    name: 'Pin Kẽm-Khí Trợ Thính (Zinc-Air · A10 / A312 / A13 / A675)',
    shortName: 'Kẽm-Khí (Zinc-Air)',
    category: 'primary',
    voltage: '1.45V',
    anodeMaterial: 'Gel Kẽm (Zn)',
    cathodeMaterial: 'Oxy khí quyển (O₂) qua màng xúc tác Carbon',
    electrolyte: 'Kiềm KOH',
    mobileIon: 'OH⁻',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: '2Zn + 4OH^{-} -> 2ZnO + 2H_2O + 4e^{-}',
    anodeNote: 'Kẽm bị oxi hóa mạnh mẽ, cung cấp mật độ năng lượng cao gấp 3–4 lần pin thường cùng kích thước.',
    cathodeReaction: 'O_2 + 2H_2O + 4e^{-} -> 4OH^{-}',
    cathodeNote: 'Oxy đi qua các lỗ thông khí siêu nhỏ trên vỏ pin gặp chất xúc tác tạo ra ion OH⁻.',
    overallEquation: '2Zn + O_2 -> 2ZnO',
    sideReactionWarning: '2H_2O + 2e^{-} -> H_2↑ + 2OH^{-}',
    howItWorks: [
      'Thay vì nhồi chất oxi hóa nặng nề vào trong vỏ pin, pin lấy thẳng Oxy miễn phí ngoài không khí làm cực dương nên chứa được rất nhiều Kẽm.',
      'Trước khi dùng, tem niêm phong bịt kín lỗ khí giữ pin "ngủ đông" tới 4 năm.'
    ],
    realWorldTip: 'Sau khi bóc tem dán (Pull Tab), hãy chờ 30–60 giây cho khí Oxy tràn vào kích hoạt hoàn toàn điện áp 1.45V trước khi lắp vào máy trợ thính.',
    accentColor: 'amber',
    badgeText: 'Dùng 1 Lần (1 Chiều →)'
  },
  {
    id: 'zn-fe-gel',
    chemistryKey: 'zn-fe-gel',
    name: 'Pin Sinh Thái Kẽm-Sắt Gel (Zn-Fe Gel · Lưu Kho 8 Tháng)',
    shortName: 'Zn-Fe Gel Sinh Thái',
    category: 'primary',
    voltage: '1.5V',
    anodeMaterial: 'Kẽm tinh khiết (Zn)',
    cathodeMaterial: 'Sắt Oxy-Hydroxit (FeO(OH))',
    electrolyte: 'Gel kiềm cô đặc sinh học (không chảy lỏng)',
    mobileIon: 'OH⁻',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: 'Zn + 2OH^{-} -> Zn(OH)_2 + 2e^{-}',
    anodeNote: 'Kẽm phản ứng trong lớp gel dẻo thân thiện môi trường, không dùng thủy ngân hay chì.',
    cathodeReaction: '2FeO(OH) + 2H_2O + 2e^{-} -> 2Fe(OH)_2 + 2OH^{-}',
    cathodeNote: 'Hợp chất Sắt (III) nhận electron khử về Sắt (II) an toàn, sản phẩm sau dùng không gây độc hại đất.',
    overallEquation: 'Zn + 2FeO(OH) + 2H_2O -> Zn(OH)_2 + 2Fe(OH)_2',
    sideReactionWarning: '2H_2O + 2e^{-} -> H_2↑ + 2OH^{-}',
    howItWorks: [
      'Sử dụng cặp điện cực Kẽm - Sắt phổ biến và không độc hại trong tự nhiên kết hợp điện phân dạng Gel dẻo.',
      'Cấu trúc Gel khóa chặt chất lỏng ngăn rò rỉ ra ngoài suốt vòng đời 8 tháng sử dụng cho các thiết bị gia dụng nhẹ.'
    ],
    realWorldTip: 'Thích hợp cho đồng hồ treo tường, đèn trang trí hoặc bút cảm ứng AAAA khi cần giải pháp kinh tế và an toàn sinh thái.',
    accentColor: 'emerald',
    badgeText: 'Dùng 1 Lần (Sinh Thái →)'
  },
  {
    id: 'li-ion',
    chemistryKey: 'li-ion',
    name: 'Pin Sạc Li-ion (18650 / 21700 / 26650 / USB-C)',
    shortName: 'Li-ion Sạc',
    category: 'rechargeable',
    voltage: '3.7V (Đầy 4.2V)',
    anodeMaterial: 'Than chì cấu trúc lớp (Graphite C₆)',
    cathodeMaterial: 'Oxit kim loại Liti (LiMO₂: NMC / LCO)',
    electrolyte: 'Muối LiPF₆ trong dung môi cacbonat hữu cơ',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Li_{x}C_6 <=> C_6 + xLi^{+} + xe^{-}',
    anodeNote: 'Khi xả, ion Li⁺ thoát khỏi các lớp than chì và giải phóng electron chạy ra thiết bị; khi sạc, Li⁺ quay trở lại khe than chì.',
    cathodeReaction: 'Li_{1-x}MO_2 + xLi^{+} + xe^{-} <=> LiMO_2',
    cathodeNote: 'Ion Li⁺ đi qua chất điện phân để chèn vào mạng tinh thể oxit kim loại (cơ chế "ghế bập bênh" xen kẽ thuận nghịch).',
    overallEquation: 'Li_{x}C_6 + Li_{1-x}MO_2 <=> C_6 + LiMO_2',
    chargeSummary: 'Sạc: Đặt điện áp 4.2V đẩy ion Li⁺ quay ngược từ cực dương (+) về xen kẽ lại vào than chì cực âm (-).',
    howItWorks: [
      'Pin Li-ion hoạt động theo nguyên lý "ghế bập bênh" (Rocking-chair): không phá hủy cấu trúc điện cực mà chỉ đưa ion Li⁺ qua lại giữa 2 lớp vật liệu.',
      'Nhờ không phản ứng phá hủy pha rắn, pin Li-ion nạp xả được 1,000–1,500 lần với mật độ năng lượng rất cao.'
    ],
    realWorldTip: 'Các viên AA/AAA/9V Li-ion USB-C có thêm mạch Buck-Converter bên trong để hạ điện áp cell 3.7V xuống ổn định 1.5V hoặc tăng lên 9V.',
    accentColor: 'sky',
    badgeText: 'Sạc Lại (Thuận Nghịch ⇌)'
  },
  {
    id: 'lifepo4',
    chemistryKey: 'lifepo4',
    name: 'Pin & Powerwall LiFePO4 (LFP · 12.8V / 51.2V / 1kAh)',
    shortName: 'LiFePO4 (LFP)',
    category: 'rechargeable',
    voltage: '3.2V/Cell · 12.8V–51.2V',
    anodeMaterial: 'Than chì (C₆)',
    cathodeMaterial: 'Liti Sắt Photphat tinh thể Olivine (LiFePO₄)',
    electrolyte: 'Muối LiPF₆ + Phụ gia ổn định nhiệt',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'LiC_6 <=> C_6 + Li^{+} + e^{-}',
    anodeNote: 'Cực âm nhả ion Li⁺ và electron khi xả, thu lại nguyên vẹn khi nạp điện từ Solar hoặc lưới.',
    cathodeReaction: 'FePO_4 + Li^{+} + e^{-} <=> LiFePO_4',
    cathodeNote: 'Cực dương LiFePO₄ chuyển đổi giữa pha FePO₄ và LiFePO₄ với liên kết cộng hóa trị P–O cực bền.',
    overallEquation: 'LiC_6 + FePO_4 <=> C_6 + LiFePO_4',
    chargeSummary: 'Sạc: Ion Li⁺ tách khỏi cấu trúc FePO₄ cực bền để quay về cực âm mà không giải phóng khí Oxy ngay cả khi quá nhiệt.',
    howItWorks: [
      'Cấu trúc tinh thể Olivine và liên kết P–O bền vững giữ chặt nguyên tử Oxy, loại bỏ hiện tượng thoát nhiệt cháy nổ.',
      'Độ ổn định cấu trúc cực cao giúp Powerwall 51.2V và bình 12V-1000Ah đạt tới 6,000–12,000 chu kỳ nạp xả.'
    ],
    realWorldTip: 'Mỗi bình LiFePO4 12.8V thực chất gồm 4 cell 3.2V mắc nối tiếp; bình 51.2V gồm 16 cell mắc nối tiếp quản lý qua mạch Smart BMS.',
    accentColor: 'emerald',
    badgeText: 'Sạc Lại 6,000+ Lần (⇌)'
  },
  {
    id: 'lipo',
    chemistryKey: 'lipo',
    name: 'Pin LiPo Xả Siêu Cao 180C (1S – 6S Drone FPV & RC)',
    shortName: 'LiPo 180C',
    category: 'rechargeable',
    voltage: '3.7V / Cell (4.2V Đầy)',
    anodeMaterial: 'Than chì tẩm phụ gia dẫn điện cao',
    cathodeMaterial: 'Liti Coban Oxit (LiCoO₂)',
    electrolyte: 'Màng Polymer Gel dẻo (PVDF/PEO) chứa muối Liti',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Li_{x}C_6 <=> C_6 + xLi^{+} + xe^{-}',
    anodeNote: 'Điện cực dạng lá mỏng xếp chồng song song giảm nội trở xuống dưới 2 mΩ.',
    cathodeReaction: 'Li_{1-x}CoO_2 + xLi^{+} + xe^{-} <=> LiCoO_2',
    cathodeNote: 'Màng Polymer Gel cho phép ion Li⁺ khuếch tán cực nhanh, đáp ứng dòng xả tức thời 100C–180C.',
    overallEquation: 'Li_{x}C_6 + Li_{1-x}CoO_2 <=> C_6 + LiCoO_2',
    chargeSummary: 'Sạc cân bằng (Balance Charge): Nạp đồng đều từng cell 1S–6S về ngưỡng chuẩn 4.20V/cell.',
    howItWorks: [
      'Thay vì vỏ thép hình trụ nặng nề, LiPo dùng túi nhôm mỏng và chất điện phân Polymer dạng gel dẻo xếp nhiều lớp.',
      'Diện tích bản cực lớn giúp dòng điện phóng ra hàng trăm Ampe tức thời cho Drone FPV bứt tốc mà không sụt áp.'
    ],
    realWorldTip: 'Không xả kiệt pin LiPo dưới 3.3V/cell để tránh làm sập cấu trúc polymer gây phồng túi pin.',
    accentColor: 'rose',
    badgeText: 'Sạc Lại Xả Cao (⇌)'
  },
  {
    id: 'na-ion',
    chemistryKey: 'na-ion',
    name: 'Pin & Ắc Quy Natri-ion (Na-ion 18650 / 12V-24V Chịu -40°C)',
    shortName: 'Natri-ion (Na-ion)',
    category: 'rechargeable',
    voltage: '3.1V/Cell · 12V–24V',
    anodeMaterial: 'Carbon cứng lỗ xốp rộng (Hard Carbon)',
    cathodeMaterial: 'Trắng Phổ (Prussian White) / Oxit Natri',
    electrolyte: 'Muối Natri (NaPF₆ / NaClO₄)',
    mobileIon: 'Na⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Na_{x}C_{hard} <=> C_{hard} + xNa^{+} + xe^{-}',
    anodeNote: 'Ion Na⁺ có kích thước lớn hơn Li⁺ nên dùng Carbon cứng có khe hở rộng giúp ion ra vào siêu tốc trong 15 phút.',
    cathodeReaction: 'Na_{1-x}MO_2 + xNa^{+} + xe^{-} <=> NaMO_2',
    cathodeNote: 'Ion Na⁺ chèn thuận nghịch vào khung tinh thể cực dương có kênh dẫn rộng, ít bị đóng băng động học ở -40°C.',
    overallEquation: 'Na_{x}C_{hard} + Na_{1-x}MO_2 <=> C_{hard} + NaMO_2',
    chargeSummary: 'Sạc siêu nhanh 15 phút đạt 80% và cho phép xả cạn 0V khi vận chuyển mà không hỏng cực đồng.',
    howItWorks: [
      'Thay thế hoàn toàn Liti đắt đỏ bằng nguyên tố Natri dồi dào từ muối biển; cả hai cực đều dùng lá Nhôm nên không bị hòa tan đồng khi xả về 0V.',
      'Năng lượng hoạt hóa di chuyển ion Na⁺ trong điện phân thấp giúp bình Na-ion đề nổ mượt mà ở -40°C.'
    ],
    realWorldTip: 'Lý tưởng cho kho lạnh, vùng núi cao băng giá hoặc hệ thống lưu trữ cần sạc nhanh và chống cháy nổ tuyệt đối.',
    accentColor: 'teal',
    badgeText: 'Sạc Siêu Tốc 10,000 Lần (⇌)'
  },
  {
    id: 'nimh',
    chemistryKey: 'nimh',
    name: 'Pin Sạc Ni-MH & Ni-Cd (1.2V AA / AAA / C / D / Sub-C)',
    shortName: 'Ni-MH & Ni-Cd',
    category: 'rechargeable',
    voltage: '1.2V',
    anodeMaterial: 'Hợp kim hấp thụ Hydro (MH) hoặc Cadimi (Cd)',
    cathodeMaterial: 'Niken Oxy-Hydroxit (NiO(OH))',
    electrolyte: 'Dung dịch kiềm KOH đặc',
    mobileIon: 'OH⁻',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: 'MH + OH^{-} <=> M + H_2O + e^{-}',
    anodeNote: 'Nguyên tử Hydro lưu trữ trong mạng hợp kim M kết hợp ion OH⁻ tạo nước và giải phóng electron (bản Ni-Cd dùng Cd).',
    cathodeReaction: 'NiO(OH) + H_2O + e^{-} <=> Ni(OH)_2 + OH^{-}',
    cathodeNote: 'Niken (III) nhận electron từ mạch ngoài bị khử xuống Niken (II) hydroxit trong suốt chu kỳ xả.',
    overallEquation: 'MH + NiO(OH) <=> M + Ni(OH)_2',
    chargeSummary: 'Sạc: Dòng điện đẩy ion H⁺ trở lại hợp kim cực âm và tái oxi hóa Ni(OH)₂ về NiO(OH) tới 2,500 lần.',
    howItWorks: [
      'Khác với pin kiềm dùng 1 lần, sản phẩm của Ni-MH bám chặt ngay trên bề mặt điện cực ở pha rắn nên đảo chiều phản ứng hoàn hảo hàng nghìn lần.',
      'Dòng pin Ni-Cd Sub-C dùng phản ứng Cd + 2NiO(OH) + 2H₂O ⇌ Cd(OH)₂ + 2Ni(OH)₂ có nội trở rất thấp để kéo máy khoan.'
    ],
    realWorldTip: 'Dòng Ni-MH LSD thế hệ mới của HBattery giữ tới 85% điện lượng sau 1 năm không sử dụng và thay thế trực tiếp pin AA/AAA 1.5V.',
    accentColor: 'indigo',
    badgeText: 'Tái Sạc 2,500 Lần (⇌)'
  },
  {
    id: 'lead-acid-vrla',
    chemistryKey: 'lead-acid-vrla',
    name: 'Ắc Quy Khô Chì-Axit VRLA AGM (Xe Máy, Xe Điện, UPS)',
    shortName: 'Ắc Quy VRLA AGM',
    category: 'rechargeable',
    voltage: '6V / 12V',
    anodeMaterial: 'Chì xốp kim loại (Pb)',
    cathodeMaterial: 'Chì Đioxit (PbO₂)',
    electrolyte: 'Axit Sunfuric (H₂SO₄) thấm hút trong sợi thủy tinh AGM',
    mobileIon: 'SO₄²⁻ / H⁺',
    ionDirectionDischarge: 'cathode-to-anode',
    anodeReaction: 'Pb + SO_4^{2-} <=> PbSO_4 + 2e^{-}',
    anodeNote: 'Chì kim loại phản ứng với gốc sunfat tạo lớp kết tủa PbSO₄ mỏng trên bản cực và nhường 2 electron.',
    cathodeReaction: 'PbO_2 + 4H^{+} + SO_4^{2-} + 2e^{-} <=> PbSO_4 + 2H_2O',
    cathodeNote: 'Chì Đioxit cũng chuyển hóa thành PbSO₄ kèm nước khi nhận electron từ cực âm qua tải.',
    overallEquation: 'Pb + PbO_2 + 2H_2SO_4 <=> 2PbSO_4 + 2H_2O',
    chargeSummary: 'Sạc (13.8V–14.8V): Phân tách lớp PbSO₄ ở cả 2 bản cực trở lại thành Pb, PbO₂ nguyên chất và tái tạo H₂SO₄.',
    howItWorks: [
      'Mỗi ngăn đơn tạo ra đúng 2.0V; bình 12V gồm 6 ngăn nối tiếp bên trong vỏ ABS kín khí.',
      'Màng sợi thủy tinh AGM ngậm toàn bộ axit H₂SO₄ và van tái hợp khí VRLA giữ cho bình không bao giờ rò rỉ kể cả đặt nghiêng.'
    ],
    realWorldTip: 'Không để bình ắc quy chì cạn điện lâu ngày vì tinh thể PbSO₄ sẽ đóng cứng (Sunfat hóa) khiến bình khó nạp lại dung lượng ban đầu.',
    accentColor: 'slate',
    badgeText: 'Sạc Lại 500–1,200 Lần (⇌)'
  },
  {
    id: 'solid-state',
    chemistryKey: 'solid-state',
    name: 'Pin & Ắc Quy Thể Rắn (All-Solid-State ASSB · 1kAh)',
    shortName: 'Pin Thể Rắn (ASSB)',
    category: 'rechargeable',
    voltage: '3.8V/Cell · 12V–51.2V',
    anodeMaterial: 'Kim loại Liti nguyên chất / Composite Si-C',
    cathodeMaterial: 'NMC Nickel Cao (LiNi₀.₈Mn₀.₁Co₀.₁O₂)',
    electrolyte: 'Gốm Oxide / Sulfide rắn hoàn toàn (LLZO / Li₆PS₅Cl)',
    mobileIon: 'Li⁺',
    ionDirectionDischarge: 'anode-to-cathode',
    anodeReaction: 'Li_{(rắn)} <=> Li^{+} + e^{-}',
    anodeNote: 'Dùng thẳng kim loại Liti làm cực âm giúp mật độ năng lượng vọt lên 500 Wh/kg.',
    cathodeReaction: 'Li_{1-x}NMC + xLi^{+} + xe^{-} <=> LiNMC',
    cathodeNote: 'Ion Li⁺ xuyên trực tiếp qua mạng tinh thể gốm rắn để vào cực dương, không có bất kỳ chất lỏng dễ cháy nào.',
    overallEquation: 'xLi + Li_{1-x}NMC <=> LiNMC (Qua gốm dẫn Li^{+})',
    chargeSummary: 'Sạc siêu tốc 10 phút đạt 80%: Chất điện phân gốm rắn ngăn hoàn toàn sợi gai Lithium (dendrite) đâm thủng màng ngăn.',
    howItWorks: [
      'Loại bỏ 100% dung môi lỏng hữu cơ dễ bay hơi; thay bằng tấm gốm rắn dẫn ion Li⁺ chịu được nhiệt độ từ -50°C đến 120°C.',
      'Ngay cả khi bị va đập mạnh hay đâm thủng vật lý, pin thể rắn không xảy ra đoản mạch sinh lửa và bền tới 20,000 chu kỳ (40 năm).'
    ],
    realWorldTip: 'Là đỉnh cao công nghệ lưu trữ cho biệt thự, du thuyền, xe điện thế hệ mới và trạm năng lượng sạch quy mô 1kAh.',
    accentColor: 'cyan',
    badgeText: 'Đỉnh Cao 40 Năm (⇌)'
  },
  {
    id: 'solar',
    chemistryKey: 'solar',
    name: 'Tấm Pin Năng Lượng Mặt Trời SolarPro (Quang Điện Mono Si)',
    shortName: 'Quang Điện Solar',
    category: 'solar',
    voltage: '18V – 41.5V',
    anodeMaterial: 'Lớp bán dẫn Silic loại N (Dư Electron, pha Photpho)',
    cathodeMaterial: 'Lớp bán dẫn Silic loại P (Dư Lỗ trống, pha Bo)',
    electrolyte: 'Tiếp giáp bán dẫn P–N (Hiệu ứng quang điện vật lý)',
    mobileIon: 'e⁻ / h⁺',
    ionDirectionDischarge: 'photon',
    anodeReaction: 'Si + hν (Ánh sáng) -> e^{-} + h^{+}',
    anodeNote: 'Photon ánh sáng mặt trời có năng lượng ≥ 1.12 eV đánh bật electron hóa trị khỏi mạng tinh thể Silic.',
    cathodeReaction: 'Điện trường P–N tách e^{-} sang lớp N và h^{+} sang lớp P',
    cathodeNote: 'Điện trường nội tại ở vùng tiếp giáp P–N đẩy electron chạy ra thanh cái bạc (busbar) tạo dòng điện 1 chiều (DC).',
    overallEquation: 'Ánh sáng (hν) + Tinh thể Silic (P–N) -> Dòng điện DC (Không tiêu hao hóa chất)',
    howItWorks: [
      'Khác hoàn toàn với pin hóa học, tấm pin Solar KHÔNG có phản ứng tiêu hao hóa chất mà chuyển đổi trực tiếp quang năng thành điện năng.',
      'Tế bào đơn tinh thể Monocrystalline + lớp phủ ETFE giúp đạt hiệu suất chuyển đổi 24.8% ngay cả khi trời râm nhẹ.'
    ],
    realWorldTip: 'Kết hợp tấm SolarPro với bộ điều khiển sạc MPPT để nạp tối ưu cho ắc quy LiFePO4, Na-ion hoặc VRLA đạt tuổi thọ trên 25 năm.',
    accentColor: 'amber',
    badgeText: 'Quang Điện Vật Lý (☀️)'
  }
];

export const BatteryPrincipleTab: React.FC<BatteryPrincipleTabProps> = ({
  onSelectChemistryAndShop,
  onBackToCatalog
}) => {
  const [selectedId, setSelectedId] = React.useState<string>('alkaline');
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | 'primary' | 'rechargeable' | 'solar'>('all');
  const [simMode, setSimMode] = React.useState<'discharge' | 'charge' | 'hazard'>('discharge');
  const [loadIntensity, setLoadIntensity] = React.useState<number>(2); // 1: Nhẹ, 2: Trung bình, 3: Cao

  const activeTech = React.useMemo(
    () => BATTERY_PRINCIPLES.find((item) => item.id === selectedId) || BATTERY_PRINCIPLES[0],
    [selectedId]
  );

  // Reset mode cleanly whenever user switches chemistry
  React.useEffect(() => {
    setSimMode('discharge');
  }, [selectedId]);

  const filteredList = React.useMemo(() => {
    if (categoryFilter === 'all') return BATTERY_PRINCIPLES;
    return BATTERY_PRINCIPLES.filter((item) => item.category === categoryFilter);
  }, [categoryFilter]);

  const isPrimary = activeTech.category === 'primary';
  const isRechargeable = activeTech.category === 'rechargeable';
  const isSolar = activeTech.category === 'solar';

  // Determine animation speed duration in seconds
  const animDuration = loadIntensity === 3 ? '1.3s' : loadIntensity === 2 ? '2.2s' : '3.6s';

  // Determine electron and ion flow directions
  const isCharging = simMode === 'charge' && isRechargeable;
  const isHazard = simMode === 'hazard' && isPrimary;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Inline SVG flow keyframes */}
      <style>{`
        @keyframes flowRight {
          0% { transform: translateX(-18px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(18px); opacity: 0; }
        }
        @keyframes flowLeft {
          0% { transform: translateX(18px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(-18px); opacity: 0; }
        }
        @keyframes bubbleUp {
          0% { transform: translateY(10px) scale(0.8); opacity: 0.2; }
          50% { opacity: 0.9; }
          100% { transform: translateY(-22px) scale(1.2); opacity: 0; }
        }
      `}</style>

      {/* Top Hero / Header Banner */}
      <section className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
              <FlaskConical className="w-4 h-4" />
              <span>Phòng Thí Nghiệm Điện Hóa HBattery</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400 font-medium">15 Công Nghệ Pin &amp; Ắc Quy Thực Tế</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white [text-wrap:balance]">
              Cách Hoạt Động Của Pin &amp; Phương Trình Hóa Học (PTHH)
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Khám phá dòng chảy electron ở mạch ngoài, chiều di chuyển ion trong chất điện phân, phản ứng oxi hóa – khử tại hai cực và phương trình hóa học chuẩn của từng dòng pin đang có tại HBattery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToCatalog}
              className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs sm:text-sm transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-sky-500/20"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Quay lại Cửa hàng</span>
            </button>
          </div>
        </div>
      </section>

      {/* Selector Strip: Filter by Primary / Rechargeable / Solar + Chemistry Buttons */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              01. Chọn Công Nghệ Pin Để Mô Phỏng &amp; Xem PTHH
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Bấm vào từng công nghệ bên dưới để xem sơ đồ hoạt động động học và bán phản ứng tại cực Âm / cực Dương.
            </p>
          </div>

          {/* Segmented Category Filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto overflow-x-auto max-w-full">
            {[
              { id: 'all', label: 'Tất cả (15)' },
              { id: 'primary', label: 'Dùng 1 lần (7)' },
              { id: 'rechargeable', label: 'Sạc lại (7)' },
              { id: 'solar', label: 'Quang điện (1)' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id as typeof categoryFilter)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
          {filteredList.map((item) => {
            const isSelected = item.id === activeTech.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-slate-950 text-white border-sky-500 ring-2 ring-sky-400/50 shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[11px] font-bold tabular-nums ${
                      isSelected ? 'text-sky-400' : 'text-sky-700'
                    }`}
                  >
                    {item.voltage.split('·')[0].trim()}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${
                      item.category === 'primary'
                        ? isSelected
                          ? 'text-amber-300'
                          : 'text-amber-700'
                        : item.category === 'solar'
                        ? isSelected
                          ? 'text-yellow-300'
                          : 'text-amber-600'
                        : isSelected
                        ? 'text-emerald-400'
                        : 'text-emerald-700'
                    }`}
                  >
                    {item.category === 'primary' ? '1 chiều' : item.category === 'solar' ? 'Solar' : 'Sạc lại'}
                  </span>
                </div>

                <div className="text-xs sm:text-sm font-black leading-snug line-clamp-2">
                  {item.shortName}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Two-Zone Sandbox: Diagram Stage (Left) + Equations Deck (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT ZONE: Interactive Animated Electrochemical Cell Diagram (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-xl flex flex-col justify-between space-y-5">
          {/* Diagram Header & Interactive Mode Switch */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
                <Atom className="w-4 h-4" />
                <span>Sơ Đồ Hoạt Động Tế Bào Điện Hóa</span>
              </div>
              <span className="text-xs font-bold text-slate-400 tabular-nums">
                {activeTech.voltage}
              </span>
            </div>

            {/* Interactive Controls: Discharge / Charge / Hazard Simulation */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setSimMode('discharge')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
                  simMode === 'discharge'
                    ? 'bg-sky-500 text-slate-950 shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isSolar ? 'Đón Ánh Sáng' : 'Đang Xả Điện'}</span>
              </button>

              {isRechargeable && (
                <button
                  type="button"
                  onClick={() => setSimMode('charge')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
                    simMode === 'charge'
                      ? 'bg-emerald-500 text-slate-950 shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <BatteryCharging className="w-3.5 h-3.5" />
                  <span>Đang Sạc Lại</span>
                </button>
              )}

              {isPrimary && (
                <button
                  type="button"
                  onClick={() => setSimMode('hazard')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 ${
                    simMode === 'hazard'
                      ? 'bg-red-500 text-white shadow-xs'
                      : 'text-slate-300 hover:text-red-300'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Thử Sạc Nhầm?</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive SVG Cell Stage */}
          <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 relative overflow-hidden">
            {isSolar ? (
              /* SOLAR PHOTOVOLTAIC VISUALIZATION */
              <div className="space-y-3 py-2">
                <div className="flex items-center justify-between text-xs px-1">
                  <span className="text-amber-300 font-bold flex items-center gap-1">
                    <Sun className="w-4 h-4" />
                    Photon (hν ≥ 1.12 eV)
                  </span>
                  <span className="text-sky-400 font-bold">Tải DC: Đèn / Bộ Sạc</span>
                </div>

                <svg viewBox="0 0 360 230" className="w-full h-auto select-none">
                  {/* Sun photons */}
                  {[60, 115, 170].map((xPos, i) => (
                    <g key={i}>
                      <line
                        x1={xPos}
                        y1="10"
                        x2={xPos + 14}
                        y2="58"
                        stroke="#fbbf24"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                      />
                      <polygon points={`${xPos + 16},62 ${xPos + 8},54 ${xPos + 18},51`} fill="#fbbf24" />
                    </g>
                  ))}

                  {/* External wire loop from N-layer to Load to P-layer */}
                  <path
                    d="M 55 82 L 55 24 L 305 24 L 305 170 L 250 170"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                  />

                  {/* Animated electrons on wire */}
                  <g style={{ animation: `flowRight ${animDuration} linear infinite` }}>
                    <circle cx="130" cy="24" r="6" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                    <text x="130" y="27" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">
                      e⁻
                    </text>
                  </g>
                  <g style={{ animation: `flowRight ${animDuration} linear infinite`, animationDelay: '0.8s' }}>
                    <circle cx="215" cy="24" r="6" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                    <text x="215" y="27" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">
                      e⁻
                    </text>
                  </g>

                  {/* Load bulb at top */}
                  <circle cx="265" cy="24" r="14" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
                  <text x="265" y="28" textAnchor="middle" fill="#713f12" fontSize="9" fontWeight="bold">
                    TẢI
                  </text>

                  {/* N-type Silicon Layer */}
                  <rect x="40" y="68" width="210" height="44" rx="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                  <text x="145" y="88" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="bold">
                    Bán dẫn Silic loại N (Dư e⁻)
                  </text>
                  <text x="145" y="103" textAnchor="middle" fill="#7dd3fc" fontSize="9">
                    Thanh dẫn bạc thu electron (-)
                  </text>

                  {/* P-N Depletion Junction */}
                  <rect x="40" y="112" width="210" height="22" fill="#0f172a" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="145" y="126" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
                    Vùng chuyển tiếp P–N (Tách cặp e⁻ / h⁺)
                  </text>

                  {/* P-type Silicon Layer */}
                  <rect x="40" y="134" width="210" height="52" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
                  <text x="145" y="157" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">
                    Bán dẫn Silic loại P (Lỗ trống h⁺)
                  </text>
                  <text x="145" y="173" textAnchor="middle" fill="#cbd5e1" fontSize="9">
                    Cực dương nhận electron hoàn chu trình (+)
                  </text>
                </svg>
              </div>
            ) : (
              /* ELECTROCHEMICAL BATTERY CELL VISUALIZATION */
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs px-1">
                  <span className={`font-bold ${isHazard ? 'text-red-400' : isCharging ? 'text-emerald-400' : 'text-sky-400'}`}>
                    {isHazard
                      ? '⚠ CẢNH BÁO: Điện phân nước sinh khí H₂!'
                      : isCharging
                      ? '🔌 Đang Sạc: Nguồn đẩy e⁻ về Cực Âm (-)'
                      : '⚡ Đang Xả: e⁻ chạy từ Âm (-) ➔ Dương (+)'}
                  </span>
                </div>

                <svg viewBox="0 0 360 250" className="w-full h-auto select-none">
                  {/* External Circuit Wire */}
                  <path
                    d="M 75 74 L 75 28 L 285 28 L 285 74"
                    fill="none"
                    stroke={isHazard ? '#ef4444' : isCharging ? '#10b981' : '#38bdf8'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Top Load / Charger Node */}
                  <rect
                    x="130"
                    y="12"
                    width="100"
                    height="32"
                    rx="10"
                    fill={isHazard ? '#7f1d1d' : isCharging ? '#064e3b' : '#0c4a6e'}
                    stroke={isHazard ? '#f87171' : isCharging ? '#34d399' : '#38bdf8'}
                    strokeWidth="2"
                  />
                  <text x="180" y="32" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold">
                    {isHazard ? 'SẠC SAI CÁCH' : isCharging ? 'BỘ SẠC NGUỒN' : 'THIẾT BỊ / ĐÈN'}
                  </text>

                  {/* Animated Electrons in External Circuit */}
                  {!isHazard && (
                    <>
                      <g
                        style={{
                          animation: `${isCharging ? 'flowLeft' : 'flowRight'} ${animDuration} linear infinite`
                        }}
                      >
                        <circle cx="105" cy="28" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                        <text x="105" y="31" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontWeight="bold">
                          e⁻
                        </text>
                      </g>
                      <g
                        style={{
                          animation: `${isCharging ? 'flowLeft' : 'flowRight'} ${animDuration} linear infinite`
                        }}
                      >
                        <circle cx="255" cy="28" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                        <text x="255" y="31" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontWeight="bold">
                          e⁻
                        </text>
                      </g>
                    </>
                  )}

                  {/* Battery Casing */}
                  <rect
                    x="22"
                    y="74"
                    width="316"
                    height="162"
                    rx="16"
                    fill="#090d16"
                    stroke={isHazard ? '#ef4444' : '#334155'}
                    strokeWidth="2.5"
                  />

                  {/* Electrolyte Chamber */}
                  <rect x="34" y="88" width="292" height="134" rx="10" fill="#0f172a" />

                  {/* Separator Membrane (Center vertical divider) */}
                  <line
                    x1="180"
                    y1="90"
                    x2="180"
                    y2="220"
                    stroke="#64748b"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  <rect x="148" y="198" width="64" height="16" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                  <text x="180" y="209" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="bold">
                    Màng ngăn
                  </text>

                  {/* Anode (-) Electrode Left */}
                  <rect
                    x="44"
                    y="70"
                    width="62"
                    height="128"
                    rx="8"
                    fill="#1e293b"
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  <text x="75" y="96" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">
                    CỰC ÂM (-)
                  </text>
                  <text x="75" y="112" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="bold">
                    ANODE
                  </text>
                  <text x="75" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="8">
                    {isCharging ? 'Nhận e⁻ (Khử)' : 'Nhường e⁻'}
                  </text>
                  <text x="75" y="152" textAnchor="middle" fill="#94a3b8" fontSize="8">
                    {isCharging ? '(Tái tạo)' : '(Oxi hóa)'}
                  </text>

                  {/* Cathode (+) Electrode Right */}
                  <rect
                    x="254"
                    y="70"
                    width="62"
                    height="128"
                    rx="8"
                    fill="#0c4a6e"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <text x="285" y="96" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                    CỰC DƯƠNG (+)
                  </text>
                  <text x="285" y="112" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="bold">
                    CATHODE
                  </text>
                  <text x="285" y="138" textAnchor="middle" fill="#e0f2fe" fontSize="8">
                    {isCharging ? 'Nhả e⁻ (Oxi hóa)' : 'Nhận e⁻'}
                  </text>
                  <text x="285" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="8">
                    {isCharging ? '(Giải phóng ion)' : '(Khử)'}
                  </text>

                  {/* Internal Ion Flow OR H2 Gas Hazard Bubbles */}
                  {isHazard ? (
                    <g>
                      {[135, 165, 195, 220].map((cx, i) => (
                        <g key={i} style={{ animation: `bubbleUp 1.4s ease-out infinite`, animationDelay: `${i * 0.3}s` }}>
                          <circle cx={cx} cy="155" r="9" fill="#ef4444" fillOpacity="0.35" stroke="#f87171" strokeWidth="1.5" />
                          <text x={cx} y="158" textAnchor="middle" fill="#fecaca" fontSize="8" fontWeight="bold">
                            H₂↑
                          </text>
                        </g>
                      ))}
                      <text x="180" y="182" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="bold">
                        Khí H₂ tăng áp gây phồng &amp; rò rỉ!
                      </text>
                    </g>
                  ) : (
                    <>
                      {/* Determine visual direction of ions inside electrolyte */}
                      {(() => {
                        const dischargeGoesRight = activeTech.ionDirectionDischarge === 'anode-to-cathode';
                        const goesRight = isCharging ? !dischargeGoesRight : dischargeGoesRight;
                        const arrowAnim = goesRight ? 'flowRight' : 'flowLeft';
                        const ionBg = isCharging ? '#059669' : '#0284c7';
                        return (
                          <g style={{ animation: `${arrowAnim} ${animDuration} linear infinite` }}>
                            <circle cx="180" cy="140" r="15" fill={ionBg} stroke="#e0f2fe" strokeWidth="1.5" />
                            <text x="180" y="143.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                              {activeTech.mobileIon.split('/')[0].trim()}
                            </text>
                          </g>
                        );
                      })()}
                      <text x="180" y="172" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="bold">
                        Ion {activeTech.mobileIon} chuyển động trong điện phân
                      </text>
                    </>
                  )}
                </svg>
              </div>
            )}
          </div>

          {/* Load Speed Control + Materials Legend */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 bg-slate-900/90 px-4 py-2.5 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-slate-300">Tốc độ dòng tải:</span>
              <div className="flex items-center gap-1.5">
                {[
                  { level: 1, label: 'Tải nhẹ' },
                  { level: 2, label: 'Trung bình' },
                  { level: 3, label: 'Xả mạnh' }
                ].map((opt) => (
                  <button
                    key={opt.level}
                    type="button"
                    onClick={() => setLoadIntensity(opt.level)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      loadIntensity === opt.level
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 text-xs bg-slate-900/70 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 shrink-0">Cực Âm (-):</span>
                <span className="text-white font-bold text-right">{activeTech.anodeMaterial}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 shrink-0">Cực Dương (+):</span>
                <span className="text-sky-300 font-bold text-right">{activeTech.cathodeMaterial}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 shrink-0">Chất điện phân:</span>
                <span className="text-emerald-300 font-bold text-right">{activeTech.electrolyte}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Chemical Equations (PTHH) & Detailed Breakdown (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Title & Classification Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-sky-700">
                  <span>{activeTech.badgeText}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Điện áp danh định {activeTech.voltage}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 leading-snug">
                  {activeTech.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onSelectChemistryAndShop(activeTech.chemistryKey)}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                <span>Mua dòng pin này</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Half-Reactions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Anode Half Reaction */}
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900">
                    1. Tại Cực Âm (Anode -)
                  </span>
                  <span className="text-[11px] font-bold text-sky-700">
                    {isSolar ? 'Phát Sinh Electron' : 'Quá Trình Oxi Hóa'}
                  </span>
                </div>
                <div className="bg-white rounded-xl px-3.5 py-2.5 border border-slate-200 text-sm sm:text-base font-black text-slate-900 overflow-x-auto">
                  <ChemText text={activeTech.anodeReaction} />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeTech.anodeNote}
                </p>
              </div>

              {/* Cathode Half Reaction */}
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900">
                    2. Tại Cực Dương (Cathode +)
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700">
                    {isSolar ? 'Thu Hồi Dòng Điện' : 'Quá Trình Khử'}
                  </span>
                </div>
                <div className="bg-white rounded-xl px-3.5 py-2.5 border border-slate-200 text-sm sm:text-base font-black text-slate-900 overflow-x-auto">
                  <ChemText text={activeTech.cathodeReaction} />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeTech.cathodeNote}
                </p>
              </div>
            </div>

            {/* Overall Balanced Chemical Equation (PTHH) */}
            <div className="bg-slate-950 text-white rounded-2xl p-5 border border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-sky-400">
                  3. Phương Trình Hóa Học Tổng Quát (PTHH Chuẩn)
                </span>
                <span className="text-xs font-bold text-slate-400">
                  {isRechargeable
                    ? 'Chiều thuận →: Xả điện  |  Chiều nghịch ←: Sạc lại'
                    : isPrimary
                    ? 'Phản ứng 1 chiều (Không sạc lại)'
                    : 'Chuyển hóa quang điện trực tiếp'}
                </span>
              </div>

              <div className="bg-slate-900 rounded-xl px-4 py-3.5 border border-slate-800 text-base sm:text-lg font-black text-white overflow-x-auto">
                <ChemText text={activeTech.overallEquation} />
              </div>

              {activeTech.chargeSummary && (
                <div className="flex items-start gap-2 text-xs text-emerald-300 pt-1">
                  <RefreshCw className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{activeTech.chargeSummary}</span>
                </div>
              )}

              {activeTech.sideReactionWarning && (
                <div className="flex items-start gap-2 text-xs text-amber-300 pt-1">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <span>
                    Phản ứng phụ nguy hiểm nếu cố cắm sạc:{' '}
                    <strong className="text-white">
                      <ChemText text={activeTech.sideReactionWarning} />
                    </strong>
                  </span>
                </div>
              )}
            </div>

            {/* How It Works & Practical Advice */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Info className="w-4 h-4 text-sky-600" />
                <span>Cơ Chế Hoạt Động Thực Tế</span>
              </h3>
              <ul className="space-y-2">
                {activeTech.howItWorks.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-xs sm:text-sm text-sky-950 leading-relaxed">
                <strong className="text-sky-800">Lưu ý kỹ thuật HBattery: </strong>
                {activeTech.realWorldTip}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary vs Rechargeable Comparison Callout */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-amber-700 font-black text-sm">
            <Flame className="w-5 h-5 text-amber-600" />
            <span>Pin Dùng 1 Lần (Primary · Phản Ứng 1 Chiều →)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Vật liệu điện cực (như vỏ Kẽm Zn hoặc Li kim loại) biến đổi hoàn toàn thành chất mới (ZnO, LiMnO₂) có cấu trúc không thể hoàn nguyên đồng đều. Nếu cấp điện ngược chiều để sạc, nước trong chất điện phân bị điện phân sinh khí H₂, gây rò rỉ hoặc nổ vỏ.
          </p>
          <div className="text-xs text-slate-500 font-semibold pt-1">
            Đại diện: Alkaline · Than Kẽm · CR2032 3V · Oxit Bạc SR · Zinc-Air · Zn-Fe Gel
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-sm">
            <ArrowLeftRight className="w-5 h-5 text-emerald-600" />
            <span>Pin &amp; Ắc Quy Sạc Lại (Secondary · Thuận Nghịch ⇌)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sử dụng cơ chế xen kẽ ion thuận nghịch (Li⁺, Na⁺) giữa hai khung tinh thể ổn định hoặc phản ứng pha rắn bám cực (Ni-MH, VRLA PbSO₄). Khi cấp điện áp sạc phù hợp, phản ứng chạy ngược chiều trả nguyên trạng vật liệu ban đầu hàng nghìn chu kỳ.
          </p>
          <div className="text-xs text-slate-500 font-semibold pt-1">
            Đại diện: Li-ion · LiFePO4 · LiPo · Natri-ion · Ni-MH / Ni-Cd · VRLA AGM · Thể Rắn ASSB
          </div>
        </div>
      </section>

      {/* Complete Summary Table of All 14 Chemical Equations */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              02. Bảng Tra Cứu Nhanh Toàn Bộ 15 PTHH Điện Hóa Tại HBattery
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Bấm vào bất kỳ dòng nào trong bảng để nạp trực tiếp vào mô hình mô phỏng phía trên.
            </p>
          </div>
          <span className="text-xs font-bold text-sky-700">
            15 Công Nghệ Chuẩn Quốc Tế
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="p-3.5 font-bold rounded-tl-xl">Công nghệ pin</th>
                <th className="p-3.5 font-bold whitespace-nowrap">Điện áp</th>
                <th className="p-3.5 font-bold whitespace-nowrap">Loại</th>
                <th className="p-3.5 font-bold">Phương Trình Hóa Học Tổng Quát (PTHH)</th>
                <th className="p-3.5 font-bold rounded-tr-xl whitespace-nowrap">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {BATTERY_PRINCIPLES.map((row) => {
                const isSelected = row.id === activeTech.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setSelectedId(row.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`transition-colors cursor-pointer ${
                      isSelected ? 'bg-sky-50/80' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="p-3.5 font-bold text-slate-900">
                      <div>{row.shortName}</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                        {row.electrolyte}
                      </div>
                    </td>
                    <td className="p-3.5 font-black text-sky-700 tabular-nums whitespace-nowrap">
                      {row.voltage}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span
                        className={`text-xs font-bold ${
                          row.category === 'primary'
                            ? 'text-amber-700'
                            : row.category === 'solar'
                            ? 'text-amber-600'
                            : 'text-emerald-700'
                        }`}
                      >
                        {row.category === 'primary'
                          ? 'Dùng 1 lần'
                          : row.category === 'solar'
                          ? 'Quang điện'
                          : 'Sạc lại (⇌)'}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-slate-900">
                      <ChemText text={row.overallEquation} />
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectChemistryAndShop(row.chemistryKey);
                        }}
                        className="text-xs font-bold text-sky-600 hover:text-sky-800 hover:underline cursor-pointer"
                      >
                        Xem sản phẩm →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
