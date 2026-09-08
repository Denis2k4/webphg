"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Story from "../components/Story";
import Capabilities from "../components/Capabilities";

const differences = [
  {
    num: "01",
    title: "Con Người Là Nền Tảng",
    desc: "Tài sản quý giá nhất của PHG chính là con người — một tập thể đoàn kết, cùng sẻ chia, học hỏi và nuôi dưỡng khát vọng kiến tạo tương lai.",
    tags: ["Tận tâm", "Trách nhiệm", "Đồng hành"],
  },
  {
    num: "02",
    title: "Định Vị Chuyên Biệt Trong Lưu Trú",
    desc: "PHG tập trung duy nhất vào khách sạn, nghỉ dưỡng và căn hộ dịch vụ cao cấp để xây dựng năng lực chuyên môn sâu và lợi thế cạnh tranh bền vững.",
  },
  {
    num: "03",
    title: "Kiên Định Mô Hình Boutique",
    desc: "Không theo đuổi quy mô đại trà; mỗi sản phẩm đề cao chất lượng dịch vụ, sự hài hòa với thiên nhiên và bản sắc riêng của điểm đến.",
    tags: ["Cá nhân hóa", "Bản sắc riêng", "Trải nghiệm độc bản"],
  },
  {
    num: "04",
    title: "Làm Chủ Toàn Bộ Chuỗi Giá Trị",
    desc: "PHG trực tiếp tham gia toàn bộ quá trình, từ nghiên cứu thị trường và quỹ đất đến đầu tư xây dựng, thương hiệu, quản lý và vận hành.",
  },
  {
    num: "05",
    title: "Văn Hóa & Du Lịch Xanh",
    desc: "Mỗi công trình là sự kết tinh giữa bản sắc văn hóa Việt, vẻ đẹp nguyên bản của thiên nhiên và triết lý phát triển bền vững.",
    tags: ["Văn hóa", "Con người", "Thiên nhiên", "Bền vững"],
  },
  {
    num: "06",
    title: "Kiến Tạo Giá Trị Trường Tồn",
    desc: "Mỗi không gian lưu trú là một dấu ấn vượt thời gian, góp phần nâng cao chất lượng du lịch Việt Nam và tạo dựng di sản cho các thế hệ mai sau.",
  },
];

export default function VePHGPage() {
  const locale = useLocale();
  const belief =
    locale === "en"
      ? "Guided by that belief, Phu Ho Gia Group was founded with the aspiration to “help elevate the quality of Vietnamese tourism” by creating hospitality brands rooted in Vietnamese identity. At the heart of this journey are the “people of Phu Ho Gia” — individuals who work with intelligence, dedication, responsibility and a desire to contribute, united by a shared belief in positive values and sustainable development."
      : "Từ niềm tin ấy, Tập đoàn Phú Hồ Gia được thành lập với khát vọng “góp phần hoàn thiện chất lượng du lịch Việt Nam” thông qua việc kiến tạo những thương hiệu lưu trú mang bản sắc Việt Nam. Nền tảng của hành trình ấy chính là “con người Phú Hồ Gia” — những con người làm việc bằng trí tuệ, tận tâm, tinh thần trách nhiệm và khát khao cống hiến, cùng chung niềm tin vào những giá trị tốt đẹp và sự phát triển bền vững.";
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  } as const;

  return (
    <div>
      <Navigation />
      <main>
        {/* HERO */}
        <section className="relative h-[70vh] min-h-[520px] overflow-hidden bg-black">
          <Image
            fill
            priority
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1777732867/categorys/xbfmkq6nujt6aquel1lq.jpg"
            alt="Tập Đoàn PHG"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />

          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[1px] w-16 bg-[#C9A227]/60" />
              <span className="text-xs font-medium tracking-[0.3em] text-white/60 uppercase">
                Thành Lập Năm 2019
              </span>
              <div className="h-[1px] w-16 bg-[#C9A227]/60" />
            </div>

            <h1 className="mb-6 text-5xl leading-none font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
              Tập Đoàn Phú Hồ Gia
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed font-light text-white/70">
              Bản sắc Việt Nam. Dấu ấn trường tồn.
            </p>
          </motion.div>
        </section>

        {/* FOUNDER LETTER — THƯ NGỎ */}
        <section className="relative overflow-hidden bg-white py-20 sm:py-28">
          <motion.div
            className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* LEFT — CONTENT */}
            <motion.div variants={itemVariants}>
              <h2 className="text-5xl leading-none font-extrabold tracking-tight text-black sm:text-6xl">
                Thư ngỏ
              </h2>

              <p className="mt-10 text-[15px] leading-relaxed font-semibold text-black sm:text-base">
                Kính gửi Quý Đối tác,
                <br />
                Quý Nhà đầu tư và Quý Khách hàng,
              </p>

              <blockquote className="relative mt-8 rounded-r-2xl border border-l-2 border-[#C9A227] border-slate-200/40 bg-slate-50/30 p-6 pl-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-[4px]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-8 -left-2 text-8xl font-black text-[#C9A227]/20"
                >
                  &ldquo;
                </span>
                <p className="text-[15px] leading-relaxed font-medium text-[#C9A227] italic sm:text-base">
                  Việt Nam là một đất nước giàu lịch sử, giàu bản sắc văn hóa và
                  sở hữu những cảnh quan thiên nhiên tuyệt đẹp. Nhưng trên tất
                  cả, điều làm nên sức sống bền bỉ của dân tộc Việt Nam chính là
                  những con người nhân hậu, chân thành, kiên cường và giàu lòng
                  hiếu khách.
                </p>
              </blockquote>

              <div className="mt-8 space-y-5 text-[15px] leading-relaxed font-light text-black/70 sm:text-base">
                <p>
                  Chúng tôi cho rằng một thương hiệu lưu trú không chỉ được tạo
                  nên bởi những công trình đẹp hay dịch vụ chất lượng, mà trước
                  hết phải được xây dựng bởi những con người biết yêu nghề, trân
                  trọng văn hóa dân tộc, tự hào về đất nước mình và luôn đặt
                  khách hàng ở vị trí trung tâm của mọi suy nghĩ và hành động.
                </p>
                <p>
                  {belief}
                </p>
                <p>
                  Chúng tôi luôn trân trọng và chào đón Quý Đối tác, Quý Nhà đầu
                  tư và Quý Khách hàng cùng đồng hành với Tập đoàn Phú Hồ Gia
                  trên hành trình kiến tạo những giá trị tích cực, góp phần đưa
                  các thương hiệu lưu trú mang bản sắc Việt Nam ngày càng được
                  khách hàng yêu mến, đối tác tin tưởng và thế giới ghi nhận.
                </p>
              </div>
            </motion.div>

            {/* RIGHT — PORTRAIT + SIGNATURE */}
            <motion.div className="flex flex-col" variants={itemVariants}>
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#C9A227]/30 bg-slate-50/10 shadow-[0_15px_45px_rgba(0,0,0,0.08)]">
                <div className="absolute inset-0 z-10 bg-[#C9A227]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <Image
                  src="/chu-tich-phg.jpg"
                  alt="Ông Hồ Đại Thức — Nhà sáng lập & Chủ tịch Hội đồng quản trị, Tập đoàn Phú Hồ Gia"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-8 flex flex-col items-center text-center">
                <h3 className="text-3xl font-extrabold tracking-wide text-[#C9A227]">
                  HỒ ĐẠI THỨC
                </h3>

                <p className="mt-2 text-base leading-relaxed font-semibold text-black">
                  Nhà sáng lập &amp; Chủ tịch Hội đồng Quản trị
                </p>

                <p className="mt-1 text-sm font-bold tracking-[0.15em] text-[#C9A227]">
                  TẬP ĐOÀN PHÚ HỒ GIA
                </p>

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
                  viewport={{ once: true }}
                >
                  <Image
                    src="/chukysep.png"
                    alt="Chữ ký"
                    width={260}
                    height={90}
                    className="mt-4 h-28 w-auto object-contain"
                    style={{
                      opacity: 1,
                      filter: "contrast(180%) saturate(180%)",
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <Story />

        <Capabilities />

        {/* CORE VALUES — 03. DẤU ẤN KHÁC BIỆT */}
        <section className="bg-white px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-[1200px] text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="mb-6 flex items-center justify-center gap-4">
                <div className="h-[1px] w-12 bg-[#C9A227]" />
                <span className="text-xs font-semibold tracking-[0.3em] text-[#C9A227] uppercase">
                  Dấu Ấn Khác Biệt
                </span>
                <div className="h-[1px] w-12 bg-[#C9A227]" />
              </div>

              <h2 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight text-black sm:text-5xl">
                Con Người Là Nền Tảng Của Mọi Giá Trị
              </h2>

              <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed font-light text-black/60">
                Dấu ấn PHG được nuôi dưỡng từ một triết lý phát triển kiên định,
                đội ngũ con người đầy tâm huyết và cách tiếp cận nhất quán trong
                suốt hành trình kiến tạo.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {differences.map((item) => (
                <motion.article
                  key={item.num}
                  variants={itemVariants}
                  className="group relative rounded-2xl border border-[#C9A227]/20 bg-slate-50/30 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-[4px] transition-colors duration-500 hover:border-[#C9A227]/60 hover:bg-white md:p-8"
                >
                  <div className="mb-8 flex items-center gap-4">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#C9A227]">
                      {item.num}
                    </span>
                    <span className="h-px flex-1 bg-black/10 transition-colors group-hover:bg-[#C9A227]/50" />
                  </div>

                  <h3 className="mb-4 text-2xl leading-tight font-extrabold text-black">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 font-light text-black/60">
                    {item.desc}
                  </p>

                  {item.tags && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#C9A227]/35 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#C9A227] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
