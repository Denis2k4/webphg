export const SITE_NAME = "Tập Đoàn Phú Hồ Gia";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://phuhogiagroup.com"
).replace(/\/$/, "");

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg";

export const INDEXABLE_ROUTES = [
  "/",
  "/ve-phg",
  "/he-sinh-thai",
  "/khach-san",
  "/khach-san/del-rey",
  "/khach-san/majesty",
  "/khach-san/citadel",
  "/du-an",
  "/giai-thuong",
  "/tam-nhin",
  "/dat-phong",
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}
