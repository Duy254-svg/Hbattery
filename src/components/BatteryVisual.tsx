import React from 'react';
import { BatterySize, ChemistryType } from '../types/battery';
import { HLogoLetter } from './BrandLogo';

interface BatteryVisualProps {
  size: BatterySize;
  chemistry: ChemistryType;
  voltage: string;
  name: string;
  className?: string;
  isPack?: boolean;
  packCount?: number;
}

export const BatteryVisual: React.FC<BatteryVisualProps> = ({
  size,
  chemistry,
  voltage,
  className = '',
  isPack = false,
  packCount = 1
}) => {
  // 1. Solar Panel Photovoltaic
  const isSolar = chemistry === 'solar' || size.startsWith('Solar-');

  if (isSolar) {
    return (
      <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
        <div className="relative w-52 h-40 bg-slate-900 rounded-xl p-2 shadow-[0_16px_34px_rgba(15,23,42,0.28),inset_0_1px_1px_rgba(255,255,255,0.2)] border-2 border-slate-400/70 flex flex-col justify-between overflow-hidden">
          {/* Monocrystalline wafer grid */}
          <div className="grid grid-cols-4 grid-rows-3 gap-1 w-full h-24 bg-slate-950 p-1 rounded-lg border border-slate-800">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-slate-800 via-sky-950 to-slate-950 rounded-xs border border-sky-400/20 relative flex flex-col justify-evenly p-0.5"
              >
                <div className="w-full h-px bg-slate-300/35" />
                <div className="w-full h-px bg-slate-300/35" />
              </div>
            ))}
          </div>

          {/* Lower nameplate */}
          <div className="flex items-center justify-between pt-1.5 border-t border-slate-800">
            <div className="flex items-center gap-0.5">
              <HLogoLetter className="text-base" glow={false} />
              <span className="text-white font-extrabold text-xs tracking-tight">Battery</span>
              <span className="text-[8px] font-black text-amber-400 ml-1 uppercase">SOLAR</span>
            </div>
            <div className="text-right leading-tight">
              <span className="text-[11px] tabular-nums font-black text-sky-400 block">{size}</span>
              <span className="text-[8px] text-slate-400 tabular-nums block">MONO 24.8%</span>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent pointer-events-none" />
        </div>

        {isPack && packCount > 1 && (
          <span className="absolute top-1.5 right-1.5 bg-slate-950 text-sky-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
            x{packCount} tấm
          </span>
        )}
      </div>
    );
  }

  // 2. LiFePO4 Smart Storage & Powerwall
  const isLiFePO4 = chemistry === 'lifepo4' || size.startsWith('LiFePO4-');
  const isSolidState = chemistry === 'solid-state' || size.startsWith('SolidState-');
  const isSodiumPack =
    chemistry === 'na-ion' &&
    (size.startsWith('Na-12V') || size.startsWith('Na-24V') || size.startsWith('Na-48V'));
  const isAccumulator =
    chemistry === 'lead-acid-vrla' ||
    isLiFePO4 ||
    isSolidState ||
    isSodiumPack ||
    size.startsWith('12V-') ||
    size.startsWith('6V-');

  if (isAccumulator) {
    const accentGradient = isSolidState
      ? 'from-cyan-400 via-sky-300 to-cyan-500'
      : isLiFePO4
      ? 'from-emerald-400 via-sky-300 to-emerald-500'
      : isSodiumPack
      ? 'from-teal-400 via-cyan-300 to-teal-500'
      : 'from-sky-500 via-sky-300 to-sky-500';

    const subtitleText = isSolidState
      ? 'SOLID-STATE ASSB · 500 Wh/kg'
      : isLiFePO4
      ? 'LiFePO4 · SMART BMS'
      : isSodiumPack
      ? 'NATRI-ION · -40°C EXTREME'
      : 'VRLA AGM · KÍN KHÍ';

    const footerSpec = isSolidState
      ? `${voltage} · Sạc 10p · 20,000 chu kỳ`
      : isLiFePO4
      ? `${voltage} · 6,000+ chu kỳ`
      : isSodiumPack
      ? `${voltage} · Sạc 15p · Xả 0V`
      : `${voltage} · Tái nạp 500–1,200 lần`;

    const badgeBorder = isSolidState
      ? 'border-cyan-400/50'
      : isLiFePO4
      ? 'border-emerald-400/50'
      : isSodiumPack
      ? 'border-teal-400/50'
      : 'border-sky-400/50';

    const unitLabel = isLiFePO4 ? 'bộ' : isSolidState && size === 'SolidState-Cell' ? 'cell' : 'bình';

    return (
      <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
        <div className="relative flex flex-col items-center">
          {/* Machined Top Terminal Posts & Recessed Carry Bar */}
          <div className="w-44 px-3.5 flex items-end justify-between -mb-px z-10">
            {/* Positive Terminal (+) */}
            <div className="flex flex-col items-center">
              <div className="w-6 h-3.5 bg-gradient-to-b from-red-500 to-red-700 rounded-t-sm border border-red-400/80 shadow-xs flex items-center justify-center">
                <span className="text-[9px] font-black text-white leading-none">+</span>
              </div>
            </div>

            {/* Molded Top Handle Ridge */}
            <div className="w-16 h-2 bg-slate-800 rounded-t-md border-t border-x border-slate-600/80 flex items-center justify-center gap-1">
              <span className="w-6 h-0.5 bg-slate-500 rounded-full" />
            </div>

            {/* Negative Terminal (-) */}
            <div className="flex flex-col items-center">
              <div className="w-6 h-3.5 bg-gradient-to-b from-slate-600 to-slate-800 rounded-t-sm border border-slate-500/80 shadow-xs flex items-center justify-center">
                <span className="text-[9px] font-black text-slate-200 leading-none">−</span>
              </div>
            </div>
          </div>

          {/* Industrial ABS / Anodized Chassis */}
          <div className="w-48 h-40 bg-[linear-gradient(145deg,#1e293b_0%,#0f172a_45%,#020617_100%)] rounded-2xl shadow-[0_18px_36px_rgba(2,6,23,0.34),inset_0_1px_1px_rgba(255,255,255,0.16)] border border-slate-700/90 p-3 flex flex-col justify-between relative overflow-hidden">
            {/* Side structural ribs */}
            <div className="absolute left-1.5 top-5 bottom-5 w-1 bg-white/[0.06] rounded-full" />
            <div className="absolute right-1.5 top-5 bottom-5 w-1 bg-white/[0.06] rounded-full" />

            {/* Top Color-Coded Accent Bar */}
            <div className={`w-full h-1.5 bg-gradient-to-r ${accentGradient} rounded-full`} />

            {/* Clean Front Nameplate */}
            <div className="flex flex-col items-center my-auto z-10 text-center">
              <div className="flex items-center gap-0.5 leading-none">
                <HLogoLetter className="text-2xl" glow={false} />
                <span className="text-white font-black text-base tracking-tight">Battery</span>
              </div>

              <span className="text-[8px] font-extrabold text-slate-300 uppercase tracking-wider mt-1 whitespace-nowrap">
                {subtitleText}
              </span>

              <div
                className={`mt-1.5 tabular-nums font-black text-white text-sm tracking-wide bg-slate-950/95 px-3 py-1 rounded-lg border ${badgeBorder} shadow-inner whitespace-nowrap`}
              >
                {size}
              </div>
            </div>

            {/* Single Clean Spec Bar */}
            <div className="w-full bg-slate-950/90 border border-slate-800 rounded-lg px-2 py-1 text-center text-[9px] text-sky-300 font-bold tabular-nums whitespace-nowrap truncate z-10">
              {footerSpec}
            </div>

            {/* Subtle metallic diagonal sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent pointer-events-none" />
          </div>
        </div>

        {isPack && packCount > 1 && (
          <span className="absolute top-1.5 right-1.5 bg-slate-950 text-sky-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
            x{packCount} {unitLabel}
          </span>
        )}
      </div>
    );
  }

  // 3. LiPo High-Drain Pouch Pack (1S - 6S)
  const isLiPo = chemistry === 'lipo' || size.startsWith('LiPo-');

  if (isLiPo) {
    return (
      <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
        <div className="relative flex flex-col items-center">
          {/* XT60 / PH2.0 & Balance Lead */}
          <div className="flex items-center gap-2 -mb-px z-10">
            <div className="px-1.5 h-3.5 bg-amber-400 rounded-t-sm border border-amber-500 flex items-center justify-center shadow-xs">
              <span className="text-[7px] tabular-nums font-black text-slate-950">
                {size === 'LiPo-1S' ? 'PH2.0' : 'XT60'}
              </span>
            </div>
            <div className="w-4 h-3 bg-slate-100 rounded-t-xs border border-slate-300 flex items-center justify-center gap-0.5">
              <span className="w-0.5 h-1.5 bg-red-600" />
              <span className="w-0.5 h-1.5 bg-slate-900" />
              {size !== 'LiPo-1S' && <span className="w-0.5 h-1.5 bg-sky-600" />}
            </div>
          </div>

          {/* Carbon Pouch Housing */}
          <div className="w-44 h-38 bg-gradient-to-b from-slate-900 via-rose-950 to-slate-950 rounded-xl shadow-[0_16px_32px_rgba(244,63,94,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)] border-2 border-rose-500/55 p-3 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between text-[8px] font-black tabular-nums">
              <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded-xs">
                {size === 'LiPo-1S' ? '180C ULTRA' : '60C–150C'}
              </span>
              <span className="text-rose-200 uppercase">LiPo FPV</span>
            </div>

            <div className="flex flex-col items-center my-auto z-10">
              <div className="flex items-center gap-0.5 leading-none">
                <HLogoLetter className="text-2xl" glow={false} />
                <span className="text-white font-black text-base tracking-tight">Battery</span>
              </div>
              <div className="mt-1.5 tabular-nums font-black text-white text-sm tracking-wide bg-black/85 px-3 py-0.5 rounded-md border border-rose-400/60">
                {size}
              </div>
              <span className="text-[9px] text-rose-200 tabular-nums font-bold mt-1">
                {voltage} · {size === 'LiPo-1S' ? 'Tiny Whoop / RC' : 'FPV Racing'}
              </span>
            </div>

            <div className="w-full bg-black/75 border border-rose-900/60 rounded-md py-1 text-center text-[8px] text-rose-300 font-bold tabular-nums">
              NỘI TRỞ SIÊU THẤP · KHÁNG PHỒNG
            </div>
          </div>
        </div>

        {isPack && packCount > 1 && (
          <span className="absolute top-1.5 right-1.5 bg-slate-950 text-rose-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
            x{packCount} thỏi
          </span>
        )}
      </div>
    );
  }

  // 4. Coin / Watch / Zinc-Air Button Cells
  const isCoin = [
    'CR2032', 'CR2025', 'CR2016', 'CR2450', 'CR2430', 'CR1632', 'CR1620', 'CR1616', 'CR1220',
    'CR2012', 'CR2354', 'CR2477', 'CR2412', 'CR1625', 'LR44', 'LR41', 'LR1130', 'SR626SW', 'SR621SW', 'SR920SW',
    'SR1130SW', 'SR726SW', 'SR936SW', 'SR521SW', 'A10', 'A13', 'A312', 'A675'
  ].includes(size);

  if (isCoin) {
    const isZincAir = ['A10', 'A13', 'A312', 'A675'].includes(size);
    const isWatchSilver = chemistry === 'silver-oxide' || size.startsWith('SR');
    const tabColor =
      size === 'A10'
        ? 'bg-amber-400 text-slate-950'
        : size === 'A13'
        ? 'bg-orange-500 text-white'
        : size === 'A312'
        ? 'bg-amber-800 text-white'
        : 'bg-sky-600 text-white';

    return (
      <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
        {/* Outer Brushed Steel Rim */}
        <div
          className={`relative w-40 h-40 rounded-full p-2 shadow-[0_14px_30px_rgba(15,23,42,0.28),inset_0_2px_3px_rgba(255,255,255,0.5)] border-2 flex items-center justify-center ${
            isWatchSilver
              ? 'bg-[conic-gradient(from_45deg,#e2e8f0,#94a3b8,#f8fafc,#64748b,#e2e8f0)] border-slate-400'
              : 'bg-[conic-gradient(from_45deg,#475569,#1e293b,#94a3b8,#1e293b,#475569)] border-slate-600'
          }`}
        >
          {/* Inner Laser-Etched Disc */}
          <div className="w-full h-full rounded-full bg-gradient-to-b from-slate-900 via-slate-950 to-black p-3 flex flex-col items-center justify-center relative overflow-hidden border border-slate-700/80">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent rotate-45 pointer-events-none" />

            <span className="text-sky-400 font-black text-xs leading-none absolute top-2.5">+</span>

            <div className="relative z-10 flex items-center gap-0.5 mt-1.5 leading-none">
              <HLogoLetter className="text-xl" glow={false} />
              <span className="text-white font-extrabold text-sm tracking-tight">Battery</span>
            </div>

            <div className="relative z-10 mt-1.5 tabular-nums font-black text-white text-sm tracking-wide bg-slate-950 px-2.5 py-0.5 rounded-md border border-sky-400/50">
              {size}
            </div>

            <div className="relative z-10 text-[9px] font-bold text-sky-400 mt-1 uppercase tracking-tight tabular-nums">
              {voltage} · {isZincAir ? 'Zinc-Air' : isWatchSilver ? 'Silver Oxide' : chemistry === 'alkaline' ? 'Alkaline' : 'Lithium 3V'}
            </div>
          </div>

          {/* Zinc-Air Pull Tab */}
          {isZincAir && (
            <div
              className={`absolute -bottom-2 px-3 py-0.5 ${tabColor} rounded-b-md shadow-md border border-white/50 text-[8px] font-black tracking-widest uppercase`}
            >
              PULL
            </div>
          )}
        </div>

        {isPack && packCount > 1 && (
          <span className="absolute top-1.5 right-1.5 bg-slate-950 text-sky-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
            x{packCount} viên
          </span>
        )}
      </div>
    );
  }

  // 5. 9V Snap Block & Twin-Barrel Photo / Lantern 3R12 Blocks
  const is9V = size === '9V';
  const isPhotoBlock = size === '2CR5' || size === 'CRP2' || size === 'CR-V3' || size === '3R12' || size === '4LR44';

  if (is9V || isPhotoBlock) {
    const is3R12 = size === '3R12';

    return (
      <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
        <div className="relative flex flex-col items-center">
          {/* Authentic Terminals */}
          {is9V ? (
            <div className="flex items-end gap-5 -mb-px z-10">
              <div className="w-4.5 h-3 bg-gradient-to-b from-amber-300 to-amber-600 rounded-t-sm border border-amber-700 flex items-center justify-center">
                <span className="text-[8px] font-black text-amber-950 leading-none">+</span>
              </div>
              <div className="w-5 h-3 bg-gradient-to-b from-slate-200 to-slate-500 rounded-t-full border border-slate-600 flex items-center justify-center">
                <div className="w-2 h-1.5 bg-slate-800 rounded-xs" />
              </div>
            </div>
          ) : is3R12 ? (
            <div className="flex items-end gap-8 -mb-px z-10">
              <div className="w-2.5 h-4 bg-gradient-to-t from-amber-600 to-amber-300 rounded-t-xs border border-amber-700 -rotate-12 origin-bottom" />
              <div className="w-2.5 h-5 bg-gradient-to-t from-amber-600 to-amber-300 rounded-t-xs border border-amber-700 rotate-12 origin-bottom" />
            </div>
          ) : (
            <div className="flex items-end gap-4 -mb-px z-10">
              <div className="w-3.5 h-2 bg-gradient-to-b from-amber-300 to-amber-500 rounded-t-xs border border-amber-600" />
              <div className="w-3.5 h-2 bg-gradient-to-b from-slate-200 to-slate-400 rounded-t-xs border border-slate-500" />
            </div>
          )}

          {/* Block Body */}
          <div className="w-32 h-40 bg-[linear-gradient(90deg,#1e293b_0%,#334155_25%,#0f172a_55%,#020617_100%)] rounded-2xl shadow-[0_16px_32px_rgba(2,6,23,0.34),inset_0_1px_1px_rgba(255,255,255,0.18)] border border-slate-700 p-2.5 flex flex-col justify-between overflow-hidden relative">
            <div className="w-full h-1.5 bg-gradient-to-r from-sky-500 via-sky-300 to-sky-500 rounded-full" />

            <div className="flex flex-col items-center my-auto z-10 text-center">
              <div className="flex items-center gap-0.5 leading-none">
                <HLogoLetter className="text-2xl" glow={false} />
                <span className="text-white font-black text-sm tracking-tight">Battery</span>
              </div>

              <span className="text-[8px] uppercase tracking-wider text-sky-400 font-bold mt-1">
                {chemistry === 'li-ion'
                  ? 'LI-ION TYPE-C'
                  : chemistry === 'lithium-primary'
                  ? 'LITHIUM EXTREME'
                  : chemistry === 'carbon-zinc'
                  ? 'HEAVY DUTY'
                  : 'ULTRA ALKALINE'}
              </span>

              <div className="mt-1.5 text-sm font-black text-white tracking-wider tabular-nums bg-slate-950 px-2.5 py-0.5 rounded-md border border-sky-400/50">
                {is9V ? '9V BLOCK' : size}
              </div>

              <span className="text-[9px] text-sky-300 tabular-nums mt-1 font-bold">
                {voltage}
              </span>
            </div>

            <div className="w-full bg-slate-950/90 border border-slate-800 rounded-md py-1 text-center text-[8px] font-bold text-slate-300">
              {chemistry === 'li-ion' ? 'USB-C SẠC 1,200 LẦN' : 'CHỐNG RÒ RỈ POWERLOCK'}
            </div>
          </div>
        </div>

        {isPack && packCount > 1 && (
          <span className="absolute top-1.5 right-1.5 bg-slate-950 text-sky-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
            x{packCount} {isPhotoBlock ? 'khối' : 'viên'}
          </span>
        )}
      </div>
    );
  }

  // 6. Cylindrical Cells (AA, AAA, AAAA, C, D, FR20, N, A23, A27, 18650, 21700, 26650, 14500, 16340, 18350, Sub-C, ER14250, ER14505, ER26500, ER34615, Na-18650, Na-32140, CR123A, CR2)
  const isCylinderSlim = ['AAA', 'AAAA', 'N', 'A23', 'A27'].includes(size);
  const isCylinderWide = ['C', 'D', 'FR20', '26650', 'Na-32140', 'Sub-C', 'ER26500', 'ER34615'].includes(size);
  const isLithiumPrimary = chemistry === 'lithium-primary';
  const isLiSOCl2 = chemistry === 'li-socl2';
  const isRechargeableLi = chemistry === 'li-ion';
  const isNaIon = chemistry === 'na-ion' || size.startsWith('Na-');
  const isNiMH = chemistry === 'nimh';
  const isNiCd = chemistry === 'nicd';

  const widthClass =
    size === 'Na-32140' || size === 'D' || size === 'FR20' || size === 'ER34615' || size === '26650'
      ? 'w-28'
      : size === 'C' || size === 'ER26500' || size === 'Sub-C' || size === '21700'
      ? 'w-24'
      : size === 'AAAA'
      ? 'w-14'
      : isCylinderSlim
      ? 'w-16'
      : size === 'CR123A' || size === 'CR2' || size === 'ER14250' || size === '16340' || size === '18350'
      ? 'w-20'
      : 'w-22';

  const heightClass =
    size === 'CR123A' || size === 'CR2' || size === 'ER14250' || size === '16340' || size === '18350'
      ? 'h-32'
      : size === 'Sub-C'
      ? 'h-36'
      : size === 'AAAA' || size === 'AAA' || size === 'A23' || size === 'A27' || size === 'N'
      ? 'h-38'
      : 'h-40';

  const collarGradient = isLiSOCl2
    ? 'from-rose-600 via-rose-400 to-rose-600'
    : isNaIon
    ? 'from-teal-500 via-cyan-300 to-teal-500'
    : isRechargeableLi || isLithiumPrimary
    ? 'from-sky-500 via-sky-300 to-sky-500'
    : isNiMH
    ? 'from-emerald-500 via-emerald-300 to-emerald-500'
    : isNiCd
    ? 'from-amber-600 via-orange-400 to-amber-600'
    : chemistry === 'zn-fe-gel'
    ? 'from-emerald-500 via-teal-300 to-emerald-500'
    : 'from-amber-400 via-amber-200 to-amber-500';

  const techTag = isLiSOCl2
    ? 'Li-SOCl₂ 3.6V'
    : isNaIon
    ? 'Na-Ion Sodium'
    : isRechargeableLi
    ? 'Li-Ion Sạc'
    : isNiMH
    ? 'Ni-MH Sạc'
    : isNiCd
    ? 'Ni-Cd 15C'
    : chemistry === 'zn-fe-gel'
    ? 'Zn-Fe Gel'
    : isLithiumPrimary
    ? 'Lithium Li-FeS₂'
    : chemistry === 'carbon-zinc'
    ? 'Heavy Duty'
    : 'Ultra Alkaline';

  return (
    <div className={`relative w-full h-52 flex items-center justify-center px-3 select-none ${className}`}>
      <div className="relative flex flex-col items-center">
        {/* Machined Positive Button Cap (+) or Threaded M6 Stud for Na-32140 */}
        {size === 'Na-32140' ? (
          <div className="w-7 h-2.5 bg-gradient-to-r from-slate-400 via-white to-slate-400 rounded-t-xs border border-slate-500 flex items-center justify-center shadow-xs">
            <span className="text-[8px] font-black text-slate-900 leading-none">+</span>
          </div>
        ) : (
          <div className="w-8 h-2.5 bg-gradient-to-r from-slate-300 via-white to-slate-400 rounded-t-md border border-slate-300 shadow-xs flex items-center justify-center">
            <span className="text-[9px] font-black text-slate-800 leading-none">+</span>
          </div>
        )}

        {/* Chemistry-Coded Anodized Shoulder Ring */}
        <div className={`${widthClass} h-2 bg-gradient-to-r ${collarGradient} rounded-t-lg border-x border-slate-700/60`} />

        {/* 3D Cylindrical Body with Horizontal Specular Shading */}
        <div
          className={`${widthClass} ${heightClass} bg-[linear-gradient(90deg,#18181b_0%,#27272a_20%,#3f3f46_32%,#18181b_54%,#09090b_85%,#27272a_100%)] rounded-b-xs shadow-[0_14px_28px_rgba(2,6,23,0.38)] border-x border-slate-800 flex flex-col justify-between p-2 relative overflow-hidden`}
        >
          {/* Top Voltage Bar */}
          <div className="flex items-center justify-between text-[9px] font-black tabular-nums z-10">
            <span className="text-sky-400">+</span>
            <span className="text-sky-300 bg-black/65 px-1.5 py-0.2 rounded border border-sky-400/30">
              {voltage}
            </span>
          </div>

          {/* Center Brand & Model Block */}
          <div className="flex flex-col items-center justify-center my-auto z-10 text-center">
            <div className="flex items-center justify-center leading-none">
              <HLogoLetter
                className={isCylinderSlim ? 'text-base' : isCylinderWide ? 'text-2xl' : 'text-xl'}
                glow={false}
              />
              <span
                className={`text-white font-black tracking-tight ${
                  isCylinderSlim ? 'text-[10px]' : isCylinderWide ? 'text-sm' : 'text-xs'
                }`}
              >
                Battery
              </span>
            </div>

            <div
              className={`mt-1.5 tabular-nums font-black text-white bg-black/85 rounded-md border border-sky-400/55 text-center whitespace-nowrap ${
                isCylinderSlim
                  ? 'text-[10px] px-1.5 py-0.5'
                  : size.length > 5
                  ? 'text-[11px] px-2 py-0.5'
                  : 'text-sm px-2.5 py-0.5'
              }`}
            >
              {size}
            </div>

            <span className="text-[8px] uppercase tracking-wide text-sky-300 font-bold mt-1 leading-tight">
              {techTag}
            </span>
          </div>

          {/* Bottom Accent Strip */}
          <div className="flex items-center justify-between text-[8px] text-slate-300 tabular-nums z-10 pt-1 border-t border-white/10">
            <span className="font-bold">−</span>
            <span className="text-sky-400 font-bold truncate ml-1">
              {isRechargeableLi || isNaIon || isNiMH || isNiCd
                ? 'RECHARGEABLE'
                : isLiSOCl2
                ? 'INDUSTRIAL'
                : '0% Hg'}
            </span>
          </div>
        </div>

        {/* Brushed Steel Negative Bottom Plate */}
        <div
          className={`${widthClass} h-2 bg-gradient-to-r from-slate-400 via-slate-100 to-slate-400 rounded-b-md border-t border-slate-500 shadow-sm`}
        />
      </div>

      {isPack && packCount > 1 && (
        <span className="absolute top-1.5 right-1.5 bg-slate-950 text-sky-400 text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm tabular-nums border border-slate-700">
          x{packCount} viên
        </span>
      )}
    </div>
  );
};
