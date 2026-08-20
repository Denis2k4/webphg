import Image from "next/image";
import Link from "next/link";

const operatingHotels = [
  {
    name: "La Sinfonía Del Rey",
    address: "33–35 Hàng Dầu, Hoàn Kiếm, Hà Nội",
    facts: "48 phòng · 08 Spa · Nhà hàng · Skybar",
    badge: "Top 10 Thế Giới 2026",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg",
    href: "/khach-san/del-rey",
  },
  {
    name: "La Sinfonía Majesty",
    address: "01–01B Cầu Gỗ, Hoàn Kiếm, Hà Nội",
    facts: "27 phòng · 04 Spa · Nhà hàng · Skybar",
    badge: "Top 6 Boutique Thế Giới 2024",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/z4473107775573_9a037f09351b2a7662a1100491d81c25-2048x1367_exnubk.jpg",
    href: "/khach-san/majesty",
  },
  {
    name: "La Sinfonía Citadel",
    address: "12–14 Đình Ngang, Cửa Nam, Hà Nội",
    facts: "27 phòng · 04 Spa · Nhà hàng · Skybar",
    badge: "Top 13 Boutique Châu Á 2025",
    image:
      "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/z4467526137053_6199c351c71a70d9b24d8451add7e6d6-1536x1025_yfqpzd.jpg",
    href: "/khach-san/citadel",
  },
];

const developingHotels = [
  {
    brand: "La Sinfonía Việt Nam",
    name: "La Sinfonía Sanjose",
    address: "04–06 Bảo Khánh, Hoàn Kiếm, Hà Nội",
    facts: "29 phòng · 04 Spa · Nhà hàng · Skybar",
    index: "04",
  },
  {
    brand: "Moneta Việt Nam",
    name: "Moneta Van Kiep",
    address: "23–25 Vạn Kiếp, Cửa Nam, Hà Nội",
    facts: "29 phòng lưu trú",
    index: "05",
  },
];

export default function Destinations() {
  return (
    <section
      aria-labelledby="hotel-system-title"
      className="luxury-surface scroll-mt-24 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      id="destinations"
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-14 grid gap-8 border-b border-black/10 pb-12 lg:mb-16 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.65fr)] lg:items-end lg:gap-16 lg:pb-16">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-10 bg-gold sm:w-14" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                Hệ Thống Khách Sạn
              </p>
            </div>
            <h2
              className="max-w-4xl text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.04em] text-ink"
              id="hotel-system-title"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Dấu Ấn
              <span className="block italic text-gold-ink">Giữa Lòng Hà Nội</span>
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-xl text-sm font-light leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Ba khách sạn Boutique đang vận hành và hai công trình đang được PHG
              trực tiếp quản lý xây dựng tại trung tâm Hà Nội.
            </p>
            <Link
              className="mt-6 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-ink underline decoration-gold/35 underline-offset-8 transition-colors hover:text-ink sm:text-xs"
              href="/khach-san"
            >
              Xem toàn bộ danh mục
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {operatingHotels.map((hotel, index) => (
            <Link
              aria-label={`Xem chi tiết ${hotel.name}`}
              className={`group relative block min-h-[520px] overflow-hidden border border-black/10 bg-ink md:min-h-[600px] ${
                index === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
              href={hotel.href}
              key={hotel.name}
            >
              <Image
                alt={hotel.name}
                className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105 group-focus-visible:scale-105"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                src={hotel.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10 transition-colors duration-500 group-hover:from-black/95" />

              <div className="absolute left-6 top-6 right-6 flex items-start justify-between gap-4">
                <span className="bg-gold px-3 py-2 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-ink sm:text-[10px]">
                  {hotel.badge}
                </span>
                <span className="text-xs tracking-[0.18em] text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-gold-soft sm:text-[10px]">
                  Đang vận hành
                </p>
                <h3
                  className="text-3xl leading-tight tracking-[-0.02em] sm:text-4xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  {hotel.name}
                </h3>
                <p className="mt-4 text-xs leading-6 text-white/70">{hotel.address}</p>
                <p className="mt-1 text-[11px] leading-6 text-white/50">{hotel.facts}</p>
                <div className="mt-6 flex items-center gap-4 border-t border-white/15 pt-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft">
                    Khám phá khách sạn
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-2 group-focus-visible:translate-x-2"
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="luxury-dark mt-4 border border-white/10 p-4 sm:p-5 lg:p-6">
          <div className="mb-5 flex flex-col gap-3 border-b border-white/10 px-2 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                Công trình tiếp nối
              </p>
              <h3
                className="mt-2 text-2xl text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Hai dấu ấn đang thành hình
              </h3>
            </div>
            <Link
              className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-gold-soft"
              href="/khach-san#dang-xay-dung"
            >
              Theo dõi danh mục →
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {developingHotels.map((hotel) => (
              <article
                className="group relative min-h-[260px] overflow-hidden border border-white/10 bg-white/[0.025] p-7 transition-colors hover:border-gold/50 hover:bg-white/[0.045] sm:p-9"
                key={hotel.name}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-10 text-[10rem] leading-none text-white/[0.035] transition-colors group-hover:text-gold/[0.07]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {hotel.index}
                </span>
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[9px] uppercase tracking-[0.18em] text-gold-soft sm:text-[10px]">
                      {hotel.brand}
                    </p>
                    <span className="border border-gold/25 px-3 py-2 text-[8px] uppercase tracking-[0.14em] text-white/55 sm:text-[9px]">
                      Đã xong phần thô
                    </span>
                  </div>
                  <div className="mt-auto pt-14">
                    <h4
                      className="text-3xl leading-tight text-white sm:text-4xl"
                      style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                    >
                      {hotel.name}
                    </h4>
                    <p className="mt-3 text-xs leading-6 text-white/60">{hotel.address}</p>
                    <p className="text-[11px] leading-6 text-white/40">{hotel.facts}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
