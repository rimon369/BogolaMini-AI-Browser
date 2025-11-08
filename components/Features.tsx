import React from 'react';
import { RefreshIcon } from './icons/RefreshIcon';
import { GlobeAltIcon } from './icons/GlobeAltIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { FingerPrintIcon } from './icons/FingerPrintIcon';
import { Square2StackIcon } from './icons/Square2StackIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';
import { Squares2X2Icon } from './icons/Squares2X2Icon';
import { BoltSlashIcon } from './icons/BoltSlashIcon';

const features = [
  {
    icon: <RefreshIcon className="h-8 w-8 text-sky-400" />,
    title: 'Auto-Refresh Engine',
    description: 'Set custom refresh intervals. Perfect for monitoring, testing, and live tracking.',
  },
  {
    icon: <GlobeAltIcon className="h-8 w-8 text-sky-400" />,
    title: 'Global Location Rotation',
    description: 'Simulate browsing from 60+ countries with automatic proxy switching and location cycling.',
  },
  {
    icon: <ShieldCheckIcon className="h-8 w-8 text-sky-400" />,
    title: 'Smart Tracker Shield',
    description: 'Blocks third-party trackers, cookies, ads, and browser-fingerprinting scripts.',
  },
  {
    icon: <FingerPrintIcon className="h-8 w-8 text-sky-400" />,
    title: 'Fingerprint Randomizer',
    description: 'Randomizes your timezone, browser signature, canvas fingerprint, and user-agent.',
  },
  {
    icon: <Square2StackIcon className="h-8 w-8 text-sky-400" />,
    title: 'Per-Tab Identity Profiles',
    description: 'Each tab can have its own digital identity, IP profile, and geolocation.',
  },
  {
    icon: <LockClosedIcon className="h-8 w-8 text-sky-400" />,
    title: '2-Factor Authentication (2FA)',
    description: 'Secure your account with email verification codes and optional 2FA during login.',
  },
  {
    icon: <Squares2X2Icon className="h-8 w-8 text-sky-400" />,
    title: 'Modern Dashboard',
    description: 'A clean dashboard to control auto-refresh, location, proxy status, and privacy shield.',
  },
  {
    icon: <BoltSlashIcon className="h-8 w-8 text-sky-400" />,
    title: 'Kill-Switch & Leak Protection',
    description: 'If a proxy fails, Bagola immediately shuts the connection to prevent data leaks.',
  },
];

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 transition-all duration-300 hover:border-sky-500/50 hover:bg-slate-800 hover:-translate-y-1">
    <div className="flex items-center space-x-4">
      <div className="flex-shrink-0">{icon}</div>
      <h3 className="text-xl font-bold text-slate-100">{title}</h3>
    </div>
    <p className="mt-4 text-slate-400">{description}</p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The World’s Smartest Mini Browser.</h2>
            <p className="mt-4 text-lg text-slate-400">
              Bagola offers auto-refresh, global location rotation, advanced tracker blocking, fingerprint randomization, and built-in 2FA-secured accounts—giving you powerful privacy in a simple, fast, lightweight browser.
            </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            // FIX: Explicitly pass props to avoid a TypeScript error with object spreading and the 'key' prop.
            <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
          ))}
        </div>
      </div>
    </section>
  );
};