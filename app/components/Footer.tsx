"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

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

export default function Footer() {
  const t = useTranslations("Footer");
  const navLinks = [
    {
      section: t("group"),
      links: [
        { label: t("about"), href: "/ve-phg" },
        { label: t("capabilities"), href: "/ve-phg#nang-luc" },
        { label: t("ecosystem"), href: "/he-sinh-thai" },
        { label: t("vision"), href: "/tam-nhin" },
      ],
    },
    {
      section: t("marks"),
      links: [
        { label: t("hotels"), href: "/khach-san" },
        { label: t("projects"), href: "/du-an" },
        { label: t("awards"), href: "/giai-thuong" },
        { label: t("booking"), href: "/dat-phong" },
      ],
    },
    {
      section: t("connect"),
      links: [
        { label: t("partner"), href: "mailto:chairman@phuhogiagroup.com" },
        { label: "chairman@phuhogiagroup.com", href: "mailto:chairman@phuhogiagroup.com" },
        { label: "(+84) 24 3828 5599", href: "tel:+842438285599" },
        { label: t("lasinfonia"), href: "https://www.lasinfoniavietnam.com" },
      ],
    },
  ];
  return (
    <footer className="luxury-dark text-white" id="contact">
      <div className="border-b border-white/10 px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h3
            className="mx-auto max-w-4xl text-2xl leading-tight text-white/95 md:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            {t("headline")}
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
                alt={t("about")}
                  sizes="160px"
                  className="object-contain object-left"
                />
              </div>
              <p className="max-w-sm text-sm leading-7 text-white/65">
                {t("description")}
              </p>
              <div className="mt-8 h-px w-12 bg-gold" />
              <p
                className="mt-6 text-xl italic text-gold-soft"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {t("tagline")}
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
                {t("headOffice")}
              </p>
              <p className="text-xs leading-6 text-white/65">
                {t("addressLine1")}
                <br />
                {t("addressLine2")}
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                {t("contact")}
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
                {t("website")}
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
            {t("copyright")}
          </div>
        </div>
      </div>
    </footer>
  );
}
