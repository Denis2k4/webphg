import Image from "next/image";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export const metadata = {
  title: "Hệ Thống Khách Sạn | Tập Đoàn Phú Hồ Gia",
  description:
    "Khám phá hệ thống khách sạn Boutique và căn hộ dịch vụ do Tập đoàn Phú Hồ Gia trực tiếp đầu tư, phát triển thương hiệu và vận hành tại Hà Nội.",
  alternates: { canonical: "/khach-san" },
};

const operatingHotels = [
  {
    name: "La Sinfonía Del Rey",
    href: "/khach-san/del-rey",
    address: "33-35 Hàng Dầu, Hoàn Kiếm, Hà Nội, Việt Nam",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg",
    recognition: "Top 10 khách sạn hàng đầu thế giới 2026 · TripAdvisor",
    facts: ["48 phòng lưu trú", "08 phòng Spa", "01 nhà hàng", "01 Skybar"],
  },
  {
    name: "La Sinfonía Majesty",
    href: "/khach-san/majesty",
    address: "01-01B Cầu Gỗ, Hoàn Kiếm, Hà Nội, Việt Nam",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/z4473107775573_9a037f09351b2a7662a1100491d81c25-2048x1367_exnubk.jpg",
    recognition:
      "Top 3 Boutique Hotels tại châu Á và thế giới 2025 · TripAdvisor",
    facts: ["27 phòng lưu trú", "04 phòng Spa", "01 nhà hàng", "01 Skybar"],
  },
  {
    name: "La Sinfonía Citadel",
    href: "/khach-san/citadel",
    address: "12-14 Đình Ngang, Cửa Nam, Hà Nội, Việt Nam",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/z4467526137053_6199c351c71a70d9b24d8451add7e6d6-1536x1025_yfqpzd.jpg",
    recognition: "Top 13 khách sạn Boutique hàng đầu châu Á 2025 · TripAdvisor",
    facts: ["27 phòng lưu trú", "04 phòng Spa", "01 nhà hàng", "01 Skybar"],
  },
];

const buildingHotels = [
  {
    brand: "La Sinfonía Việt Nam",
    name: "La Sinfonía Sanjose Hotel & Spa",
    address: "4-6 Bảo Khánh, Hoàn Kiếm, Hà Nội, Việt Nam",
    facts: ["29 phòng lưu trú", "04 phòng Spa", "01 nhà hàng", "01 Skybar"],
    note: "PHG trực tiếp tạo lập quỹ đất và đang trực tiếp quản lý xây dựng. Công trình đã hoàn thành phần thô.",
  },
  {
    brand: "Moneta Việt Nam",
    name: "Moneta Van Kiep",
    address: "23-25 Vạn Kiếp, Cửa Nam, Hà Nội, Việt Nam",
    facts: ["29 phòng lưu trú"],
    note: "PHG trực tiếp tạo lập quỹ đất và đang trực tiếp quản lý xây dựng. Công trình đã hoàn thành phần thô.",
  },
];

const apartments = [
  {
    name: "Đại Cồ Việt",
    address: "Số 4-6 ngõ 31 Đại Cồ Việt, Hai Bà Trưng, Hà Nội",
    units: "07 căn",
  },
  {
    name: "Tông Đản",
    address: "Số 5 ngõ 18 Tông Đản, Hoàn Kiếm, Hà Nội",
    units: "04 căn",
  },
  {
    name: "Triệu Việt Vương",
    address: "Số 6 ngõ 25 Triệu Việt Vương, Hai Bà Trưng, Hà Nội",
    units: "03 căn",
  },
];

export default function KhachSanPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="relative min-h-[500px] h-[65svh] overflow-hidden bg-ink">
          <Image
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg"
            alt="Hệ thống khách sạn Boutique của Tập đoàn PHG"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/85" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-20 text-center">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-10 bg-gold/70" />
              <span className="text-xs uppercase tracking-[0.22em] text-gold-soft">
                Dấu Ấn Phát Triển
              </span>
              <div className="h-px w-10 bg-gold/70" />
            </div>
            <h1
              className="mb-5 text-[clamp(3rem,8vw,6.5rem)] leading-none tracking-tight text-white"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Danh Mục Lưu Trú
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              Khách sạn Boutique, căn hộ dịch vụ và những điểm đến nghỉ dưỡng do
              Tập đoàn PHG trực tiếp kiến tạo.
            </p>
          </div>
        </section>

        <section className="luxury-surface px-5 py-20 md:py-28 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <header className="mb-12 grid gap-6 border-b border-black/10 pb-10 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-ink">
                  Đang vận hành
                </p>
                <h2
                  className="text-[clamp(2.75rem,6vw,5rem)] leading-none text-ink"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Khách Sạn Boutique 4 Sao
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground lg:justify-self-end lg:text-right">
                PHG trực tiếp tạo lập quỹ đất, quản lý xây dựng, xây dựng thương
                hiệu, quản lý và vận hành ba khách sạn tại trung tâm Hà Nội.
              </p>
            </header>

            <div className="grid gap-5 lg:grid-cols-3">
              {operatingHotels.map((hotel) => (
                <Link
                  key={hotel.name}
                  href={hotel.href}
                  className="group overflow-hidden border border-black/10 bg-white transition-colors duration-500 hover:border-gold/60"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                    <Image
                      src={hotel.image}
                      alt={`${hotel.name} Hotel & Spa`}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1440px) 450px, (min-width: 1024px) 32vw, calc(100vw - 2.5rem)"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="mb-5 text-[10px] uppercase leading-5 tracking-[0.14em] text-gold-ink">
                      {hotel.recognition}
                    </p>
                    <h3
                      className="text-3xl leading-none text-ink"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontWeight: 500,
                      }}
                    >
                      {hotel.name}
                    </h3>
                    <p
                      className="mt-1 text-2xl italic text-ink"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      Hotel & Spa
                    </p>
                    <p className="mt-5 text-sm leading-6 text-muted-foreground">
                      {hotel.address}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-black/10 pt-5">
                      {hotel.facts.map((fact) => (
                        <li
                          key={fact}
                          className="text-[10px] uppercase tracking-[0.1em] text-ink/60"
                        >
                          {fact}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-block text-xs tracking-[0.16em] text-gold-ink">
                      XEM CHI TIẾT →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          className="luxury-dark scroll-mt-24 px-5 py-20 text-white md:py-28 lg:px-8"
          id="dang-xay-dung"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 max-w-3xl">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-soft">
                Đang xây dựng
              </p>
              <h2
                className="text-[clamp(2.75rem,6vw,5rem)] leading-none"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Những Công Trình Tiếp Nối
              </h2>
            </header>
            <div className="grid gap-5 lg:grid-cols-2">
              {buildingHotels.map((hotel, index) => (
                <article
                  key={hotel.name}
                  className="relative overflow-hidden border border-white/15 p-7 md:p-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -top-9 text-[10rem] leading-none text-white/[0.035]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {String(index + 4).padStart(2, "0")}
                  </span>
                  <div className="relative">
                    <p className="mb-5 text-[10px] uppercase tracking-[0.18em] text-gold-soft">
                      {hotel.brand}
                    </p>
                    <h3
                      className="text-3xl leading-tight md:text-4xl"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {hotel.name}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/60">
                      {hotel.address}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {hotel.facts.map((fact) => (
                        <li
                          key={fact}
                          className="border border-gold/25 px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-gold-soft"
                        >
                          {fact}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-7 text-white/60">
                      {hotel.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-24 bg-white px-5 py-20 md:py-28 lg:px-8"
          id="can-ho-dich-vu"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-ink">
                  Home by La Sinfonía
                </p>
                <h2
                  className="text-[clamp(2.75rem,6vw,5rem)] leading-none text-ink"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Căn Hộ Dịch Vụ
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground lg:justify-self-end lg:text-right">
                Căn hộ dịch vụ trung và dài hạn do PHG trực tiếp tạo lập quỹ
                đất, quản lý đầu tư xây dựng, xây dựng thương hiệu và vận hành.
              </p>
            </header>
            <div className="grid gap-4 md:grid-cols-3">
              {apartments.map((apartment, index) => (
                <article
                  key={apartment.name}
                  className="border border-black/10 bg-surface p-7 transition-colors hover:border-gold/60 md:p-8"
                >
                  <div className="mb-10 flex items-start justify-between">
                    <span className="text-xs tracking-[0.18em] text-gold-ink">
                      0{index + 1}
                    </span>
                    <span
                      className="text-3xl text-ink"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {apartment.units}
                    </span>
                  </div>
                  <h3
                    className="text-2xl text-ink"
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 500 }}
                  >
                    {apartment.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {apartment.address}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="hotel-related-title"
          className="luxury-surface border-t border-black/10 px-5 py-20 md:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-ink">
                  Khám phá thêm
                </p>
                <h2
                  id="hotel-related-title"
                  className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-ink"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Hành Trình Kiến Tạo Của PHG
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-muted-foreground lg:justify-self-end lg:text-right">
                Tiếp nối các điểm lưu trú đang vận hành là danh mục dự án dài
                hạn và những dấu ấn chất lượng được quốc tế ghi nhận.
              </p>
            </header>

            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/du-an"
                className="group luxury-dark min-h-64 border border-gold/20 p-7 text-white transition-colors duration-500 hover:border-gold/60 sm:p-9"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                  Điểm đến tương lai
                </span>
                <h3
                  className="mt-8 text-3xl leading-tight sm:text-4xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Danh Mục Dự Án
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
                  Khám phá các dự án nghỉ dưỡng ven biển và cao nguyên đang
                  được PHG nghiên cứu, đầu tư và phát triển.
                </p>
                <span className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-gold-soft">
                  Xem dự án
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
              </Link>

              <Link
                href="/giai-thuong"
                className="group min-h-64 border border-black/10 bg-white p-7 text-ink transition-colors duration-500 hover:border-gold/60 sm:p-9"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-ink">
                  Dấu ấn chất lượng
                </span>
                <h3
                  className="mt-8 text-3xl leading-tight sm:text-4xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Giải Thưởng Quốc Tế
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  Tìm hiểu những thành tựu của các thương hiệu lưu trú và ẩm
                  thực do người Việt Nam kiến tạo.
                </p>
                <span className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-gold-ink">
                  Xem giải thưởng
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
