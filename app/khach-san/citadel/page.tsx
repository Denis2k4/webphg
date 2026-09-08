import Image from 'next/image';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

const awards = [
  {
    year: '2024',
    title: "TripAdvisor Travelers' Choice (Top 10%) & Top 1% khách sạn tốt nhất Châu Á — hạng mục Cultural Hotel",
    source: 'TripAdvisor & Trip.com',
  },
  {
    year: '2024–2025',
    title: '2 năm liên tiếp Top 1% khách sạn tốt nhất Châu Á — Cultural Hotel',
    source: 'Trip.com',
  },
  {
    year: '2025',
    title: "Travelers' Choice Best of the Best — Top 13 khách sạn boutique hàng đầu Châu Á",
    source: 'TripAdvisor',
  },
];

const hotelStats = [
  { value: '27', label: 'Phòng lưu trú' },
  { value: '04', label: 'Phòng Spa' },
  { value: '01', label: 'Nhà hàng' },
  { value: '01', label: 'Skybar' },
];

const phgRoles = [
  'Trực tiếp tạo lập quỹ đất',
  'Trực tiếp quản lý xây dựng',
  'Trực tiếp xây dựng thương hiệu',
  'Trực tiếp quản lý và vận hành',
];

export const metadata = {
  title: 'La Sinfonía Citadel Hotel & Spa | PHG Group',
  description:
    'La Sinfonía Citadel Hotel & Spa tại 12-14 Đình Ngang, Cửa Nam, Hà Nội — 27 phòng lưu trú, 4 phòng Spa, 1 nhà hàng và 1 Skybar.',
  alternates: { canonical: '/khach-san/citadel' },
};

export default function CitadelPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="relative min-h-[680px] h-[100svh] overflow-hidden bg-ink">
          <Image
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/z4467526137053_6199c351c71a70d9b24d8451add7e6d6-1536x1025_yfqpzd.jpg"
            alt="La Sinfonía Citadel Hotel & Spa"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/80" />
          <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:items-end sm:p-10 lg:p-20">
            <div className="max-w-3xl text-left sm:text-right">
              <div className="mb-6 inline-flex items-center bg-gold px-4 py-2">
                <span
                  className="text-[10px] uppercase tracking-[0.18em] text-ink"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}
                >
                  Top 13 khách sạn boutique Châu Á 2025
                </span>
              </div>
              <h1
                className="mb-4 text-5xl leading-tight text-white md:text-7xl lg:text-[5.5rem]"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                La Sinfonía Citadel
              </h1>
              <p
                className="mb-8 text-3xl italic text-white/80 md:text-5xl"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Hotel & Spa
              </p>
              <p
                className="text-sm leading-relaxed tracking-[0.1em] text-white/75"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                12-14 Đình Ngang, Cửa Nam, Hà Nội, Việt Nam
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20 md:py-24 lg:px-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-gold" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-gold-ink"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Hệ thống khách sạn Boutique 4 sao
                </span>
              </div>
              <h2
                className="mb-7 text-4xl leading-tight text-ink md:text-5xl"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Dấu Ấn Phát Triển
              </h2>
              <p
                className="mb-10 text-base leading-relaxed text-muted-foreground"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                La Sinfonía Citadel Hotel & Spa thuộc hệ thống khách sạn Boutique 4 sao do Tập đoàn PHG trực tiếp tạo lập quỹ đất, quản lý xây dựng, xây dựng thương hiệu, quản lý và vận hành.
              </p>
              <div className="grid grid-cols-2 border-l border-t border-black/10">
                {hotelStats.map((stat) => (
                  <div key={stat.label} className="border-b border-r border-black/10 p-5 text-center sm:p-6">
                    <div
                      className="mb-1 text-3xl text-gold-ink md:text-4xl"
                      style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-[10px] uppercase tracking-[0.13em] text-muted-foreground"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                <Image
                  src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/z4467526137053_6199c351c71a70d9b24d8451add7e6d6-1536x1025_yfqpzd.jpg"
                  alt="Không gian La Sinfonía Citadel"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1216px) 264px, (min-width: 1024px) calc(25vw - 40px), calc(50vw - 32px)"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="relative mt-12 aspect-[3/4] overflow-hidden bg-ink">
                <Image
                  src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/junior-1536x691_o7ahiv.jpg"
                  alt="Không gian lưu trú La Sinfonía Citadel"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1216px) 264px, (min-width: 1024px) calc(25vw - 40px), calc(50vw - 32px)"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="luxury-dark px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <div className="mb-6 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-gold/60" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-gold-soft"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Năng lực Tập đoàn PHG
                </span>
                <div className="h-px w-12 bg-gold/60" />
              </div>
              <h2
                className="text-4xl text-white md:text-5xl"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Làm Chủ Trọn Vẹn Chuỗi Giá Trị
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {phgRoles.map((role, index) => (
                <div key={role} className="border border-white/15 p-6 transition-colors duration-500 hover:border-gold/50">
                  <span
                    className="mb-5 block text-3xl text-gold-soft"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p
                    className="text-sm leading-relaxed text-white/75"
                    style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                  >
                    {role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20 md:py-24 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 flex items-center gap-4">
              <div className="h-px w-8 bg-gold" />
              <span
                className="text-xs uppercase tracking-[0.25em] text-gold-ink"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Giải thưởng & sự ghi nhận quốc tế
              </span>
            </div>
            <h2
              className="mb-12 text-4xl text-ink md:text-5xl"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Được Thế Giới Ghi Nhận
            </h2>
            <div className="space-y-2">
              {awards.map((award) => (
                <div
                  key={award.year}
                  className="grid gap-3 border-b border-black/10 py-6 sm:grid-cols-[110px_1fr] sm:gap-8"
                >
                  <span
                    className="text-sm font-semibold text-gold-ink"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {award.year}
                  </span>
                  <div>
                    <p
                      className="text-base leading-relaxed text-ink"
                      style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
                    >
                      {award.title}
                    </p>
                    <p
                      className="mt-1 text-xs text-gold-ink/70"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {award.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="luxury-surface px-6 py-20 text-center md:py-24">
          <p
            className="mb-4 text-xs uppercase tracking-[0.3em] text-gold-ink"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            La Sinfonía Citadel Hotel & Spa
          </p>
          <h2
            className="mb-8 text-4xl text-ink md:text-5xl"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Khám Phá Kỳ Nghỉ Của Bạn
          </h2>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/dat-phong"
              className="bg-gold px-10 py-4 text-xs tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-white"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}
            >
              ĐẶT PHÒNG
            </Link>
            <Link
              href="/khach-san"
              className="border border-black/20 px-10 py-4 text-xs tracking-[0.2em] text-ink transition-colors hover:border-gold"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
            >
              CÁC KHÁCH SẠN KHÁC
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
