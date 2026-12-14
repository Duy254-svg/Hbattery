/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PRODUCTS, CHEMISTRY_INFOS } from './data/products';
import { BatteryProduct, BatterySize, CartItem, PackOption } from './types/battery';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { SpecComparisonModal } from './components/SpecComparisonModal';
import { BatteryGuideSection } from './components/BatteryGuideSection';
import { BatteryRecycleSection } from './components/BatteryRecycleSection';
import { BatteryRecycleModal } from './components/BatteryRecycleModal';
import { BatteryGameModal } from './components/BatteryGameModal';
import { CustomerReviews } from './components/CustomerReviews';
import { Footer } from './components/Footer';
import { SizeSelector, SIZE_GROUPS, matchesSizeGroup, matchesSizeItem } from './components/SizeSelector';
import { BatteryLongevityCalculator } from './components/BatteryLongevityCalculator';
import { BatteryPrincipleTab } from './components/BatteryPrincipleTab';
import { SlidersHorizontal, AlertCircle, Calculator, Gamepad2, FlaskConical, ArrowLeft, LayoutGrid } from 'lucide-react';

export default function App() {
  // Products
  const [products] = React.useState<BatteryProduct[]>(PRODUCTS);

  // Filters & Search
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedChemistry, setSelectedChemistry] = React.useState('all');
  const [selectedSize, setSelectedSize] = React.useState<BatterySize | 'all'>('all');
  const [selectedGroupId, setSelectedGroupId] = React.useState<string>('all');
  const [showAllCatalog, setShowAllCatalog] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');

  // Main View Tab
  const [activeTab, setActiveTab] = React.useState<'catalog' | 'principle'>('catalog');

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isSpecComparisonOpen, setIsSpecComparisonOpen] = React.useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [isRecycleModalOpen, setIsRecycleModalOpen] = React.useState(false);
  const [isGameModalOpen, setIsGameModalOpen] = React.useState(false);
  const [recycleModalTab, setRecycleModalTab] = React.useState<'points' | 'impact' | 'guide'>('points');
  const [detailProduct, setDetailProduct] = React.useState<BatteryProduct | null>(null);
  const [confirmedOrder, setConfirmedOrder] = React.useState<any>(null);
  const [itemsToCheckout, setItemsToCheckout] = React.useState<CartItem[] | null>(null);

  const handleOpenRecycleModal = (tab: 'points' | 'impact' | 'guide' = 'points') => {
    setRecycleModalTab(tab);
    setIsRecycleModalOpen(true);
  };

  // Toast notification
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Cart State with localStorage persistence
  const [cart, setCart] = React.useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hbattery_cart');
      return saved ? JSON.parse(saved) : [
        { productId: 'h-aa-alkaline', packId: 'p-4', quantity: 2, selected: true },
        { productId: 'h-cr2032-coin', packId: 'p-5', quantity: 1, selected: true }
      ];
    } catch {
      return [];
    }
  });

  // Coupon state
  const [discountCode, setDiscountCode] = React.useState('');
  const [discountPercent, setDiscountPercent] = React.useState(0);

  // Sync cart to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('hbattery_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Cart operations
  const handleAddToCart = (product: BatteryProduct, pack: PackOption, quantity: number = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.packId === pack.id
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
          selected: true
        };
        return next;
      } else {
        return [...prev, { productId: product.id, packId: pack.id, quantity, selected: true }];
      }
    });
    showToast(`✓ Đã thêm ${pack.name} ${product.name} vào giỏ hàng`);
  };

  const handleBuyNow = (product: BatteryProduct, pack: PackOption, quantity: number = 1) => {
    handleAddToCart(product, pack, quantity);
    setItemsToCheckout([{ productId: product.id, packId: pack.id, quantity, selected: true }]);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, packId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, packId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.packId === packId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleToggleSelectItem = (productId: string, packId: string) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.packId === packId) {
          const current = item.selected !== false;
          return { ...item, selected: !current };
        }
        return item;
      })
    );
  };

  const handleToggleSelectAll = (selectAll: boolean) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected: selectAll })));
  };

  const handleUpdateCartItem = (
    productId: string,
    oldPackId: string,
    newPackId: string,
    quantity: number,
    note?: string
  ) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, oldPackId);
      return;
    }
    setCart((prev) => {
      if (oldPackId !== newPackId) {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.packId === newPackId
        );
        if (existingIndex > -1) {
          return prev
            .filter((item) => !(item.productId === productId && item.packId === oldPackId))
            .map((item) => {
              if (item.productId === productId && item.packId === newPackId) {
                return {
                  ...item,
                  quantity: item.quantity + quantity,
                  note: note || item.note,
                  selected: true
                };
              }
              return item;
            });
        } else {
          return prev.map((item) =>
            item.productId === productId && item.packId === oldPackId
              ? { ...item, packId: newPackId, quantity, note, selected: true }
              : item
          );
        }
      } else {
        return prev.map((item) =>
          item.productId === productId && item.packId === oldPackId
            ? { ...item, quantity, note }
            : item
        );
      }
    });
    showToast('✓ Đã cập nhật sản phẩm trong giỏ hàng');
  };

  const handleRemoveItem = (productId: string, packId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.packId === packId))
    );
  };

  const handleProceedCheckout = (selectedItems?: CartItem[]) => {
    const active = selectedItems || cart.filter((item) => item.selected !== false);
    if (active.length === 0) {
      showToast('⚠ Vui lòng chọn ít nhất 1 sản phẩm để đặt hàng');
      return;
    }
    setItemsToCheckout(active);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleDirectCheckoutItem = (item: CartItem) => {
    setItemsToCheckout([item]);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleApplyDiscount = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'HBATTERY10' || clean === 'HBATTERY_HERO_10') {
      setDiscountCode(clean);
      setDiscountPercent(10);
    } else if (clean === 'HBATTERY_HERO_5') {
      setDiscountCode(clean);
      setDiscountPercent(5);
    } else if (clean === 'HBATTERY_MASTER_15') {
      setDiscountCode(clean);
      setDiscountPercent(15);
    } else if (clean === 'FREESHIP') {
      setDiscountCode('FREESHIP');
      setDiscountPercent(0);
    }
  };

  const handleOrderSuccess = (order: any) => {
    setConfirmedOrder(order);
    if (itemsToCheckout && itemsToCheckout.length > 0) {
      setCart((prev) =>
        prev.filter(
          (item) =>
            !itemsToCheckout.some(
              (o) => o.productId === item.productId && o.packId === item.packId
            )
        )
      );
    } else {
      setCart([]);
    }
    setItemsToCheckout(null);
    setIsCheckoutOpen(false);
  };

  const isCatalogBrowseActive =
    showAllCatalog ||
    selectedChemistry !== 'all' ||
    selectedGroupId !== 'all' ||
    selectedSize !== 'all' ||
    searchQuery.trim().length > 0;

  const handleReturnHome = () => {
    setShowAllCatalog(false);
    setSearchQuery('');
    setSelectedChemistry('all');
    setSelectedGroupId('all');
    setSelectedSize('all');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAllCatalog = () => {
    setShowAllCatalog(true);
    setSelectedChemistry('all');
    setSelectedGroupId('all');
    setSelectedSize('all');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChemistryImmediate = (chem: string) => {
    setShowAllCatalog(chem === 'all');
    setSelectedChemistry(chem);
    setSelectedGroupId('all');
    setSelectedSize('all');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGroupAndSizeImmediate = (groupId: string, size: BatterySize | 'all') => {
    setShowAllCatalog(false);
    setSelectedChemistry('all');
    setSelectedGroupId(groupId);
    setSelectedSize(size);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSizeImmediate = (sz: BatterySize | 'all') => {
    setShowAllCatalog(false);
    setSelectedGroupId('all');
    setSelectedChemistry('all');
    setSelectedSize(sz);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered Products
  const filteredProducts = React.useMemo(() => {
    return products.filter((p) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.size.toLowerCase().includes(q) ||
          p.capacity.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.recommendedDevices.some((d) => d.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // Chemistry
      if (selectedChemistry !== 'all') {
        if (selectedChemistry === 'nimh') {
          if (p.chemistry !== 'nimh' && p.chemistry !== 'nicd') {
            return false;
          }
        } else if (p.chemistry !== selectedChemistry) {
          return false;
        }
      }

      // Group & Size
      if (selectedGroupId !== 'all') {
        const group = SIZE_GROUPS.find((g) => g.id === selectedGroupId);
        if (group) {
          if (selectedSize !== 'all') {
            const item = group.sizes.find((s) => s.size === selectedSize);
            if (item && !matchesSizeItem(p, item, group)) {
              return false;
            }
          } else if (!matchesSizeGroup(p, selectedGroupId)) {
            return false;
          }
        }
      } else if (selectedSize !== 'all' && p.size !== selectedSize) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') {
        return a.packOptions[0].price - b.packOptions[0].price;
      }
      if (sortBy === 'price-desc') {
        return b.packOptions[0].price - a.packOptions[0].price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return b.reviewCount - a.reviewCount; // popular
    });
  }, [products, searchQuery, selectedChemistry, selectedSize, selectedGroupId, sortBy]);

  const activeGroup = React.useMemo(
    () => SIZE_GROUPS.find((g) => g.id === selectedGroupId),
    [selectedGroupId]
  );

  const chemistrySizes = React.useMemo(() => {
    if (selectedChemistry === 'all') return [];
    const seen = new Set<BatterySize>();
    products.forEach((p) => {
      const matchChem =
        selectedChemistry === 'nimh'
          ? p.chemistry === 'nimh' || p.chemistry === 'nicd'
          : p.chemistry === selectedChemistry;
      if (matchChem) seen.add(p.size);
    });
    return Array.from(seen);
  }, [products, selectedChemistry]);

  const catalogHeadingTitle = React.useMemo(() => {
    if (searchQuery.trim()) return `Kết quả cho "${searchQuery.trim()}"`;
    if (activeGroup) return activeGroup.name;
    if (selectedChemistry !== 'all') {
      const chemInfo = CHEMISTRY_INFOS[selectedChemistry as keyof typeof CHEMISTRY_INFOS];
      return chemInfo?.title || selectedChemistry.toUpperCase();
    }
    if (selectedSize !== 'all') return `Dòng Pin & Ắc Quy Mã ${selectedSize}`;
    return 'Tất Cả Pin & Ắc Quy Chính Hãng';
  }, [searchQuery, activeGroup, selectedChemistry, selectedSize]);

  const totalCartUnits = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 border border-slate-700 animate-in fade-in slide-in-from-bottom duration-200">
          <span className="w-2 h-2 rounded-full bg-sky-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        cartCount={totalCartUnits}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activeTab !== 'catalog') setActiveTab('catalog');
          if (q.trim()) window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedChemistry={selectedChemistry}
        onSelectChemistry={handleSelectChemistryImmediate}
        onOpenRecycleModal={handleOpenRecycleModal}
        onOpenGameModal={() => setIsGameModalOpen(true)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        showAllCatalog={showAllCatalog}
        onShowAllCatalog={handleOpenAllCatalog}
        onReturnHome={handleReturnHome}
      />

      {activeTab === 'principle' ? (
        <main className="flex-1 w-full">
          <BatteryPrincipleTab
            onSelectChemistryAndShop={handleSelectChemistryImmediate}
            onBackToCatalog={handleReturnHome}
          />
        </main>
      ) : isCatalogBrowseActive ? (
        /* Immediate Top-of-Viewport Dark Catalog Results (No HeroBanner or Suggestion Wall in front) */
        <div className="flex-1 w-full bg-slate-950 text-white">
          <main id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
            <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-xl mb-6 space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleReturnHome}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-sky-400" />
                    <span>Trang chủ</span>
                  </button>
                  <h1 className="text-lg sm:text-xl font-black text-white">
                    {catalogHeadingTitle}
                  </h1>
                  <span className="text-xs bg-sky-500/15 text-sky-300 border border-sky-500/30 px-2.5 py-0.5 rounded-full font-bold tabular-nums">
                    {filteredProducts.length} sản phẩm
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400 font-medium text-xs">Sắp xếp:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-slate-800 border border-slate-700 text-white font-bold rounded-xl px-3 py-1.5 text-xs outline-none focus:border-sky-400 cursor-pointer"
                    >
                      <option value="popular">Phổ biến nhất</option>
                      <option value="rating">Đánh giá cao nhất</option>
                      <option value="price-asc">Giá từ thấp đến cao</option>
                      <option value="price-desc">Giá từ cao đến thấp</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSpecComparisonOpen(true)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
                    <span>So sánh</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('principle');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-sky-400" />
                    <span>PTHH</span>
                  </button>
                </div>
              </div>

              {/* Inline Sub-Size Filter Chips for the Selected Category or Chemistry */}
              {activeGroup && activeGroup.sizes.length > 1 && (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSize('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                      selectedSize === 'all'
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-[0_0_12px_rgba(14,165,233,0.3)]'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    }`}
                  >
                    Tất cả ({products.filter((p) => matchesSizeGroup(p, activeGroup.id)).length})
                  </button>
                  {activeGroup.sizes.map((item) => {
                    const count = products.filter((p) => matchesSizeItem(p, item, activeGroup)).length;
                    if (count === 0) return null;
                    return (
                      <button
                        type="button"
                        key={item.size}
                        onClick={() => setSelectedSize(selectedSize === item.size ? 'all' : item.size)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer border ${
                          selectedSize === item.size
                            ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-[0_0_12px_rgba(14,165,233,0.3)]'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                        }`}
                      >
                        {item.label} ({count})
                      </button>
                    );
                  })}
                </div>
              )}

              {!activeGroup && selectedChemistry !== 'all' && chemistrySizes.length > 1 && (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSize('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                      selectedSize === 'all'
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-[0_0_12px_rgba(14,165,233,0.3)]'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    }`}
                  >
                    Tất cả mã
                  </button>
                  {chemistrySizes.map((sz) => (
                    <button
                      type="button"
                      key={sz}
                      onClick={() => setSelectedSize(selectedSize === sz ? 'all' : sz)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer border ${
                        selectedSize === sz
                          ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-[0_0_12px_rgba(14,165,233,0.3)]'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-slate-900 rounded-3xl border border-slate-800 p-8">
                <AlertCircle className="w-12 h-12 text-sky-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">
                  Không tìm thấy dòng pin phù hợp
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Vui lòng thử từ khóa khác hoặc quay lại chọn danh mục pin.
                </p>
                <button
                  type="button"
                  onClick={handleReturnHome}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black transition-colors cursor-pointer"
                >
                  Quay lại danh mục chính
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(prod, pack) => handleAddToCart(prod, pack, 1)}
                    onViewDetails={(prod) => setDetailProduct(prod)}
                    onOrderNow={(prod, pack) => handleBuyNow(prod, pack, 1)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      ) : (
        <>
          {/* Hero Banner */}
          <HeroBanner onFilterSize={handleSelectSizeImmediate} />

          {/* Dark Size Selector Ecosystem View (Matches dark screenshot layout, zero default product suggestion wall) */}
          <div className="w-full bg-slate-950 border-b border-slate-800/80">
            <main id="category-directory-section" className="scroll-mt-28 flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
              <div className="bg-slate-900 rounded-3xl p-5 border border-slate-800 shadow-xl space-y-5 text-white">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-white flex flex-wrap items-center gap-2">
                      <span>Hệ Sinh Thái Pin &amp; Năng Lượng Toàn Diện</span>
                      <span className="inline-flex items-center">
                        <span className="text-sky-400 font-black">H</span>
                        <span className="font-extrabold text-white">Battery</span>
                      </span>
                      <span className="text-xs bg-sky-500/15 text-sky-300 border border-sky-500/30 px-2.5 py-0.5 rounded-full font-bold tabular-nums">
                        {products.length} sản phẩm
                      </span>
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Pin dùng 1 lần • Pin công nghiệp Li-SOCl2 • Pin Lithium FR20 • Pin sạc NiMH, Li-ion, Na-ion • Tấm pin SolarPro • Ắc quy LiFePO4, VRLA AGM
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenAllCatalog}
                      className="px-3.5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <LayoutGrid className="w-4 h-4" />
                      <span>Xem tất cả {products.length} SP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const calc = document.getElementById('longevity-calculator-section');
                        calc?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Calculator className="w-4 h-4 text-sky-400" />
                      <span>Máy tính tuổi thọ pin</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSpecComparisonOpen(true)}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                      <span>So sánh công nghệ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('principle');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FlaskConical className="w-4 h-4 text-sky-400" />
                      <span>Cách hoạt động &amp; PTHH</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsGameModalOpen(true)}
                      className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Gamepad2 className="w-4 h-4" />
                      <span>Game -15%</span>
                    </button>
                  </div>
                </div>

                <SizeSelector
                  selectedSize={selectedSize}
                  onSelectSize={setSelectedSize}
                  selectedChemistry={selectedChemistry}
                  onSelectChemistry={handleSelectChemistryImmediate}
                  selectedGroupId={selectedGroupId}
                  onSelectGroupId={setSelectedGroupId}
                  onOpenAllCatalog={handleOpenAllCatalog}
                  onSelectGroupAndSize={handleSelectGroupAndSizeImmediate}
                  products={products}
                />
              </div>
            </main>
          </div>

          {/* Battery Longevity Calculator Section */}
          <div id="longevity-calculator-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <BatteryLongevityCalculator
              products={products}
              onAddToCart={(prod, pack) => handleAddToCart(prod, pack, 1)}
              onViewDetails={(prod) => setDetailProduct(prod)}
            />
          </div>

          {/* Safety & Educational Guide */}
          <BatteryGuideSection onOpenRecycleModal={handleOpenRecycleModal} />

          {/* Dedicated Battery Recycling & Environmental Impact Section */}
          <BatteryRecycleSection onOpenRecycleModal={handleOpenRecycleModal} />

          {/* Verified Customer Reviews */}
          <CustomerReviews />
        </>
      )}

      {/* Footer */}
      <Footer
        onFilterSize={handleSelectSizeImmediate}
        onOpenSpecModal={() => setIsSpecComparisonOpen(true)}
        onOpenRecycleModal={handleOpenRecycleModal}
        onOpenPrincipleTab={() => {
          setActiveTab('principle');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={(prod, pack, qty) => handleAddToCart(prod, pack, qty)}
        onBuyNow={(prod, pack, qty) => handleBuyNow(prod, pack, qty)}
      />

      {/* Dedicated Battery Recycling, Impact Facts & Collection Points Modal */}
      <BatteryRecycleModal
        isOpen={isRecycleModalOpen}
        onClose={() => setIsRecycleModalOpen(false)}
        initialTab={recycleModalTab}
      />

      {/* Spec Comparison Modal */}
      <SpecComparisonModal
        isOpen={isSpecComparisonOpen}
        onClose={() => setIsSpecComparisonOpen(false)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={handleProceedCheckout}
        onDirectCheckoutItem={handleDirectCheckoutItem}
        onUpdateCartItem={handleUpdateCartItem}
        onToggleSelectItem={handleToggleSelectItem}
        onToggleSelectAll={handleToggleSelectAll}
        discountCode={discountCode}
        onApplyDiscount={handleApplyDiscount}
        discountPercent={discountPercent}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setItemsToCheckout(null);
        }}
        cart={itemsToCheckout || cart.filter((item) => item.selected !== false)}
        products={products}
        discountPercent={discountPercent}
        discountCode={discountCode}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Order Success Modal */}
      <OrderSuccessModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
      />

      {/* Mini Game Modal: Battery Hero */}
      <BatteryGameModal
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
        onApplyRewardDiscount={(code, percent) => {
          handleApplyDiscount(code);
          showToast(`✓ Đã áp dụng mã ${code} giảm ${percent}% vào giỏ hàng!`);
          setIsCartOpen(true);
        }}
      />

    </div>
  );
}
