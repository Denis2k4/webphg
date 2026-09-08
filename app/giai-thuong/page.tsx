import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Awards from "../components/Awards";

export const metadata = {
  title: "Giải Thưởng Quốc Tế | PHG Group",
  description:
    "Top 10 khách sạn hàng đầu thế giới 2026, nhà hàng Fine Dining số 1 Việt Nam 3 năm liên tiếp. PHG Group — các giải thưởng và sự ghi nhận quốc tế.",
  alternates: { canonical: "/giai-thuong" },
};

export default function GiaiThuongPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative h-[55vh] min-h-[440px] overflow-hidden bg-[#030213]">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-[#c9a96e]/40" />
              <span
                className="text-[#c9a96e]/70 tracking-[0.3em] text-xs uppercase"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Giải Thưởng & Sự Ghi Nhận
              </span>
              <div className="w-16 h-[1px] bg-[#c9a96e]/40" />
            </div>
            <h1
              className="text-5xl md:text-7xl text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Được Thế Giới Ghi Nhận
            </h1>
            <p
              className="text-white/50 text-base md:text-lg max-w-2xl leading-relaxed"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
            >
              Từ Hà Nội, những thương hiệu do người Việt Nam kiến tạo đã chinh
              phục bảng xếp hạng quốc tế hàng đầu thế giới.
            </p>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="border-y border-gold/30 bg-surface px-6 py-12">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "Top 10", label: "Khách Sạn Thế Giới 2026" },
              { value: "Hạng 5/25", label: "Fine Dining Việt Nam 2022" },
              { value: "3 Năm", label: "Fine Dining Số 1 Việt Nam" },
              { value: "Top 13", label: "Boutique Châu Á 2025" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="mb-1 text-3xl text-ink md:text-4xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 600 }}
                >
                  {s.value}
                </div>
                <div
                  className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                  style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Awards showHeader={false} />

        {/* Vision CTA */}
        <section className="py-20 px-6 bg-[#f8f6f2] text-center">
          <p
            className="text-[#717182] text-base mb-8 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            Những giải thưởng là động lực để toàn thể đội ngũ Tập đoàn PHG tiếp
            tục nỗ lực, kiên định với định hướng du lịch xanh và phát triển bền
            vững.
          </p>
          <Link
            href="/khach-san"
            className="inline-block px-10 py-4 bg-[#030213] text-white text-xs tracking-[0.2em] hover:bg-[#c9a96e] hover:text-[#030213] transition-all duration-500"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
          >
            KHÁM PHÁ KHÁCH SẠN
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
