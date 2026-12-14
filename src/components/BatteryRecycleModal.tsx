import React from 'react';
import { 
  X, 
  Recycle, 
  MapPin, 
  PhoneCall, 
  Clock, 
  Award, 
  ShieldCheck, 
  Droplet, 
  Flame, 
  Leaf, 
  Search, 
  Check, 
  Copy, 
  ExternalLink, 
  Sparkles, 
  Truck, 
  HelpCircle,
  Building,
  CheckCircle2,
  Navigation,
  ArrowRight
} from 'lucide-react';
import { 
  COLLECTION_POINTS, 
  ENVIRONMENTAL_FACTS, 
  SAFE_RECYCLING_STEPS, 
  CollectionPoint 
} from '../data/recyclePoints';

interface BatteryRecycleModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'points' | 'impact' | 'guide';
}

export const BatteryRecycleModal: React.FC<BatteryRecycleModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'points'
}) => {
  const [activeTab, setActiveTab] = React.useState<'points' | 'impact' | 'guide'>(initialTab);
  const [selectedCity, setSelectedCity] = React.useState<string>('all');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedType, setSelectedType] = React.useState<string>('all');
  const [copiedPointId, setCopiedPointId] = React.useState<string | null>(null);

  // Dynamic impact calculator state
  const [batteryCount, setBatteryCount] = React.useState<number>(12);

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  // Filter collection points
  const filteredPoints = COLLECTION_POINTS.filter((point) => {
    const matchesCity = selectedCity === 'all' || point.city === selectedCity;
    const matchesType = selectedType === 'all' || point.type === selectedType;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !q || 
      point.name.toLowerCase().includes(q) ||
      point.address.toLowerCase().includes(q) ||
      point.district.toLowerCase().includes(q) ||
      point.cityName.toLowerCase().includes(q);

    return matchesCity && matchesType && matchesSearch;
  });

  const handleCopyAddress = (point: CollectionPoint) => {
    navigator.clipboard.writeText(`${point.name} - ${point.address}`);
    setCopiedPointId(point.id);
    setTimeout(() => setCopiedPointId(null), 2000);
  };

  // Environmental calculations based on battery count
  const waterSavedLiters = batteryCount * 500;
  const soilSavedM2 = batteryCount * 1;
  const metalSavedGrams = batteryCount * 18; // approx 18g metal per AA battery
  
  // Green tier
  const greenTier = 
    batteryCount >= 50 
      ? { label: 'Đại Sứ Năng Lượng Xanh Xuất Sắc', discount: '20%', code: 'ECO-AMBASSADOR-20' }
      : batteryCount >= 20 
      ? { label: 'Hiệp Sĩ Môi Trường HBattery', discount: '15%', code: 'GREEN-WARRIOR-15' }
      : { label: 'Công Dân Xanh Tích Cực', discount: '10%', code: 'GREEN-HERO-10' };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header with Eco Gradient & HBattery Brand */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 text-white p-5 sm:p-6 relative border-b border-emerald-800/40 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-2">
                <Recycle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Chiến Dịch HBattery Green Circle 2026</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white flex items-center gap-1.5 flex-wrap">
                <span>Trạm Thu Gom & Tái Chế Pin</span>
                <span className="text-sky-400 font-black">H</span>
                <span>Battery</span>
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                Chung tay bảo vệ nguồn nước ngầm và đất sạch. Tra cứu hơn 300 trạm tiếp nhận pin cũ toàn quốc hoặc gửi miễn phí qua nhân viên giao hàng khi nhận đơn mới!
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              title="Đóng cửa sổ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto scrollbar-none pt-1">
            <button
              onClick={() => setActiveTab('points')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'points'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Điểm Thu Gom Gần Bạn ({COLLECTION_POINTS.length}+)</span>
            </button>

            <button
              onClick={() => setActiveTab('impact')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'impact'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700'
              }`}
            >
              <Droplet className="w-4 h-4" />
              <span>Tác Động Môi Trường & Tính Đóng Góp</span>
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'guide'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>4 Bước Gom Pin An Toàn</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 lg:p-8 space-y-6">
          
          {/* TAB 1: COLLECTION POINTS FINDER */}
          {activeTab === 'points' && (
            <div className="space-y-6">
              {/* Search & Filter Controls */}
              <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/90 space-y-4">
                
                {/* Search input */}
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo tên điểm, quận/huyện, tên đường (VD: Quận 1, Hai Bà Trưng, AEON, Crescent Mall...)"
                    className="w-full bg-white text-slate-900 text-sm pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-400 font-medium"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                {/* City pills filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                  <span className="text-xs font-bold text-slate-500 shrink-0 mr-1">Tỉnh/Thành:</span>
                  {[
                    { id: 'all', label: 'Tất cả' },
                    { id: 'hcm', label: 'TP. Hồ Chí Minh' },
                    { id: 'hanoi', label: 'Hà Nội' },
                    { id: 'danang', label: 'Đà Nẵng' },
                    { id: 'haiphong', label: 'Hải Phòng' },
                    { id: 'cantho', label: 'Cần Thơ' },
                    { id: 'binhduong', label: 'Bình Dương' }
                  ].map((city) => (
                    <button
                      key={city.id}
                      onClick={() => setSelectedCity(city.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        selectedCity === city.id
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {city.label}
                    </button>
                  ))}
                </div>

                {/* Point Type filter */}
                <div className="flex items-center gap-2 flex-wrap text-xs pt-1 border-t border-slate-200/80">
                  <span className="font-bold text-slate-500">Mạng lưới:</span>
                  {[
                    { id: 'all', label: 'Tất cả trạm' },
                    { id: 'flagship', label: 'Showroom HBattery' },
                    { id: 'supermarket', label: 'Siêu thị & TTTM (AEON, Lotte)' },
                    { id: 'partner', label: 'Chuỗi đối tác công nghệ' },
                    { id: 'university', label: 'Trường Đại học (Bách Khoa)' }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        selectedType === type.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Door to Door shipper callout banner */}
              <div className="bg-gradient-to-r from-sky-50 via-sky-100/70 to-emerald-50 rounded-2xl p-4 sm:p-5 border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-md">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">
                      Thu Gom Tận Nhà Miễn Phí Qua Shipper <span className="text-sky-500">H</span>Battery
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Bạn không tiện ghé trạm? Chỉ cần gom pin cũ dán băng dính vào hộp, đưa cho nhân viên giao hàng khi nhận đơn hàng mới trên website. Hoàn toàn miễn phí 100%!
                    </p>
                  </div>
                </div>
                <div className="shrink-0 bg-white px-3.5 py-2 rounded-xl border border-sky-300 text-xs text-sky-800 font-bold shadow-xs text-center">
                  Tặng Voucher 15,000₫
                </div>
              </div>

              {/* Points Results Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                  <span>Tìm thấy <strong>{filteredPoints.length}</strong> trạm tiếp nhận pin phù hợp</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    100% Tiếp nhận miễn phí
                  </span>
                </div>

                {filteredPoints.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6">
                    <MapPin className="w-10 h-10 text-slate-400 mx-auto mb-2 opacity-50" />
                    <h5 className="font-bold text-slate-700 text-sm">Không tìm thấy điểm thu gom phù hợp</h5>
                    <p className="text-xs text-slate-500 mt-1">
                      Thử tìm theo từ khóa chung hơn hoặc chọn "Tất cả" tỉnh/thành.
                    </p>
                    <button
                      onClick={() => { setSelectedCity('all'); setSelectedType('all'); setSearchQuery(''); }}
                      className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-emerald-600 transition-colors"
                    >
                      Đặt lại bộ lọc
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredPoints.map((point) => (
                      <div 
                        key={point.id} 
                        className={`bg-white rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between hover:shadow-lg ${
                          point.type === 'flagship'
                            ? 'border-emerald-300 ring-2 ring-emerald-500/10'
                            : 'border-slate-200 hover:border-emerald-300'
                        }`}
                      >
                        <div className="space-y-3">
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                              {point.cityName}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              point.type === 'flagship'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : point.type === 'supermarket'
                                ? 'bg-sky-100 text-sky-800 border border-sky-300'
                                : point.type === 'university'
                                ? 'bg-purple-100 text-purple-800 border border-purple-300'
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {point.type === 'flagship' && '⭐ Trạm Flagship HBattery'}
                              {point.type === 'supermarket' && '🛒 Siêu Thị & TTTM'}
                              {point.type === 'partner' && '🏢 Đối Tác Công Nghệ'}
                              {point.type === 'university' && '🎓 Trường Đại Học'}
                            </span>
                          </div>

                          {/* Point Name & Address */}
                          <div>
                            <h4 className="font-extrabold text-slate-900 text-base leading-snug">
                              {point.name}
                            </h4>
                            <div className="flex items-start gap-1.5 mt-2 text-xs text-slate-600 leading-relaxed">
                              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{point.address}</span>
                            </div>
                          </div>

                          {/* Hours & Phone */}
                          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{point.openingHours}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <a href={`tel:${point.phone.replace(/\s+/g, '')}`} className="text-sky-600 font-bold hover:underline">
                                {point.phone}
                              </a>
                            </div>
                          </div>

                          {/* Accepted batteries tags */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                              Tiếp nhận:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {point.acceptedBatteries.map((b, idx) => (
                                <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                                  {b}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Reward / Incentive */}
                          <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 text-xs text-emerald-900 font-semibold flex items-center gap-2">
                            <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Ưu đãi: {point.reward}</span>
                          </div>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                          <button
                            onClick={() => handleCopyAddress(point)}
                            className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            {copiedPointId === point.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700">Đã chép địa chỉ</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-500" />
                                <span>Sao chép địa chỉ</span>
                              </>
                            )}
                          </button>

                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(point.name + ' ' + point.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-3.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Navigation className="w-3.5 h-3.5" />
                            <span>Chỉ đường</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ENVIRONMENTAL IMPACT FACTS & INTERACTIVE CALCULATOR */}
          {activeTab === 'impact' && (
            <div className="space-y-8">
              
              {/* Dynamic Interactive Impact Calculator */}
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-700/50 shadow-xl relative overflow-hidden">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Bộ Tính Đóng Góp Sinh Thái Cá Nhân</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    Bạn Đang Gom Bao Nhiêu Viên Pin Cũ?
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    Kéo thanh trượt để xem chính xác lượng nước ngầm, đất đai và tài nguyên quý mà hành động tái chế của bạn bảo vệ được.
                  </p>
                </div>

                {/* Slider Control */}
                <div className="my-6 bg-black/40 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider tabular-nums">
                      Số lượng pin cũ gom được:
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums">
                        {batteryCount}
                      </span>
                      <span className="text-xs text-slate-300 font-bold">viên pin</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={batteryCount}
                    onChange={(e) => setBatteryCount(parseInt(e.target.value, 10))}
                    className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />

                  <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                    <span>1 viên</span>
                    <span>25 viên</span>
                    <span>50 viên</span>
                    <span>100+ viên</span>
                  </div>
                </div>

                {/* Live Stats Result Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-center">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto mb-2">
                      <Droplet className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] text-slate-400 block font-medium">Bảo vệ nguồn nước</span>
                    <strong className="text-2xl sm:text-3xl font-black text-sky-400 tabular-nums block mt-0.5">
                      {waterSavedLiters.toLocaleString()}
                    </strong>
                    <span className="text-[11px] text-slate-400">lít nước ngầm sạch</span>
                  </div>

                  <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-center">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] text-slate-400 block font-medium">Bảo vệ đất nông nghiệp</span>
                    <strong className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums block mt-0.5">
                      {soilSavedM2.toLocaleString()}
                    </strong>
                    <span className="text-[11px] text-slate-400">m² đất khỏi nhiễm độc 50 năm</span>
                  </div>

                  <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-center">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2">
                      <Recycle className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] text-slate-400 block font-medium">Thu hồi khoáng chất</span>
                    <strong className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums block mt-0.5">
                      ~{metalSavedGrams.toLocaleString()}
                    </strong>
                    <span className="text-[11px] text-slate-400">gam kim loại quý (Co, Ni, Li)</span>
                  </div>
                </div>

                {/* Reward Banner */}
                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-slate-400 block">Hạng thành tích xanh của bạn:</span>
                    <span className="text-emerald-300 font-extrabold text-sm">{greenTier.label}</span>
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl px-4 py-2 text-center">
                    <span className="text-[10px] text-emerald-300 uppercase tracking-wider block font-bold">Mã Voucher HBattery Xanh</span>
                    <strong className="text-emerald-400 tabular-nums font-black text-base">{greenTier.code}</strong>
                    <span className="text-[10px] text-slate-400 block">Giảm {greenTier.discount} cho đơn hàng mới</span>
                  </div>
                </div>
              </div>

              {/* 4 Environmental Facts Grid */}
              <div className="space-y-4">
                <h4 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <span>Sự Thật Khoa Học Về Tác Hại & Lợi Ích Tái Chế Pin</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ENVIRONMENTAL_FACTS.map((fact) => (
                    <div key={fact.id} className="bg-slate-50 rounded-2xl p-5 border border-slate-200/90 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          {fact.highlight}
                        </span>
                        <strong className="tabular-nums text-base font-black text-slate-900">
                          {fact.stat}
                        </strong>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-sm">
                        {fact.title}
                      </h5>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {fact.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: 4-STEP SAFE RECYCLING GUIDE */}
          {activeTab === 'guide' && (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  Quy Trình 4 Bước Thu Gom & Lưu Trữ Pin Cũ An Toàn Tại Nhà
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                  Tránh đoản mạch phát nhiệt và rò rỉ hóa chất trước khi đưa tới điểm tái chế chuyên nghiệp.
                </p>
              </div>

              {/* 4 Steps Timeline / Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SAFE_RECYCLING_STEPS.map((step) => (
                  <div key={step.step} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3 relative overflow-hidden flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-slate-950 text-sky-400 tabular-nums font-black text-base flex items-center justify-center shrink-0 shadow-md">
                          {step.step}
                        </span>
                        <h4 className="font-extrabold text-slate-900 text-base">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {step.desc}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-700 font-medium flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{step.tips}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Brand Eco Commitment Footer */}
              <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 text-xs text-emerald-950 space-y-2">
                <div className="flex items-center gap-2 font-black text-emerald-900 text-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Cam Kết Phát Thải Ròng Bằng 0 (Net Zero) Của HBattery</span>
                </div>
                <p className="leading-relaxed text-emerald-900">
                  Toàn bộ pin thu hồi được chuyển về nhà máy nhiệt phân tuần hoàn khép kín đạt tiêu chuẩn ISO 14001:2015. 100% kim loại quý được đưa trở lại chuỗi cung ứng sản xuất pin thế hệ mới, không chôn lấp và không phát thải khí độc hại ra bầu khí quyển.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <PhoneCall className="w-4 h-4 text-emerald-600" />
            <span>Hotline tiếp nhận & điều phối gom pin: <strong className="text-slate-900 font-black">1900 8866</strong> (Miễn phí)</span>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Đã Hiểu & Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
