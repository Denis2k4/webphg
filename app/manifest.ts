import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tập Đoàn Phú Hồ Gia",
    short_name: "PHG Group",
    description:
      "Hệ sinh thái Boutique Hospitality mang bản sắc Việt Nam của Tập đoàn Phú Hồ Gia.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ed",
    theme_color: "#15120d",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
