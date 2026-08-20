const capabilityStages = [
  { number: "01", title: "Nghiên cứu thị trường" },
  {
    number: "02",
    title: "Tạo lập quỹ đất chiến lược",
    detail: "Vị trí đắc địa – Văn hóa – Thiên nhiên – Con người",
  },
  {
    number: "03",
    title: "Giải phóng mặt bằng & hoàn thiện pháp lý minh bạch",
  },
  { number: "04", title: "Phát triển dự án" },
  { number: "05", title: "Đầu tư xây dựng" },
  { number: "06", title: "Xây dựng & phát triển thương hiệu" },
  { number: "07", title: "Quản lý và vận hành" },
  {
    number: "08",
    title: "Gia tăng giá trị tài sản & phát triển bền vững",
  },
];

const capabilityGroups = [
  {
    range: "01 — 02",
    title: "Nghiên cứu thị trường, tạo lập quỹ đất",
    description:
      "Tập đoàn PHG ưu tiên nghiên cứu và tạo lập những quỹ đất có vị trí đắc địa, có tiềm năng phát triển du lịch bền vững — “một điểm đến khác biệt luôn bắt đầu từ một địa điểm có bản sắc và khả năng tạo dựng giá trị lâu dài”.",
  },
  {
    range: "03 — 05",
    title: "Phát triển, đầu tư dự án",
    description:
      "Tập đoàn PHG trực tiếp thực hiện công tác giải phóng mặt bằng, hoàn thiện pháp lý theo hướng minh bạch, phát triển dự án và đầu tư xây dựng nhằm bảo đảm sự thống nhất, đồng bộ về chất lượng ngay từ nền móng.",
  },
  {
    range: "06 — 08",
    title: "Xây dựng thương hiệu, quản lý vận hành",
    description:
      "Bên cạnh việc phát triển tài sản, Tập đoàn PHG trực tiếp xây dựng thương hiệu và tổ chức quản lý vận hành theo hệ thống tiêu chuẩn thống nhất của Tập đoàn, góp phần duy trì chất lượng dịch vụ và gia tăng giá trị lâu dài cho mỗi dự án.",
  },
];

export default function Capabilities() {
  return (
    <section
      className="relative scroll-mt-24 overflow-hidden bg-paper px-6 py-20 md:py-28 lg:px-8 lg:py-32"
      id="nang-luc"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full border border-gold/10 md:h-96 md:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-28 h-44 w-44 rounded-full border border-black/5 md:h-64 md:w-64"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <header className="mb-14 grid gap-8 border-b border-black/10 pb-12 md:mb-16 md:pb-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-10 bg-gold md:w-14" />
              <p
                className="text-xs uppercase tracking-[0.22em] text-gold-ink"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
              >
                Nền Tảng Năng Lực
              </p>
            </div>
            <h2
              className="max-w-3xl text-[clamp(2.25rem,5vw,5rem)] leading-[1.02] tracking-[-0.035em] text-ink"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              <span className="block whitespace-nowrap">Làm Chủ Trọn Vẹn</span>
              <span className="block italic text-gold-ink">Chuỗi Giá Trị</span>
            </h2>
          </div>

          <p
            className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg lg:justify-self-end"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            Năng lực của Tập đoàn PHG được khẳng định qua việc làm chủ trọn vẹn
            chuỗi giá trị dự án, đảm bảo sự liền mạch và tối ưu hóa trong từng
            giai đoạn.
          </p>
        </header>

        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4 xl:grid-cols-4">
          {capabilityStages.map((stage) => (
            <li
              className="group relative min-h-52 overflow-hidden border border-black/10 bg-white p-6 transition-colors duration-500 hover:border-gold/60 hover:bg-gold/5 sm:p-7"
              key={stage.number}
            >
              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-7 text-[7rem] leading-none text-gold/[0.09] transition-colors duration-500 group-hover:text-gold/[0.16]"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
              >
                {stage.number}
              </span>

              <div className="relative flex h-full flex-col">
                <span
                  className="mb-10 text-xs tracking-[0.18em] text-gold-ink"
                  style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
                >
                  {stage.number}
                </span>
                <h3
                  className="mt-auto max-w-xs text-xl leading-snug text-ink md:text-2xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  {stage.title}
                </h3>
                {stage.detail ? (
                  <p
                    className="mt-3 text-xs leading-relaxed text-muted-foreground"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
                  >
                    {stage.detail}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="luxury-dark mt-12 border border-white/10 p-3 md:mt-16 md:p-4">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {capabilityGroups.map((group) => (
              <article
                className="group border-b border-white/10 p-7 last:border-b-0 sm:p-9 lg:border-b-0 lg:border-r lg:last:border-r-0"
                key={group.range}
              >
                <div className="mb-8 flex items-center gap-4">
                  <span
                    className="text-xs tracking-[0.18em] text-gold-soft"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
                  >
                    {group.range}
                  </span>
                  <div className="h-px flex-1 bg-white/10 transition-colors duration-500 group-hover:bg-gold/50" />
                </div>
                <h3
                  className="mb-5 text-2xl leading-tight text-white md:text-3xl"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  {group.title}
                </h3>
                <p
                  className="text-sm leading-7 text-white/60"
                  style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
                >
                  {group.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
