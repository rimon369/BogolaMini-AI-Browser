
import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <ShieldCheckIcon className="h-6 w-6 text-sky-500" />
            <span className="font-bold text-lg">Bagola</span>
          </div>
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Bagola Inc. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
