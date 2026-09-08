import Link from "next/link";

const stats = [
  { value: "2019", label: "NĂM THÀNH LẬP" },
  { value: "03", label: "TRỤ CỘT ĐỊNH HƯỚNG" },
  { value: "08", label: "GIAI ĐOẠN CHUỖI GIÁ TRỊ" },
  { value: "2040", label: "TẦM NHÌN DÀI HẠN" },
];

const pillars = [
  {
    icon: "◈",
    title: "Mô Hình Boutique",
    desc: "Tinh tế & khác biệt trong từng trải nghiệm",
  },
  {
    icon: "◉",
    title: "Di Sản Hồn Việt",
    desc: "Gìn giữ và lan tỏa bản sắc Việt Nam",
  },
  {
    icon: "◎",
    title: "Kiến Tạo Bền Vững",
    desc: "Phát triển du lịch xanh, hướng tới tương lai bền vững",
  },
];

export default function Story({ showCta = false }: { showCta?: boolean }) {
  return (
    <section
      className="relative py-20 md:py-28 lg:py-32 px-6 lg:px-8 overflow-hidden bg-white"
      id="about"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(135, 99, 33, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(135, 99, 33, 0.16) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(circle at center, black, transparent 78%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gold" />
            <span
              className="text-gold-ink tracking-[0.22em] text-xs uppercase"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
            >
              Tập Đoàn Phú Hồ Gia
            </span>
            <div className="w-16 h-px bg-gold" />
          </div>
          <h2
            className="text-[clamp(2.75rem,7vw,5.75rem)] mb-10 text-ink leading-[1.04] tracking-tight"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            Di Sản Gặp Gỡ
            <br />
            <span style={{ fontWeight: 400 }}>Sự Tinh Tế Hiện Đại</span>
          </h2>
          <p
            className="text-muted-foreground text-base md:text-xl leading-relaxed mb-6 max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            Thành lập năm 2019, Tập đoàn Phú Hồ Gia (Tập đoàn PHG) là tập đoàn
            chuyên đầu tư, phát triển và vận hành bất động sản du lịch, lưu trú
            theo mô hình Boutique Hospitality, hướng tới du lịch xanh và phát
            triển bền vững.
          </p>
          <p
            className="text-muted-foreground text-base leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            Tập đoàn PHG kiên định với ba trụ cột phát triển: mô hình Boutique,
            di sản hồn Việt và kiến tạo bền vững.
          </p>
          {showCta ? (
            <Link
              className="mt-8 inline-flex min-h-12 items-center gap-4 border border-black/15 px-7 text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-gold hover:text-gold-ink sm:text-xs"
              href="/ve-phg"
            >
              Tìm hiểu về Tập đoàn
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="bg-white border border-black/10 p-8 transition-all duration-500 group hover:-translate-y-1"
            >
              <div
                className="text-gold-ink text-3xl mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {p.icon}
              </div>
              <h4
                className="text-ink text-lg mb-3"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                {p.title}
              </h4>
              <p
                className="text-muted-foreground text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 pt-12 border-t border-gold/30">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center group px-4 py-5 border-r border-black/10 last:border-r-0 even:border-r-0 lg:even:border-r lg:last:border-r-0"
            >
              <div
                className="text-5xl md:text-6xl text-gold-ink mb-3 group-hover:scale-105 transition-transform duration-500"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                {stat.value}
              </div>
              <div
                className="text-muted-foreground text-[10px] tracking-[0.16em]"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Founder Quote */}
        <div className="mt-24 text-center">
          <div className="w-16 h-px bg-gold/50 mx-auto mb-10" />
          <blockquote
            className="text-2xl md:text-3xl lg:text-4xl text-ink leading-relaxed max-w-4xl mx-auto mb-8"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              fontStyle: "italic",
            }}
          >
            “Khát vọng của chúng tôi không chỉ là kiến tạo những điểm đến được
            thế giới biết đến, mà còn là góp phần để bạn bè quốc tế thêm yêu văn
            hóa, con người và đất nước Việt Nam thông qua những thương hiệu lưu
            trú mang bản sắc Việt Nam.”
          </blockquote>
          <p
            className="text-gold-ink text-xs tracking-[0.2em] uppercase"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
          >
            Hồ Đại Thức — Nhà Sáng Lập & Chủ Tịch HĐQT
          </p>
        </div>
      </div>
    </section>
  );
}
