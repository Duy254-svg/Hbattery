import React from 'react';
import { BrandLogo } from './BrandLogo';
import { ShoppingCart, Search, Sparkles, Recycle, Gamepad2, FlaskConical, ShoppingBag } from 'lucide-react';
import { BatteryProduct } from '../types/battery';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedChemistry: string;
  onSelectChemistry: (chem: string) => void;
  onOpenRecycleModal?: (tab?: 'points' | 'impact' | 'guide') => void;
  onOpenGameModal?: () => void;
  activeTab?: 'catalog' | 'principle';
  onSelectTab?: (tab: 'catalog' | 'principle') => void;
  showAllCatalog?: boolean;
  onShowAllCatalog?: () => void;
  onReturnHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  selectedChemistry,
  onSelectChemistry,
  onOpenRecycleModal,
  onOpenGameModal,
  activeTab = 'catalog',
  onSelectTab,
  showAllCatalog = false,
  onShowAllCatalog,
  onReturnHome
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">

      {/* Main navigation row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo with prominent sky blue H */}
        <button
          type="button"
          onClick={() => {
            onReturnHome?.();
            onSelectTab?.('catalog');
          }}
          className="flex items-center gap-3 text-left cursor-pointer shrink-0"
        >
          <BrandLogo size="md" showBadge={true} darkText={true} />
        </button>

        {/* Clean Direct Search Bar without suggestion popups */}
        <div className="flex-1 max-w-xl relative hidden md:block">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'catalog') onSelectTab?.('catalog');
              }}
              placeholder="Tìm kiếm chính xác mã pin (AA, AAA, AAAA, 9V, CR2032, 12V-7.2Ah...)"
              className="w-full bg-slate-100 hover:bg-slate-50 focus:bg-white text-sm text-slate-900 pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Action Buttons: Game, Recycling, Cart */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {onOpenGameModal && (
            <button
              onClick={onOpenGameModal}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-linear-to-r from-amber-500/10 via-orange-500/15 to-amber-500/10 hover:from-amber-500/20 hover:to-orange-500/25 text-amber-900 border border-amber-400/60 text-xs font-black transition-all cursor-pointer shadow-xs group"
              title="Chơi Mini Game Lắp Pin - Săn voucher giảm giá đến 15%"
            >
              <Gamepad2 className="w-4 h-4 text-amber-600 group-hover:rotate-12 transition-transform" />
              <span className="hidden sm:inline">Mini Game</span>
              <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                -15%
              </span>
            </button>
          )}

          {onOpenRecycleModal && (
            <button
              onClick={() => onOpenRecycleModal('points')}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold transition-all cursor-pointer shadow-2xs group"
              title="Tra cứu điểm thu gom & tái chế pin HBattery"
            >
              <Recycle className="w-4 h-4 text-emerald-600 group-hover:rotate-45 transition-transform" />
              <span className="hidden sm:inline">Điểm Thu Gom Pin</span>
            </button>
          )}

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-black transition-all shadow-md group cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>Giỏ hàng</span>
            {cartCount > 0 && (
              <span className="ml-1 bg-sky-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full shadow-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm pin AA, CR2032, 9V, Ắc quy..."
            className="w-full bg-slate-100 text-xs text-slate-900 pl-9 pr-3 py-2 rounded-lg border border-slate-200 focus:border-sky-500 outline-none"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Primary Page Tabs & Quick category filter tags */}
      <div className="bg-slate-50 border-t border-slate-200/60 overflow-x-auto scrollbar-none py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs">
          {/* Primary Tabs: Storefront vs How Batteries Work & PTHH */}
          {onSelectTab && (
            <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0 mr-2">
              <button
                type="button"
                onClick={() => {
                  onReturnHome?.();
                  onSelectTab?.('catalog');
                }}
                className={`px-3 py-1.5 rounded-lg font-extrabold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'catalog' && !showAllCatalog && selectedChemistry === 'all'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-sky-600" />
                <span>Cửa Hàng Pin</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('principle');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-lg font-extrabold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'principle'
                    ? 'bg-slate-950 text-sky-400 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5 text-sky-500" />
                <span>Cách Hoạt Động &amp; PTHH</span>
              </button>
            </div>
          )}

          <span className="text-slate-500 font-semibold whitespace-nowrap hidden sm:inline flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-sky-500" />
            Loại pin:
          </span>
          <button
            onClick={() => {
              onShowAllCatalog?.();
              onSelectTab?.('catalog');
            }}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'all' && showAllCatalog && activeTab === 'catalog'
                ? 'bg-sky-500 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Tất cả pin &amp; ắc quy
          </button>
          <button
            onClick={() => onSelectChemistry('alkaline')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'alkaline'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Pin Kiềm Alkaline (AA / AAA / C / D / 9V)
          </button>
          <button
            onClick={() => onSelectChemistry('lithium-coin')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'lithium-coin'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Pin Cúc Áo Smartkey 3V (CR2032 / CR2025)
          </button>
          <button
            onClick={() => onSelectChemistry('lead-acid-vrla')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'lead-acid-vrla'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Ắc Quy Khô Xe Máy & Xe Điện VRLA (12V)
          </button>
          <button
            onClick={() => onSelectChemistry('li-socl2')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'li-socl2'
                ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-300'
                : 'bg-rose-50 text-rose-900 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            🏭 Pin Công Nghiệp Li-SOCl2 3.6V (ER14250 / ER14505 / ER26500 / ER34615)
          </button>
          <button
            onClick={() => onSelectChemistry('lithium-primary')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'lithium-primary'
                ? 'bg-sky-600 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
            }`}
          >
            ⚡ Pin Lithium 1.5V (FR6 / FR03 / FR20 Size D)
          </button>
          <button
            onClick={() => onSelectChemistry('li-ion')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'li-ion'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
            }`}
          >
            🔋 Pin Sạc Li-ion (18650 / 21700 / 26650 / 14500...)
          </button>
          <button
            onClick={() => onSelectChemistry('nimh')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'nimh' || selectedChemistry === 'nicd'
                ? 'bg-indigo-600 text-white shadow-xs ring-2 ring-indigo-300'
                : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            🔄 Pin Sạc Ni-MH & Ni-Cd (AA / AAA / C / D / Sub-C)
          </button>
          <button
            onClick={() => onSelectChemistry('na-ion')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'na-ion'
                ? 'bg-teal-600 text-white shadow-xs ring-2 ring-teal-300'
                : 'bg-teal-50 text-teal-900 hover:bg-teal-100 border border-teal-300'
            }`}
          >
            <span>🧪 Pin & Ắc Quy Sạc Natri-ion (Na-ion 18650 / 32140 / 12V)</span>
          </button>
          <button
            onClick={() => onSelectChemistry('silver-oxide')}
            className={`px-3.5 py-1.5 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'silver-oxide'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Pin Đồng Hồ Oxit Bạc (SR626SW / SR621SW)
          </button>
          <button
            onClick={() => onSelectChemistry('carbon-zinc')}
            className={`px-3.5 py-1.5 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'carbon-zinc'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Pin Than Kẽm (AA / AAA / 9V)
          </button>
          <button
            onClick={() => onSelectChemistry('lipo')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'lipo'
                ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-300'
                : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-300'
            }`}
          >
            <span>🚁 Pin LiPo Xả Cao 180C</span>
          </button>
          <button
            onClick={() => onSelectChemistry('lifepo4')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'lifepo4'
                ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300'
            }`}
          >
            <span>🔋 LiFePO4 & Powerwall</span>
          </button>
          <button
            onClick={() => onSelectChemistry('solid-state')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'solid-state'
                ? 'bg-cyan-600 text-white shadow-xs ring-2 ring-cyan-300'
                : 'bg-cyan-50 text-cyan-900 hover:bg-cyan-100 border border-cyan-300'
            }`}
          >
            <span>💎 Pin Thể Rắn (Solid-State)</span>
          </button>
          <button
            onClick={() => onSelectChemistry('solar')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'solar'
                ? 'bg-amber-500 text-slate-950 shadow-xs ring-2 ring-amber-300'
                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300'
            }`}
          >
            <span>☀️ Pin Mặt Trời SolarPro</span>
          </button>
          <button
            onClick={() => onSelectChemistry('zn-fe-gel')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              selectedChemistry === 'zn-fe-gel'
                ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-300'
            }`}
          >
            <span>🌱 Pin Zn-Fe Gel Sinh Thái (8 Tháng)</span>
          </button>
          <button
            onClick={() => onSelectChemistry('zinc-air')}
            className={`px-3.5 py-1.5 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedChemistry === 'zinc-air'
                ? 'bg-sky-500 text-white shadow-xs ring-2 ring-sky-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Pin Máy Trợ Thính (Zinc-Air)
          </button>
        </div>
      </div>
    </header>
  );
};
