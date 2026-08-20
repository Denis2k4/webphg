type Pillar = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  values: string[];
  inverse?: boolean;
  layout: string;
};

const pillars: Pillar[] = [
  {
    number: "01",
    eyebrow: "Nền tảng nội lực",
    title: "Con người là khởi nguồn của mọi giá trị",
    description:
      "PHG nuôi dưỡng một tập thể tận tâm, trách nhiệm và giàu tinh thần đồng hành — nơi mỗi cá nhân cùng học hỏi, sẻ chia và kiến tạo tương lai.",
    values: ["Tận tâm", "Trách nhiệm", "Đồng hành"],
    inverse: true,
    layout: "lg:col-span-7 lg:min-h-[470px] lg:p-12",
  },
  {
    number: "02",
    eyebrow: "Định vị chuyên biệt",
    title: "Kiên định với lĩnh vực lưu trú",
    description:
      "Tập trung vào khách sạn, nghỉ dưỡng và căn hộ dịch vụ cao cấp giúp PHG tích lũy chuyên môn sâu và liên tục hoàn thiện tiêu chuẩn vận hành.",
    values: ["Chuyên sâu", "Nhất quán", "Bền vững"],
    layout: "lg:col-span-5 lg:min-h-[470px]",
  },
  {
    number: "03",
    eyebrow: "Mô hình Boutique",
    title: "Không đại trà, luôn mang bản sắc riêng",
    description:
      "Mỗi sản phẩm lưu trú được phát triển theo tinh thần cá nhân hóa, đặt trải nghiệm khách hàng và câu chuyện của điểm đến ở vị trí trung tâm.",
    values: ["Cá nhân hóa", "Bản sắc riêng", "Trải nghiệm độc bản"],
    layout: "lg:col-span-4",
  },
  {
    number: "04",
    eyebrow: "Năng lực tích hợp",
    title: "Làm chủ toàn bộ chuỗi giá trị",
    description:
      "Từ quỹ đất, pháp lý, phát triển dự án và đầu tư xây dựng đến thương hiệu, quản lý vận hành — PHG trực tiếp kiểm soát sự thống nhất ở mọi điểm chạm.",
    values: ["Chủ động", "Kiểm soát", "Tối ưu"],
    layout: "lg:col-span-4",
  },
  {
    number: "05",
    eyebrow: "Cam kết dài hạn",
    title: "Gìn giữ văn hóa, phát triển du lịch xanh",
    description:
      "Mỗi công trình là sự giao hòa giữa bản sắc Việt, vẻ đẹp nguyên bản của thiên nhiên và một triết lý phát triển có trách nhiệm với cộng đồng.",
    values: ["Văn hóa", "Con người", "Thiên nhiên", "Bền vững"],
    layout: "lg:col-span-4",
  },
];

function PillarCard({ pillar }: { pillar: Pillar }) {
  const inverse = pillar.inverse;

  return (
    <article
      className={`group relative flex min-h-[360px] flex-col overflow-hidden border p-7 transition-colors duration-500 sm:p-9 ${
        pillar.layout
      } ${
        inverse
          ? "luxury-dark border-gold/25 text-white hover:border-gold/60"
          : "border-black/10 bg-white text-ink hover:border-gold/70"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-3 -top-12 text-[9rem] leading-none transition-colors duration-500 sm:text-[11rem] ${
          inverse
            ? "text-white/[0.035] group-hover:text-gold/[0.08]"
            : "text-black/[0.035] group-hover:text-gold/[0.12]"
        }`}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {pillar.number}
      </span>

      <div className="relative mb-14 flex items-center gap-4">
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
            inverse ? "text-gold-soft" : "text-gold-ink"
          }`}
        >
          {pillar.number}
        </span>
        <span className={`h-px w-10 ${inverse ? "bg-gold/70" : "bg-gold"}`} />
        <span
          className={`text-[10px] uppercase tracking-[0.16em] ${
            inverse ? "text-white/50" : "text-black/50"
          }`}
        >
          {pillar.eyebrow}
        </span>
      </div>

      <div className="relative mt-auto">
        <h3
          className={`max-w-xl text-[clamp(2rem,4vw,3.75rem)] leading-[1.03] tracking-[-0.025em] ${
            inverse ? "text-white" : "text-ink"
          }`}
          style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
        >
          {pillar.title}
        </h3>
        <p
          className={`mt-6 max-w-2xl text-sm font-light leading-7 sm:text-base ${
            inverse ? "text-white/65" : "text-muted-foreground"
          }`}
        >
          {pillar.description}
        </p>

        <ul
          aria-label={`Giá trị cốt lõi: ${pillar.title}`}
          className={`mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t pt-5 ${
            inverse ? "border-white/10" : "border-black/10"
          }`}
        >
          {pillar.values.map((value) => (
            <li
              className={`flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.16em] ${
                inverse ? "text-gold-soft" : "text-gold-ink"
              }`}
              key={value}
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-gold"
              />
              {value}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Differentiators() {
  return (
    <section
      aria-labelledby="differentiators-title"
      className="relative scroll-mt-24 overflow-hidden bg-white px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      id="dau-an-khac-biet"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full border border-gold/10 lg:h-96 lg:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-44 h-44 w-44 rounded-full border border-gold/10 lg:h-64 lg:w-64"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <header className="mb-14 grid gap-8 border-b border-black/10 pb-12 lg:mb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.75fr)] lg:items-end lg:gap-20 lg:pb-16">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-10 bg-gold sm:w-14" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-ink sm:text-xs">
                Dấu Ấn Khác Biệt
              </p>
            </div>
            <h2
              className="max-w-4xl text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.98] tracking-[-0.04em] text-ink"
              id="differentiators-title"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Khác Biệt
              <span className="block italic text-gold-ink">Từ Cốt Lõi</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm font-light leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:justify-self-end">
            Đằng sau mỗi dự án mang tên PHG là một triết lý phát triển kiên
            định, đội ngũ giàu tâm huyết và cách tiếp cận nhất quán trên suốt
            hành trình kiến tạo.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          {pillars.map((pillar) => (
            <PillarCard key={pillar.number} pillar={pillar} />
          ))}
        </div>

        <blockquote className="mx-auto mt-14 max-w-5xl border-t border-gold/35 pt-10 text-center lg:mt-20 lg:pt-14">
          <p
            className="text-2xl italic leading-relaxed text-ink sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            “Kiến tạo những không gian lưu trú mang niềm tự hào Việt Nam và giá
            trị trường tồn qua thời gian.”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
