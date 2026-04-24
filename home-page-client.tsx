'use client';

import { useState } from 'react';
import { FAQSection } from './faq-section';
import { FeaturesSection } from './features-section';
import { Footer } from './footer';
import { HeroSection } from './hero-section';
import { HowItWorksSection } from './how-it-works-section';
import { Navbar } from './navbar';
import { QrGenerator } from './qr-generator';
import { UseCasesSection } from './use-cases-section';

export function HomePageClient() {
  const [heroUrl, setHeroUrl] = useState('');
  const [generatorSeed, setGeneratorSeed] = useState('');

  const handleHeroSubmit = () => {
    setGeneratorSeed(heroUrl);
    const generatorSection = document.getElementById('generator');
    generatorSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Navbar />
      <main>
        <HeroSection value={heroUrl} onChange={setHeroUrl} onSubmit={handleHeroSubmit} />
        <QrGenerator initialUrl={generatorSeed} />
        <FeaturesSection />
        <UseCasesSection />
        <HowItWorksSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
