import BackgroundEffects from '../components/BackgroundEffects.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Demo from '../components/Demo.jsx';
import Features from '../components/Features.jsx';
import Screenshots from '../components/Screenshots.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import TechStack from '../components/TechStack.jsx';
import OpenSource from '../components/OpenSource.jsx';
import Download from '../components/Download.jsx';
import Footer from '../components/Footer.jsx';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-puddly-bg text-puddly-text">
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <Demo />
      <Features />
      <Screenshots />
      <HowItWorks />
      <TechStack />
      <OpenSource />
      <Download />
      <Footer />
    </main>
  );
}
