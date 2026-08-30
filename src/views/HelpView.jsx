import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { HelpCircle, PhoneCall, Stethoscope, AlertTriangle, HeartHandshake, Volume2 } from 'lucide-react';

export const HelpView = () => {
  const { contacts, setIsEmergencyModalOpen, readAloudCurrentTab, isPlayingSpeech } = useAccessibility();

  // Find primary family and doctor phone numbers or fallbacks
  const familyContact = contacts.find(c => c.relationship === 'Family') || contacts[0];
  const doctorContact = contacts.find(c => c.relationship === 'Doctor' || c.name.toLowerCase().includes('doctor')) || {
    name: 'Family Doctor',
    phone: '555-0109'
  };

  const familyPhone = familyContact ? familyContact.phone : '555-0101';
  const doctorPhone = doctorContact ? doctorContact.phone : '555-0109';

  return (
    <div className="space-y-8 animate-fadeIn text-app-text">
      
      {/* Title Header with Read Aloud */}
      <div className="bg-red-800 text-white rounded-3xl p-6 sm:p-8 border-4 border-red-950 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 hc-card">
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-black flex items-center justify-center md:justify-start gap-3">
            <HelpCircle className="w-12 h-12 stroke-[2.5]" />
            <span>Do you need help?</span>
          </h2>
          <p className="text-xl font-bold text-red-100 mt-2 hc-text-subtle">
            Tap any button below to call someone immediately.
          </p>
        </div>

        <button
          onClick={readAloudCurrentTab}
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-lg border-2 min-h-btn shrink-0 transition-all ${
            isPlayingSpeech 
              ? 'bg-red-600 text-white border-red-500 hover:bg-red-700 hc-button-alert' 
              : 'bg-red-950/40 text-red-100 border-red-700 hover:bg-red-900/50'
          }`}
          aria-label="Read help screen options aloud"
        >
          <Volume2 className="w-6 h-6 stroke-[2.5]" />
          <span>{isPlayingSpeech ? "STOP READING" : "🔊 READ ALOUD"}</span>
        </button>
      </div>

      {/* Main Help Actions List */}
      <div className="space-y-6">
        {/* 1. CALL MY FAMILY */}
        <a
          href={`tel:${familyPhone}`}
          className="group block bg-white hover:bg-slate-50 border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all focus:ring-4 focus:ring-teal-500 bg-app-card border-app-border"
          aria-label={`Call my family at ${familyPhone}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-teal-50 group-hover:bg-teal-600 text-teal-900 group-hover:text-white p-5 rounded-2xl border-2 border-teal-200 transition-colors shrink-0 hc-badge">
                <HeartHandshake className="w-12 h-12 stroke-[2.5]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 text-app-text group-hover:text-teal-600">
                  📞 CALL MY FAMILY
                </h3>
                <p className="text-xl font-bold text-slate-500 mt-1 text-app-subtle">
                  Contact someone I trust ({familyContact ? familyContact.name : 'Family Member'})
                </p>
              </div>
            </div>
            <div className="bg-teal-600 hover:bg-teal-700 text-white font-black text-xl px-6 py-4 rounded-2xl border-2 border-teal-500 text-center shrink-0 min-h-btn flex items-center justify-center shadow-md hc-button-primary">
              CALL NOW
            </div>
          </div>
        </a>

        {/* 2. CALL MY DOCTOR */}
        <a
          href={`tel:${doctorPhone}`}
          className="group block bg-white hover:bg-slate-50 border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all focus:ring-4 focus:ring-teal-500 bg-app-card border-app-border"
          aria-label={`Call my doctor at ${doctorPhone}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-teal-50 group-hover:bg-teal-600 text-teal-900 group-hover:text-white p-5 rounded-2xl border-2 border-teal-200 transition-colors shrink-0 hc-badge">
                <Stethoscope className="w-12 h-12 stroke-[2.5]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 text-app-text group-hover:text-teal-600">
                  🏥 CALL MY DOCTOR
                </h3>
                <p className="text-xl font-bold text-slate-500 mt-1 text-app-subtle">
                  Contact my doctor ({doctorContact ? doctorContact.name : 'Medical Doctor'})
                </p>
              </div>
            </div>
            <div className="bg-teal-600 hover:bg-teal-700 text-white font-black text-xl px-6 py-4 rounded-2xl border-2 border-teal-500 text-center shrink-0 min-h-btn flex items-center justify-center shadow-md hc-button-primary">
              CALL DOCTOR
            </div>
          </div>
        </a>

        {/* 3. EMERGENCY (VISUALLY PROMINENT ALERT ACTION) */}
        <button
          onClick={() => setIsEmergencyModalOpen(true)}
          className="w-full text-left bg-red-600 hover:bg-red-700 text-white border-4 border-red-950 rounded-3xl p-6 sm:p-8 shadow-2xl transition-transform active:scale-[0.99] focus:ring-4 focus:ring-red-400 theme-button-alert"
          aria-label="Get Emergency Assistance. Triggers safety confirmation modal."
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-white text-red-700 p-5 rounded-2xl border-2 border-red-100 shadow-md shrink-0">
                <AlertTriangle className="w-14 h-14 stroke-[3] animate-pulse" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  🚨 EMERGENCY
                </h3>
                <p className="text-2xl font-black text-red-100 mt-1">
                  Get urgent emergency assistance
                </p>
              </div>
            </div>
            <div className="bg-white text-red-700 font-black text-2xl sm:text-3xl px-8 py-5 rounded-2xl border-2 border-red-500 shadow-xl text-center shrink-0 min-h-btn flex items-center justify-center">
              EMERGENCY HELP
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
