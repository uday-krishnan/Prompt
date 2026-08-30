import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { BellPlus, X, PlusCircle } from 'lucide-react';

export const AddReminderModal = () => {
  const { isAddReminderModalOpen, setIsAddReminderModalOpen, addReminder } = useAccessibility();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('Today');
  const [time, setTime] = useState('12:00 PM');

  if (!isAddReminderModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addReminder({
      title: title.trim(),
      date: date.trim() || 'Today',
      time: time.trim() || '12:00 PM',
      category: 'general'
    });

    setTitle('');
    setDate('Today');
    setTime('12:00 PM');
    setIsAddReminderModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-reminder-title"
    >
      <div className="bg-white rounded-3xl border-4 border-slate-300 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 bg-app-card border-app-border text-app-text">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-200 pb-4 border-app-border">
          <div className="flex items-center gap-3">
            <div className="bg-teal-50 text-teal-900 p-3 rounded-2xl border-2 border-teal-200 hc-badge">
              <BellPlus className="w-8 h-8 stroke-[2.5]" aria-hidden="true" />
            </div>
            <h2 id="add-reminder-title" className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
              Add New Reminder
            </h2>
          </div>
          <button
            onClick={() => setIsAddReminderModalOpen(false)}
            className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 min-h-[48px] theme-button-secondary"
            aria-label="Close add reminder modal"
          >
            <X className="w-7 h-7 stroke-[3]" />
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Reminder Title */}
          <div className="space-y-2">
            <label htmlFor="rem-title" className="block font-black text-xl text-slate-900 text-app-text">
              Reminder Title
            </label>
            <input
              id="rem-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Take Blood Pressure Pill"
              className="w-full px-4 py-3.5 rounded-2xl border-3 border-slate-400 font-bold text-xl text-slate-900 focus:ring-4 focus:ring-teal-200 focus:border-teal-600 min-h-[58px] bg-white text-slate-900"
            />
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <label htmlFor="rem-date" className="block font-black text-xl text-slate-900 text-app-text">
              Date
            </label>
            <input
              id="rem-date"
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. Today, Tomorrow, Every Monday"
              className="w-full px-4 py-3.5 rounded-2xl border-3 border-slate-400 font-bold text-xl text-slate-900 focus:ring-4 focus:ring-teal-200 focus:border-teal-600 min-h-[58px] bg-white text-slate-900"
            />
          </div>

          {/* Time Selection */}
          <div className="space-y-2">
            <label htmlFor="rem-time" className="block font-black text-xl text-slate-900 text-app-text">
              Time
            </label>
            <input
              id="rem-time"
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="e.g. 10:00 AM, 3:30 PM"
              className="w-full px-4 py-3.5 rounded-2xl border-3 border-slate-400 font-bold text-xl text-slate-900 focus:ring-4 focus:ring-teal-200 focus:border-teal-600 min-h-[58px] bg-white text-slate-900"
            />
          </div>

          {/* Buttons */}
          <div className="pt-4 space-y-3">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-black text-2xl py-4 rounded-2xl border-2 border-teal-500 shadow-lg min-h-btn transition-transform active:scale-95 theme-button-primary"
            >
              <PlusCircle className="w-8 h-8 stroke-[2.5]" />
              <span>SAVE REMINDER</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAddReminderModalOpen(false)}
              className="w-full py-3.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-xl border-2 border-slate-400 min-h-[52px] theme-button-secondary"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
