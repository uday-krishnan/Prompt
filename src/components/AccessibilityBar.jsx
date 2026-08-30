import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { Type, Volume2, VolumeX, Moon, Sun, Sparkles } from 'lucide-react';

export const AccessibilityBar = () => {
  const {
    textSize,
    setTextSize,
    increaseTextSize,
    decreaseTextSize,
    highContrast,
    toggleHighContrast,
    theme,
    changeTheme,
    isPlayingSpeech,
    readAloudCurrentTab
  } = useAccessibility();

  return (
    <div
      className="bg-slate-900 text-white px-4 py-3 border-b-4 border-slate-950 shadow-md hc-card"
      aria-label="Accessibility Settings"
    >
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
        
        {/* 1. Text Size Control */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-bold text-sm sm:text-base mr-1 text-slate-300 hc-text-subtle">
            <Type className="w-5 h-5 text-teal-400" aria-hidden="true" />
            <span>Text:</span>
          </span>
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-700">
            <button
              onClick={decreaseTextSize}
              className={`px-3 py-1.5 rounded-lg font-black text-base min-h-[44px] focus:ring-2 focus:ring-amber-400 transition-all ${
                textSize === 'sm' ? 'bg-teal-600 text-white' : 'hover:bg-slate-800 text-slate-300'
              }`}
              aria-label="Make text smaller"
              title="Decrease text size"
            >
              A−
            </button>
            <button
              onClick={() => setTextSize('md')}
              className={`px-3 py-1.5 rounded-lg font-black text-base min-h-[44px] focus:ring-2 focus:ring-amber-400 transition-all ${
                textSize === 'md' ? 'bg-teal-600 text-white' : 'hover:bg-slate-800 text-slate-300'
              }`}
              aria-label="Standard text size"
              title="Standard text size"
            >
              A
            </button>
            <button
              onClick={increaseTextSize}
              className={`px-3 py-1.5 rounded-lg font-black text-lg min-h-[44px] focus:ring-2 focus:ring-amber-400 transition-all ${
                textSize === 'lg' || textSize === 'xl' ? 'bg-teal-600 text-white' : 'hover:bg-slate-800 text-slate-300'
              }`}
              aria-label="Make text bigger"
              title="Increase text size"
            >
              A+
            </button>
          </div>
        </div>

        {/* 2. Theme Control Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-sm sm:text-base text-slate-300 hc-text-subtle">
            Theme:
          </span>
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-700 flex-wrap gap-1">
            <button
              onClick={() => changeTheme('light')}
              className={`px-3 py-1 rounded-lg font-black text-sm min-h-[40px] flex items-center gap-1.5 transition-all ${
                theme === 'light' && !highContrast ? 'bg-slate-200 text-slate-900 border border-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
              aria-label="Set light cream theme"
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Light</span>
            </button>
            <button
              onClick={() => changeTheme('dark')}
              className={`px-3 py-1 rounded-lg font-black text-sm min-h-[40px] flex items-center gap-1.5 transition-all ${
                theme === 'dark' && !highContrast ? 'bg-teal-600 text-white border border-teal-500' : 'text-slate-300 hover:bg-slate-800'
              }`}
              aria-label="Set dark slate theme"
            >
              <Moon className="w-4 h-4 text-sky-400" />
              <span>Dark</span>
            </button>
            <button
              onClick={() => changeTheme('night')}
              className={`px-3 py-1 rounded-lg font-black text-sm min-h-[40px] flex items-center gap-1.5 transition-all ${
                theme === 'night' && !highContrast ? 'bg-amber-600 text-white border border-amber-500' : 'text-slate-300 hover:bg-slate-800'
              }`}
              aria-label="Set warm night mode"
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span>Night</span>
            </button>
          </div>
        </div>

        {/* 3. Text to Speech Button */}
        <div>
          <button
            onClick={readAloudCurrentTab}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-base min-h-[48px] border-2 transition-all ${
              isPlayingSpeech
                ? 'bg-red-600 text-white border-red-500 ring-2 ring-red-400 animate-pulse hc-button-alert'
                : 'bg-slate-800 text-white border-slate-600 hover:bg-slate-700 focus:ring-2 focus:ring-amber-400 hc-button-secondary'
            }`}
            aria-label={isPlayingSpeech ? 'Stop reading page text aloud' : 'Read this page text aloud'}
          >
            {isPlayingSpeech ? (
              <>
                <VolumeX className="w-5 h-5 text-white" aria-hidden="true" />
                <span>🛑 STOP READING</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 text-teal-400" aria-hidden="true" />
                <span>🔊 READ PAGE</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
