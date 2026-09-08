import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Về Tập Đoàn PHG | Tập Đoàn Phú Hồ Gia",
  description:
    "Tìm hiểu hành trình, triết lý phát triển, năng lực và những giá trị khác biệt của Tập đoàn Phú Hồ Gia trong lĩnh vực Boutique Hospitality.",
  alternates: { canonical: "/ve-phg" },
};

export default function VePHGLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
