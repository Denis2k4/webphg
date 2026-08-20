const visionTargets = [
  { label: 'Định Giá Mục Tiêu', value: '1B+', unit: 'USD' },
  { label: 'Doanh Thu Thường Niên', value: '150M', unit: 'Mục tiêu 2040' },
  { label: 'Hotels & Resorts', value: '70', unit: 'Hotels & Resorts' },
  { label: 'Phòng Lưu Trú', value: '3.500', unit: 'Phòng' },
  { label: 'ADR Bình Quân', value: '110', unit: 'Chỉ số ADR' },
];

const locations = [
  'Thành phố Hà Nội',
  'Thành phố Hồ Chí Minh',
  'Thành phố Hội An',
  'Thành phố Đà Lạt',
  'Đảo Phú Quốc',
  'Thành phố Nha Trang',
];

const pillars = [
  {
    num: '01',
    title: 'Tập Trung Lưu Trú & Nghỉ Dưỡng',
    desc: 'Tập trung duy nhất vào lĩnh vực lưu trú nhằm xây dựng năng lực chuyên môn sâu và lợi thế cạnh tranh bền vững.',
  },
  {
    num: '02',
    title: 'Hệ Sinh Thái Đa Thương Hiệu',
    desc: 'Tiếp tục đầu tư và mở rộng La Sinfonía, Thế Giới Xanh và Moneta, đồng thời hoàn thiện hệ sinh thái qua PHG Land và La Sinfonía Travel.',
  },
  {
    num: '03',
    title: 'Quỹ Đất Chiến Lược',
    desc: 'Ưu tiên nghiên cứu và tạo lập các quỹ đất có vị trí đắc địa, gắn với giá trị văn hóa, thiên nhiên và tiềm năng du lịch lâu dài.',
  },
  {
    num: '04',
    title: 'Chuyển Đổi Số',
    desc: 'Hoàn thiện hệ thống quản trị hiện đại, đẩy mạnh ứng dụng công nghệ nhằm nâng cao hiệu quả vận hành và trải nghiệm khách hàng.',
  },
  {
    num: '05',
    title: 'Hợp Tác Chiến Lược',
    desc: 'Mở rộng hợp tác với các nhà đầu tư và đối tác trong nước, quốc tế trên tinh thần chia sẻ giá trị và cùng kiến tạo tương lai.',
  },
];

export default function Vision() {
  return (
    <section className="py-20 md:py-28 lg:py-32 px-6 lg:px-8 bg-paper" id="vision">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#c9a96e]" />
            <span
              className="text-[#c9a96e] tracking-[0.3em] text-xs uppercase"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
            >
              07. Tầm Nhìn & Chiến Lược
            </span>
            <div className="w-12 h-[1px] bg-[#c9a96e]" />
          </div>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl mb-6 text-[#030213] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Chiến Lược Đến 2040
          </h2>
          <p
            className="text-[#717182] text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
          >
            Trở thành tập đoàn hàng đầu Việt Nam về đầu tư, phát triển và vận hành bất động sản du lịch, lưu trú theo mô hình Boutique Hospitality; xây dựng hệ sinh thái đa thương hiệu được quốc tế ghi nhận và góp phần đưa du lịch Việt Nam phát triển xanh, bền vững.
          </p>
        </div>

        {/* KPI Targets */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-20">
          {visionTargets.map((t, i) => (
            <div
              key={i}
              className="bg-surface border border-black/10 p-6 text-center hover:border-gold/50 transition-all duration-500 group"
            >
              <div
                className="text-3xl md:text-4xl text-ink mb-1 group-hover:text-gold-ink transition-colors duration-500"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                {t.value}
              </div>
              <div
                className="text-gold-ink text-[10px] tracking-[0.15em] mb-3 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
              >
                {t.unit}
              </div>
              <div
                className="text-muted-foreground text-[10px] tracking-wide leading-tight"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                {t.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* 5 Strategic Pillars */}
          <div>
            <h3
              className="text-2xl md:text-3xl text-[#030213] mb-10"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              5 Trụ Cột Chiến Lược
            </h3>
            <div className="space-y-6">
              {pillars.map((p) => (
                <div key={p.num} className="flex gap-6 group">
                  <div
                    className="text-[#c9a96e] text-sm tracking-wider flex-shrink-0 pt-0.5 w-8"
                    style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}
                  >
                    {p.num}
                  </div>
                  <div className="border-l border-[#c9a96e]/20 pl-6 pb-6 group-hover:border-[#c9a96e]/60 transition-colors">
                    <h4
                      className="text-[#030213] text-base mb-2"
                      style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
                    >
                      {p.title}
                    </h4>
                    <p
                      className="text-[#717182] text-sm leading-relaxed"
                      style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Locations */}
          <div>
            <h3
              className="text-2xl md:text-3xl text-[#030213] mb-10"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Địa Điểm Trọng Điểm
            </h3>
            <div className="space-y-4 mb-12">
              {locations.map((loc, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 py-4 border-b border-[#030213]/5 hover:border-[#c9a96e]/30 transition-colors group"
                >
                  <span
                    className="text-[#c9a96e]/60 text-xs tracking-wider"
                    style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="text-[#030213]/70 text-base group-hover:text-[#030213] transition-colors"
                    style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                  >
                    {loc}
                  </span>
                  <span className="ml-auto text-[#c9a96e] opacity-0 group-hover:opacity-100 transition-opacity text-sm">→</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="luxury-dark p-8 border border-gold/20">
              <p
                className="text-white/60 text-sm leading-relaxed mb-6"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                Cùng đồng hành với Tập đoàn PHG trên hành trình kiến tạo những thương hiệu lưu trú mang bản sắc Việt Nam và tạo dựng những giá trị trường tồn.
              </p>
              <a
                href="mailto:chairman@phuhogiagroup.com"
                className="inline-block px-8 py-3 border border-[#c9a96e]/50 text-[#c9a96e] text-xs tracking-[0.2em] hover:bg-[#c9a96e] hover:text-[#030213] transition-all duration-500 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
              >
                Liên Hệ Đầu Tư
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
