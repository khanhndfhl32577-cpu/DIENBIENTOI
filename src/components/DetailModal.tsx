import React, { useEffect, useState } from 'react';
import { X, Box, Image as ImageIcon, MapPin, Utensils, Compass } from 'lucide-react';
import { CuisineItem, DestinationItem } from '../data/dienBienData';
import { MediaFrame } from './CulturalArtwork';
import { Landmark3DViewer } from './Landmark3DViewer';

export type DetailModalTarget =
  | { kind: 'destination'; item: DestinationItem }
  | { kind: 'cuisine'; item: CuisineItem };

interface DetailModalProps {
  target: DetailModalTarget | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ target, onClose }) => {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');

  useEffect(() => {
    setViewMode('3d');
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [target, onClose]);

  if (!target) return null;

  const destItem = target.kind === 'destination' ? target.item : null;
  const cuisineItem = target.kind === 'cuisine' ? target.item : null;
  const item = target.item;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF8F4] text-[#1C1917] shadow-2xl border border-stone-200">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F4]/95 border-b border-stone-200">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{destItem ? destItem.location : cuisineItem?.origin}</span>
            </div>
            <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-[#1C1917] truncate mt-0.5">
              {item.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-200/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#14453D] shrink-0"
            aria-label="Đóng cửa sổ chi tiết"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Media & Interactive 3D Switcher */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="inline-flex items-center p-1 rounded-lg bg-[#EBE6DC]">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    viewMode === '3d'
                      ? 'bg-[#14453D] text-white shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Góc nhìn 3D tương tác</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    viewMode === 'photo'
                      ? 'bg-[#14453D] text-white shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Hình ảnh minh họa</span>
                </button>
              </div>

              {destItem && (
                <div className="text-xs text-stone-500 tabular-nums">
                  <span>{destItem.coordinates}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>Mùa đẹp nhất: {destItem.bestSeason}</span>
                </div>
              )}
            </div>

            {viewMode === '3d' ? (
              <Landmark3DViewer sceneType={item.sceneType} caption={item.sceneCaption} />
            ) : (
              <div className="w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                <MediaFrame image={item.image} svgArt={item.svgArt} alt={item.name} />
              </div>
            )}
          </div>

          {/* Section 1: Lịch sử / Văn hóa (for Destination) OR Local Spots (for Cuisine) */}
          {destItem ? (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14453D]">
                <MapPin className="w-4 h-4" />
                <span>Lịch sử &amp; Giá trị văn hóa</span>
              </div>
              <div className="space-y-4 text-[15px] leading-relaxed text-stone-700 max-w-prose">
                {destItem.historyCulture.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:mt-0.5 first-letter:text-[#14453D]'
                        : ''
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ) : cuisineItem ? (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14453D]">
                <MapPin className="w-4 h-4" />
                <span>Địa điểm thưởng thức chuẩn vị tại Điện Biên</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {cuisineItem.localSpots.map((spot) => (
                  <div key={spot.name} className="pb-4 border-b border-stone-200">
                    <h4 className="font-semibold text-base text-[#1C1917]">{spot.name}</h4>
                    <p className="text-xs text-[#9A3412] font-medium mt-0.5">{spot.area}</p>
                    <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">{spot.note}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <hr className="border-stone-200" />

          {/* Section 2: Ẩm thực — Hương vị, Cách làm đơn giản, Cách thưởng thức */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#9A3412]">
              <Utensils className="w-4 h-4" />
              <span>Ẩm thực &amp; Hướng dẫn thưởng thức: {item.culinaryGuide.dishName}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#1C1917] mb-1.5">Mô tả hương vị</h4>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {item.culinaryGuide.flavorProfile}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1C1917] mb-1.5">Cách thưởng thức đúng điệu</h4>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {item.culinaryGuide.howToEnjoy}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#1C1917] mb-2.5">
                  Cách làm đơn giản tại nhà
                </h4>
                <ol className="space-y-2.5">
                  {item.culinaryGuide.simpleSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-stone-700 leading-relaxed">
                      <span className="font-serif font-bold text-[#9A3412] tabular-nums shrink-0 mt-0.5">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <hr className="border-stone-200" />

          {/* Section 3: Mẹo du lịch */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#14453D]">
              <Compass className="w-4 h-4" />
              <span>Mẹo nhỏ cho học sinh &amp; du khách</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-700">
              {item.travelTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="font-semibold text-[#14453D] tabular-nums shrink-0">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
