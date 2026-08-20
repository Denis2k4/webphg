import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Story from './components/Story';
import Capabilities from './components/Capabilities';
import Differentiators from './components/Differentiators';
import Ecosystem from './components/Ecosystem';
import Destinations from './components/Destinations';
import DevelopmentPortfolio from './components/DevelopmentPortfolio';
import Awards from './components/Awards';
import Vision from './components/Vision';
import Partnership from './components/Partnership';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen" style={{ fontFamily: 'var(--font-sans)' }}>
      <Navigation />
      <Hero />
      <Story />
      <Capabilities />
      <Differentiators />
      <Ecosystem />
      <Destinations />
      <DevelopmentPortfolio />
      <Awards compact />
      <Vision />
      <Partnership />
      <Footer />
    </main>
  );
}
