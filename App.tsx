
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Benefits } from './components/Benefits';
import { TargetAudience } from './components/TargetAudience';
import { PromoSection } from './components/PromoSection';
import { AIRecommendationDemo } from './components/AIRecommendationDemo';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-slate-900 min-h-screen font-sans overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <AIRecommendationDemo />
        <Benefits />
        <TargetAudience />
        <PromoSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
