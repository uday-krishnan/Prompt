import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { PhoneCall, Plus, Trash2, UserCheck, Shield, Volume2, X } from 'lucide-react';

export const ContactsView = () => {
  const {
    contacts,
    deleteContact,
    setIsAddContactModalOpen,
    readAloudCurrentTab,
    isPlayingSpeech
  } = useAccessibility();

  // For delete confirmation dialog
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const activeDeleteContact = contacts.find(c => c.id === deleteConfirmId);

  return (
    <div className="space-y-8 animate-fadeIn text-app-text">
      
      {/* Header Section with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border-4 border-slate-300 shadow-md bg-app-card border-app-border">
        <div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 flex items-center gap-3 text-app-text">
            <PhoneCall className="w-10 h-10 text-teal-600 stroke-[2.5]" />
            <span>My Trusted Contacts</span>
          </h2>
          <p className="text-slate-600 sm:text-xl font-bold mt-1 text-app-subtle">
            Tap a card to make a direct call.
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
            aria-label="Read my contacts aloud"
          >
            <Volume2 className="w-6 h-6 stroke-[2.5]" />
            <span>{isPlayingSpeech ? "STOP READING" : "🔊 READ MY CONTACTS"}</span>
          </button>

          {/* Add Contact Button */}
          <button
            onClick={() => setIsAddContactModalOpen(true)}
            className="flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-6 py-4 rounded-2xl font-black text-xl border-2 border-teal-500 shadow-lg min-h-btn transition-transform active:scale-95 hc-button-primary"
            aria-label="Add a new contact"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
            <span>+ ADD CONTACT</span>
          </button>
        </div>
      </div>

      {/* Contacts Cards Grid */}
      {contacts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-white border-4 border-slate-300 hover:border-teal-600 rounded-3xl p-6 shadow-lg flex flex-col justify-between space-y-6 transition-all bg-app-card border-app-border"
            >
              {/* Contact Top Info */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-4xl bg-slate-100 border-2 border-slate-200 p-3 rounded-2xl shrink-0 hc-badge">
                    {contact.avatar || '👤'}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">
                      {contact.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="bg-teal-50 text-teal-800 font-extrabold text-base px-3 py-1 rounded-xl border border-teal-200 hc-badge">
                        {contact.relationship}
                      </span>
                      {contact.role && (
                        <span className="text-slate-500 font-bold text-sm text-app-subtle">
                          • {contact.role}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Delete Button (Triggers dialog) */}
                <button
                  onClick={() => setDeleteConfirmId(contact.id)}
                  className="p-3 bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-700 rounded-2xl border-2 border-slate-300 transition-colors focus:ring-4 focus:ring-red-500"
                  aria-label={`Delete contact ${contact.name}`}
                  title="Delete contact"
                >
                  <Trash2 className="w-6 h-6 stroke-[2.5]" />
                </button>
              </div>

              {/* Large Call Button */}
              <a
                href={`tel:${contact.phone}`}
                className="w-full flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-black text-2xl py-4 rounded-2xl border-2 border-teal-500 shadow-md min-h-btn transition-transform active:scale-95 hc-button-primary"
                aria-label={`Call ${contact.name} at ${contact.phone}`}
              >
                <PhoneCall className="w-8 h-8 stroke-[3]" />
                <span>📞 CALL {contact.name.toUpperCase()}</span>
              </a>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border-4 border-dashed border-slate-400 rounded-3xl p-10 text-center space-y-6 bg-app-card border-app-border">
          <div className="bg-slate-50 text-slate-400 p-5 rounded-full inline-flex border-2 border-slate-200 hc-badge">
            <UserCheck className="w-16 h-16 stroke-[2]" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900 text-app-text">No contacts yet</h3>
            <p className="text-xl font-bold text-slate-600 mt-2 text-app-subtle">
              Add someone you trust so you can call them quickly.
            </p>
          </div>
          <button
            onClick={() => setIsAddContactModalOpen(true)}
            className="inline-flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl font-black text-2xl border-2 border-teal-500 shadow-lg min-h-btn hc-button-primary"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
            <span>ADD SOMEONE YOU TRUST</span>
          </button>
        </div>
      )}

      {/* Delete Confirmation Safety Dialog */}
      {deleteConfirmId && activeDeleteContact && (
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
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 text-app-text">Delete Contact?</h3>
              <p className="text-xl font-bold text-slate-600 mt-2 text-app-subtle">
                Are you sure you want to delete the contact: <strong className="text-app-text">"{activeDeleteContact.name}"</strong>?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  deleteContact(deleteConfirmId);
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
