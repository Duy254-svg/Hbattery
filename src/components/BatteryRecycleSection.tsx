import React from 'react';
import { 
  Recycle, 
  Droplet, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Truck, 
  Sparkles, 
  Award,
  CheckCircle2,
  Navigation
} from 'lucide-react';
import { COLLECTION_POINTS, ENVIRONMENTAL_FACTS, SAFE_RECYCLING_STEPS } from '../data/recyclePoints';

interface BatteryRecycleSectionProps {
  onOpenRecycleModal: (tab?: 'points' | 'impact' | 'guide') => void;
}

export const BatteryRecycleSection: React.FC<BatteryRecycleSectionProps> = ({
  onOpenRecycleModal
}) => {
  // Top 3 featured flagship hubs
  const featuredHubs = COLLECTION_POINTS.filter(p => p.isPopular).slice(0, 3);

  return (
    <section id="battery-recycle-section" className="py-16 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-3">
            <Recycle className="w-4 h-4 text-emerald-400" />
            <span>Kinh Tế Tuần Hoàn & Phát Thải Ròng Bằng 0 (Net Zero)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Chương Trình Thu Gom & Tái Chế Pin <span className="text-sky-400 font-black">H</span>Battery
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2.5 leading-relaxed">
            Mỗi viên pin trả về đúng nơi là hàng trăm lít nước ngầm được bảo vệ. HBattery kết nối mạng lưới hơn 300 trạm thu gom trên toàn quốc, đồng thời hỗ trợ thu gom miễn phí tại nhà qua shipper.
          </p>
        </div>

        {/* 3 Major Environmental Facts Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center shadow-md mb-3">
                <Droplet className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 tabular-nums">1 Viên Pin Cũ</span>
              <h3 className="text-3xl font-black text-white tabular-nums">500 Lít Nước</h3>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                Nguy cơ làm ô nhiễm nguồn nước ngầm hoặc 1m³ đất trong suốt 50 năm nếu bị vứt bừa bãi vào bãi rác sinh hoạt.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-bold text-sky-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              <span>HBattery cam kết 100% 0% Hg, 0% Cd</span>
            </div>
          </div>

          <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-md mb-3">
                <Recycle className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 tabular-nums">Hiệu Suất Thu Hồi</span>
              <h3 className="text-3xl font-black text-white tabular-nums">95% Kim Loại</h3>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                Công nghệ luyện kim thủy nhiệt thu hồi Cobalt, Niken, Lithium, Kẽm và Thép để tái sinh pin thế hệ mới, tiết kiệm 80% năng lượng.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-bold text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Nhà máy đạt chứng chỉ ISO 14001:2015</span>
            </div>
          </div>

          <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shadow-md mb-3">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 tabular-nums">Tri Ân Khách Hàng</span>
              <h3 className="text-3xl font-black text-white tabular-nums">Voucher -15%</h3>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                Tặng phiếu giảm giá đơn hàng mới cùng túi vải sinh thái Canvas khi bạn mang từ 10 viên pin cũ bất kỳ đến trạm thu gom.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Được áp dụng trừ trực tiếp vào đơn hàng</span>
            </div>
          </div>
        </div>

        {/* 4 Steps Quick Cards */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold tabular-nums text-emerald-400 uppercase tracking-wider">Hướng Dẫn Nhanh</span>
              <h3 className="text-xl sm:text-2xl font-black text-white">4 Bước Thu Gom Pin An Toàn Tại Gia</h3>
            </div>

            <button
              onClick={() => onOpenRecycleModal('guide')}
              className="text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1 self-start sm:self-auto cursor-pointer"
            >
              <span>Xem hướng dẫn chi tiết</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SAFE_RECYCLING_STEPS.map((step) => (
              <div key={step.step} className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/80 space-y-2">
                <span className="text-xs font-black tabular-nums text-sky-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 inline-block">
                  Bước {step.step}
                </span>
                <h4 className="font-extrabold text-white text-sm">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Points Showcase Card */}
        <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 border border-emerald-800/50 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider tabular-nums">Mạng Lưới Tiếp Nhận</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Các Trạm Thu Gom Tiêu Biểu Toàn Quốc
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Tiếp nhận mọi loại pin gia đình, pin sạc, pin đồng hồ và ắc quy khô hoàn toàn miễn phí.
              </p>
            </div>

            <button
              onClick={() => onOpenRecycleModal('points')}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 self-start lg:self-auto cursor-pointer shrink-0"
            >
              <MapPin className="w-4 h-4" />
              <span>Tra Cứu Tất Cả 300+ Trạm Thu Gom</span>
            </button>
          </div>

          {/* 3 Featured Hub Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {featuredHubs.map((hub) => (
              <div key={hub.id} className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/80 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {hub.cityName}
                    </span>
                    <span className="text-[10px] text-slate-400 tabular-nums">{hub.district}</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm leading-snug">
                    {hub.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-2 flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hub.address}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-emerald-400 font-semibold">{hub.reward.split('+')[0]}</span>
                  <button
                    onClick={() => onOpenRecycleModal('points')}
                    className="text-sky-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Chi tiết</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Door-to-door Shipper Free Service Banner */}
          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/40 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <span className="text-white font-bold block">Gửi pin cũ cho Shipper HBattery khi giao hàng tại nhà</span>
                <span className="text-slate-400">Tích chọn "Gửi pin cũ cho shipper gom hộ" khi đặt hàng trên web để nhận quà tri ân.</span>
              </div>
            </div>

            <button
              onClick={() => onOpenRecycleModal('impact')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              Tính đóng góp xanh của bạn
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
