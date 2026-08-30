import React from 'react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { Header } from './components/Header';
import { AccessibilityBar } from './components/AccessibilityBar';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { VoiceAssistant } from './components/VoiceAssistant';
import { EmergencyModal } from './components/EmergencyModal';
import { AddReminderModal } from './components/AddReminderModal';
import { AddContactModal } from './components/AddContactModal';

import { HomeView } from './views/HomeView';
import { RemindersView } from './views/RemindersView';
import { ContactsView } from './views/ContactsView';
import { HelpView } from './views/HelpView';

const AppContent = () => {
  const { activeTab, textSize } = useAccessibility();

  React.useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg', 'text-scale-xl');
    const scaleClass = 
      textSize === 'sm' ? 'text-scale-sm' :
      textSize === 'lg' ? 'text-scale-lg' :
      textSize === 'xl' ? 'text-scale-xl' : 'text-scale-md';
    html.classList.add(scaleClass);
  }, [textSize]);

  return (
    <div className="min-h-screen flex flex-col bg-app-bg text-app-text">
      {/* Top Accessibility Settings Toolbar */}
      <AccessibilityBar />

      {/* Header with Title, Tagline, and Voice Button */}
      <Header />

      {/* Primary Navigation Bar */}
      <Navigation />

      {/* Main Accessible View Container */}
      <main id="main-content" className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'reminders' && <RemindersView />}
        {activeTab === 'contacts' && <ContactsView />}
        {activeTab === 'help' && <HelpView />}
      </main>

      {/* Modals & Overlays */}
      <VoiceAssistant />
      <EmergencyModal />
      <AddReminderModal />
      <AddContactModal />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
}
