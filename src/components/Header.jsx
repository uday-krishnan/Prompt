import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { HeartHandshake, Mic, Clock } from 'lucide-react';

export const Header = () => {
  const { setIsVoiceModalOpen, announcement, currentTime } = useAccessibility();

  // Dynamic greeting based on time of day
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning!';
    if (hour < 18) return 'Good afternoon!';
    return 'Good evening!';
  };

  // Formatted date and time
  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const formattedDate = currentTime.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="bg-slate-900 text-white shadow-xl border-b-4 border-slate-950 hc-card">
      <div className="max-w-5xl mx-auto px-4 py-4 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="bg-teal-600 text-white p-3.5 rounded-2xl border-2 border-slate-700 shadow-md flex items-center justify-center shrink-0">
            <HeartHandshake className="w-10 h-10 stroke-[2.5]" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight flex items-center justify-center md:justify-start gap-2">
              EasyHelp
            </h1>
            <p className="text-slate-300 sm:text-lg font-bold mt-0.5 hc-text-subtle">
              Simple help for everyday life
            </p>
          </div>
        </div>

        {/* Live Clock & Greeting */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-1 bg-slate-950/50 p-3 rounded-2xl border border-slate-800 w-full md:w-auto">
          <div className="flex items-center gap-2 text-teal-400 font-black text-xl sm:text-2xl">
            <Clock className="w-6 h-6 stroke-[3]" />
            <span>{formattedTime}</span>
          </div>
          <div className="text-slate-400 text-sm font-bold">{formattedDate}</div>
          <div className="text-slate-200 font-extrabold text-lg mt-1 border-t border-slate-800 pt-1 w-full text-center md:text-right">
            ✨ {getGreeting()} How can we help you?
          </div>
        </div>

        {/* Global Speak Button in Header */}
        <button
          onClick={() => setIsVoiceModalOpen(true)}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3.5 rounded-2xl font-black text-xl min-h-btn border-2 border-teal-500 shadow-lg transition-transform active:scale-95 hc-button-primary shrink-0"
          aria-label="Speak to EasyHelp using your voice"
        >
          <Mic className="w-7 h-7 stroke-[2.5] animate-pulse" aria-hidden="true" />
          <span>🎤 SPEAK TO EASYHELP</span>
        </button>
      </div>

      {/* Dynamic Voice/Action Announcement Toast */}
      {announcement && (
        <div className="bg-teal-500 text-white text-center font-black py-3 px-4 border-t border-teal-600 text-xl animate-pulse">
          📢 {announcement}
        </div>
      )}
    </header>
  );
};
