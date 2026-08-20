import Link from "next/link";

type AwardItem = {
  year: string;
  title: string;
  source?: string;
};

type AwardGroup = {
  brand: string;
  items: AwardItem[];
};

const awards: AwardGroup[] = [
  {
    brand: "La Sinfonía Del Rey Hotel & Spa",
    items: [
      {
        year: "2021",
        title: "Top 3 Khách sạn có Rooftop đẹp nhất Thế giới",
        source: "TripAdvisor",
      },
      {
        year: "2023",
        title:
          "Top 25 Khách sạn hàng đầu Thế giới (Hạng 16) · Top 1 Việt Nam · Top 7 Châu Á",
        source: "TripAdvisor",
      },
      {
        year: "2024",
        title: "Top 12 Khách sạn hàng đầu Châu Á · Top 3 Việt Nam",
        source: "TripAdvisor",
      },
      { year: "2025", title: "Top 100 Khách sạn Instagrammable tại Châu Á" },
      {
        year: "2026",
        title:
          "Top 10 Khách sạn hàng đầu Thế giới (Hạng 10) · Top 3 Châu Á · Top 2 Việt Nam",
        source: "TripAdvisor",
      },
    ],
  },
  {
    brand: "La Sinfonía Majesty Hotel & Spa",
    items: [
      {
        year: "2024",
        title: "Top 6 Khách sạn Boutique Thế giới & Châu Á",
        source: "TripAdvisor",
      },
      {
        year: "2024–2025",
        title:
          "2 năm liên tiếp Top 1% Khách sạn tốt nhất Châu Á — Cultural Hotel",
        source: "Trip.com",
      },
      {
        year: "2025",
        title: "Top 3 Boutique Hotels tốt nhất tại Châu Á và Thế giới",
        source: "TripAdvisor",
      },
    ],
  },
  {
    brand: "La Sinfonía Citadel Hotel & Spa",
    items: [
      {
        year: "2024",
        title:
          "Travelers' Choice (Top 10%) · Top 1% Khách sạn tốt nhất Châu Á — Cultural Hotel",
        source: "TripAdvisor · Trip.com",
      },
      {
        year: "2024–2025",
        title:
          "2 năm liên tiếp Top 1% Khách sạn tốt nhất Châu Á — Cultural Hotel",
        source: "Trip.com",
      },
      {
        year: "2025",
        title:
          "Travelers' Choice Best of the Best — Top 13 Boutique Hotels hàng đầu Châu Á",
        source: "TripAdvisor",
      },
    ],
  },
  {
    brand: "The Rhythms Restaurant",
    items: [
      {
        year: "2022",
        title: "Hạng 5/25 Nhà hàng Fine Dining hàng đầu Việt Nam",
        source: "TripAdvisor",
      },
      {
        year: "2023–2025",
        title:
          "Nhà hàng Fine Dining Số 1 Việt Nam 3 năm liên tiếp · Top 3 Châu Á · Top 13 Thế giới",
      },
    ],
  },
];

export default function Awards({
  compact = false,
  showHeader = true,
}: {
  compact?: boolean;
  showHeader?: boolean;
}) {
  const visibleAwards = compact
    ? awards.map((award) => ({
        ...award,
        items: [award.items[award.items.length - 1]],
      }))
    : awards;

  return (
    <section
      className="py-20 md:py-28 lg:py-32 px-6 lg:px-8 luxury-dark"
      id="awards"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        {showHeader && (
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold/60" />
              <span
                className="text-gold-soft tracking-[0.22em] text-xs uppercase"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
              >
                Giải Thưởng & Sự Ghi Nhận
              </span>
              <div className="w-12 h-px bg-gold/60" />
            </div>
            <h2
              className="text-4xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Được Thế Giới Ghi Nhận
            </h2>
            <p
              className="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
            >
              Mỗi giải thưởng là sự ghi nhận của khách hàng, đối tác và các tổ
              chức uy tín quốc tế đối với chất lượng dịch vụ và những giá trị
              Tập đoàn kiên định theo đuổi.
            </p>
          </div>
        )}

        {/* Awards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleAwards.map((award, i) => (
            <div
              key={i}
              className="bg-white/[0.035] border border-white/15 p-7 md:p-8 hover:border-gold/50 hover:bg-white/[0.055] transition-all duration-500"
            >
              <div className="flex items-start gap-4 mb-8">
                <div className="w-px h-12 bg-gold flex-shrink-0 mt-1" />
                <h3
                  className="text-white text-xl leading-tight"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  {award.brand}
                </h3>
              </div>
              <div className="space-y-5">
                {award.items.map((item, j) => (
                  <div key={j} className="flex gap-6 group">
                    <div
                      className="text-gold-soft text-xs tracking-wider flex-shrink-0 pt-0.5 min-w-[56px]"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                      }}
                    >
                      {item.year}
                    </div>
                    <div>
                      <p
                        className="text-white/75 text-sm leading-relaxed group-hover:text-white transition-colors"
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 300,
                        }}
                      >
                        {item.title}
                      </p>
                      {item.source && (
                        <p
                          className="text-gold-soft/70 text-xs mt-1 tracking-wide"
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontWeight: 400,
                          }}
                        >
                          {item.source}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <div className="w-16 h-px bg-gold/40 mx-auto mb-8" />
          <p
            className="text-white/60 text-sm leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            Sự ghi nhận lớn nhất là niềm tin của khách hàng, sự đồng hành của
            đối tác và niềm tự hào khi những thương hiệu lưu trú do người Việt
            kiến tạo được thế giới ghi nhận.
          </p>
          {compact && (
            <Link
              href="/giai-thuong"
              className="mt-9 inline-flex min-h-12 items-center border border-gold/60 px-8 text-xs tracking-[0.18em] text-gold-soft transition-colors hover:bg-gold hover:text-ink"
            >
              XEM TOÀN BỘ GIẢI THƯỞNG
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
