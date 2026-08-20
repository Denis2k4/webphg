import Image from "next/image";
import Link from "next/link";

function FooterLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  const className =
    "text-sm text-white/65 transition-colors duration-300 hover:text-gold-soft";
  const isExternal = href.startsWith("http");

  return (
    <li>
      {href.startsWith("/") ? (
        <Link href={href} className={className}>
          {children}
        </Link>
      ) : (
        <a
          href={href}
          className={className}
          rel={isExternal ? "noopener noreferrer" : undefined}
          target={isExternal ? "_blank" : undefined}
        >
          {children}
        </a>
      )}
    </li>
  );
}

const navLinks = [
  {
    section: "Tập Đoàn",
    links: [
      { label: "Về Tập Đoàn PHG", href: "/ve-phg" },
      { label: "Nền Tảng Năng Lực", href: "/ve-phg#nang-luc" },
      { label: "Hệ Sinh Thái", href: "/#ecosystem" },
      { label: "Tầm Nhìn 2040", href: "/tam-nhin" },
    ],
  },
  {
    section: "Dấu Ấn",
    links: [
      { label: "Hệ Thống Khách Sạn", href: "/khach-san" },
      { label: "Dự Án Đang Phát Triển", href: "/#projects" },
      { label: "Giải Thưởng Quốc Tế", href: "/giai-thuong" },
      { label: "Đặt Phòng", href: "/dat-phong" },
    ],
  },
  {
    section: "Kết Nối",
    links: [
      { label: "Hợp Tác Cùng PHG", href: "mailto:chairman@phuhogiagroup.com" },
      {
        label: "chairman@phuhogiagroup.com",
        href: "mailto:chairman@phuhogiagroup.com",
      },
      { label: "(+84) 24 3828 5599", href: "tel:+842438285599" },
      {
        label: "La Sinfonía Việt Nam",
        href: "https://www.lasinfoniavietnam.com",
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="luxury-dark text-white" id="contact">
      <div className="border-b border-white/10 px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h3
            className="mx-auto max-w-4xl text-2xl leading-tight text-white/95 md:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            Hệ sinh thái Boutique Hospitality đa thương hiệu mang bản sắc Việt
            Nam
          </h3>
        </div>
      </div>

      <div className="px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="relative mb-8 h-14 w-[160px]">
                <Image
                  fill
                  src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764666/Logo_PHG_while_oov7qz.png"
                  alt="Tập đoàn Phú Hồ Gia"
                  sizes="160px"
                  className="object-contain object-left"
                />
              </div>
              <p className="max-w-sm text-sm leading-7 text-white/65">
                Tập đoàn Phú Hồ Gia đầu tư, phát triển và vận hành bất động sản
                du lịch, lưu trú theo mô hình Boutique Hospitality, hướng tới du
                lịch xanh và phát triển bền vững.
              </p>
              <div className="mt-8 h-px w-12 bg-gold" />
              <p
                className="mt-6 text-xl italic text-gold-soft"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Bản sắc Việt Nam. Dấu ấn trường tồn.
              </p>
            </div>

            {navLinks.map((column) => (
              <div key={column.section}>
                <h4 className="mb-7 text-xs uppercase tracking-[0.2em] text-gold-soft">
                  {column.section}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <FooterLink key={link.label} href={link.href}>
                      {link.label}
                    </FooterLink>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-7 border-t border-white/10 py-10 md:grid-cols-3">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                Trụ Sở Chính
              </p>
              <p className="text-xs leading-6 text-white/65">
                Số 6 Hồ Xuân Hương, phường Hai Bà Trưng,
                <br />
                thành phố Hà Nội, Việt Nam
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                Liên Hệ
              </p>
              <p className="text-xs leading-6 text-white/65">
                <a href="tel:+842438285599" className="hover:text-white">
                  (+84) 24 3828 5599
                </a>
                <br />
                <a
                  href="mailto:chairman@phuhogiagroup.com"
                  className="hover:text-white"
                >
                  chairman@phuhogiagroup.com
                </a>
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                Website
              </p>
              <a
                href="https://www.lasinfoniavietnam.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/65 hover:text-white"
              >
                www.lasinfoniavietnam.com
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-xs tracking-wide text-white/55 md:text-left">
            © 2026 Tập đoàn Phú Hồ Gia. Bảo lưu mọi quyền.
          </div>
        </div>
      </div>
    </footer>
  );
}
