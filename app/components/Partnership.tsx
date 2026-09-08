const principles = ["Tin tưởng", "Minh bạch", "Trách nhiệm", "Cùng phát triển"];

const contactDetails = [
  {
    label: "Trụ sở chính",
    value:
      "Số 6 Hồ Xuân Hương, phường Hai Bà Trưng, thành phố Hà Nội, Việt Nam",
  },
  {
    label: "Số điện thoại",
    value: "(+84) 24 3828 5599",
    href: "tel:+842438285599",
  },
  {
    label: "Email",
    value: "chairman@phuhogiagroup.com",
    href: "mailto:chairman@phuhogiagroup.com",
  },
  {
    label: "Website",
    value: "www.lasinfoniavietnam.com",
    href: "https://www.lasinfoniavietnam.com",
    external: true,
  },
];

export default function Partnership() {
  return (
    <section
      className="luxury-dark relative scroll-mt-24 overflow-hidden px-6 py-20 text-white md:py-28 lg:px-8 lg:py-32"
      id="dong-hanh"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 text-[18rem] leading-none text-white/[0.018] sm:text-[26rem] lg:right-8 lg:text-[34rem]"
        style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
      >
        08
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] hidden w-px bg-white/[0.04] lg:block"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <header className="mb-14 max-w-5xl md:mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-10 bg-gold/80 md:w-14" />
            <p
              className="text-xs uppercase tracking-[0.22em] text-gold-soft"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              Đồng Hành Kiến Tạo
            </p>
          </div>
          <h2
            className="text-[clamp(2.75rem,7vw,6.25rem)] leading-[1.01] tracking-[-0.04em] text-white"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            Giá Trị
            <span className="block italic text-gold-soft">Trường Tồn</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] lg:gap-16 xl:gap-24">
          <div>
            <p
              className="max-w-3xl text-lg leading-relaxed text-white/75 md:text-xl"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Trong hành trình phát triển của mình, Tập đoàn Phú Hồ Gia hiểu
              rằng những giá trị bền vững không được tạo nên bởi một cá nhân hay
              một doanh nghiệp đơn lẻ, mà được hình thành từ sự đồng hành của
              những con người và tổ chức có chung tầm nhìn, cùng chia sẻ những
              giá trị tốt đẹp và cùng hướng tới lợi ích lâu dài.
            </p>

            <div className="my-10 h-px w-full bg-white/10 md:my-12" />

            <p
              className="mb-8 max-w-3xl text-sm leading-7 text-white/60 md:text-base"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
            >
              Chúng tôi không tìm kiếm những mối quan hệ hợp tác ngắn hạn. Điều
              Tập đoàn PHG hướng tới là xây dựng những mối quan hệ dựa trên sự
              tin tưởng, minh bạch, trách nhiệm và cùng phát triển, nơi các bên
              cùng chia sẻ tầm nhìn, phát huy thế mạnh và tạo dựng những giá trị
              bền vững.
            </p>

            <ul className="grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-4">
              {principles.map((principle, index) => (
                <li
                  className="min-h-32 border-b border-r border-white/10 p-5 transition-colors duration-500 hover:bg-white/[0.04] sm:min-h-36 sm:p-6"
                  key={principle}
                >
                  <span
                    className="mb-8 block text-[10px] tracking-[0.2em] text-gold-soft/70"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="block text-base leading-snug text-white sm:text-lg"
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                  >
                    {principle}
                  </span>
                </li>
              ))}
            </ul>

            <p
              className="mt-10 max-w-3xl text-sm leading-7 text-white/60 md:mt-12 md:text-base"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
            >
              Với nền tảng đã được xây dựng cùng khát vọng không ngừng cống hiến
              cho ngành du lịch Việt Nam, Tập đoàn PHG luôn sẵn sàng hợp tác với
              các nhà đầu tư, đối tác và tổ chức trong nước cũng như quốc tế để
              cùng kiến tạo những dự án có giá trị lâu dài.
            </p>
          </div>

          <aside className="self-start border border-gold/30 bg-paper p-7 text-ink sm:p-9 lg:sticky lg:top-28">
            <p
              className="mb-3 text-[10px] uppercase tracking-[0.22em] text-gold-ink"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
            >
              Kết Nối Cùng PHG
            </p>
            <h3
              className="mb-6 text-3xl leading-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Cùng kiến tạo những dự án có giá trị lâu dài
            </h3>
            <p
              className="mb-8 text-sm leading-7 text-muted-foreground"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
            >
              Tập đoàn PHG trân trọng chào đón Quý Đối tác, Quý Nhà đầu tư và
              các tổ chức trong nước, quốc tế cùng đồng hành.
            </p>
            <a
              className="inline-flex min-h-14 w-full items-center justify-between gap-5 bg-gold px-6 py-4 text-xs uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
              href="mailto:chairman@phuhogiagroup.com"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
            >
              Hợp tác cùng PHG
              <span aria-hidden="true" className="text-base">
                →
              </span>
            </a>

            <address className="mt-9 border-t border-black/10 pt-7 not-italic">
              <dl className="space-y-6">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt
                      className="mb-1.5 text-[10px] uppercase tracking-[0.18em] text-gold-ink"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                      }}
                    >
                      {detail.label}
                    </dt>
                    <dd
                      className="text-sm leading-relaxed text-ink/65"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 300,
                      }}
                    >
                      {detail.href ? (
                        <a
                          className="underline decoration-black/15 underline-offset-4 transition-colors hover:text-gold-ink"
                          href={detail.href}
                          rel={
                            detail.external ? "noopener noreferrer" : undefined
                          }
                          target={detail.external ? "_blank" : undefined}
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </address>
          </aside>
        </div>

        <blockquote className="mt-16 border-t border-gold/30 pt-12 text-center md:mt-20 md:pt-16">
          <p
            className="mx-auto max-w-5xl text-2xl italic leading-relaxed text-white md:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            “Khát vọng của chúng tôi không chỉ là kiến tạo những điểm đến được
            thế giới biết đến, mà còn là góp phần để bạn bè quốc tế thêm yêu văn
            hóa, con người và đất nước Việt Nam thông qua những thương hiệu lưu
            trú mang bản sắc Việt Nam.”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
