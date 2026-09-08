import Image from "next/image";

type EcosystemDiagramProps = {
  className?: string;
  tone?: "dark" | "light";
};

const diagramHref = "/hesinhthai.jpg";

export default function EcosystemDiagram({
  className = "",
  tone = "light",
}: EcosystemDiagramProps) {
  const dark = tone === "dark";

  return (
    <figure className={className}>
      <div
        className={`bg-[#eeebe5] p-1.5 sm:p-3 ${
          dark
            ? "border border-gold/25"
            : "border border-black/10"
        }`}
      >
        <Image
          alt="Sơ đồ quan hệ giữa Tập đoàn PHG, các đơn vị thành viên và thương hiệu trực thuộc"
          className="h-auto w-full"
          height={1875}
          sizes="(min-width: 1440px) 1400px, (min-width: 1024px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
          src={diagramHref}
          width={3508}
        />
      </div>
      <figcaption
        className={`mt-4 flex flex-col gap-2 text-xs uppercase leading-5 tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between ${
          dark ? "text-white/65" : "text-black/60"
        }`}
      >
        <span>Sơ đồ các đơn vị thành viên trong hệ sinh thái PHG</span>
        <a
          className={`transition-colors ${
            dark
              ? "text-gold-soft/65 hover:text-white"
              : "text-gold-ink hover:text-ink"
          }`}
          href={diagramHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="sm:hidden">Chạm để mở và phóng lớn ↗</span>
          <span className="hidden sm:inline">Mở ảnh kích thước đầy đủ ↗</span>
          <span className="sr-only"> (mở trong thẻ mới)</span>
        </a>
      </figcaption>
    </figure>
  );
}
