
import React from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

const benefits = [
  'Browse undetected with multi-layer invisibility.',
  'Perform international market research and SEO testing easily.',
  'Validate ads, prices, and region-based content.',
  'Speedy browsing even on low-end devices.',
  'Safe for personal, professional, and enterprise users.',
];

export const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-lg blur opacity-25"></div>
            <img 
              src="https://picsum.photos/seed/bagola-browser/800/600" 
              alt="Abstract browser interface"
              className="relative rounded-lg shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">A Browser That Hides You Better Than You Hide Yourself.</h2>
            <p className="mt-4 text-lg text-slate-400">
              Go beyond simple ad-blocking. Bagola provides a comprehensive suite of tools designed to give you true anonymity and control over your digital footprint.
            </p>
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircleIcon className="h-6 w-6 text-sky-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
