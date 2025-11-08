
import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center space-x-2 text-2xl font-bold">
            <ShieldCheckIcon className="h-8 w-8 text-sky-400" />
            <span>Bagola</span>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-300 hover:text-sky-400 transition-colors">Features</a>
            <a href="#benefits" className="text-slate-300 hover:text-sky-400 transition-colors">Benefits</a>
            <a href="#audience" className="text-slate-300 hover:text-sky-400 transition-colors">Who It's For</a>
          </nav>
          <a href="#cta" className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-6 rounded-lg transition-transform duration-300 hover:scale-105">
            Create Account
          </a>
        </div>
      </div>
    </header>
  );
};
