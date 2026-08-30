import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-100 border-t-4 border-slate-950 py-8 px-4 mt-12 mb-16 sm:mb-0 bg-app-card border-app-border text-app-text">
      <div className="max-w-5xl mx-auto text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="text-3xl font-black text-white text-app-text">EasyHelp</span>
          <span className="bg-teal-600 text-white text-xs font-black px-2.5 py-1 rounded-full border border-teal-500 hc-badge">
            SENIOR ASSISTANT
          </span>
        </div>

        <p className="text-xl font-bold text-slate-300 text-app-subtle">
          Designed with accessibility and simplicity in mind.
        </p>

        <div className="inline-flex items-center gap-2 bg-slate-800 text-teal-400 font-extrabold px-4 py-2 rounded-2xl border-2 border-slate-700 text-lg hc-badge">
          <span>Accessibility First ♿</span>
        </div>

        {/* Privacy Note */}
        <div className="flex items-center justify-center gap-2 text-slate-400 text-base font-semibold pt-2 border-t border-slate-800 max-w-lg mx-auto border-app-border">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-app-subtle">Your reminders and contacts are stored locally on this device.</span>
        </div>
      </div>
    </footer>
  );
};
