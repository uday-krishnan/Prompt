import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { AlertTriangle, PhoneCall } from 'lucide-react';

export const EmergencyModal = () => {
  const { isEmergencyModalOpen, setIsEmergencyModalOpen } = useAccessibility();

  if (!isEmergencyModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-950/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-title"
    >
      <div className="bg-white rounded-3xl border-8 border-red-600 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 text-center bg-app-card border-app-border text-app-text">
        {/* Warning Icon Banner */}
        <div className="bg-red-100 text-red-700 p-5 rounded-3xl inline-flex items-center justify-center border-4 border-red-300">
          <AlertTriangle className="w-16 h-16 stroke-[2.5] animate-bounce" aria-hidden="true" />
        </div>

        <div>
          <h2 id="emergency-title" className="text-3xl sm:text-4xl font-black text-red-700">
            Emergency Call
          </h2>
          <p className="text-2xl font-extrabold text-slate-900 mt-4 leading-snug text-app-text">
            Are you sure you want to call emergency services?
          </p>
          <p className="text-slate-600 font-bold text-base mt-2 bg-slate-100 p-3 rounded-xl border border-slate-300 hc-badge">
            (Demo Action: Dialing 555-0911)
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 pt-2">
          <a
            href="tel:5550911"
            onClick={() => setIsEmergencyModalOpen(false)}
            className="w-full flex items-center justify-center gap-4 bg-red-600 hover:bg-red-700 text-white font-black text-2xl sm:text-3xl py-5 rounded-2xl border-4 border-red-900 shadow-xl min-h-btn transition-transform active:scale-95 theme-button-alert"
          >
            <PhoneCall className="w-9 h-9 stroke-[3]" />
            <span>YES, CALL NOW</span>
          </a>

          <button
            onClick={() => setIsEmergencyModalOpen(false)}
            className="w-full py-4 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-2xl border-4 border-slate-400 min-h-btn theme-button-secondary"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};
