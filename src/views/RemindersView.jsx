import React, { useState } from 'react';
import { useAccessibility, parseReminderTimeToDate } from '../context/AccessibilityContext';
import { Bell, Plus, Trash2, Calendar, Clock, Pill, Stethoscope, Droplets, CheckCircle2, Volume2, HelpCircle, X, ShieldAlert } from 'lucide-react';

export const RemindersView = () => {
  const {
    reminders,
    deleteReminder,
    toggleReminderCompleted,
    setIsAddReminderModalOpen,
    currentTime,
    readAloudCurrentTab,
    isPlayingSpeech
  } = useAccessibility();

  // For delete confirmation modal
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Helper to render category icon
  const getReminderIcon = (rem) => {
    const titleLower = rem.title.toLowerCase();
    if (titleLower.includes('medicine') || titleLower.includes('pill')) {
      return <Pill className="w-9 h-9 stroke-[2.5]" aria-hidden="true" />;
    }
    if (titleLower.includes('doctor') || titleLower.includes('appointment')) {
      return <Stethoscope className="w-9 h-9 stroke-[2.5]" aria-hidden="true" />;
    }
    if (titleLower.includes('water') || titleLower.includes('drink')) {
      return <Droplets className="w-9 h-9 stroke-[2.5]" aria-hidden="true" />;
    }
    return <Bell className="w-9 h-9 stroke-[2.5]" aria-hidden="true" />;
  };

  // Evaluate dynamic status
  const getReminderStatusInfo = (rem) => {
    if (rem.completed) {
      return { label: 'Done for today', styleClass: 'opacity-50 bg-slate-100 border-slate-300 text-slate-500' };
    }

    const targetTime = parseReminderTimeToDate(rem.date, rem.time);
    const diff = targetTime.getTime() - currentTime.getTime();

    // Due now: within the exact minute (plus/minus 30s)
    const isDueNow = diff >= -30000 && diff <= 30000;
    // Passed: more than 30s in the past
    const isPassed = diff < -30000;

    if (isDueNow) {
      return {
        label: 'Due now',
        styleClass: 'theme-card-due border-yellow-500 ring-4 ring-yellow-300 shadow-xl'
      };
    } else if (isPassed) {
      return {
        label: 'Done for today',
        styleClass: 'opacity-50 bg-slate-100 border-slate-300 text-slate-500'
      };
    } else {
      return {
        label: 'Upcoming',
        styleClass: 'bg-white border-slate-300 text-slate-900 bg-app-card border-app-border text-app-text'
      };
    }
  };

  const activeDeleteReminder = reminders.find(r => r.id === deleteConfirmId);

  return (
    <div className="space-y-8 animate-fadeIn text-app-text">
      
      {/* Header Section with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border-4 border-slate-300 shadow-md bg-app-card border-app-border">
        <div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 flex items-center gap-3 text-app-text">
            <Bell className="w-10 h-10 text-teal-600 stroke-[2.5]" />
            <span>My Reminders</span>
          </h2>
          <p className="text-slate-600 sm:text-xl font-bold mt-1 text-app-subtle">
            See your daily tasks. When it is time, they will show "Due now."
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Read Aloud Button */}
          <button
            onClick={readAloudCurrentTab}
            className={`flex items-center justify-center gap-2 px-5 py-4 rounded-2xl font-black text-lg border-3 min-h-btn transition-all ${
              isPlayingSpeech 
                ? 'bg-red-600 text-white border-red-500 hover:bg-red-700 hc-button-alert' 
                : 'bg-slate-100 text-slate-900 border-slate-300 hover:bg-slate-200 bg-app-card border-app-border text-app-text'
            }`}
            aria-label="Read my reminders aloud"
          >
            <Volume2 className="w-6 h-6 stroke-[2.5]" />
            <span>{isPlayingSpeech ? "STOP READING" : "🔊 READ MY REMINDERS"}</span>
          </button>

          {/* Add Reminder Button */}
          <button
            onClick={() => setIsAddReminderModalOpen(true)}
            className="flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-6 py-4 rounded-2xl font-black text-xl border-2 border-teal-500 shadow-lg min-h-btn transition-transform active:scale-95 hc-button-primary"
            aria-label="Add a new reminder"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
            <span>+ ADD REMINDER</span>
          </button>
        </div>
      </div>

      {/* Reminders List */}
      {reminders.length > 0 ? (
        <div className="space-y-6">
          {reminders.map((rem) => {
            const statusInfo = getReminderStatusInfo(rem);
            const isDue = statusInfo.label === 'Due now';
            const isDone = statusInfo.label === 'Done for today';

            return (
              <div
                key={rem.id}
                className={`border-4 rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all ${statusInfo.styleClass}`}
              >
                {/* Reminder Main Info */}
                <div className="flex items-start sm:items-center gap-4 flex-1">
                  {/* Category Circle */}
                  <div className={`p-4 rounded-2xl border-2 shrink-0 ${
                    isDue ? 'bg-amber-500 text-amber-950 border-amber-400' : 'bg-slate-100 text-slate-700 border-slate-300'
                  }`}>
                    {getReminderIcon(rem)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`text-2xl sm:text-3xl font-black ${isDone ? 'line-through' : ''}`}>
                        {rem.title}
                      </h3>
                      {/* Live Status Badge */}
                      <span className={`px-3 py-1 rounded-xl text-base font-black border-2 tracking-wide uppercase ${
                        isDue ? 'bg-red-600 text-white border-red-500 animate-pulse' :
                        isDone ? 'bg-slate-200 text-slate-600 border-slate-300' :
                        'bg-teal-50 text-teal-800 border-teal-200'
                      }`}>
                        {statusInfo.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-lg font-bold">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 bg-slate-50/50 hc-badge">
                        <Calendar className="w-5 h-5 text-slate-500" />
                        {rem.date}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 bg-slate-50/50 hc-badge">
                        <Clock className="w-5 h-5 text-slate-500" />
                        {rem.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Task Actions (Complete & Delete) */}
                <div className="flex items-center gap-3 self-end md:self-center w-full md:w-auto">
                  {/* Complete Checkbox Button */}
                  <button
                    onClick={() => toggleReminderCompleted(rem.id)}
                    className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-lg border-2 min-h-[54px] transition-colors ${
                      rem.completed
                        ? 'bg-slate-200 text-slate-800 border-slate-400 hover:bg-slate-300'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-950'
                    }`}
                    aria-label={rem.completed ? "Mark reminder as not done" : "Mark reminder as completed"}
                  >
                    <CheckCircle2 className="w-6 h-6" />
                    <span>{rem.completed ? "DONE ✅" : "COMPLETE"}</span>
                  </button>

                  {/* Delete Trigger */}
                  <button
                    onClick={() => setDeleteConfirmId(rem.id)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-800 px-5 py-3 rounded-2xl font-black text-lg border-2 border-red-400 min-h-[54px] transition-colors hc-button-alert"
                    aria-label={`Delete reminder ${rem.title}`}
                  >
                    <Trash2 className="w-6 h-6 stroke-[2.5]" />
                    <span>DELETE</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border-4 border-dashed border-slate-400 rounded-3xl p-10 text-center space-y-6 bg-app-card border-app-border">
          <div className="bg-slate-50 text-slate-400 p-5 rounded-full inline-flex border-2 border-slate-200 hc-badge">
            <CheckCircle2 className="w-16 h-16 stroke-[2]" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900 text-app-text">No reminders yet</h3>
            <p className="text-xl font-bold text-slate-600 mt-2 text-app-subtle">
              Add your first reminder to get started.
            </p>
          </div>
          <button
            onClick={() => setIsAddReminderModalOpen(true)}
            className="inline-flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl font-black text-2xl border-2 border-teal-500 shadow-lg min-h-btn hc-button-primary"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
            <span>ADD YOUR FIRST REMINDER</span>
          </button>
        </div>
      )}

      {/* Delete Confirmation Safety Dialog */}
      {deleteConfirmId && activeDeleteReminder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border-4 border-red-600 p-6 sm:p-8 max-w-md w-full space-y-6 text-center hc-card">
            <div className="bg-red-100 text-red-700 p-4 rounded-full inline-flex border-2 border-red-300">
              <Trash2 className="w-12 h-12 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">Delete Reminder?</h3>
              <p className="text-xl font-bold text-slate-600 mt-2 text-app-subtle">
                Are you sure you want to delete the reminder: <strong className="text-app-text">"{activeDeleteReminder.title}"</strong>?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  deleteReminder(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="py-4 bg-red-600 hover:bg-red-700 text-white font-black text-lg rounded-2xl border-2 border-red-950 min-h-[54px] hc-button-alert"
              >
                YES, DELETE
              </button>
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="py-4 bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-lg rounded-2xl border-2 border-slate-400 min-h-[54px] hc-button-secondary"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
