import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Story from './components/Story';
import Ecosystem from './components/Ecosystem';
import Destinations from './components/Destinations';
import Awards from './components/Awards';
import Partnership from './components/Partnership';
import Footer from './components/Footer';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main className="min-h-screen" style={{ fontFamily: 'var(--font-sans)' }}>
      <Navigation />
      <Hero />
      <Story showCta />
      <Ecosystem />
      <Destinations />
      <Awards compact />
      <Partnership />
      <Footer />
    </main>
  );
}
import type { Metadata } from 'next';
