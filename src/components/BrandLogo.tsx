import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  darkText?: boolean;
  className?: string;
}

/**
 * Thành phần chữ H đặc trưng của HBattery (màu xanh da trời, đậm nét)
 */
export const HLogoLetter: React.FC<{
  className?: string;
  glow?: boolean;
}> = ({ className = '', glow = true }) => {
  return (
    <span className={`relative inline-flex items-center leading-none ${className}`}>
      {/* Chữ H xanh da trời thuần túy, không có thanh ngang */}
      <span className={`text-sky-400 font-black tracking-tight ${glow ? 'drop-shadow-[0_2px_12px_rgba(14,165,233,0.55)]' : ''}`}>
        H
      </span>
    </span>
  );
};

/**
 * Hiển thị tên sản phẩm HBattery liền mạch, chuẩn typography:
 * - Chữ H màu xanh da trời đặc trưng (inline, không bị lệch khi xuống dòng)
 * - Chữ Battery viết hoa chữ B, dính liền khối với chữ H (HBattery)
 * - Tự động định dạng cho mọi sản phẩm có chứa HBattery hoặc Hbattery
 */
export const FormattedProductName: React.FC<{
  name: string;
  className?: string;
  hClassName?: string;
}> = ({ name, className = '', hClassName = 'text-sky-500' }) => {
  const trimmed = name.trim();
  const match = trimmed.match(/^H[Bb]attery\s*(.*)$/);

  if (match) {
    return (
      <span className={className}>
        <span className={`font-black ${hClassName}`}>H</span>
        <span>Battery</span>
        {match[1] && <span> {match[1]}</span>}
      </span>
    );
  }

  return <span className={className}>{name}</span>;
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showBadge = false,
  darkText = true,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'text-xl tracking-tight',
    md: 'text-2xl md:text-3xl tracking-tight',
    lg: 'text-3xl md:text-4xl tracking-tight',
    xl: 'text-4xl md:text-5xl tracking-tight'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Clean H icon badge */}
      <div className="relative flex items-center justify-center">
        <div className="relative flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl px-2.5 py-1.5 shadow-md border border-slate-700/80">
          <HLogoLetter className="text-xl" glow={true} />
        </div>
      </div>

      <div className="flex flex-col">
        <div className={`font-black flex items-center ${sizeClasses[size]}`}>
          <HLogoLetter glow={true} />
          <span className={`${darkText ? 'text-slate-900' : 'text-white'} tracking-tight font-extrabold`}>
            Battery
          </span>
        </div>
        {showBadge && (
          <span className={`text-[10px] uppercase font-bold tracking-widest -mt-1 ${darkText ? 'text-sky-600' : 'text-sky-400'}`}>
            Energy Ecosystem
          </span>
        )}
      </div>
    </div>
  );
};
