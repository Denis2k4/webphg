import Image from 'next/image';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Vision from '../components/Vision';
import Partnership from '../components/Partnership';

export const metadata = {
  title: 'Tầm Nhìn 2040 | PHG Group',
  description: 'Chiến lược phát triển đến 2040: 70 Hotels & Resorts, 3.500 phòng, định giá 1B+ USD. Tập đoàn PHG — hệ sinh thái Boutique Hospitality hàng đầu Việt Nam.',
  alternates: { canonical: '/tam-nhin' },
};

export default function TamNhinPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative h-[55vh] min-h-[440px] overflow-hidden bg-ink">
          <Image
            fill
            preload
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg"
            alt="PHG Tầm nhìn 2040"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-white/30" />
              <span className="text-white/50 tracking-[0.3em] text-xs uppercase" style={{ fontFamily: 'var(--font-sans)' }}>
                Tầm Nhìn & Chiến Lược
              </span>
              <div className="w-16 h-[1px] bg-white/30" />
            </div>
            <h1 className="text-5xl md:text-7xl text-white mb-4 leading-tight" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}>
              Chiến Lược 2040
            </h1>
            <p className="text-white/60 text-base md:text-lg max-w-xl" style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
              Trở thành tập đoàn hàng đầu Việt Nam trong lĩnh vực Boutique Hospitality
            </p>
          </div>
        </section>

        <Vision />

        <Partnership />
      </main>
      <Footer />
    </>
  );
}
