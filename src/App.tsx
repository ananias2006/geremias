/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { FinalCtaLocationFooter } from './components/FinalCtaLocationFooter';
import { HeroSlider } from './components/HeroSlider';
import { HighlightAndWhySection } from './components/HighlightAndWhySection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { ServiceStrip } from './components/ServiceStrip';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main>
        <HeroSlider />
        <ServiceStrip />
        <AboutSection />
        <ServicesSection />
        <HighlightAndWhySection />
        <FinalCtaLocationFooter />
      </main>
    </div>
  );
}
