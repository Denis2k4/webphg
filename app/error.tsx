"use client";

import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="luxury-surface relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 text-ink sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 -translate-y-1/2 text-[clamp(16rem,45vw,44rem)] leading-none text-ink/[0.025]"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        !
      </div>

      <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-black/10 py-6 sm:py-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-4"
          aria-label="Về trang chủ PHG Group"
        >
          <span className="grid size-10 place-items-center border border-gold text-lg text-gold-ink transition-colors group-hover:bg-gold group-hover:text-ink">
            P
          </span>
          <span>
            <span className="block text-sm tracking-[0.18em]">PHÚ HỒ GIA</span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.28em] text-ink/45">
              Boutique Hospitality
            </span>
          </span>
        </Link>

        <span className="hidden text-[9px] uppercase tracking-[0.22em] text-ink/40 sm:block">
          Hỗ trợ hành trình
        </span>
      </header>

      <section className="mx-auto flex w-full max-w-[1400px] flex-1 items-center py-16 sm:py-20 lg:py-24">
        <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)] lg:items-end lg:gap-20">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-12 bg-gold-dark" />
              <p className="text-[10px] uppercase tracking-[0.26em] text-gold-ink sm:text-xs">
                Trải nghiệm tạm gián đoạn
              </p>
            </div>

            <h1
              className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.94] tracking-[-0.04em]"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 500 }}
            >
              Chúng tôi chưa thể
              <span className="mt-2 block italic text-gold-ink">
                hoàn tất yêu cầu.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Sự cố có thể chỉ là tạm thời. Bạn có thể thử tải lại nội dung hoặc
              trở về trang chủ để tiếp tục hành trình cùng PHG.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={retry}
                className="inline-flex min-h-14 cursor-pointer items-center justify-between gap-8 bg-ink px-7 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold hover:text-ink"
              >
                Thử lại
                <span aria-hidden="true">↻</span>
              </button>
              <Link
                href="/"
                className="inline-flex min-h-14 items-center justify-between gap-8 border border-black/20 px-7 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-gold-dark hover:text-gold-ink"
              >
                Về trang chủ
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <aside className="border-l border-gold/50 pl-7 sm:pl-9">
            <p className="text-[9px] uppercase tracking-[0.22em] text-gold-ink">
              Cần hỗ trợ thêm?
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Nếu lỗi tiếp tục xuất hiện, vui lòng liên hệ đội ngũ PHG và cung
              cấp mã tham chiếu bên dưới.
            </p>
            <a
              href="mailto:chairman@phuhogiagroup.com"
              className="mt-5 inline-block text-sm text-ink underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-ink"
            >
              chairman@phuhogiagroup.com
            </a>
            {error.digest ? (
              <p className="mt-7 text-[9px] uppercase tracking-[0.16em] text-ink/40">
                Mã tham chiếu: {error.digest}
              </p>
            ) : null}
          </aside>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-t border-black/10 py-7 text-[9px] uppercase tracking-[0.2em] text-ink/35">
        <span>PHG Group</span>
        <span>Bản sắc Việt Nam</span>
      </footer>
    </main>
  );
}
