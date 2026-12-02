import React, { useState } from 'react';
import { Mountain } from 'lucide-react';
import { SvgArtKey } from '../data/dienBienData';

export const CulturalSvgArt: React.FC<{ artKey: SvgArtKey; className?: string }> = ({
  artKey,
  className = 'w-full h-full'
}) => {
  switch (artKey) {
    case 'apachai':
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Cực Tây A Pa Chải">
          <defs>
            <linearGradient id="skyApachai" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14453D" />
              <stop offset="55%" stopColor="#2D6A5E" />
              <stop offset="100%" stopColor="#E6EFEA" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#skyApachai)" />
          <circle cx="620" cy="145" r="52" fill="#FDE68A" opacity="0.85" />
          <path d="M0 390 Q180 250 380 340 T800 300 L800 600 L0 600 Z" fill="#1F5146" opacity="0.8" />
          <path d="M0 440 Q240 310 470 390 T800 380 L800 600 L0 600 Z" fill="#173D35" />
          {/* Đỉnh Khoan La San & Sân mốc */}
          <path d="M230 500 L400 410 L570 500 Z" fill="#475569" />
          <rect x="305" y="455" width="190" height="24" rx="3" fill="#CBD5E1" />
          <rect x="335" y="435" width="130" height="20" rx="2" fill="#E2E8F0" />
          {/* Cột mốc 3 mặt đá hoa cương */}
          <polygon points="400,205 372,435 400,435" fill="#F1F5F9" />
          <polygon points="400,205 400,435 428,435" fill="#CBD5E1" />
          <polygon points="400,185 385,205 415,205" fill="#94A3B8" />
          <circle cx="400" cy="260" r="14" fill="#B91C1C" />
          <polygon points="400,251 403,258 410,258 404,262 406,269 400,265 394,269 396,262 390,258 397,258" fill="#FACC15" />
          <text x="400" y="340" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="700" fontFamily="serif">
            A PA CHẢI · 0
          </text>
          <path d="M80 170 Q130 150 180 170 Q215 155 245 175" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.45" />
        </svg>
      );

    case 'banphu':
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Thành Bản Phủ và Đền Hoàng Công Chất">
          <defs>
            <linearGradient id="skyBanPhu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="65%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#skyBanPhu)" />
          <path d="M0 440 Q220 385 450 430 T800 410 L800 600 L0 600 Z" fill="#14453D" opacity="0.2" />
          <rect x="0" y="455" width="800" height="145" fill="#365314" opacity="0.22" />
          {/* Lũy thành đất cổ */}
          <path d="M40 480 L180 390 L620 390 L760 480 Z" fill="#78350F" opacity="0.72" />
          {/* Đền thờ Hoàng Công Chất */}
          <rect x="270" y="330" width="260" height="110" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
          <path d="M210 335 Q400 265 590 335 L555 295 Q400 245 245 295 Z" fill="#9A3412" />
          <path d="M250 295 Q400 230 550 295 L515 262 Q400 218 285 262 Z" fill="#B91C1C" />
          {/* Cột đền & Cổng */}
          <rect x="300" y="335" width="14" height="105" fill="#78350F" />
          <rect x="486" y="335" width="14" height="105" fill="#78350F" />
          <rect x="368" y="365" width="64" height="75" fill="#7C2D12" />
          {/* Cây cổ thụ */}
          <circle cx="155" cy="300" r="65" fill="#14532D" opacity="0.88" />
          <circle cx="645" cy="310" r="58" fill="#166534" opacity="0.88" />
          <rect x="148" y="350" width="14" height="110" fill="#78350F" />
          <rect x="638" y="355" width="14" height="105" fill="#78350F" />
        </svg>
      );

    case 'xoi':
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Xôi nếp nương và Chẩm chéo">
          <rect width="800" height="600" fill="#F5EFE6" />
          {/* Mẹt gỗ */}
          <circle cx="400" cy="315" r="215" fill="#E7D8C5" stroke="#B45309" strokeWidth="6" />
          <circle cx="400" cy="315" r="195" fill="none" stroke="#D6BFA3" strokeWidth="2" strokeDasharray="8 6" />
          {/* Lá chuối */}
          <ellipse cx="400" cy="315" rx="165" ry="155" fill="#15803D" opacity="0.85" />
          {/* Giỏ ép khẩu đựng xôi */}
          <circle cx="330" cy="300" r="102" fill="#D97706" stroke="#92400E" strokeWidth="4" />
          <circle cx="330" cy="300" r="85" fill="#FAF8F4" />
          {/* Hạt xôi ngũ sắc */}
          <path d="M330,300 L330,215 A85,85 0 0,1 411,274 Z" fill="#DC2626" opacity="0.85" />
          <path d="M330,300 L411,274 A85,85 0 0,1 380,368 Z" fill="#FACC15" opacity="0.9" />
          <path d="M330,300 L380,368 A85,85 0 0,1 278,368 Z" fill="#7C3AED" opacity="0.82" />
          <path d="M330,300 L278,368 A85,85 0 0,1 249,274 Z" fill="#16A34A" opacity="0.82" />
          {/* Bát chẩm chéo */}
          <circle cx="505" cy="365" r="64" fill="#F8FAFC" stroke="#475569" strokeWidth="4" />
          <circle cx="505" cy="365" r="48" fill="#991B1B" />
          <circle cx="490" cy="355" r="5" fill="#FCA5A5" />
          <circle cx="518" cy="370" r="6" fill="#22C55E" />
          <circle cx="505" cy="348" r="4" fill="#FDE047" />
        </svg>
      );

    case 'ganuong':
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Gà nướng Mắc Khén">
          <rect width="800" height="600" fill="#FAF5EE" />
          <ellipse cx="400" cy="310" rx="240" ry="185" fill="#D97706" opacity="0.22" />
          <ellipse cx="400" cy="310" rx="215" ry="160" fill="#166534" opacity="0.88" />
          {/* Gà nướng vàng mật ong */}
          <ellipse cx="385" cy="305" rx="110" ry="72" fill="#B45309" />
          <ellipse cx="385" cy="295" rx="95" ry="58" fill="#D97706" />
          <path d="M295 335 Q255 365 245 385" stroke="#92400E" strokeWidth="18" strokeLinecap="round" />
          <path d="M475 335 Q515 365 525 385" stroke="#92400E" strokeWidth="18" strokeLinecap="round" />
          {/* Ống cơm lam */}
          <rect x="260" y="395" width="220" height="36" rx="14" fill="#65A30D" stroke="#3F6212" strokeWidth="3" />
          <rect x="445" y="397" width="32" height="32" rx="8" fill="#FAF8F4" />
          {/* Gia vị mắc khén */}
          <circle cx="545" cy="255" r="6" fill="#292524" />
          <circle cx="562" cy="265" r="5" fill="#292524" />
          <circle cx="550" cy="278" r="5" fill="#292524" />
        </svg>
      );

    case 'canhbon':
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Canh Bon và Măng đắng">
          <rect width="800" height="600" fill="#F2F6F3" />
          <circle cx="400" cy="310" r="195" fill="#E7E5E4" />
          {/* Bát gốm */}
          <circle cx="400" cy="310" r="158" fill="#FFFFFF" stroke="#14453D" strokeWidth="8" />
          <circle cx="400" cy="310" r="136" fill="#4D7C0F" opacity="0.85" />
          {/* Măng & lá thơm */}
          <path d="M330 280 Q390 250 445 290" stroke="#FEF08A" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M345 340 Q405 370 465 330" stroke="#FDE047" strokeWidth="12" strokeLinecap="round" fill="none" />
          <circle cx="385" cy="310" r="18" fill="#78350F" opacity="0.85" />
          <circle cx="435" cy="280" r="14" fill="#15803D" />
          {/* Đũa tre */}
          <line x1="510" y1="185" x2="650" y2="415" stroke="#92400E" strokeWidth="9" strokeLinecap="round" />
          <line x1="532" y1="175" x2="672" y2="405" stroke="#B45309" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'banhday':
    default:
      return (
        <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Minh họa Bánh dày người Mông">
          <rect width="800" height="600" fill="#FAF6F0" />
          <ellipse cx="400" cy="330" rx="240" ry="155" fill="#15803D" opacity="0.88" />
          {/* Hai chiếc bánh dày trắng mịn */}
          <ellipse cx="340" cy="315" rx="105" ry="72" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="4" />
          <ellipse cx="465" cy="290" rx="95" ry="65" fill="#FEFCE8" stroke="#E5E7EB" strokeWidth="4" />
          {/* Mật ong rừng */}
          <circle cx="535" cy="375" r="46" fill="#F8FAFC" stroke="#92400E" strokeWidth="4" />
          <circle cx="535" cy="375" r="34" fill="#D97706" />
        </svg>
      );
  }
};

export const MediaFrame: React.FC<{
  image?: string;
  svgArt?: SvgArtKey;
  alt: string;
  className?: string;
}> = ({ image, svgArt, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (svgArt) {
    return <CulturalSvgArt artKey={svgArt} className={`w-full h-full object-cover ${className}`} />;
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#14453D]/15 via-[#FAF8F4] to-[#B45309]/15 text-[#14453D] p-6 text-center ${className}`}
    >
      <Mountain className="w-10 h-10 mb-2 opacity-75" />
      <span className="font-serif text-base font-semibold">{alt}</span>
    </div>
  );
};
