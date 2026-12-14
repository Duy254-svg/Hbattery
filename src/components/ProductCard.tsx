import React from 'react';
import { BatteryProduct, PackOption } from '../types/battery';
import { BatteryVisual } from './BatteryVisual';
import { FormattedProductName } from './BrandLogo';
import { ShoppingCart, Check, Info, Star, Zap } from 'lucide-react';

interface ProductCardProps {
  product: BatteryProduct;
  onAddToCart: (product: BatteryProduct, pack: PackOption) => void;
  onViewDetails: (product: BatteryProduct) => void;
  onOrderNow: (product: BatteryProduct, pack: PackOption) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
  onOrderNow
}) => {
  const [selectedPackId, setSelectedPackId] = React.useState<string>(
    product.packOptions.find((p) => p.isPopular)?.id || product.packOptions[0].id
  );
  const [isAdded, setIsAdded] = React.useState(false);

  const currentPack = product.packOptions.find((p) => p.id === selectedPackId) || product.packOptions[0];
  const unitPrice = Math.round(currentPack.price / currentPack.count);

  const handleAdd = () => {
    onAddToCart(product, currentPack);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const shelfLabel = product.isSolar
    ? `Bền ${product.shelfLifeYears} năm`
    : `Lưu ${product.shelfLifeText || (product.shelfLifeYears < 1 ? `${Math.round(product.shelfLifeYears * 12)} tháng` : `${product.shelfLifeYears} năm`)}`;

  const unitWord = product.isSolar
    ? 'tấm'
    : ['lead-acid-vrla', 'lifepo4', 'solid-state'].includes(product.chemistry) ||
      product.size.startsWith('Na-12V') ||
      product.size.startsWith('Na-24V')
    ? 'bình'
    : 'viên';

  return (
    <div className="group bg-slate-900 rounded-3xl border border-slate-800 hover:border-sky-400/80 shadow-lg hover:shadow-[0_14px_30px_-8px_rgba(14,165,233,0.22),0_8px_16px_-6px_rgba(2,6,23,0.6)] transition-all duration-200 ease-out flex flex-col justify-between overflow-hidden text-white">
      {/* Clean Top Metadata Strip (Zero overlap with battery visual) */}
      <div className="px-4 pt-3.5 pb-2 flex items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-950/60">
        <span className="text-xs font-extrabold text-sky-400 tabular-nums truncate">
          {product.code}
        </span>

        <div className="flex items-center gap-1 text-xs font-bold text-slate-200 tabular-nums shrink-0">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{product.rating}</span>
          <span className="text-[11px] text-slate-400 font-normal">({product.reviewCount})</span>
        </div>
      </div>

      {/* Dark Studio Visual Stage with Radial Rim Spotlight */}
      <div
        onClick={() => onViewDetails(product)}
        className="py-2 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.2)_0%,rgba(30,41,59,0.85)_58%,rgba(15,23,42,1)_100%)] border-b border-slate-800/80 flex items-center justify-center cursor-pointer relative overflow-hidden group-hover:bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.28)_0%,rgba(30,41,59,0.9)_58%,rgba(15,23,42,1)_100%)] transition-colors"
      >
        <div className="w-full transform group-hover:scale-[1.03] transition-transform duration-200">
          <BatteryVisual
            size={product.size}
            chemistry={product.chemistry}
            voltage={product.voltage}
            name={product.name}
            isPack={true}
            packCount={currentPack.count}
          />
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 pt-3.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean Unboxed Technical Metadata */}
          <div className="flex items-center gap-1.5 mb-2 flex-wrap text-xs">
            <span className="tabular-nums font-black text-sky-300 bg-slate-950 border border-slate-700/80 px-2 py-0.5 rounded-md">
              {product.size}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="font-extrabold text-sky-400 tabular-nums">
              {product.voltage}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-400 font-medium tabular-nums">
              {shelfLabel}
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onViewDetails(product)}
            className="font-black text-white text-base sm:text-lg group-hover:text-sky-400 transition-colors cursor-pointer leading-snug line-clamp-2"
          >
            <FormattedProductName name={product.name} hClassName="text-sky-400" />
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Technical Specs Summary */}
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-950/75 p-2.5 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-400 block text-[10px]">
                {product.isSolar ? 'Công suất Solar' : 'Dung lượng'}
              </span>
              <strong className="text-white font-bold tabular-nums">{product.capacity}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">
                {product.isSolar ? 'Chuẩn bảo vệ' : product.isRechargeable ? 'Khả năng nạp sạc' : 'Chống rò rỉ'}
              </span>
              <strong className="text-emerald-400 font-bold tabular-nums">
                {product.isSolar
                  ? 'Kháng nước IP68'
                  : product.isRechargeable
                  ? `Tái sạc ${product.rechargeCycles ? `${product.rechargeCycles.toLocaleString()} lần` : '500+ lần'}`
                  : '100% An toàn'}
              </strong>
            </div>
          </div>
        </div>

        {/* Pack Option Selector */}
        <div className="mt-4 pt-3.5 border-t border-slate-800">
          <div className="text-xs font-bold text-slate-400 mb-2 flex justify-between items-center">
            <span>Quy cách đóng gói:</span>
            <span className="text-sky-400 font-bold tabular-nums">
              ~{unitPrice.toLocaleString('vi-VN')}₫/{unitWord}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {product.packOptions.map((pack) => {
              const isSelected = pack.id === selectedPackId;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedPackId(pack.id)}
                  className={`p-2 rounded-xl text-xs font-bold text-left transition-colors border cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-xs'
                      : 'bg-slate-950/80 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="truncate text-xs font-bold">{pack.name}</div>
                  <div className={`text-xs font-black mt-0.5 tabular-nums ${isSelected ? 'text-slate-950' : 'text-white'}`}>
                    {pack.price.toLocaleString('vi-VN')}₫
                  </div>
                </button>
              );
            })}
          </div>

          {/* Price & Action Buttons */}
          <div className="mt-4 pt-3.5 border-t border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xl sm:text-2xl font-black text-white tracking-tight tabular-nums">
                {currentPack.price.toLocaleString('vi-VN')}₫
              </span>

              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="flex items-center gap-1 text-xs text-slate-300 hover:text-sky-400 font-bold transition-colors cursor-pointer py-1 px-2.5 rounded-lg border border-slate-700 hover:border-sky-400 bg-slate-800/80"
              >
                <Info className="w-3.5 h-3.5" />
                <span>Chi tiết</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm transition-colors cursor-pointer border whitespace-nowrap ${
                  isAdded
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 hover:border-slate-500'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-100" />
                    <span>Đã thêm</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 text-sky-400" />
                    <span>Thêm giỏ</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOrderNow(product, currentPack)}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs sm:text-sm transition-colors shadow-xs cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                <span>Đặt hàng</span>
              </button>
            </div>
          </div>

          {/* Clean Status Note */}
          <div className="mt-2.5 text-[11px] text-slate-400 text-center font-semibold truncate">
            {product.isSolar
              ? 'Tấm pin quang điện Solar chính hãng HBattery'
              : product.isRechargeable
              ? `Pin & ắc quy sạc lại · Tái nạp ${product.rechargeCycles ? `${product.rechargeCycles.toLocaleString()} lần` : 'nhiều lần'}`
              : 'Pin dùng 1 lần chính hãng HBattery · Chống rò rỉ 100%'}
          </div>
        </div>
      </div>
    </div>
  );
};
