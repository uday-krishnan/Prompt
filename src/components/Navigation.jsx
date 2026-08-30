import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { Home, Bell, PhoneCall, HelpCircle } from 'lucide-react';

export const Navigation = () => {
  const { activeTab, setActiveTab } = useAccessibility();

  const navItems = [
    { id: 'home', label: 'HOME', icon: Home, hint: 'Dashboard' },
    { id: 'reminders', label: 'REMINDERS', icon: Bell, hint: 'Daily tasks' },
    { id: 'contacts', label: 'CONTACTS', icon: PhoneCall, hint: 'Call people' },
    { id: 'help', label: 'HELP', icon: HelpCircle, hint: 'Get assistance' },
  ];

  return (
    <>
      {/* Top Main Navigation (Desktop & Tablet) */}
      <nav
        aria-label="Main Navigation"
        className="bg-white border-b-4 border-slate-300 shadow-sm sticky top-0 z-20 bg-app-card border-app-border hidden sm:block"
      >
        <div className="max-w-5xl mx-auto px-4">
          <ul className="flex items-center justify-between gap-2 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id} className="flex-1">
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl font-black text-xl min-h-btn transition-all ${
                      isActive
                        ? 'bg-teal-600 text-white border-teal-800 shadow-md ring-4 ring-teal-200 theme-button-primary'
                        : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200 theme-button-secondary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom Sticky Navigation (Mobile Only for Senior Accessibility) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-slate-400 shadow-2xl z-30 sm:hidden bg-app-card border-app-border"
      >
        <ul className="grid grid-cols-4 gap-1 p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex flex-col items-center justify-center p-2 rounded-xl font-bold min-h-btn border-2 transition-all ${
                    isActive
                      ? 'bg-teal-600 text-white border-teal-800 ring-2 ring-teal-300 theme-button-primary'
                      : 'bg-slate-100 text-slate-900 border-slate-300 theme-button-secondary'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
                  <span className="text-xs font-black mt-1 tracking-wide">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
