import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { TrafficProvider, useTraffic } from '@/hooks/useTraffic';
import { useActiveSection } from '@/hooks/useActiveSection';
import { navSections } from '@/data/profile';
import Loader from '@/components/Loader';
import GlobalBackground from '@/components/GlobalBackground';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import VisitorBadge from '@/components/VisitorBadge';
import UpdateBanner from '@/components/UpdateBanner';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Delivered from '@/components/Delivered';
import LiveTraffic from '@/components/LiveTraffic';
import Certifications from '@/components/Certifications';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const SECTION_IDS = [...navSections.map((s) => s.id), 'delivered', 'traffic'];

function Shell() {
  const { reportSection } = useTraffic();
  const onSection = useCallback((id: string) => reportSection(id), [reportSection]);
  const active = useActiveSection(SECTION_IDS, onSection);

  return (
    <>
      <GlobalBackground />
      <Cursor />
      <Navbar active={active} />
      <VisitorBadge />
      <UpdateBanner />
      <div className="relative z-10">
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Delivered />
          <LiveTraffic />
          <Certifications />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const onDone = useCallback(() => setBooted(true), []);

  useEffect(() => {
    // Safety: never trap the user behind the loader.
    const t = window.setTimeout(() => setBooted(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <TrafficProvider>
      <AnimatePresence>{!booted && <Loader onDone={onDone} />}</AnimatePresence>
      <Shell />
    </TrafficProvider>
  );
}
