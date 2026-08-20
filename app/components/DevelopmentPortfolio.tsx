type ProjectFact = {
  label: string;
  value: string;
};

type Project = {
  number: string;
  name: string;
  alias?: string;
  location: string;
  direction: string;
  description: string;
  facts: ProjectFact[];
};

const keGaProjects: Project[] = [
  {
    number: '01',
    name: 'La Sinfonía Kê Gà 1',
    alias: 'Thế Giới Xanh 1',
    location: 'Mũi Kê Gà · Bình Thuận / Lâm Đồng',
    direction: 'Nghỉ dưỡng sinh thái 5 sao',
    description:
      'Dự án nghỉ dưỡng biển đối diện Hải đăng Kê Gà, hài hòa với thiên nhiên, bản sắc địa phương và văn hóa Chăm bản địa.',
    facts: [
      { label: 'Diện tích pháp lý', value: '2,7 ha' },
      { label: 'Diện tích thực tế', value: '4,1 ha' },
      { label: 'Bờ biển riêng', value: '200 m' },
      { label: 'Khoảng cách đến sân bay', value: '35 ~ 90 km' },
    ],
  },
  {
    number: '02',
    name: 'La Sinfonía Kê Gà 2',
    alias: 'Thế Giới Xanh 2',
    location: 'Đối diện La Sinfonía Kê Gà',
    direction: 'Nghỉ dưỡng sinh thái 5 sao',
    description:
      'Quỹ đất đồi thoải tự nhiên với tầm nhìn trực diện biển và Hải đăng Kê Gà, có thể phát triển độc lập hoặc là giai đoạn mở rộng của tổ hợp.',
    facts: [
      { label: 'Diện tích pháp lý', value: '~1 ha' },
      { label: 'Khoảng cách đến biển', value: '200 m' },
    ],
  },
  {
    number: '03',
    name: 'La Sinfonía Kê Gà 3',
    alias: 'Thế Giới Xanh 3',
    location: 'Cụm dự án La Sinfonía Kê Gà',
    direction: 'Nghỉ dưỡng sinh thái 5 sao',
    description:
      'Quỹ đất tiếp nối cụm La Sinfonía Kê Gà, sở hữu địa hình đồi tự nhiên và tầm nhìn hướng biển, góp phần mở rộng trải nghiệm của điểm đến.',
    facts: [
      { label: 'Diện tích pháp lý', value: '2,4 ha' },
      { label: 'Khoảng cách đến biển', value: '500 m' },
    ],
  },
];

const greenWorldProjects: Project[] = [
  {
    number: '04',
    name: 'Thế Giới Xanh 4',
    location: 'Tân Thành · Trục đường ven biển 719B',
    direction: 'Nghỉ dưỡng sinh thái Boutique 4 sao',
    description:
      'Quỹ đất gần bãi biển Cây Găng, phù hợp với mô hình nghỉ dưỡng quy mô nhỏ và trải nghiệm gần gũi thiên nhiên.',
    facts: [
      { label: 'Diện tích', value: '≥ 5.000 m²' },
      { label: 'Khoảng cách đến biển', value: '~300 m' },
    ],
  },
  {
    number: '05',
    name: 'Thế Giới Xanh 5',
    location: 'Tân Hải · Mặt tiền đường 719B',
    direction: 'Nghỉ dưỡng sinh thái Boutique 4 sao',
    description:
      'Điểm nghỉ dưỡng boutique phục vụ nhu cầu lưu trú trải nghiệm và nghỉ dưỡng ngắn ngày, kết nối trực tiếp với các điểm du lịch ven biển trọng điểm.',
    facts: [
      { label: 'Diện tích', value: '≤ 1 ha' },
      { label: 'Khoảng cách đến biển', value: '~300 m' },
    ],
  },
];

const retreatProjects: Project[] = [
  {
    number: '06',
    name: 'La Sinfonía Cây Lá Đỏ Retreat',
    location: 'Bảo Lâm · Lâm Đồng',
    direction: 'Nghỉ dưỡng sinh thái xanh',
    description:
      'Điểm đến giữa không gian rừng và cảnh quan cao nguyên, nổi bật với tầm nhìn rộng mở cùng biểu tượng cây lá đỏ cổ thụ của khu vực Bảo Lâm.',
    facts: [{ label: 'Diện tích pháp lý', value: '2,2 ha' }],
  },
  {
    number: '07',
    name: "La Sinfonía Dray H'Linh Retreat",
    location: "Bên thác Dray H'Linh · Đắk Lắk",
    direction: 'Nghỉ dưỡng sinh thái cao cấp',
    description:
      'Điểm đến biệt lập bên thác, kết hợp thiên nhiên nguyên bản, trải nghiệm chữa lành và bản sắc văn hóa địa phương của Tây Nguyên.',
    facts: [
      { label: 'Diện tích pháp lý', value: '2,1 ha' },
      { label: 'Diện tích thực tế', value: '~5 ha' },
      { label: 'Mặt sông hướng thác', value: '450 m' },
      { label: 'Đến sân bay Buôn Ma Thuột', value: '17 km' },
    ],
  },
];

function ProjectFacts({
  facts,
  inverse = false,
}: {
  facts: ProjectFact[];
  inverse?: boolean;
}) {
  return (
    <dl className="grid grid-cols-2 border-t border-current/15">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="border-b border-current/15 py-4 pr-4 odd:border-r odd:pr-5 even:pl-5 sm:py-5"
        >
          <dt
            className={`text-[9px] uppercase leading-relaxed tracking-[0.14em] sm:text-[10px] ${
              inverse ? 'text-white/45' : 'text-black/45'
            }`}
          >
            {fact.label}
          </dt>
          <dd
            className={`mt-1.5 text-xl tabular-nums sm:text-2xl ${
              inverse ? 'text-gold-soft' : 'text-ink'
            }`}
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CompactProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden border border-black/10 bg-white p-6 transition-colors duration-500 hover:border-gold/70 sm:p-8">
      <div className="flex items-start justify-between gap-6">
        <span className="text-[10px] uppercase tracking-[0.18em] text-gold-ink">
          {project.alias ?? 'Thế Giới Xanh'}
        </span>
        <span
          aria-hidden="true"
          className="text-4xl leading-none text-black/10 transition-colors duration-500 group-hover:text-gold/35"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {project.number}
        </span>
      </div>

      <div className="mt-10">
        <p className="text-[10px] uppercase leading-relaxed tracking-[0.15em] text-black/45">
          {project.location}
        </p>
        <h4
          className="mt-3 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.08] tracking-tight text-ink"
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
        >
          {project.name}
        </h4>
        <p className="mt-4 text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] text-gold-ink">
          {project.direction}
        </p>
        <p className="mt-5 text-sm font-light leading-7 text-muted-foreground">
          {project.description}
        </p>
      </div>

      <div className="mt-8">
        <ProjectFacts facts={project.facts} />
      </div>
    </article>
  );
}

export default function DevelopmentPortfolio() {
  const featuredProject = keGaProjects[0];
  const secondaryKeGaProjects = keGaProjects.slice(1);

  return (
    <section
      id="projects"
      aria-labelledby="development-portfolio-title"
      className="relative scroll-mt-20 overflow-hidden bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-64 w-64 rounded-full border border-gold/10"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <header className="grid gap-10 border-b border-black/10 pb-14 md:grid-cols-[0.7fr_1.4fr_0.7fr] md:items-end lg:pb-20">
          <div className="flex items-center gap-4 md:block">
            <span
              aria-hidden="true"
              className="text-6xl leading-none text-gold sm:text-7xl"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              05.
            </span>
            <p className="text-[10px] uppercase leading-5 tracking-[0.2em] text-gold-ink md:mt-5">
              Dấu ấn
              <br className="hidden md:block" /> phát triển
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-black/45 sm:text-xs">
              Danh mục đang phát triển
            </p>
            <h2
              id="development-portfolio-title"
              className="max-w-3xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.035em] text-ink"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Những điểm đến
              <span className="block italic text-gold-ink">được kiến tạo.</span>
            </h2>
          </div>

          <div className="md:text-right">
            <p
              className="text-5xl leading-none text-ink sm:text-6xl"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              07
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-black/45">
              Dự án
            </p>
          </div>
        </header>

        <div className="pt-14 lg:pt-20">
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-ink">
                Nhóm 01 · Ven biển
              </p>
              <h3
                className="mt-3 text-3xl tracking-tight text-ink sm:text-4xl"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Kê Gà & Thế Giới Xanh
              </h3>
            </div>
            <p className="max-w-xl text-sm font-light leading-7 text-muted-foreground sm:text-right">
              Các dự án nghỉ dưỡng ven biển phát triển theo định hướng du lịch xanh,
              hài hòa với thiên nhiên và bản sắc địa phương.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="luxury-dark relative flex min-h-[580px] flex-col justify-between overflow-hidden border border-gold/20 p-7 text-white sm:p-10 lg:min-h-[650px] lg:p-12">
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/20" />
              <div aria-hidden="true" className="absolute -right-7 top-14 h-52 w-52 rounded-full border border-gold/15" />
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-5 text-[9rem] leading-none text-white/[0.035] sm:text-[12rem]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {featuredProject.number}
              </span>

              <div className="relative flex items-start justify-between gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                    Dự án trọng điểm
                  </p>
                  <p className="mt-2 text-xs text-white/45">{featuredProject.alias}</p>
                </div>
                <span className="border border-gold/35 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-gold-soft">
                  {featuredProject.direction}
                </span>
              </div>

              <div className="relative mt-20 max-w-3xl">
                <p className="text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/50">
                  {featuredProject.location}
                </p>
                <h4
                  className="mt-4 text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-white"
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                >
                  La Sinfonía
                  <span className="block italic text-gold-soft">Kê Gà 1</span>
                </h4>
                <p className="mt-7 max-w-xl text-sm font-light leading-7 text-white/60 sm:text-base sm:leading-8">
                  {featuredProject.description}
                </p>
                <div className="mt-10">
                  <ProjectFacts facts={featuredProject.facts} inverse />
                </div>
              </div>
            </article>

            <div className="grid gap-4">
              {secondaryKeGaProjects.map((project) => (
                <CompactProjectCard key={project.name} project={project} />
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {greenWorldProjects.map((project) => (
              <CompactProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-black/10 pt-14 lg:mt-28 lg:pt-20">
          <div className="mb-9 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-ink">
                Nhóm 02 · Cao nguyên
              </p>
              <h3
                className="mt-3 text-3xl tracking-tight text-ink sm:text-4xl"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                Các điểm đến Retreat
              </h3>
            </div>
            <p className="max-w-2xl text-sm font-light leading-7 text-muted-foreground lg:justify-self-end lg:text-right">
              Không gian nghỉ dưỡng chuyên biệt gắn với cảnh quan nguyên bản,
              trải nghiệm chữa lành và bản sắc văn hóa địa phương.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {retreatProjects.map((project, index) => {
              const inverse = index === 1;

              return (
                <article
                  key={project.name}
                  className={`relative flex min-h-[540px] flex-col justify-between overflow-hidden border p-7 sm:p-10 lg:p-12 ${
                    inverse
                      ? 'luxury-dark border-gold/20 text-white'
                      : 'border-black/10 bg-surface text-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -right-2 -top-8 text-[10rem] leading-none sm:text-[13rem] ${
                      inverse ? 'text-white/[0.035]' : 'text-black/[0.035]'
                    }`}
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {project.number}
                  </span>

                  <div className="relative flex items-start justify-between gap-5">
                    <p
                      className={`text-[10px] uppercase leading-relaxed tracking-[0.17em] ${
                        inverse ? 'text-gold-soft' : 'text-gold-ink'
                      }`}
                    >
                      {project.location}
                    </p>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        inverse ? 'bg-gold-soft' : 'bg-gold'
                      }`}
                    />
                  </div>

                  <div className="relative mt-20">
                    <p
                      className={`text-[10px] font-medium uppercase tracking-[0.15em] ${
                        inverse ? 'text-white/50' : 'text-black/45'
                      }`}
                    >
                      {project.direction}
                    </p>
                    <h4
                      className={`mt-4 max-w-xl text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] ${
                        inverse ? 'text-white' : 'text-ink'
                      }`}
                      style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                    >
                      {project.name}
                    </h4>
                    <p
                      className={`mt-6 max-w-xl text-sm font-light leading-7 sm:text-base sm:leading-8 ${
                        inverse ? 'text-white/60' : 'text-muted-foreground'
                      }`}
                    >
                      {project.description}
                    </p>
                    <div className="mt-10">
                      <ProjectFacts facts={project.facts} inverse={inverse} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-4xl border-t border-gold/30 pt-8 text-center text-xs font-light leading-6 text-black/50 lg:mt-20">
          Các dự án được nghiên cứu và phát triển trên tinh thần hài hòa giữa hiệu quả đầu tư,
          bảo tồn thiên nhiên và đóng góp tích cực cho cộng đồng địa phương.
        </p>
      </div>
    </section>
  );
}
