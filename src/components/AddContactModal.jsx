import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { UserPlus, X, PlusCircle } from 'lucide-react';

export const AddContactModal = () => {
  const { isAddContactModalOpen, setIsAddContactModalOpen, addContact } = useAccessibility();

  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Family');
  const [phone, setPhone] = useState('');

  if (!isAddContactModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    addContact({
      name: name.trim(),
      relationship: relationship.trim() || 'Family',
      phone: phone.trim(),
      role: relationship === 'Doctor' ? 'Medical Practitioner' : 'Trusted Contact'
    });

    setName('');
    setRelationship('Family');
    setPhone('');
    setIsAddContactModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-contact-title"
    >
      <div className="bg-white rounded-3xl border-4 border-slate-300 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 bg-app-card border-app-border text-app-text">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-200 pb-4 border-app-border">
          <div className="flex items-center gap-3">
            <div className="bg-teal-50 text-teal-900 p-3 rounded-2xl border-2 border-teal-200 hc-badge">
              <UserPlus className="w-8 h-8 stroke-[2.5]" aria-hidden="true" />
            </div>
            <h2 id="add-contact-title" className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
              Add New Contact
            </h2>
          </div>
          <button
            onClick={() => setIsAddContactModalOpen(false)}
            className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 min-h-[48px] theme-button-secondary"
            aria-label="Close add contact modal"
          >
            <X className="w-7 h-7 stroke-[3]" />
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Contact Name */}
          <div className="space-y-2">
            <label htmlFor="con-name" className="block font-black text-xl text-slate-900 text-app-text">
              Contact Name
            </label>
            <input
              id="con-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Son (Michael) or Dr. Smith"
              className="w-full px-4 py-3.5 rounded-2xl border-3 border-slate-400 font-bold text-xl text-slate-900 focus:ring-4 focus:ring-teal-200 focus:border-teal-600 min-h-[58px] bg-white text-slate-900"
            />
          </div>

          {/* Relationship Selection */}
          <div className="space-y-2">
            <label htmlFor="con-rel" className="block font-black text-xl text-slate-900 text-app-text">
              Relationship / Role
            </label>
            <select
              id="con-rel"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl border-3 border-slate-400 font-bold text-xl text-slate-900 focus:ring-4 focus:ring-teal-200 focus:border-teal-600 min-h-[58px] bg-white text-slate-900"
            >
              <option value="Family">Family</option>
              <option value="Doctor">Doctor / Medical</option>
              <option value="Friend">Friend</option>
              <option value="Caregiver">Caregiver / Nurse</option>
            </select>
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <label htmlFor="con-phone" className="block font-black text-xl text-slate-900 text-app-text">
              Phone Number
            </label>
            <input
              id="con-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 555-0199"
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
              <span>SAVE CONTACT</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAddContactModalOpen(false)}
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
