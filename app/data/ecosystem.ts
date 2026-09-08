export type EcosystemLayer = {
  number: string;
  title: string;
  description: string;
};

export type EcosystemUnit = {
  number: string;
  name: string;
  brand?: string;
  relationship: string;
  category: string;
  description: string;
  responsibilities: string[];
  href?: string;
  linkLabel?: string;
};

export const ecosystemLayers: EcosystemLayer[] = [
  {
    number: "01",
    title: "Nền tảng tài sản",
    description:
      "Nghiên cứu cơ hội, tạo lập quỹ đất và xây dựng nền móng pháp lý cho từng tài sản lưu trú.",
  },
  {
    number: "02",
    title: "Thương hiệu chuyên biệt",
    description:
      "Mỗi mô hình lưu trú được định vị bằng một thương hiệu, nhóm khách hàng và trải nghiệm riêng.",
  },
  {
    number: "03",
    title: "Vận hành đồng bộ",
    description:
      "Tiêu chuẩn dịch vụ, sản phẩm du lịch và hành trình khách hàng được kết nối trong cùng hệ thống.",
  },
];

export const ecosystemUnits: EcosystemUnit[] = [
  {
    number: "01",
    name: "PHG Land",
    relationship: "Đơn vị thành viên",
    category: "Đầu tư & phát triển tài sản",
    description:
      "Đơn vị phụ trách nghiên cứu thị trường, tạo lập quỹ đất, phát triển dự án và quản lý danh mục tài sản của Tập đoàn.",
    responsibilities: [
      "Nghiên cứu thị trường",
      "Tạo lập quỹ đất",
      "Phát triển dự án",
    ],
    href: "/du-an",
    linkLabel: "Xem danh mục dự án",
  },
  {
    number: "02",
    name: "La Sinfonía Việt Nam",
    relationship: "Đơn vị thành viên",
    category: "Quản lý & vận hành lưu trú",
    description:
      "Đơn vị quản lý và vận hành các thương hiệu khách sạn, căn hộ dịch vụ và sản phẩm lưu trú thuộc Tập đoàn PHG.",
    responsibilities: [
      "Khách sạn",
      "Căn hộ dịch vụ",
      "Sản phẩm lưu trú",
    ],
    href: "/khach-san",
    linkLabel: "Xem hệ thống lưu trú",
  },
  {
    number: "03",
    name: "Thế Giới Xanh Việt Nam",
    brand: "Blue World (Thế Giới Xanh)",
    relationship: "Đơn vị thành viên",
    category: "Phân khúc nghỉ dưỡng Boutique xanh",
    description:
      "Đơn vị phát triển các dự án nghỉ dưỡng gắn với thiên nhiên và không gian trải nghiệm.",
    responsibilities: [
      "Thế Giới Xanh Kê Gà",
      "Cây Lá Đỏ",
      "Thác Dray H'Linh",
    ],
    href: "/du-an",
    linkLabel: "Khám phá các điểm đến",
  },
  {
    number: "04",
    name: "Moneta Việt Nam",
    relationship: "Thương hiệu thành viên",
    category: "Boutique đô thị tinh gọn",
    description:
      "Thương hiệu khách sạn “boutique trong ngõ” quy mô tinh gọn, tập trung tại các đô thị và điểm đến du lịch trọng điểm.",
    responsibilities: [
      "Quy mô tinh gọn",
      "Không gian cá nhân hóa",
      "Điểm đến đô thị",
    ],
    href: "/khach-san#dang-xay-dung",
    linkLabel: "Xem danh mục lưu trú",
  },
  {
    number: "05",
    name: "La Sinfonía Travel",
    relationship: "Đơn vị thành viên",
    category: "Lữ hành & sản phẩm du lịch",
    description: "Đơn vị lữ hành và phát triển sản phẩm du lịch.",
    responsibilities: ["Lữ hành", "Phát triển sản phẩm du lịch"],
  },
  {
    number: "06",
    name: "Home by La Sinfonía",
    relationship: "Trực thuộc La Sinfonía Việt Nam",
    category: "Căn hộ dịch vụ",
    description:
      "Thương hiệu căn hộ dịch vụ dành cho khách hàng lưu trú trung và dài hạn.",
    responsibilities: ["Lưu trú trung hạn", "Lưu trú dài hạn"],
    href: "/khach-san#can-ho-dich-vu",
    linkLabel: "Xem hệ thống căn hộ",
  },
];
