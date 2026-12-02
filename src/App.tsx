import React, { useState } from 'react';
import {
  Compass,
  UtensilsCrossed,
  MapPin,
  Box,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import {
  DESTINATIONS,
  CUISINES,
  HERO_IMAGE,
  DestinationItem,
  CuisineItem,
} from './data/dienBienData';
import { MediaFrame } from './components/CulturalArtwork';
import { DetailModal, DetailModalTarget } from './components/DetailModal';
import { ThodiaQuiz } from './components/ThodiaQuiz';

export default function App() {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>('all');
  const [selectedCuisineCategory, setSelectedCuisineCategory] = useState<string>('Tất cả');
  const [modalTarget, setModalTarget] = useState<DetailModalTarget | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredDestinations =
    selectedPlaceId === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.id === selectedPlaceId);

  const cuisineCategories = ['Tất cả', 'Món chính', 'Bánh & Xôi', 'Đặc sản làm quà'];
  const filteredCuisines =
    selectedCuisineCategory === 'Tất cả'
      ? CUISINES
      : CUISINES.filter((item) => item.category === selectedCuisineCategory);

  const jumpToPlace = (placeId: string) => {
    setSelectedPlaceId(placeId);
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openDestinationModal = (item: DestinationItem) => {
    setModalTarget({ kind: 'destination', item });
  };

  const openCuisineModal = (item: CuisineItem) => {
    setModalTarget({ kind: 'cuisine', item });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      {/* Header: Strictly 3 zones (Wordmark — Nav Links — Primary CTA) */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF8F4]/95 border-b border-stone-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#14453D] whitespace-nowrap shrink-0"
          >
            Điện Biên 360
          </a>

          {/* Zone 2: Concise single-line quick links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <button
              type="button"
              onClick={() => jumpToPlace('doi-a1')}
              className="hover:text-[#14453D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đồi A1
            </button>
            <button
              type="button"
              onClick={() => jumpToPlace('deo-pha-din')}
              className="hover:text-[#14453D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đèo Pha Đin
            </button>
            <button
              type="button"
              onClick={() => jumpToPlace('ho-pa-khoang')}
              className="hover:text-[#14453D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hồ Pá Khoang
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('am-thuc')}
              className="hover:text-[#14453D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ẩm thực
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('do-vui')}
              className="hover:text-[#14453D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Trò chơi đố vui
            </button>
          </nav>

          {/* Zone 3: Single primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('kham-pha')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14453D] text-white text-xs sm:text-sm font-semibold hover:bg-[#0F352E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Bắt đầu hành trình</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-200/70 transition-colors"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF8F4] border-b border-stone-200 px-4 py-4 space-y-2 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => jumpToPlace(dest.id)}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-200/60 hover:text-[#14453D] truncate"
                >
                  {dest.shortName}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-stone-200 flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('am-thuc')}
                className="flex-1 px-3 py-2.5 rounded-lg bg-[#EBE6DC] text-sm font-semibold text-[#1C1917]"
              >
                Góc Ẩm thực
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('do-vui')}
                className="flex-1 px-3 py-2.5 rounded-lg bg-[#14453D] text-sm font-semibold text-white"
              >
                Trò chơi đố vui
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section: Balanced 2-column editorial split */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A3412]">
                Tây Bắc Việt Nam · Cẩm nang học tập &amp; du lịch
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#1C1917] leading-[1.12] tracking-tight">
                Điện Biên — Miền Hoa Ban &amp; Bản Hùng Ca Tây Bắc
              </h1>
              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
                Hành trình trực quan đưa học sinh và du khách ngược dòng lịch sử Chiến thắng Điện Biên Phủ,
                chinh phục biển mây Pha Đin, chạm mốc cực Tây A Pa Chải và thưởng thức trọn vẹn tinh hoa
                ẩm thực núi rừng.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('kham-pha')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#14453D] text-white text-sm font-semibold hover:bg-[#0F352E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Bắt đầu hành trình</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('do-vui')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-stone-300 bg-white text-[#1C1917] text-sm font-semibold hover:border-[#14453D] hover:text-[#14453D] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Thử tài Thổ địa</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-stone-200 shadow-sm bg-stone-100">
                <MediaFrame
                  image={HERO_IMAGE}
                  alt="Thung lũng Mường Thanh và mùa Hoa Ban trắng tỉnh Điện Biên"
                />
              </div>
            </div>
          </div>

          {/* Operational Cultural Strip */}
          <div className="mt-10 pt-6 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <div className="text-xs text-stone-500">Địa danh tiêu biểu</div>
              <div className="font-semibold text-[#1C1917] mt-0.5 tabular-nums">
                06 Điểm đến đặc sắc
              </div>
            </div>
            <div>
              <div className="text-xs text-stone-500">Trải nghiệm không gian</div>
              <div className="font-semibold text-[#1C1917] mt-0.5">
                Mô hình 3D xoay 360°
              </div>
            </div>
            <div>
              <div className="text-xs text-stone-500">Mùa đẹp nhất</div>
              <div className="font-semibold text-[#1C1917] mt-0.5">
                Tháng 3 Hoa Ban · Tháng 9 Lúa chín
              </div>
            </div>
            <div>
              <div className="text-xs text-stone-500">Hương vị bản địa</div>
              <div className="font-semibold text-[#1C1917] mt-0.5 tabular-nums">
                06 Đặc sản &amp; Công thức
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Khu vực Khám phá (Interactive Filter + Destination Cards) */}
        <section
          id="kham-pha"
          className="py-14 lg:py-20 border-t border-stone-200 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#14453D]">
                  <Compass className="w-4 h-4" />
                  <span>Khu vực Khám phá</span>
                </div>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1C1917]">
                  Những tọa độ không thể bỏ lỡ tại Điện Biên
                </h2>
                <p className="mt-2 text-base text-stone-600 max-w-2xl">
                  Chọn từng địa danh bên dưới để lọc nhanh, sau đó nhấn &ldquo;Xem chi tiết&rdquo;
                  để tham quan góc nhìn 3D và tìm hiểu lịch sử, ẩm thực đặc trưng.
                </p>
              </div>
            </div>

            {/* Interactive Destination Filter Bar */}
            <div
              role="tablist"
              aria-label="Lọc theo địa điểm tại Điện Biên"
              className="mt-8 flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F3EFE6] overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlaceId === 'all'}
                onClick={() => setSelectedPlaceId('all')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedPlaceId === 'all'
                    ? 'bg-[#14453D] text-white shadow-sm'
                    : 'text-stone-700 hover:text-[#1C1917] hover:bg-white/60'
                }`}
              >
                Tất cả địa danh
              </button>

              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedPlaceId === dest.id}
                  onClick={() => setSelectedPlaceId(dest.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedPlaceId === dest.id
                      ? 'bg-[#14453D] text-white shadow-sm'
                      : 'text-stone-700 hover:text-[#1C1917] hover:bg-white/60'
                  }`}
                >
                  {dest.shortName}
                </button>
              ))}
            </div>

            {/* Destination Cards Grid */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredDestinations.map((dest) => (
                <article
                  key={dest.id}
                  className="flex flex-col rounded-2xl bg-[#FAF8F4] border border-stone-200 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 border-b border-stone-200">
                    <MediaFrame image={dest.image} svgArt={dest.svgArt} alt={dest.name} />
                  </div>

                  <div className="flex-1 p-6 flex flex-col">
                    {/* Unboxed clean metadata line */}
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{dest.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{dest.location}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[#1C1917] leading-snug">
                      {dest.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                      {dest.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-stone-200 space-y-2.5">
                      <div>
                        <div className="text-xs font-semibold text-[#14453D]">
                          Điểm tham quan nổi bật
                        </div>
                        <ul className="mt-1 space-y-1 text-xs sm:text-sm text-stone-700">
                          {dest.highlights.slice(0, 2).map((hl, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#14453D] font-bold">•</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1">
                        <div className="text-xs font-semibold text-[#9A3412]">
                          Món ăn nhất định phải thử
                        </div>
                        <p className="text-sm font-medium text-[#1C1917] mt-0.5">
                          {dest.mustTryDish}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => openDestinationModal(dest)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#14453D] text-white text-sm font-semibold hover:bg-[#0F352E] transition-colors whitespace-nowrap"
                      >
                        <Box className="w-4 h-4 shrink-0" />
                        <span>Xem chi tiết &amp; Góc nhìn 3D</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Góc Ẩm thực đặc sắc */}
        <section
          id="am-thuc"
          className="py-14 lg:py-20 border-t border-stone-200 bg-[#F3EFE6]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A3412]">
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Góc Ẩm thực đặc sắc</span>
                </div>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1C1917]">
                  Hương vị núi rừng Điện Biên &amp; Địa chỉ thưởng thức
                </h2>
                <p className="mt-2 text-base text-stone-600 max-w-2xl">
                  Từ món cá nướng Pa Pỉnh Tộp cầu kỳ của người Thái đến thịt trâu gác bếp đượm hương
                  mắc khén — kèm gợi ý địa điểm thưởng thức chuẩn vị ngay tại địa phương.
                </p>
              </div>

              {/* Category Filter */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-stone-200 overflow-x-auto max-w-full">
                {cuisineCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCuisineCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      selectedCuisineCategory === cat
                        ? 'bg-[#9A3412] text-white'
                        : 'text-stone-600 hover:text-[#1C1917]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredCuisines.map((food) => (
                <article
                  key={food.id}
                  className="flex flex-col rounded-2xl bg-white border border-stone-200 overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 border-b border-stone-200">
                    <MediaFrame image={food.image} svgArt={food.svgArt} alt={food.name} />
                  </div>

                  <div className="flex-1 p-6 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{food.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{food.origin}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[#1C1917]">{food.name}</h3>

                    <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                      {food.flavorShort}
                    </p>

                    <div className="mt-4 pt-4 border-t border-stone-200 space-y-2.5 flex-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14453D]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>Địa điểm thưởng thức tại Điện Biên</span>
                      </div>
                      <ul className="space-y-2">
                        {food.localSpots.map((spot) => (
                          <li key={spot.name} className="text-xs sm:text-sm">
                            <span className="font-semibold text-[#1C1917]">{spot.name}</span>
                            <span className="text-stone-500"> — {spot.area}</span>
                            <p className="text-xs text-stone-600 mt-0.5">{spot.note}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => openCuisineModal(food)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#9A3412] text-[#9A3412] text-sm font-semibold hover:bg-[#9A3412] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <span>Cách làm, cách ăn &amp; Xem 3D</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Mini-game "Thử tài Thổ địa" */}
        <section id="do-vui" className="py-14 lg:py-20 border-t border-stone-200 bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#14453D]">
                Trò chơi đố vui tương tác
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1C1917]">
                Thử tài Thổ địa Điện Biên
              </h2>
              <p className="mt-2.5 text-base text-stone-600">
                Trả lời nhanh 5 câu hỏi thú vị về danh thắng, địa lý và đặc sản Điện Biên để nhận
                danh hiệu Thổ địa Tây Bắc.
              </p>
            </div>

            <ThodiaQuiz />
          </div>
        </section>
      </main>

      {/* Footer: Student Learning Project Info */}
      <footer className="border-t border-stone-200 bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-serif text-lg font-bold text-[#14453D]">Điện Biên 360</div>
            <p className="text-sm text-stone-600 mt-1">
              Dự án học tập trải nghiệm của học sinh — Chủ đề: Khám phá Địa lý, Lịch sử, Du lịch và
              Ẩm thực tỉnh Điện Biên, Việt Nam.
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Nội dung biên soạn phục vụ mục đích học tập, tìm hiểu văn hóa địa phương vùng Tây Bắc.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-stone-600">
            <button
              type="button"
              onClick={() => scrollToSection('kham-pha')}
              className="hover:text-[#14453D] whitespace-nowrap"
            >
              Khám phá địa danh
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('am-thuc')}
              className="hover:text-[#14453D] whitespace-nowrap"
            >
              Góc ẩm thực
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('do-vui')}
              className="hover:text-[#14453D] whitespace-nowrap"
            >
              Thử tài Thổ địa
            </button>
          </div>
        </div>
      </footer>

      {/* Detail Modal with 3D View, History, Recipe & Tips */}
      <DetailModal target={modalTarget} onClose={() => setModalTarget(null)} />
    </div>
  );
}
