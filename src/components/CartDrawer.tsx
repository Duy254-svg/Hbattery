import React from 'react';
import { CartItem, BatteryProduct, PackOption } from '../types/battery';
import { FormattedProductName } from './BrandLogo';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Tag, 
  ShieldCheck, 
  Check, 
  Edit3, 
  CheckSquare, 
  Square, 
  Zap, 
  Save, 
  FileText,
  AlertCircle
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: BatteryProduct[];
  onUpdateQuantity: (productId: string, packId: string, quantity: number) => void;
  onRemoveItem: (productId: string, packId: string) => void;
  onProceedCheckout: (selectedItems?: CartItem[]) => void;
  onDirectCheckoutItem?: (item: CartItem) => void;
  onUpdateCartItem?: (productId: string, oldPackId: string, newPackId: string, quantity: number, note?: string) => void;
  onToggleSelectItem?: (productId: string, packId: string) => void;
  onToggleSelectAll?: (selectAll: boolean) => void;
  discountCode: string;
  onApplyDiscount: (code: string) => void;
  discountPercent: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
  onDirectCheckoutItem,
  onUpdateCartItem,
  onToggleSelectItem,
  onToggleSelectAll,
  discountCode,
  onApplyDiscount,
  discountPercent
}) => {
  const [couponInput, setCouponInput] = React.useState('');
  const [couponMsg, setCouponMsg] = React.useState('');

  // Editing state for an item in the cart: key = `${productId}-${packId}`
  const [editingKey, setEditingKey] = React.useState<string | null>(null);
  const [editPackId, setEditPackId] = React.useState<string>('');
  const [editQuantity, setEditQuantity] = React.useState<number>(1);
  const [editNote, setEditNote] = React.useState<string>('');

  if (!isOpen) return null;

  // Selected items logic: if item.selected is undefined, treat as true
  const selectedItems = cart.filter(item => item.selected !== false);
  const isAllSelected = cart.length > 0 && selectedItems.length === cart.length;
  const isNoneSelected = selectedItems.length === 0;

  // Calculate totals for SELECTED items only
  const subtotal = selectedItems.reduce((acc, item) => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return acc;
    const pack = product.packOptions.find(p => p.id === item.packId);
    if (!pack) return acc;
    return acc + pack.price * item.quantity;
  }, 0);

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const freeShippingThreshold = 200000;
  const isFreeShipping = subtotal >= freeShippingThreshold || discountCode === 'FREESHIP';
  const shippingFee = subtotal === 0 ? 0 : (isFreeShipping ? 0 : 25000);
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponInput.trim().toUpperCase();
    if (clean === 'HBATTERY10' || clean === 'HBATTERY_HERO_10') {
      onApplyDiscount(clean);
      setCouponMsg('✓ Áp dụng mã giảm 10% thành công!');
    } else if (clean === 'HBATTERY_HERO_5') {
      onApplyDiscount(clean);
      setCouponMsg('✓ Áp dụng mã giảm 5% thành công!');
    } else if (clean === 'HBATTERY_MASTER_15') {
      onApplyDiscount(clean);
      setCouponMsg('✓ Áp dụng mã VIP HBATTERY_MASTER_15 giảm 15% thành công!');
    } else if (clean === 'FREESHIP') {
      onApplyDiscount(clean);
      setCouponMsg('✓ Miễn phí vận chuyển toàn quốc!');
    } else {
      setCouponMsg('✕ Mã không hợp lệ. Hãy thử chơi Mini Game để săn mã giảm đến 15%!');
    }
  };

  const startEditing = (item: CartItem) => {
    const key = `${item.productId}-${item.packId}`;
    setEditingKey(key);
    setEditPackId(item.packId);
    setEditQuantity(item.quantity);
    setEditNote(item.note || '');
  };

  const cancelEditing = () => {
    setEditingKey(null);
    setEditPackId('');
    setEditQuantity(1);
    setEditNote('');
  };

  const saveEditing = (item: CartItem) => {
    if (onUpdateCartItem) {
      onUpdateCartItem(item.productId, item.packId, editPackId, Math.max(1, editQuantity), editNote.trim());
    } else {
      if (editQuantity !== item.quantity) {
        onUpdateQuantity(item.productId, item.packId, Math.max(1, editQuantity));
      }
    }
    setEditingKey(null);
  };

  const handleToggleAll = () => {
    if (onToggleSelectAll) {
      onToggleSelectAll(!isAllSelected);
    }
  };

  const handleToggleItem = (productId: string, packId: string) => {
    if (onToggleSelectItem) {
      onToggleSelectItem(productId, packId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-xs flex justify-end">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white shadow-2xl flex flex-col h-full z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-950 text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-sky-400" />
            <h3 className="font-bold text-base sm:text-lg text-white">
              Giỏ Hàng Pin <span className="text-sky-400 font-black">H</span>Battery
            </h3>
            <span className="bg-sky-500/20 text-sky-300 text-xs font-bold px-2 py-0.5 rounded-full border border-sky-400/30">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} gói
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selection Toolbar: Chọn tất cả & Thống kê đã chọn */}
        {cart.length > 0 && (
          <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs shrink-0">
            <button
              onClick={handleToggleAll}
              className="flex items-center gap-2 font-bold text-slate-800 hover:text-sky-600 transition-colors cursor-pointer"
            >
              {isAllSelected ? (
                <CheckSquare className="w-4 h-4 text-sky-600" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>Chọn tất cả ({cart.length} sản phẩm)</span>
            </button>

            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">Đã chọn:</span>
              <span className={`tabular-nums font-black px-2 py-0.5 rounded-md text-[11px] ${
                selectedItems.length > 0
                  ? 'bg-sky-500 text-slate-950 shadow-xs'
                  : 'bg-slate-200 text-slate-500'
              }`}>
                {selectedItems.length} / {cart.length} món
              </span>
            </div>
          </div>
        )}

        {/* Free Shipping Progress bar */}
        {cart.length > 0 && (
          <div className="bg-sky-50 p-3 border-b border-sky-100 text-xs shrink-0">
            <div className="flex items-center justify-between mb-1.5 font-bold text-slate-700">
              <span className="flex items-center gap-1.5 text-sky-800">
                <Truck className="w-4 h-4 text-sky-500" />
                {isFreeShipping 
                  ? '🎉 Bạn đã đủ điều kiện MIỄN PHÍ VẬN CHUYỂN!' 
                  : `Chọn thêm ${(freeShippingThreshold - subtotal).toLocaleString('vi-VN')}₫ để FREESHIP`}
              </span>
              <span className="text-sky-600 font-extrabold">
                {Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%
              </span>
            </div>
            <div className="w-full bg-sky-200/80 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-sky-500 to-sky-600 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-slate-700 font-bold text-base">Giỏ hàng của bạn đang trống</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Khám phá hệ sinh thái pin & ắc quy chính hãng HBattery với các dòng pin dùng 1 lần, pin sạc chu kỳ cao, ắc quy khô và tấm pin mặt trời.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-sky-600 transition-colors cursor-pointer"
              >
                Tiếp tục mua hàng
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find(p => p.id === item.productId);
              if (!product) return null;
              const pack = product.packOptions.find(p => p.id === item.packId) || product.packOptions[0];
              const isSelected = item.selected !== false;
              const itemKey = `${item.productId}-${item.packId}`;
              const isEditing = editingKey === itemKey;

              return (
                <div
                  key={itemKey}
                  className={`p-3.5 rounded-2xl border transition-all duration-200 relative group ${
                    isSelected
                      ? 'bg-white border-sky-400 shadow-md ring-1 ring-sky-300/40'
                      : 'bg-slate-50 border-slate-200/80 opacity-75'
                  }`}
                >
                  {/* Top Row: Checkbox, Name, and Quick Actions */}
                  <div className="flex items-start gap-3">
                    {/* Item Checkbox */}
                    <button
                      type="button"
                      onClick={() => handleToggleItem(item.productId, item.packId)}
                      className="mt-0.5 text-slate-400 hover:text-sky-600 transition-colors cursor-pointer shrink-0"
                      title={isSelected ? 'Bỏ chọn đặt hàng' : 'Chọn đặt hàng món này'}
                    >
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 text-sky-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 hover:text-slate-600" />
                      )}
                    </button>

                    {/* Miniature Size Badge */}
                    <div className="w-11 h-13 bg-slate-950 rounded-xl flex flex-col items-center justify-center text-white shrink-0 shadow-xs border border-slate-800">
                      <span className="text-sky-400 font-black text-xs leading-none">H</span>
                      <span className="tabular-nums font-black text-[10px] text-white mt-0.5">{product.size}</span>
                    </div>

                    {/* Product Name & Series */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm truncate">
                          <FormattedProductName name={product.name} hClassName="text-sky-500" />
                        </h4>
                        
                        {/* Action buttons: Edit and Remove */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => isEditing ? cancelEditing() : startEditing(item)}
                            className={`p-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors ${
                              isEditing 
                                ? 'bg-amber-100 text-amber-800' 
                                : 'text-slate-400 hover:text-sky-600 hover:bg-slate-100'
                            }`}
                            title="Chỉnh sửa quy cách, số lượng hoặc ghi chú"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span className="text-[10px] hidden sm:inline">{isEditing ? 'Đóng' : 'Sửa'}</span>
                          </button>
                          <button
                            onClick={() => onRemoveItem(item.productId, item.packId)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50"
                            title="Xóa khỏi giỏ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Display Current Pack and Voltage */}
                      {!isEditing && (
                        <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2 flex-wrap">
                          <span>Quy cách: <strong className="text-slate-800">{pack.name}</strong></span>
                          <span className="text-slate-300">•</span>
                          <span className="text-sky-700 tabular-nums font-semibold">{product.voltage}</span>
                        </div>
                      )}

                      {/* Display Note if exists */}
                      {!isEditing && item.note && (
                        <div className="mt-1.5 text-[11px] text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-2 py-0.5 flex items-center gap-1.5 font-medium">
                          <FileText className="w-3 h-3 text-amber-600 shrink-0" />
                          <span className="truncate">Ghi chú: {item.note}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* EDIT MODE PANEL: Allows changing pack option, typing quantity, and adding notes */}
                  {isEditing ? (
                    <div className="mt-3 pt-3 border-t border-amber-200 bg-amber-50/60 -mx-3.5 -mb-3.5 p-3.5 rounded-b-2xl space-y-3">
                      <div className="flex items-center justify-between text-xs font-black text-amber-950">
                        <span className="flex items-center gap-1">
                          <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                          Chỉnh sửa sản phẩm
                        </span>
                        <span className="text-[11px] text-slate-500 font-normal">Mã: {product.size}</span>
                      </div>

                      {/* 1. Change Pack Option */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Đổi quy cách đóng gói:
                        </label>
                        <select
                          value={editPackId}
                          onChange={(e) => setEditPackId(e.target.value)}
                          className="w-full bg-white text-xs font-bold text-slate-900 border border-slate-300 rounded-xl px-2.5 py-2 outline-none focus:border-sky-500"
                        >
                          {product.packOptions.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.name} — {opt.price.toLocaleString('vi-VN')}₫ {opt.isPopular ? '(Phổ biến)' : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* 2. Direct Quantity Input */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Số lượng đặt mua:
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center bg-white rounded-xl border border-slate-300 px-1 py-1">
                            <button
                              type="button"
                              onClick={() => setEditQuantity(Math.max(1, editQuantity - 1))}
                              className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-sky-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              max={999}
                              value={editQuantity}
                              onChange={(e) => setEditQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                              className="w-14 text-center font-black text-xs sm:text-sm text-slate-900 outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setEditQuantity(editQuantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-sky-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Quick quantity shortcuts */}
                          <div className="flex items-center gap-1">
                            {[1, 5, 10, 20].map((quick) => (
                              <button
                                key={quick}
                                type="button"
                                onClick={() => setEditQuantity(quick)}
                                className={`text-[10px] tabular-nums font-bold px-2 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                                  editQuantity === quick
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                {quick}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 3. Item Note */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Ghi chú riêng cho sản phẩm này:
                        </label>
                        <input
                          type="text"
                          value={editNote}
                          onChange={(e) => setEditNote(e.target.value)}
                          placeholder="VD: Cần date sản xuất mới nhất, lấy kèm kẹp cọc..."
                          className="w-full bg-white text-xs text-slate-900 border border-slate-300 rounded-xl px-2.5 py-1.5 outline-none focus:border-sky-500 placeholder:text-slate-400"
                        />
                      </div>

                      {/* Edit Actions: Save & Cancel */}
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={cancelEditing}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200/80 transition-colors cursor-pointer"
                        >
                          Hủy
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEditing(item)}
                          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs transition-colors shadow-xs cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Lưu thay đổi</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* NORMAL VIEW: Quantity Counter, Price, and "Chọn đặt hàng" controls */
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      {/* Left: Quantity Controls */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1 bg-white rounded-lg border border-slate-200 px-1 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.productId, item.packId, item.quantity - 1)}
                            className="w-5 h-5 flex items-center justify-center text-slate-600 hover:text-sky-600 rounded-sm cursor-pointer"
                            title="Giảm 1"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-6 text-center text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.productId, item.packId, item.quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center text-slate-600 hover:text-sky-600 rounded-sm cursor-pointer"
                            title="Tăng 1"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Order Item Selection Toggle Button */}
                        <button
                          type="button"
                          onClick={() => handleToggleItem(item.productId, item.packId)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all flex items-center gap-1 cursor-pointer border ${
                            isSelected
                              ? 'bg-sky-50 text-sky-800 border-sky-300 hover:bg-sky-100'
                              : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200 hover:text-slate-800'
                          }`}
                          title="Tích chọn hoặc bỏ chọn sản phẩm này khi đặt hàng"
                        >
                          <Check className={`w-3 h-3 ${isSelected ? 'text-sky-600 stroke-[3]' : 'opacity-0'}`} />
                          <span>{isSelected ? 'Đã chọn đặt hàng' : 'Chọn đặt hàng'}</span>
                        </button>
                      </div>

                      {/* Right: Direct Checkout single item & Price */}
                      <div className="flex items-center gap-2">
                        {onDirectCheckoutItem && (
                          <button
                            type="button"
                            onClick={() => onDirectCheckoutItem(item)}
                            className="text-[10px] font-bold text-sky-600 hover:text-sky-700 hover:underline flex items-center gap-0.5 cursor-pointer"
                            title="Đặt mua riêng một mình sản phẩm này"
                          >
                            <Zap className="w-3 h-3 fill-sky-500 text-sky-500" />
                            <span>Đặt riêng</span>
                          </button>
                        )}
                        <div className="text-right">
                          <div className="text-xs sm:text-sm font-black text-slate-950">
                            {(pack.price * item.quantity).toLocaleString('vi-VN')}₫
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

        {/* Coupon Voucher Section */}
        {cart.length > 0 && (
          <div className="p-3.5 bg-slate-50 border-t border-slate-200 shrink-0">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Mã giảm giá (HBATTERY10)"
                  className="w-full bg-white text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-sky-500 uppercase font-bold text-slate-900"
                />
                <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Áp dụng
              </button>
            </form>
            {couponMsg && (
              <p className="text-[11px] text-sky-700 font-semibold mt-1.5">{couponMsg}</p>
            )}
          </div>
        )}

        {/* Footer Checkout Summary (Only calculates for SELECTED items) */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-200 bg-white space-y-3 shrink-0">
            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Tạm tính ({selectedItems.length} món đã chọn):</span>
                <span className="font-bold text-slate-900">{subtotal.toLocaleString('vi-VN')}₫</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Giảm giá voucher ({discountPercent}%):</span>
                  <span>-{discountAmount.toLocaleString('vi-VN')}₫</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Phí giao hàng:</span>
                <span className="font-bold text-slate-900">
                  {subtotal === 0 ? (
                    '0₫'
                  ) : shippingFee === 0 ? (
                    <span className="text-emerald-600 font-extrabold uppercase">Miễn phí</span>
                  ) : (
                    `${shippingFee.toLocaleString('vi-VN')}₫`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-950 pt-2 border-t border-slate-100">
                <span>Tổng thanh toán:</span>
                <span className="text-lg text-sky-600">{total.toLocaleString('vi-VN')}₫</span>
              </div>
            </div>

            {/* Validation warning if no item is selected */}
            {isNoneSelected && (
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Vui lòng tích chọn ít nhất 1 sản phẩm để tiến hành đặt hàng!</span>
              </div>
            )}

            {/* Order Checkout Button */}
            <button
              disabled={isNoneSelected}
              onClick={() => {
                onClose();
                onProceedCheckout(selectedItems);
              }}
              className={`w-full py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                isNoneSelected
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-slate-950 shadow-lg shadow-sky-500/25 cursor-pointer transform hover:-translate-y-0.5'
              }`}
            >
              <span>
                {isNoneSelected 
                  ? 'Chưa chọn sản phẩm nào để đặt hàng' 
                  : `Tiến hành đặt hàng (${selectedItems.length} món • ${total.toLocaleString('vi-VN')}₫)`}
              </span>
              {!isNoneSelected && <ArrowRight className="w-4 h-4 text-slate-950" />}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
              <span>Chính hãng HBattery • Chống rò rỉ đền 100%</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
