
import React from 'react';

const audiences = [
  'Researchers & Analysts',
  'SEO and SERP Testers',
  'Price/Market Monitors',
  'Privacy-Conscious Users',
  'Automation & Data Tools',
  'Light Browsing on Low Resources',
];

export const TargetAudience: React.FC = () => {
  return (
    <section id="audience" className="py-20 md:py-28 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Built for the Modern Web User</h2>
          <p className="mt-4 text-lg text-slate-400">
            Whether you're a professional needing powerful testing tools or an individual seeking ultimate privacy, Bagola has you covered.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
          {audiences.map((audience, index) => (
            <div key={index} className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <p className="font-semibold text-slate-200">{audience}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
