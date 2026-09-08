import Link from "next/link";
import EcosystemDiagram from "./EcosystemDiagram";

export default function Ecosystem() {
  return (
    <section
      aria-labelledby="ecosystem-title"
      className="luxury-dark relative scroll-mt-24 overflow-hidden px-5 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      id="ecosystem"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-36 h-80 w-80 rounded-full border border-gold/20 lg:h-[30rem] lg:w-[30rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-16 h-52 w-52 rounded-full border border-gold/10 lg:h-80 lg:w-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 text-[18rem] leading-none text-white/[0.018] sm:text-[26rem] lg:text-[34rem]"
        style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
      >
        04
      </span>

      <div className="relative mx-auto max-w-[1400px]">
        <header className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.75fr)] lg:items-end lg:gap-20 lg:pb-16">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-10 bg-gold sm:w-14" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-soft sm:text-xs">
                Hệ Sinh Thái Tập Đoàn
              </p>
            </div>
            <h2
              className="max-w-4xl text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.98] tracking-[-0.04em]"
              id="ecosystem-title"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Một hệ thống.
              <span className="block italic text-gold-soft">
                Nhiều năng lực chuyên biệt.
              </span>
            </h2>
          </div>

          <div className="lg:justify-self-end">
            <p className="max-w-xl text-sm font-light leading-7 text-white/65 sm:text-base sm:leading-8">
              Các đơn vị thành viên không phải những danh mục tách rời. Mỗi đơn
              vị đảm nhiệm một vai trò rõ ràng, cùng kết nối tài sản, thương
              hiệu và trải nghiệm trong một chuỗi giá trị thống nhất.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-4 border-b border-gold/50 pb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft transition-colors hover:border-white hover:text-white sm:text-xs"
              href="/he-sinh-thai"
            >
              Khám phá cách hệ sinh thái vận hành
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <EcosystemDiagram className="mt-12 lg:mt-16" tone="dark" />

        <div className="mt-10 flex flex-col gap-5 border-l border-gold/55 pl-5 sm:flex-row sm:items-center sm:justify-between sm:pl-7">
          <p
            className="max-w-3xl text-xl italic leading-relaxed text-white/85 sm:text-2xl"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            Từ một quỹ đất có bản sắc đến một hành trình được du khách ghi nhớ.
          </p>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-white/35">
            PHG Group · Boutique Hospitality
          </span>
        </div>
      </div>
    </section>
  );
}
