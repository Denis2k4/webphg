"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navigationItems = [
  { label: "Về PHG", href: "/ve-phg" },
  { label: "Hệ Sinh Thái", href: "/#ecosystem" },
  { label: "Khách Sạn", href: "/khach-san" },
  { label: "Dự Án", href: "/#projects" },
  { label: "Giải Thưởng", href: "/giai-thuong" },
  { label: "Tầm Nhìn", href: "/tam-nhin" },
] as const;

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Locale = "vi" | "en";
const LOCALE_STORAGE_KEY = "phg-locale";

function NavLink({
  children,
  scrolled,
  href,
}: {
  children: React.ReactNode;
  scrolled: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative text-[11px] tracking-[0.12em] transition-all duration-500 xl:text-xs xl:tracking-[0.15em] ${
        scrolled
          ? "text-ink/70 hover:text-ink"
          : "text-white/80 hover:text-gold-soft"
      }`}
      style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full group-focus-visible:w-full"
      />
    </Link>
  );
}

function LanguageSwitcher({
  scrolled,
  locale,
  onChange,
  className = "",
}: {
  scrolled: boolean;
  locale: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
}) {
  const options: Locale[] = ["vi", "en"];

  return (
    <div
      role="group"
      aria-label="Chọn ngôn ngữ"
      className={`inline-flex items-center rounded-full border p-0.5 text-[10px] font-medium tracking-wider transition-colors duration-500 xl:text-[11px] ${
        scrolled
          ? "border-black/10 bg-black/[0.03]"
          : "border-white/20 bg-white/10 backdrop-blur-md"
      } ${className}`}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {options.map((option) => {
        const active = locale === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={`relative rounded-full px-2.5 py-1 uppercase transition-all duration-300 xl:px-3 ${
              active
                ? scrolled
                  ? "bg-gold text-ink shadow-sm"
                  : "bg-white text-ink shadow-sm"
                : scrolled
                  ? "text-ink/60 hover:text-ink"
                  : "text-white/70 hover:text-white"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locale, setLocaleState] = useState<Locale>("vi");
  const [failedLogoVariants, setFailedLogoVariants] = useState<
    Partial<Record<"dark" | "light", boolean>>
  >({});
  const navigationRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const logoVariant = scrolled ? "dark" : "light";
  const logoFailed = Boolean(failedLogoVariants[logoVariant]);

  const openMobileMenu = useCallback(() => {
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setMobileOpen(true);
  }, []);

  const closeMobileMenu = useCallback((restoreFocus = true) => {
    if (restoreFocus) {
      const focusTarget = previouslyFocusedRef.current ?? menuToggleRef.current;
      focusTarget?.focus();
    }

    setMobileOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    if (mobileOpen) {
      closeMobileMenu();
      return;
    }

    openMobileMenu();
  }, [closeMobileMenu, mobileOpen, openMobileMenu]);

  const closeOnNavigation = useCallback(() => {
    if (mobileOpen) {
      closeMobileMenu();
    }
  }, [closeMobileMenu, mobileOpen]);

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "vi" || saved === "en") {
      setLocaleState(saved);
    }
  }, []);

  const handleLocaleChange = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000`;
    window.dispatchEvent(
      new CustomEvent("phg-locale-change", { detail: next }),
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const handleDesktopBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMobileMenu(false);
      }
    };

    desktopMedia.addEventListener("change", handleDesktopBreakpoint);
    return () =>
      desktopMedia.removeEventListener("change", handleDesktopBreakpoint);
  }, [closeMobileMenu]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const focusFirstMenuLink = window.requestAnimationFrame(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLElement>(focusableSelector)
        ?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = [
        ...(navigationRef.current?.querySelectorAll<HTMLElement>(
          focusableSelector,
        ) ?? []),
        ...(mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          focusableSelector,
        ) ?? []),
      ].filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFirstMenuLink);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMobileMenu, mobileOpen]);

  return (
    <>
      <nav
        ref={navigationRef}
        aria-label="Điều hướng chính"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-paper/95 backdrop-blur-xl border-b border-black/10 shadow-[0_12px_40px_rgba(0,0,0,0.06)] py-4"
            : "bg-gradient-to-b from-black/60 via-black/25 to-transparent py-5 md:py-6"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-6 xl:px-8">
          <div className="flex items-center justify-between">
            {/* Logo + Desktop Nav */}
            <div className="flex items-center gap-8 xl:gap-16">
              <Link
                href="/"
                className="relative h-10 w-[120px] flex-shrink-0 xl:h-12 xl:w-[140px]"
                aria-label="Trang chủ PHG Group"
                onNavigate={closeOnNavigation}
              >
                {logoFailed ? (
                  <span
                    className={`flex h-full w-full items-center justify-center border text-center text-[10px] tracking-[0.16em] transition-colors xl:text-xs ${
                      scrolled
                        ? "border-black/15 text-ink"
                        : "border-white/30 text-white"
                    }`}
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 600 }}
                  >
                    PHÚ HỒ GIA
                  </span>
                ) : (
                  <Image
                    fill
                    src={
                      scrolled
                        ? "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764975/Logo_PHG_1_zztqli.png"
                        : "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764666/Logo_PHG_while_oov7qz.png"
                    }
                    alt="Tập đoàn Phú Hồ Gia"
                    sizes="(min-width: 1280px) 140px, 120px"
                    onError={() =>
                      setFailedLogoVariants((current) => ({
                        ...current,
                        [logoVariant]: true,
                      }))
                    }
                    className={`object-contain transition-all duration-700 ${
                      scrolled ? "scale-95 opacity-90" : "scale-100 opacity-100"
                    }`}
                  />
                )}
              </Link>
              <div className="hidden items-center gap-5 lg:flex xl:gap-10">
                {navigationItems.map((item) => (
                  <NavLink
                    key={item.label}
                    scrolled={scrolled}
                    href={item.href}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 xl:gap-6">
              <LanguageSwitcher
                scrolled={scrolled}
                locale={locale}
                onChange={handleLocaleChange}
                className="hidden sm:inline-flex"
              />

              {/* --- NÚT ĐẶT PHÒNG DESKTOP ĐÃ ĐƯỢC CẢI TIẾN --- */}
              <Link
                href="/dat-phong"
                onNavigate={closeOnNavigation}
                className={`group relative hidden overflow-hidden rounded-full border px-6 py-2.5 text-xs font-medium tracking-[0.2em] transition-all duration-500 sm:block xl:px-8 ${
                  scrolled
                    ? "border-gold/80 bg-gold text-ink shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:border-ink hover:bg-ink hover:text-white"
                    : "border-gold/60 bg-white/5 text-white backdrop-blur-md hover:border-gold hover:bg-gold hover:text-ink hover:shadow-[0_4px_25px_rgba(212,175,55,0.4)]"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {/* Hiệu ứng ánh kim lướt qua khi hover */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <span className="relative z-10">LIÊN HỆ</span>
              </Link>

              {/* Mobile menu toggle */}
              <button
                ref={menuToggleRef}
                type="button"
                className={`lg:hidden w-11 h-11 inline-flex items-center justify-center transition-colors duration-300 ${
                  scrolled ? "text-ink" : "text-white"
                }`}
                onClick={toggleMobileMenu}
                aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? (
                  <X aria-hidden="true" className="w-5 h-5" />
                ) : (
                  <Menu aria-hidden="true" className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <nav
        ref={mobileMenuRef}
        id="mobile-navigation"
        aria-label="Điều hướng di động"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`fixed inset-0 z-40 luxury-dark backdrop-blur-xl transition-all duration-500 lg:hidden flex flex-col items-center justify-center gap-7 px-6 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navigationItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onNavigate={closeOnNavigation}
            className="text-center text-xl tracking-[0.14em] text-white/80 transition-colors duration-300 hover:text-gold focus-visible:text-gold sm:text-2xl sm:tracking-[0.16em]"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            {item.label}
          </Link>
        ))}

        <LanguageSwitcher
          scrolled={false}
          locale={locale}
          onChange={handleLocaleChange}
        />

        {/* --- NÚT ĐẶT PHÒNG MOBILE ĐÃ ĐƯỢC CẢI TIẾN --- */}
        <Link
          href="/dat-phong"
          onNavigate={closeOnNavigation}
          className="group relative mt-4 overflow-hidden rounded-full border border-gold bg-gold px-12 py-3.5 text-xs font-medium tracking-[0.2em] text-ink transition-all duration-500 hover:border-white hover:bg-white active:scale-95"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <span className="relative z-10">LIÊN HỆ</span>
        </Link>
      </nav>
    </>
  );
}
