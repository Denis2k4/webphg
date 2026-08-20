import Image from "next/image";

export default function Ecosystem() {
  return (
    <section className="w-full" id="ecosystem">
      {/* Dark Header */}
      <div className="relative overflow-hidden border-y border-white/10 luxury-dark px-5 py-16 sm:px-8 md:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 h-80 w-80 rounded-full border border-gold/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border border-gold/10"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-5 text-[10px] uppercase leading-relaxed tracking-[0.22em] text-gold-soft sm:text-xs">
              Hệ Sinh Thái Tập Đoàn Phú Hồ Gia
            </p>
            <h2
              className="mb-6 text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              Hệ Sinh Thái
              <br />
              <span className="italic text-gold-soft">của Tập Đoàn PHG</span>
            </h2>
            <div className="h-px w-12 bg-gold" />
          </div>
          <div className="border-l border-gold/55 pl-5 sm:pl-7">
            <p className="max-w-lg text-sm leading-7 text-white/65">
              Tập đoàn PHG vận hành theo mô hình hệ sinh thái chuyên biệt, nơi
              mỗi đơn vị đóng vai trò một mắt xích then chốt trong chuỗi giá trị
              khép kín – từ định hướng phát triển, đầu tư cho đến vận hành.
            </p>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="relative overflow-hidden bg-surface py-16 md:py-24 lg:py-28">
        {/* Ambient background accents, echoing the dark header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full border border-gold/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/10"
        />

        <div className="relative mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
          {/* Eyebrow, consistent with the section above */}
          <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
            <p className="mb-3 text-[10px] uppercase leading-relaxed tracking-[0.22em] text-gold-ink sm:text-xs">
              Sơ Đồ Tổ Chức
            </p>
            <div className="h-px w-12 bg-gold" />
          </div>

          {/* Full-size image */}
          <div className="relative w-full overflow-hidden rounded-xl">
            <Image
              src="/hesinhthai.jpg"
              alt="Sơ đồ Hệ Sinh Thái Tập Đoàn PHG"
              width={2400}
              height={1350}
              className="h-auto w-full object-contain"
              priority={false}
              sizes="100vw"
            />
          </div>

          {/* Caption */}
          <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-black/45 sm:mt-10">
            Sự cộng hưởng giữa các đơn vị thành viên giúp Tập đoàn PHG tối ưu
            hóa năng lực trên toàn chuỗi giá trị, tạo nền tảng vững chãi cho
            hành trình tăng trưởng dài hạn.
          </p>
        </div>
      </div>
    </section>
  );
}
