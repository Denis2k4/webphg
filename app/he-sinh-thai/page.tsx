import type { Metadata } from "next";
import Link from "next/link";
import EcosystemDiagram from "../components/EcosystemDiagram";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import { ecosystemLayers, ecosystemUnits } from "../data/ecosystem";

export const metadata: Metadata = {
  title: "Hệ Sinh Thái | Tập Đoàn Phú Hồ Gia",
  description:
    "Khám phá hệ sinh thái chuyên biệt của Tập đoàn Phú Hồ Gia, kết nối đầu tư tài sản, phát triển thương hiệu, quản lý vận hành và sản phẩm du lịch.",
  alternates: { canonical: "/he-sinh-thai" },
};

const collaborationPrinciples = [
  {
    number: "01",
    title: "Chuyên biệt trong vai trò",
    description:
      "Mỗi đơn vị tập trung vào một năng lực cốt lõi, có phạm vi trách nhiệm và tiêu chuẩn đầu ra rõ ràng.",
  },
  {
    number: "02",
    title: "Thống nhất trong tiêu chuẩn",
    description:
      "Từ phát triển tài sản đến phục vụ khách hàng, mọi điểm chạm cùng hướng tới chất lượng, bản sắc và tính bền vững.",
  },
  {
    number: "03",
    title: "Cộng hưởng trong giá trị",
    description:
      "Dữ liệu thị trường, kinh nghiệm vận hành và phản hồi của du khách được chia sẻ để giá trị tài sản tiếp tục tăng trưởng.",
  },
];

const pageSections = [
  { number: "01", label: "Sơ đồ tổng quan", href: "#so-do-he-sinh-thai" },
  { number: "02", label: "Cấu trúc vận hành", href: "#cau-truc" },
  {
    number: "03",
    label: "Đơn vị & thương hiệu",
    href: "#don-vi-thanh-vien",
  },
  {
    number: "04",
    label: "Nguyên tắc cộng hưởng",
    href: "#nguyen-tac-cong-huong",
  },
] as const;

export default function HeSinhThaiPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="luxury-dark relative flex min-h-[680px] items-end overflow-hidden px-5 pb-16 pt-36 text-white sm:px-6 sm:pb-20 lg:min-h-[760px] lg:px-8 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full border border-gold/20 lg:right-12 lg:h-[38rem] lg:w-[38rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 top-48 h-64 w-64 rounded-full border border-gold/15 lg:right-40 lg:h-96 lg:w-96"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 bottom-0 text-[18rem] leading-[0.7] text-white/[0.025] sm:text-[26rem] lg:text-[38rem]"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            04
          </div>

          <div className="relative mx-auto grid w-full max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.65fr)] lg:items-end lg:gap-20">
            <div>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-gold sm:w-14" />
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-soft sm:text-xs">
                  Hệ Sinh Thái Tập Đoàn Phú Hồ Gia
                </p>
              </div>
              <h1
                className="max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.045em]"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Một năng lực
                <span className="block italic text-gold-soft">
                  được nhân lên.
                </span>
              </h1>
            </div>

            <div className="border-l border-gold/55 pl-5 sm:pl-7">
              <p className="text-sm font-light leading-7 text-white/65 sm:text-base sm:leading-8">
                Tập đoàn PHG vận hành theo mô hình hệ sinh thái chuyên biệt, nơi
                mỗi đơn vị là một mắt xích then chốt trong chuỗi giá trị khép
                kín — từ định hướng phát triển, đầu tư đến vận hành.
              </p>
              <a
                className="mt-7 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:text-white sm:text-xs"
                href="#so-do-he-sinh-thai"
              >
                Xem sơ đồ hệ sinh thái
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-black/10 bg-white px-5 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <dl className="grid grid-cols-3 divide-x divide-black/10">
              {[
                { value: "05", label: "Nhánh trực tiếp" },
                { value: "01", label: "Thương hiệu trực thuộc" },
                { value: "03", label: "Lớp năng lực" },
              ].map((stat) => (
                <div
                  className="flex flex-col px-3 text-center sm:px-8"
                  key={stat.label}
                >
                  <dt className="order-2 mt-3 text-[8px] uppercase leading-4 tracking-[0.13em] text-black/45 sm:text-[10px] sm:tracking-[0.18em]">
                    {stat.label}
                  </dt>
                  <dd
                    className="order-1 text-3xl leading-none text-gold-ink sm:text-5xl"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontWeight: 500,
                    }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <nav
              aria-label="Điều hướng nội dung trang Hệ Sinh Thái"
              className="mt-10 border-t border-black/10 pt-6"
            >
              <ol className="grid grid-cols-2 gap-x-5 gap-y-4 lg:grid-cols-4">
                {pageSections.map((section) => (
                  <li key={section.href}>
                    <a
                      className="group flex items-center gap-3 text-[9px] uppercase leading-5 tracking-[0.13em] text-black/50 transition-colors hover:text-gold-ink sm:text-[10px] sm:tracking-[0.16em]"
                      href={section.href}
                    >
                      <span className="text-gold-ink">{section.number}</span>
                      <span>{section.label}</span>
                      <span
                        aria-hidden="true"
                        className="ml-auto transition-transform duration-300 group-hover:translate-y-0.5"
                      >
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        <section
          aria-labelledby="diagram-title"
          className="scroll-mt-24 bg-white px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
          id="so-do-he-sinh-thai"
        >
          <div className="mx-auto max-w-[1400px]">
            <header className="grid gap-8 border-b border-black/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.7fr)] lg:items-end lg:gap-20 lg:pb-16">
              <div>
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-10 bg-gold sm:w-14" />
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                    Cấu Trúc Đơn Vị & Thương Hiệu
                  </p>
                </div>
                <h2
                  className="max-w-4xl text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.04em] text-ink"
                  id="diagram-title"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Từ Tập đoàn
                  <span className="block italic text-gold-ink">
                    đến từng thương hiệu.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm font-light leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:justify-self-end">
                Sơ đồ thể hiện mối liên kết giữa Tập đoàn PHG và các đơn vị
                chuyên trách trong phát triển tài sản, lữ hành, nghỉ dưỡng,
                khách sạn Boutique và căn hộ dịch vụ.
              </p>
            </header>

            <EcosystemDiagram className="mt-12 lg:mt-16" />
          </div>
        </section>

        <section
          aria-labelledby="structure-title"
          className="luxury-surface scroll-mt-24 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
          id="cau-truc"
        >
          <div className="mx-auto max-w-[1400px]">
            <header className="grid gap-8 border-b border-black/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.7fr)] lg:items-end lg:gap-20 lg:pb-16">
              <div>
                <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                  Chuỗi Năng Lực Vận Hành
                </p>
                <h2
                  className="max-w-4xl text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.04em] text-ink"
                  id="structure-title"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Ba lớp kết nối
                  <span className="block italic text-gold-ink">
                    một hành trình liền mạch.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm font-light leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:justify-self-end">
                Ba lớp năng lực diễn giải cách các đơn vị phối hợp trong thực
                tế, từ nền tảng tài sản đến thương hiệu và trải nghiệm khách
                hàng.
              </p>
            </header>

            <div className="mt-14 lg:mt-20">
              <div className="mx-auto max-w-xl border border-gold/40 bg-ink px-7 py-8 text-center text-white shadow-[0_20px_60px_rgba(11,11,11,0.12)] sm:px-10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-soft">
                  Định hướng chung
                </p>
                <h3
                  className="mt-3 text-3xl sm:text-4xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 500 }}
                >
                  Tập Đoàn Phú Hồ Gia
                </h3>
                <p className="mt-3 text-xs leading-6 text-white/55">
                  Chiến lược · Nguồn lực · Tiêu chuẩn · Phát triển bền vững
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mx-auto h-10 w-px bg-gold/50"
              />

              <ol className="grid gap-4 lg:grid-cols-3">
                {ecosystemLayers.map((layer) => (
                  <li
                    className="group relative min-h-72 overflow-hidden border border-black/10 bg-white p-7 transition-colors duration-500 hover:border-gold/60 sm:p-9"
                    key={layer.number}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-9 text-[9rem] leading-none text-gold/[0.09] transition-colors duration-500 group-hover:text-gold/[0.15]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {layer.number}
                    </span>
                    <div className="relative flex h-full flex-col">
                      <span className="text-[10px] tracking-[0.2em] text-gold-ink">
                        LỚP {layer.number}
                      </span>
                      <div className="mt-auto pt-20">
                        <h3
                          className="text-2xl text-ink sm:text-3xl"
                          style={{
                            fontFamily: "var(--font-serif)",
                            fontWeight: 400,
                          }}
                        >
                          {layer.title}
                        </h3>
                        <p className="mt-4 text-sm font-light leading-7 text-muted-foreground">
                          {layer.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="units-title"
          className="bg-white px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
          id="don-vi-thanh-vien"
        >
          <div className="mx-auto max-w-[1400px]">
            <header className="mb-14 max-w-4xl lg:mb-20">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-gold sm:w-14" />
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                  Đơn Vị & Thương Hiệu
                </p>
              </div>
              <h2
                className="text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.04em] text-ink"
                id="units-title"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Mỗi mắt xích
                <span className="block italic text-gold-ink">
                  một chuyên môn sâu.
                </span>
              </h2>
            </header>

            <div className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-2">
              {ecosystemUnits.map((unit) => (
                <article
                  className="group relative min-h-[420px] overflow-hidden bg-white p-7 transition-colors duration-500 hover:bg-surface sm:p-10 lg:p-12"
                  key={unit.name}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-10 text-[10rem] leading-none text-black/[0.035] transition-colors duration-500 group-hover:text-gold/[0.11]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {unit.number}
                  </span>
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] tracking-[0.2em] text-gold-ink">
                        {unit.number}
                      </span>
                      <span className="h-px w-10 bg-gold/50" />
                      <p className="text-[9px] uppercase tracking-[0.16em] text-black/45 sm:text-[10px]">
                        {unit.relationship}
                      </p>
                    </div>

                    <div className="mt-auto pt-16">
                      {unit.brand ? (
                        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-ink">
                          {unit.brand}
                        </p>
                      ) : null}
                      <h3
                        className="max-w-xl text-3xl leading-tight text-ink sm:text-4xl"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontWeight: 500,
                        }}
                      >
                        {unit.name}
                      </h3>
                      <p className="mt-3 text-[10px] font-medium uppercase leading-5 tracking-[0.15em] text-gold-ink">
                        {unit.category}
                      </p>
                      <p className="mt-5 max-w-xl text-sm font-light leading-7 text-muted-foreground">
                        {unit.description}
                      </p>
                      <ul className="mt-7 flex flex-wrap gap-2 border-t border-black/10 pt-6">
                        {unit.responsibilities.map((responsibility) => (
                          <li
                            className="border border-gold/30 px-3 py-2 text-[9px] uppercase tracking-[0.13em] text-gold-ink"
                            key={responsibility}
                          >
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                      {unit.href && unit.linkLabel ? (
                        <Link
                          className="mt-7 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.17em] text-ink transition-colors hover:text-gold-ink"
                          href={unit.href}
                        >
                          {unit.linkLabel}
                          <span aria-hidden="true">→</span>
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="collaboration-title"
          className="luxury-dark relative scroll-mt-24 overflow-hidden px-5 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32"
          id="nguyen-tac-cong-huong"
        >
          <div className="mx-auto max-w-[1400px]">
            <header className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-2 lg:items-end lg:gap-20 lg:pb-16">
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-gold-soft sm:text-xs">
                  Nguyên Tắc Cộng Hưởng
                </p>
                <h2
                  className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.04em]"
                  id="collaboration-title"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Khác biệt trong chuyên môn.
                  <span className="block italic text-gold-soft">
                    Đồng nhất trong mục tiêu.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm font-light leading-7 text-white/60 sm:text-base sm:leading-8 lg:justify-self-end">
                Sự cộng hưởng giữa các đơn vị thành viên giúp Tập đoàn PHG tối
                ưu hóa năng lực trên toàn chuỗi giá trị, tạo nền tảng vững chãi
                cho hành trình tăng trưởng dài hạn.
              </p>
            </header>

            <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
              {collaborationPrinciples.map((principle) => (
                <li
                  className="border border-white/10 bg-white/[0.025] p-7 sm:p-9"
                  key={principle.number}
                >
                  <div className="mb-16 flex items-center gap-4">
                    <span className="text-xs tracking-[0.2em] text-gold-soft">
                      {principle.number}
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl"
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                  >
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-7 text-white/55">
                    {principle.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-paper px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-8 border border-gold/30 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold-ink">
                Từ cấu trúc đến dấu ấn
              </p>
              <h2
                className="mt-4 max-w-3xl text-3xl leading-tight text-ink sm:text-5xl"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Khám phá những tài sản và điểm đến được hệ sinh thái kiến tạo.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                className="inline-flex min-h-13 items-center justify-between gap-8 bg-ink px-7 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold hover:text-ink"
                href="/khach-san"
              >
                Hệ thống khách sạn
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="inline-flex min-h-13 items-center justify-between gap-8 border border-black/15 px-7 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-gold hover:text-gold-ink"
                href="/du-an"
              >
                Danh mục dự án
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
