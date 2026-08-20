import Image from 'next/image';
import Link from 'next/link';

const experiences = [
  {
    title: 'Phòng Suite Boutique',
    description:
      'Mỗi phòng lưu trú tại La Sinfonía là sự kết tinh giữa bản sắc văn hóa Việt và tiêu chuẩn quốc tế — không gian được thiết kế cá nhân hóa, đề cao chất lượng và trải nghiệm độc bản dành riêng cho từng vị khách.',
    image: 'https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764103/junior-1536x691_o7ahiv.jpg',
    tag: '01',
    reverse: false,
    href: '/khach-san',
  },
  {
    title: 'The Rhythms Restaurant',
    description:
      'Nhà hàng Fine Dining số 1 Việt Nam 3 năm liên tiếp (2023–2025), Top 3 Châu Á & Top 13 thế giới. Thưởng thức ẩm thực đỉnh cao được chế biến từ nguyên liệu địa phương trong không gian thanh lịch, tôn vinh tinh hoa ẩm thực Việt.',
    image: 'https://res.cloudinary.com/dixp7zvtk/image/upload/v1776765265/PHG06633-copy-2_iytjg0.jpg',
    tag: '02',
    reverse: true,
    href: '/khach-san/del-rey',
  },
  {
    title: 'Wellness & Spa',
    description:
      'Không gian chăm sóc sức khỏe toàn diện với các liệu pháp spa truyền thống Việt Nam kết hợp kỹ thuật hiện đại. Mỗi trải nghiệm là hành trình tái tạo năng lượng, hài hòa giữa thân và tâm.',
    image: 'https://res.cloudinary.com/dixp7zvtk/image/upload/v1776765264/majesty-suite-1536x691_djzwjd.jpg',
    tag: '03',
    reverse: false,
    href: '/dat-phong',
  },
];

export default function Experiences() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-paper" id="experiences">
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`flex flex-col border-b border-black/10 ${
            experience.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
          } items-stretch max-w-[1600px] mx-auto mb-0 last:mb-0`}
        >
          <div className="w-full lg:w-1/2 relative aspect-[4/3] lg:aspect-auto lg:h-[600px] overflow-hidden group bg-ink">
            <Image
              fill
              src={experience.image}
              alt={experience.title}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-all duration-[1000ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-700" />
          </div>

          <div className={`w-full lg:w-1/2 px-6 sm:px-10 lg:px-16 xl:px-24 py-14 lg:py-0 flex items-center ${
            index % 2 === 1 ? 'bg-surface' : 'bg-paper'
          }`}>
            <div className="max-w-lg">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-gold" />
                <span
                  className="text-gold-ink tracking-[0.22em] text-xs"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
                >
                  {experience.tag}
                </span>
              </div>
              <h3
                className="text-[clamp(2.5rem,5vw,4rem)] mb-8 text-ink tracking-tight leading-[1.08]"
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                {experience.title}
              </h3>
              <p
                className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                {experience.description}
              </p>
              <Link
                href={experience.href}
                className="group text-ink text-xs tracking-[0.2em] transition-colors duration-300 hover:text-gold-ink inline-flex items-center gap-3"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
              >
                KHÁM PHÁ THÊM
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
