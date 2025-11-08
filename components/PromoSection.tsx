
import React from 'react';
import { MegaphoneIcon } from './icons/MegaphoneIcon';

export const PromoSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-sky-500/10 to-indigo-500/10 p-8 md:p-12 rounded-xl border border-sky-500/20 text-center">
          <MegaphoneIcon className="h-12 w-12 text-sky-400 mx-auto" />
          <h3 className="mt-4 text-2xl font-bold text-slate-100">"Your new stealth browser is here — Bagola Mini Browser."</h3>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed border-l-4 border-sky-500 pl-6 text-left">
            Bagola Mini Browser officially launches as a next-generation, lightweight, privacy-first browser. Featuring automatic refresh cycles, international location simulation, advanced tracker blocking, and a 2FA-protected account system, Bagola sets a new standard for anonymous browsing and global digital testing.
          </p>
        </div>
      </div>
    </section>
  );
};
