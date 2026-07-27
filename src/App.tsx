/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { SignatureServices } from './components/SignatureServices';
import { MarqueeSection } from './components/MarqueeSection';
import { ReceptionSection } from './components/ReceptionSection';
import { MandapSection } from './components/MandapSection';
import { HaldiSection } from './components/HaldiSection';
import { MilestonesSection } from './components/MilestonesSection';
import { DiningSection } from './components/DiningSection';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { WhatsAppBooking } from './components/WhatsAppBooking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileNav } from './components/MobileNav';
import { useScrollObserver } from './hooks/useScrollObserver';

export default function App() {
  useScrollObserver();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <SignatureServices />
        <MarqueeSection />
        <ReceptionSection />
        <MandapSection />
        <HaldiSection />
        <MilestonesSection />
        <DiningSection />
        <Gallery />
        <FAQ />
        <WhatsAppBooking />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileNav />
    </div>
  );
}
