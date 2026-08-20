import type { Metadata } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

// Serif font — dùng cho tiêu đề lớn
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Sans-serif — font chính của PHG Brand
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tập Đoàn Phú Hồ Gia | Boutique Hospitality",
  description:
    "Tập đoàn Phú Hồ Gia đầu tư, phát triển và vận hành bất động sản du lịch, lưu trú theo mô hình Boutique Hospitality, hướng tới du lịch xanh và phát triển bền vững.",
  keywords:
    "Tập đoàn Phú Hồ Gia, PHG, Boutique Hospitality, bản sắc Việt Nam, La Sinfonía, khách sạn boutique, du lịch xanh, phát triển bền vững",
  openGraph: {
    title: "Tập Đoàn Phú Hồ Gia | Boutique Hospitality",
    description:
      "Bản sắc Việt Nam. Dấu ấn trường tồn. — Hệ sinh thái Boutique Hospitality của Tập đoàn Phú Hồ Gia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
