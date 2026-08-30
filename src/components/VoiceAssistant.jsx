import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { Mic, MicOff, X, Send, HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';

export const VoiceAssistant = () => {
  const { isVoiceModalOpen, setIsVoiceModalOpen } = useAccessibility();
  const {
    isSupported,
    status,
    transcript,
    recognizedCommand,
    errorMessage,
    startListening,
    stopListening,
    processCommand
  } = useSpeechRecognition();

  const [manualText, setManualText] = useState('');

  if (!isVoiceModalOpen) return null;

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualText.trim()) {
      processCommand(manualText);
      setManualText('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div className="bg-white rounded-3xl border-4 border-slate-300 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto bg-app-card border-app-border text-app-text">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-200 pb-4 border-app-border">
          <div className="flex items-center gap-3">
            <div className="bg-teal-50 text-teal-900 p-3 rounded-2xl border-2 border-teal-200 hc-badge">
              <Mic className="w-8 h-8 stroke-[2.5]" aria-hidden="true" />
            </div>
            <div>
              <h2 id="voice-modal-title" className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
                Speak to EasyHelp
              </h2>
              <p className="text-slate-500 sm:text-lg font-bold text-app-subtle">
                Use your voice or type a command below
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVoiceModalOpen(false)}
            className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 min-h-[48px] theme-button-secondary"
            aria-label="Close voice assistant"
          >
            <X className="w-8 h-8 stroke-[3]" />
          </button>
        </div>

        {/* Microphone Status Banner */}
        <div className="text-center space-y-4">
          {status === 'idle' && (
            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 font-bold text-xl text-slate-700 hc-badge">
              🎤 Tap the microphone button to start speaking
            </div>
          )}
          {status === 'listening' && (
            <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-4 font-black text-2xl text-red-600 animate-pulse flex items-center justify-center gap-3">
              <span className="w-4 h-4 bg-red-600 rounded-full animate-ping"></span>
              🔴 Listening... Speak now!
            </div>
          )}
          {status === 'processing' && (
            <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 font-extrabold text-xl text-amber-800 flex items-center justify-center gap-3">
              ⏳ Processing your speech...
            </div>
          )}
          {status === 'captured' && (
            <div className="bg-teal-50 border-2 border-teal-500 rounded-2xl p-4 font-extrabold text-xl text-teal-800 flex items-center justify-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-teal-600 stroke-[2.5]" />
              ✓ Voice captured!
            </div>
          )}

          {/* Main Big Microphone Action Button */}
          {isSupported ? (
            <div className="py-2">
              {status === 'listening' ? (
                <button
                  onClick={stopListening}
                  className="w-full sm:w-auto px-8 py-5 rounded-3xl bg-red-600 hover:bg-red-700 text-white font-black text-2xl border-4 border-red-900 shadow-xl flex items-center justify-center gap-4 mx-auto min-h-btn active:scale-95 transition-transform theme-button-alert"
                  aria-label="Stop listening"
                >
                  <MicOff className="w-10 h-10 stroke-[2.5]" aria-hidden="true" />
                  <span>STOP LISTENING</span>
                </button>
              ) : (
                <button
                  onClick={startListening}
                  className="w-full sm:w-auto px-8 py-5 rounded-3xl bg-teal-600 hover:bg-teal-700 text-white font-black text-2xl border-4 border-teal-900 shadow-xl flex items-center justify-center gap-4 mx-auto min-h-btn active:scale-95 transition-transform theme-button-primary"
                  aria-label="Tap to start voice recognition"
                >
                  <Mic className="w-10 h-10 stroke-[2.5]" aria-hidden="true" />
                  <span>🎤 TAP TO SPEAK</span>
                </button>
              )}
            </div>
          ) : (
            <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-2xl text-amber-800 font-bold text-lg flex items-center gap-3">
              <AlertCircle className="w-7 h-7 shrink-0 text-amber-600" />
              <span>Voice input is not supported in this browser. Please use Google Chrome or Microsoft Edge.</span>
            </div>
          )}

          {/* Error Message Display */}
          {errorMessage && (
            <div className="bg-red-50 border-2 border-red-400 p-4 rounded-2xl text-red-800 font-bold text-lg text-left flex items-start gap-3">
              <AlertCircle className="w-7 h-7 shrink-0 text-red-600 mt-0.5" />
              <div>{errorMessage}</div>
            </div>
          )}
        </div>

        {/* Live Transcript Display Box */}
        {transcript && (
          <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 text-left space-y-2 hc-badge">
            <span className="text-sm font-extrabold text-slate-500 uppercase tracking-wider block text-app-subtle">
              You said:
            </span>
            <p className="text-2xl font-black text-slate-900 bg-white p-4 rounded-xl border border-slate-200 text-app-text bg-app-bg">
              "{transcript}"
            </p>
            {recognizedCommand && (
              <p className="text-teal-600 font-extrabold text-lg flex items-center gap-2 mt-2">
                <CheckCircle2 className="w-6 h-6 text-teal-600" /> Action: {recognizedCommand}
              </p>
            )}
          </div>
        )}

        {/* Manual Command Input Fallback */}
        <div className="border-t-4 border-slate-200 pt-5 space-y-3 border-app-border">
          <label htmlFor="manual-voice-cmd" className="block text-slate-800 font-black text-lg text-left text-app-text">
            Or type a command manually:
          </label>
          <form onSubmit={handleManualSubmit} className="flex gap-2">
            <input
              id="manual-voice-cmd"
              type="text"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="e.g. Show reminders, Open contacts, Help..."
              className="flex-1 px-4 py-3 rounded-2xl border-3 border-slate-400 text-slate-900 font-bold text-lg focus:border-teal-600 focus:ring-4 focus:ring-teal-200 min-h-[54px] bg-white text-slate-900"
            />
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white font-black px-6 py-3 rounded-2xl border-2 border-teal-800 min-h-[54px] flex items-center gap-2 text-lg shrink-0 theme-button-primary"
            >
              <Send className="w-6 h-6" />
              <span>SEND</span>
            </button>
          </form>
        </div>

        {/* Supported Voice Commands Reference List */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-left space-y-2 hc-badge">
          <div className="flex items-center gap-2 font-black text-slate-800 text-lg text-app-text">
            <HelpCircle className="w-6 h-6 text-teal-600" />
            <span>Try saying these commands:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-bold text-slate-600 text-base text-app-subtle">
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "Go home"</div>
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "Show reminders"</div>
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "Show contacts"</div>
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "I need help"</div>
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "Emergency"</div>
            <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 bg-app-bg text-app-text">🗣️ "Increase text size"</div>
          </div>
        </div>

        {/* Modal Close Button */}
        <div className="pt-2">
          <button
            onClick={() => setIsVoiceModalOpen(false)}
            className="w-full py-4 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-xl border-2 border-slate-400 min-h-btn theme-button-secondary"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
