import Image from 'next/image';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Đặt Phòng La Sinfonía | Tập Đoàn Phú Hồ Gia',
  description:
    'Kết nối với website chính thức của La Sinfonía Việt Nam để tìm hiểu và đặt phòng tại hệ thống khách sạn Boutique ở Hà Nội.',
  alternates: { canonical: '/dat-phong' },
};

const hotels = [
  {
    name: 'La Sinfonía Del Rey Hotel & Spa',
    address: '33-35 Hàng Dầu, Hoàn Kiếm, Hà Nội',
    facts: '48 phòng lưu trú · 08 phòng Spa · 01 nhà hàng · 01 Skybar',
  },
  {
    name: 'La Sinfonía Majesty Hotel & Spa',
    address: '01-01B Cầu Gỗ, Hoàn Kiếm, Hà Nội',
    facts: '27 phòng lưu trú · 04 phòng Spa · 01 nhà hàng · 01 Skybar',
  },
  {
    name: 'La Sinfonía Citadel Hotel & Spa',
    address: '12-14 Đình Ngang, Cửa Nam, Hà Nội',
    facts: '27 phòng lưu trú · 04 phòng Spa · 01 nhà hàng · 01 Skybar',
  },
];

export default function DatPhongPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="relative min-h-[560px] h-[72svh] overflow-hidden bg-ink">
          <Image
            fill
            preload
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776765264/majesty-suite-1536x691_djzwjd.jpg"
            alt="Không gian lưu trú La Sinfonía"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/90" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-20 text-center">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-xs uppercase tracking-[0.22em] text-gold-soft">La Sinfonía Việt Nam</span>
              <span className="h-px w-10 bg-gold/70" />
            </div>
            <h1
              className="text-[clamp(3rem,8vw,6.5rem)] leading-none tracking-tight text-white"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Bắt Đầu Hành Trình
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              Tìm hiểu thông tin lưu trú và đặt phòng qua website chính thức của La Sinfonía Việt Nam.
            </p>
            <a
              href="https://www.lasinfoniavietnam.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex min-h-14 items-center gap-6 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white"
            >
              ĐẾN WEBSITE ĐẶT PHÒNG
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="luxury-surface px-5 py-20 md:py-28 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-ink">Đang vận hành</p>
              <h2
                className="text-[clamp(2.75rem,6vw,5rem)] leading-none text-ink"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Ba Điểm Đến Tại Hà Nội
              </h2>
            </header>

            <div className="grid gap-4 lg:grid-cols-3">
              {hotels.map((hotel, index) => (
                <article key={hotel.name} className="border border-black/10 bg-white p-7 md:p-8">
                  <div className="mb-10 flex items-center gap-4">
                    <span className="text-xs tracking-[0.18em] text-gold-ink">0{index + 1}</span>
                    <span className="h-px flex-1 bg-gold/30" />
                  </div>
                  <h3 className="text-2xl leading-tight text-ink" style={{ fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                    {hotel.name}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{hotel.address}</p>
                  <p className="mt-6 border-t border-black/10 pt-5 text-[10px] uppercase leading-5 tracking-[0.1em] text-ink/55">
                    {hotel.facts}
                  </p>
                </article>
              ))}
            </div>

            <aside className="mt-12 grid gap-8 border border-gold/30 bg-ink p-7 text-white md:grid-cols-[1fr_auto] md:items-center md:p-10">
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-gold-soft">Liên hệ chính thức</p>
                <p className="max-w-2xl text-sm leading-7 text-white/65">
                  Trụ sở Tập đoàn PHG: Số 6 Hồ Xuân Hương, phường Hai Bà Trưng, thành phố Hà Nội, Việt Nam.
                </p>
              </div>
              <a
                href="tel:+842438285599"
                className="inline-flex min-h-12 items-center border border-gold/50 px-6 text-sm text-gold-soft transition-colors hover:bg-gold hover:text-ink"
              >
                (+84) 24 3828 5599
              </a>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
