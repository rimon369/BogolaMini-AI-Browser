
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative py-20 md:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-700/[0.05] [mask-image:linear-gradient(0deg,rgba(255,255,255,0)_20%,rgba(255,255,255,1)_100%)]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
         <div className="w-96 h-96 bg-sky-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400">
          Small Size. Massive Privacy.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400">
          A lightweight, privacy-first browsing engine designed for users who value speed, stealth, and complete digital control.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-lg transition-transform duration-300 hover:scale-105 text-lg"
          >
            Enable Stealth Mode
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto bg-slate-700/50 hover:bg-slate-700 text-slate-200 font-bold py-3 px-8 rounded-lg transition-all duration-300 border border-slate-600"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  );
};
