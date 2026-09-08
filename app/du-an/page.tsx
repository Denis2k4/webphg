import type { Metadata } from "next";
import Link from "next/link";
import DevelopmentPortfolio from "../components/DevelopmentPortfolio";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";

const title = "Danh Mục Dự Án Đang Phát Triển | Tập Đoàn Phú Hồ Gia";
const description =
  "Khám phá danh mục 7 dự án nghỉ dưỡng sinh thái của Tập đoàn Phú Hồ Gia tại Kê Gà, Bảo Lâm và thác Dray H'Linh, được phát triển theo định hướng du lịch xanh và bền vững.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/du-an" },
  keywords: [
    "dự án Tập đoàn Phú Hồ Gia",
    "La Sinfonía Kê Gà",
    "Thế Giới Xanh",
    "Cây Lá Đỏ Retreat",
    "Dray H'Linh Retreat",
    "nghỉ dưỡng sinh thái",
    "du lịch xanh",
    "Boutique Hospitality",
  ],
  category: "Hospitality development",
  openGraph: {
    title,
    description,
    siteName: "Tập Đoàn Phú Hồ Gia",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const destinationClusters = [
  {
    number: "01",
    name: "Kê Gà",
    location: "Bình Thuận / Lâm Đồng",
    direction: "Nghỉ dưỡng sinh thái ven biển",
  },
  {
    number: "02",
    name: "Cây Lá Đỏ",
    location: "Bảo Lâm · Lâm Đồng",
    direction: "Nghỉ dưỡng giữa cảnh quan cao nguyên",
  },
  {
    number: "03",
    name: "Dray H'Linh",
    location: "Đắk Lắk",
    direction: "Retreat biệt lập bên thác",
  },
] as const;

export default function DuAnPage() {
  return (
    <>
      <Navigation />

      <main>
        <section
          aria-labelledby="projects-page-title"
          className="luxury-dark relative min-h-[760px] overflow-hidden px-5 pb-16 pt-36 text-white sm:px-6 sm:pb-20 sm:pt-40 lg:px-8 lg:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-36 h-[34rem] w-[34rem] rounded-full border border-gold/20 sm:-right-20 sm:h-[42rem] sm:w-[42rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-14 h-[20rem] w-[20rem] rounded-full border border-white/[0.06] sm:right-32 sm:h-[28rem] sm:w-[28rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[12%] hidden w-px bg-white/[0.04] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-black/35 to-transparent"
          />

          <div className="relative mx-auto flex min-h-[600px] max-w-[1400px] flex-col justify-between">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-end lg:gap-20">
              <div>
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-px w-10 bg-gold sm:w-14" />
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft sm:text-xs">
                    Danh Mục Đang Phát Triển
                  </p>
                </div>

                <h1
                  className="max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.045em] text-white"
                  id="projects-page-title"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  Những Điểm Đến
                  <span className="mt-3 block italic text-gold-soft">
                    Được Kiến Tạo
                  </span>
                </h1>
              </div>

              <div className="border-l border-gold/50 pl-6 sm:pl-8">
                <p className="text-sm font-light leading-7 text-white/65 sm:text-base sm:leading-8">
                  Với năng lực phát triển tích hợp, Tập đoàn PHG đang từng bước
                  hình thành hệ sinh thái lưu trú mang bản sắc Việt Nam, hướng
                  tới du lịch xanh, phát triển bền vững và những giá trị trường
                  tồn.
                </p>
                <p className="mt-6 text-[10px] uppercase leading-6 tracking-[0.18em] text-gold-soft/75">
                  07 dự án · 03 cụm điểm đến · Ven biển &amp; cao nguyên
                </p>
              </div>
            </div>

            <ol className="mt-20 grid border-l border-t border-white/10 md:grid-cols-3 lg:mt-28">
              {destinationClusters.map((destination) => (
                <li
                  className="group min-h-52 border-b border-r border-white/10 bg-white/[0.02] p-6 transition-colors duration-500 hover:bg-white/[0.05] sm:p-8"
                  key={destination.number}
                >
                  <div className="flex items-center justify-between gap-5">
                    <span className="text-xs tracking-[0.18em] text-gold-soft">
                      {destination.number}
                    </span>
                    <span className="h-px w-10 bg-white/15 transition-colors duration-500 group-hover:bg-gold/70" />
                  </div>
                  <p className="mt-10 text-[9px] uppercase tracking-[0.17em] text-white/45 sm:text-[10px]">
                    {destination.location}
                  </p>
                  <h2
                    className="mt-2 text-3xl text-white sm:text-4xl"
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                  >
                    {destination.name}
                  </h2>
                  <p className="mt-4 text-xs font-light leading-6 text-white/55">
                    {destination.direction}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <DevelopmentPortfolio />

        <section
          aria-labelledby="projects-commitment-title"
          className="relative overflow-hidden bg-surface px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 -left-36 h-96 w-96 rounded-full border border-gold/15"
          />
          <div className="relative mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-end lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-gold sm:w-14" />
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                  Cam Kết Phát Triển
                </p>
              </div>
              <h2
                className="max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.035em] text-ink"
                id="projects-commitment-title"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                Mỗi quỹ đất,
                <span className="block italic text-gold-ink">
                  một giá trị dài lâu.
                </span>
              </h2>
            </div>

            <div>
              <p className="text-sm font-light leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Tập đoàn PHG trực tiếp nghiên cứu cơ hội đầu tư, tạo lập quỹ
                đất, phát triển dự án, đầu tư xây dựng, xây dựng thương hiệu và
                quản lý vận hành. Đó là cam kết về chất lượng, sự nhất quán và
                trách nhiệm đối với mỗi tài sản được kiến tạo.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex min-h-14 items-center justify-between gap-8 bg-ink px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-gold hover:text-ink sm:text-xs"
                  href="mailto:chairman@phuhogiagroup.com"
                >
                  Hợp tác cùng PHG
                  <span aria-hidden="true">→</span>
                </a>
                <Link
                  className="inline-flex min-h-14 items-center justify-between gap-8 border border-black/15 px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-gold sm:text-xs"
                  href="/ve-phg#nang-luc"
                >
                  Năng lực phát triển
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
