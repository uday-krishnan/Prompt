import React from 'react';
import { useAccessibility, parseReminderTimeToDate } from '../context/AccessibilityContext';
import { Bell, Mic, Volume2, HelpCircle, ArrowRight, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const HomeView = () => {
  const {
    reminders,
    currentTime,
    setIsVoiceModalOpen,
    readAloudCurrentTab,
    isPlayingSpeech,
    setActiveTab
  } = useAccessibility();

  // Evaluate reminders and find:
  // 1. Any reminder currently "Due Now"
  // 2. The next upcoming reminder for the countdown
  let dueNowReminder = null;
  let nextUpcoming = null;
  let smallestDiff = Infinity;

  reminders.forEach((r) => {
    if (r.completed) return;

    const targetTime = parseReminderTimeToDate(r.date, r.time);
    const diff = targetTime.getTime() - currentTime.getTime();

    // Due now: within the exact minute (plus or minus 30 seconds offset)
    const isDueNow = diff >= -30000 && diff <= 30000;

    if (isDueNow) {
      dueNowReminder = r;
    } else if (diff > 30000) {
      if (diff < smallestDiff) {
        smallestDiff = diff;
        nextUpcoming = { r, diff, targetTime };
      }
    }
  });

  // Calculate countdown text
  const getCountdownString = () => {
    if (!nextUpcoming) return '';
    const diffMs = nextUpcoming.diff;
    const totalSecs = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSecs / 3600);
    const minutes = Math.floor((totalSecs % 3600) / 60);
    const seconds = totalSecs % 60;

    let parts = [];
    if (hours > 0) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
    if (minutes > 0) parts.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
    parts.push(`${seconds} second${seconds !== 1 ? 's' : ''}`);

    return `in ${parts.join(', ')}`;
  };

  return (
    <div className="space-y-8 animate-fadeIn text-app-text">
      
      {/* 1. Dynamic Alert Box for Due Now Reminders */}
      {dueNowReminder && (
        <div className="bg-amber-100 border-4 border-amber-600 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 theme-card-due animate-pulse">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="bg-amber-600 text-white p-3 rounded-full border-2 border-white">
              <ShieldAlert className="w-10 h-10 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-950">
                🔔 DUE NOW: {dueNowReminder.title}
              </h2>
              <p className="text-xl font-bold text-amber-900 mt-1">
                Please take action on this reminder immediately!
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('reminders')}
            className="px-6 py-3 bg-amber-800 text-white font-black text-lg rounded-2xl border-2 border-amber-950 hover:bg-amber-900 min-h-[50px] shrink-0"
          >
            VIEW REMINDERS
          </button>
        </div>
      )}

      {/* 2. "Next Up" Banner with Live Countdown */}
      <section className="bg-white border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-lg bg-app-card border-app-border">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2.5 text-app-text">
          <Clock className="w-8 h-8 text-teal-600 stroke-[2.5]" />
          <span>Next Up Today</span>
        </h2>
        {nextUpcoming ? (
          <div className="mt-4 p-5 bg-slate-50 border-2 border-slate-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hc-badge">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
                {nextUpcoming.r.title}
              </h3>
              <p className="text-lg font-bold text-slate-500 mt-1 text-app-subtle">
                Scheduled for: {nextUpcoming.r.time} ({nextUpcoming.r.date})
              </p>
            </div>
            {/* Live Countdown Badge */}
            <div className="bg-teal-50 border-2 border-teal-300 text-teal-900 px-5 py-3 rounded-2xl text-xl sm:text-2xl font-black shrink-0 tracking-wide text-center w-full sm:w-auto">
              ⏳ {getCountdownString()}
            </div>
          </div>
        ) : (
          <div className="mt-4 p-5 bg-slate-50 border-2 border-slate-200 rounded-2xl flex items-center gap-3 text-slate-600 font-bold text-xl hc-badge">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            <span>No upcoming reminders left for today. You are all done!</span>
          </div>
        )}
      </section>

      {/* 3. Primary Home Cards (Removes Nav duplicates, keeps assistant features) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Speak Card */}
        <button
          onClick={() => setIsVoiceModalOpen(true)}
          className="group text-left bg-white hover:bg-slate-50 border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-teal-500 min-h-[180px] bg-app-card border-app-border flex flex-col justify-between"
          aria-label="Open Voice Assistant: Use your voice to command"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="bg-teal-50 text-teal-900 p-4 rounded-2xl border-2 border-teal-200 shrink-0">
              <Mic className="w-10 h-10 stroke-[2.5]" aria-hidden="true" />
            </div>
            <ArrowRight className="w-8 h-8 text-slate-400 group-hover:text-teal-600 transition-transform group-hover:translate-x-2 stroke-[3]" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
              🎤 SPEAK TO EASYHELP
            </h3>
            <p className="text-lg font-bold text-slate-600 mt-1 text-app-subtle">
              Use your voice to ask questions and open menus
            </p>
          </div>
        </button>

        {/* Read Page Text-To-Speech Card */}
        <button
          onClick={readAloudCurrentTab}
          className={`group text-left border-4 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-teal-500 min-h-[180px] flex flex-col justify-between ${
            isPlayingSpeech 
              ? 'bg-red-50 border-red-500 hover:bg-red-100' 
              : 'bg-white border-slate-300 hover:bg-slate-50 bg-app-card border-app-border'
          }`}
          aria-label={isPlayingSpeech ? "Stop listening to information" : "Listen to this page's information"}
        >
          <div className="flex items-start justify-between gap-4">
            <div className={`p-4 rounded-2xl border-2 shrink-0 ${isPlayingSpeech ? 'bg-red-100 text-red-700 border-red-300 animate-pulse' : 'bg-teal-50 text-teal-900 border-teal-200'}`}>
              <Volume2 className="w-10 h-10 stroke-[2.5]" aria-hidden="true" />
            </div>
            <ArrowRight className="w-8 h-8 text-slate-400 group-hover:text-teal-600 transition-transform group-hover:translate-x-2 stroke-[3]" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
              {isPlayingSpeech ? "🛑 STOP READING" : "🔊 READ THIS PAGE"}
            </h3>
            <p className="text-lg font-bold text-slate-600 mt-1 text-app-subtle">
              {isPlayingSpeech ? "Tap to stop reading aloud" : "Listen to instructions on this screen read aloud"}
            </p>
          </div>
        </button>

      </div>

      {/* 4. Quick Help Guide (Accessibility Affordance) */}
      <section className="bg-white border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-md bg-app-card border-app-border">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2 text-app-text">
          <HelpCircle className="w-8 h-8 text-teal-600" />
          <span>How to use EasyHelp</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-lg font-bold text-slate-600 text-app-subtle">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hc-badge">
            <div className="text-2xl mb-1">🔤</div>
            <p>Use the <strong className="text-app-text">A− / A+</strong> buttons at the very top of the screen to change text size.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hc-badge">
            <div className="text-2xl mb-1">🌓</div>
            <p>Switch themes (Light, Dark, Night, or Contrast) using the <strong className="text-app-text">Theme</strong> buttons at the top.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hc-badge">
            <div className="text-2xl mb-1">🎤</div>
            <p>Tap <strong className="text-app-text">Speak to EasyHelp</strong> and say "Show reminders" to navigate hands-free.</p>
          </div>
        </div>
      </section>

    </div>
  );
};
