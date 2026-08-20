import Link from "next/link";

const quickLinks = [
  { href: "/ve-phg", label: "Về PHG" },
  { href: "/khach-san", label: "Hệ thống khách sạn" },
  { href: "/giai-thuong", label: "Giải thưởng" },
];

export default function NotFound() {
  return (
    <main className="luxury-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 text-white sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/2 -z-10 -translate-y-1/2 text-[clamp(15rem,42vw,42rem)] leading-none text-white/[0.025]"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        404
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] -z-10 hidden w-px bg-white/[0.05] lg:block"
      />

      <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-white/10 py-6 sm:py-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-4"
          aria-label="Về trang chủ PHG Group"
        >
          <span className="grid size-10 place-items-center border border-gold/60 text-lg text-gold-soft transition-colors group-hover:bg-gold group-hover:text-ink">
            P
          </span>
          <span>
            <span className="block text-sm tracking-[0.18em] text-white">
              PHÚ HỒ GIA
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.28em] text-white/45">
              Boutique Hospitality
            </span>
          </span>
        </Link>

        <Link
          href="/dat-phong"
          className="hidden min-h-11 items-center border border-gold/50 px-5 text-[10px] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:bg-gold hover:text-ink sm:inline-flex"
        >
          Đặt phòng
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-[1400px] flex-1 items-center py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold-soft sm:text-xs">
              Lạc lối giữa hành trình
            </p>
          </div>

          <p
            aria-hidden="true"
            className="mb-3 text-6xl leading-none text-gold-soft sm:text-7xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            404
          </p>
          <h1
            className="max-w-2xl text-[clamp(3rem,8vw,6.5rem)] leading-[0.94] tracking-[-0.035em]"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            Trang bạn tìm kiếm
            <span className="mt-2 block italic text-gold-soft">
              chưa hiện diện.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Đường dẫn có thể đã thay đổi hoặc nội dung không còn tồn tại. Hãy
            trở về trang chủ để tiếp tục khám phá hệ sinh thái nghỉ dưỡng mang
            bản sắc Việt Nam của PHG.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-14 items-center justify-between gap-8 bg-gold px-7 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-white"
            >
              Về trang chủ
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/khach-san"
              className="inline-flex min-h-14 items-center justify-between gap-8 border border-white/25 px-7 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-gold hover:text-gold-soft"
            >
              Khám phá khách sạn
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <nav
        aria-label="Liên kết hữu ích"
        className="mx-auto flex w-full max-w-[1400px] flex-wrap gap-x-8 gap-y-4 border-t border-white/10 py-7"
      >
        {quickLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-white"
          >
            <span className="text-gold-soft/60">0{index + 1}</span>
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
