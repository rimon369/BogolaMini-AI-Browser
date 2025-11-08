
import React from 'react';

export const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-20 md:py-32 text-center bg-slate-800/50">
       <div className="relative container mx-auto px-6">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2">
            <div className="w-96 h-96 bg-sky-500 rounded-full blur-3xl opacity-10"></div>
        </div>
        <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Global Browsing Without Borders.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-slate-400">
                Ready to experience a faster, safer, and more private web? Create your secure Bagola account today.
            </p>
            <div className="mt-8">
                <a
                href="#"
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 px-10 rounded-lg transition-transform duration-300 hover:scale-105 inline-block text-xl"
                >
                Start Free Demo
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};
