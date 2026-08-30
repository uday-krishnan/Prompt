import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  getStoredReminders,
  saveReminders,
  getStoredContacts,
  saveContacts,
  getStoredTextSize,
  saveTextSize,
  getStoredHighContrast,
  saveHighContrast,
  getStoredTheme,
  saveTheme,
  getStoredLanguage,
  saveLanguage
} from '../utils/storage';

// Supported TTS languages list
export const SUPPORTED_LANGUAGES = [
  { code: 'en-US', label: 'English (US)', flag: '🇺🇸' },
  { code: 'en-GB', label: 'English (UK)', flag: '🇬🇧' },
  { code: 'hi-IN', label: 'Hindi (हिन्दी)', flag: '🇮🇳' },
  { code: 'es-ES', label: 'Spanish (Español)', flag: '🇪🇸' },
  { code: 'fr-FR', label: 'French (Français)', flag: '🇫🇷' },
  { code: 'de-DE', label: 'German (Deutsch)', flag: '🇩🇪' },
  { code: 'pt-BR', label: 'Portuguese (Português)', flag: '🇧🇷' },
  { code: 'zh-CN', label: 'Chinese (中文)', flag: '🇨🇳' },
  { code: 'ja-JP', label: 'Japanese (日本語)', flag: '🇯🇵' },
  { code: 'ar-SA', label: 'Arabic (العربية)', flag: '🇸🇦' },
  { code: 'ta-IN', label: 'Tamil (தமிழ்)', flag: '🇮🇳' },
  { code: 'te-IN', label: 'Telugu (తెలుగు)', flag: '🇮🇳' },
  { code: 'bn-IN', label: 'Bengali (বাংলা)', flag: '🇮🇳' },
  { code: 'ko-KR', label: 'Korean (한국어)', flag: '🇰🇷' },
];

const AccessibilityContext = createContext();

// Helper to parse reminder time string to Date object
export const parseReminderTimeToDate = (dateStr, timeStr) => {
  const now = new Date();
  let targetDate = new Date();
  
  if (dateStr && dateStr.toLowerCase() === 'tomorrow') {
    targetDate.setDate(now.getDate() + 1);
  } else if (dateStr && dateStr.toLowerCase() !== 'today') {
    const parsedDate = Date.parse(dateStr);
    if (!isNaN(parsedDate)) {
      targetDate = new Date(parsedDate);
    }
  }
  
  let hours = 12;
  let minutes = 0;
  
  const ampmMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  const militaryMatch = timeStr.match(/^(\d{1,2}):(\d{2})$/);
  
  if (ampmMatch) {
    hours = parseInt(ampmMatch[1], 10);
    minutes = parseInt(ampmMatch[2], 10);
    const ampm = ampmMatch[3].toUpperCase();
    if (ampm === 'PM' && hours < 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
  } else if (militaryMatch) {
    hours = parseInt(militaryMatch[1], 10);
    minutes = parseInt(militaryMatch[2], 10);
  }
  
  targetDate.setHours(hours, minutes, 0, 0);
  return targetDate;
};

export const AccessibilityProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [textSize, setTextSize] = useState(getStoredTextSize());
  const [highContrast, setHighContrast] = useState(getStoredHighContrast());
  const [theme, setTheme] = useState(getStoredTheme()); // 'light' | 'dark' | 'night'
  const [ttsLanguage, setTtsLanguage] = useState(getStoredLanguage());

  // Live timer tick state
  const [currentTime, setCurrentTime] = useState(new Date());

  const [reminders, setReminders] = useState(getStoredReminders());
  const [contacts, setContacts] = useState(getStoredContacts());

  // TTS State
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const spokenAlertsRef = useRef({}); // Tracks spoken reminder alerts for today

  // Modal controls
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isAddReminderModalOpen, setIsAddReminderModalOpen] = useState(false);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);

  // Announcement toast for voice feedback or actions
  const [announcement, setAnnouncement] = useState('');

  const showAnnouncement = (msg) => {
    setAnnouncement(msg);
    setTimeout(() => {
      setAnnouncement('');
    }, 4000);
  };

  // Sync high contrast and theme classes on body
  useEffect(() => {
    const body = document.body;
    
    // Remove all theme classes first
    body.classList.remove('high-contrast', 'theme-light', 'theme-dark', 'theme-night');
    
    if (highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.add(`theme-${theme}`);
    }
    
    saveHighContrast(highContrast);
    saveTheme(theme);
  }, [highContrast, theme]);

  // Live clock interval (updates currentTime every second)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Change TTS language
  const changeTtsLanguage = (langCode) => {
    setTtsLanguage(langCode);
    saveLanguage(langCode);
    showAnnouncement(`Language changed to ${SUPPORTED_LANGUAGES.find(l => l.code === langCode)?.label || langCode}`);
  };

  // Text-To-Speech (TTS) engine — with Chrome bug workaround
  const speakText = (text) => {
    try {
      if (!window.speechSynthesis) {
        showAnnouncement('Text-to-speech is not available in this browser. Please try Chrome or Edge.');
        return;
      }

      // Cancel any active speech first
      window.speechSynthesis.cancel();

      if (!text || text.trim() === '') {
        setIsPlayingSpeech(false);
        return;
      }

      // Chrome has a known bug where speechSynthesis pauses after ~15 seconds.
      // Workaround: resume at regular intervals.
      const chromeResumeInterval = setInterval(() => {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        } else if (!window.speechSynthesis.speaking) {
          clearInterval(chromeResumeInterval);
        }
      }, 10000);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = ttsLanguage;
      utterance.rate = 0.85; // senior friendly pace

      // Try to find a matching voice for the selected language
      const voices = window.speechSynthesis.getVoices();
      const matchingVoice = voices.find(v => v.lang === ttsLanguage) ||
                            voices.find(v => v.lang.startsWith(ttsLanguage.split('-')[0]));
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onstart = () => {
        setIsPlayingSpeech(true);
      };

      utterance.onend = () => {
        setIsPlayingSpeech(false);
        clearInterval(chromeResumeInterval);
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error:', e);
        setIsPlayingSpeech(false);
        clearInterval(chromeResumeInterval);
        if (e.error !== 'interrupted') {
          showAnnouncement('Could not read aloud. Please check your browser supports this language.');
        }
      };

      // Small delay to ensure voices are loaded (fixes first-click-does-nothing bug)
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, 100);
    } catch (err) {
      console.error('TTS error:', err);
      setIsPlayingSpeech(false);
      showAnnouncement('Something went wrong with text-to-speech. Please try again.');
    }
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingSpeech(false);
  };

  // Dynamic Reminder Status Alerts Check
  useEffect(() => {
    reminders.forEach((r) => {
      const targetTime = parseReminderTimeToDate(r.date, r.time);
      const diff = targetTime.getTime() - currentTime.getTime();
      
      // Due now defined as: within the exact current minute of the reminder (0 to 59 seconds offset)
      const isDueNow = diff >= -30000 && diff <= 30000;
      
      if (isDueNow && !r.completed) {
        // If we haven't spoken this reminder's alert yet during this due-now window
        if (!spokenAlertsRef.current[r.id]) {
          spokenAlertsRef.current[r.id] = true;
          // Play spoken alert automatically as requested
          speakText(`Attention: It is now time for your reminder: ${r.title}`);
          showAnnouncement(`Reminder due: ${r.title}`);
        }
      }
    });
  }, [currentTime, reminders]);

  // Sync text size preference
  const handleTextSizeChange = (newSize) => {
    setTextSize(newSize);
    saveTextSize(newSize);
    if (newSize === 'lg' || newSize === 'xl') {
      showAnnouncement('Text size increased');
    } else if (newSize === 'sm') {
      showAnnouncement('Text size decreased');
    } else {
      showAnnouncement('Text size reset to standard');
    }
  };

  const increaseTextSize = () => {
    if (textSize === 'sm') handleTextSizeChange('md');
    else if (textSize === 'md') handleTextSizeChange('lg');
    else if (textSize === 'lg') handleTextSizeChange('xl');
  };

  const decreaseTextSize = () => {
    if (textSize === 'xl') handleTextSizeChange('lg');
    else if (textSize === 'lg') handleTextSizeChange('md');
    else if (textSize === 'md') handleTextSizeChange('sm');
  };

  const toggleHighContrast = () => {
    const nextState = !highContrast;
    setHighContrast(nextState);
    showAnnouncement(nextState ? 'High contrast mode enabled' : 'High contrast mode disabled');
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    setHighContrast(false); // disable high contrast if selecting standard themes
    showAnnouncement(`Theme changed to ${newTheme}`);
  };

  // Reminders CRUD
  const addReminder = (newRem) => {
    const updated = [
      ...reminders,
      {
        id: 'rem-' + Date.now(),
        completed: false,
        ...newRem
      }
    ];
    setReminders(updated);
    saveReminders(updated);
    showAnnouncement(`Added reminder: ${newRem.title}`);
  };

  const deleteReminder = (id) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    saveReminders(updated);
    showAnnouncement('Reminder deleted');
  };

  const toggleReminderCompleted = (id) => {
    const updated = reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r);
    setReminders(updated);
    saveReminders(updated);
    showAnnouncement('Reminder status updated');
  };

  // Contacts CRUD
  const addContact = (newContact) => {
    const updated = [
      ...contacts,
      {
        id: 'con-' + Date.now(),
        avatar: newContact.relationship === 'Doctor' ? '🏥' : '👤',
        ...newContact
      }
    ];
    setContacts(updated);
    saveContacts(updated);
    showAnnouncement(`Added contact: ${newContact.name}`);
  };

  const deleteContact = (id) => {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    saveContacts(updated);
    showAnnouncement('Contact deleted');
  };

  const readAloudCurrentTab = () => {
    if (isPlayingSpeech) {
      stopSpeaking();
      return;
    }

    let speechText = '';
    
    if (activeTab === 'home') {
      const hoursNow = currentTime.getHours();
      const greeting = hoursNow < 12 ? 'Good morning!' : hoursNow < 18 ? 'Good afternoon!' : 'Good evening!';
      const clockText = `The clock says it is ${currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
      
      // Calculate next reminder
      const upcoming = reminders
        .filter(r => !r.completed)
        .map(r => ({ r, time: parseReminderTimeToDate(r.date, r.time) }))
        .filter(item => item.time.getTime() - currentTime.getTime() > 0)
        .sort((a, b) => a.time - b.time);
      
      let nextRemText = "You do not have any tasks left to do today.";
      if (upcoming.length > 0) {
        const next = upcoming[0];
        const diffMs = next.time.getTime() - currentTime.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const hours = Math.floor(diffMins / 60);
        const mins = diffMins % 60;
        
        const countdownStr = hours > 0 
          ? `${hours} hour${hours > 1 ? 's' : ''} and ${mins} minute${mins !== 1 ? 's' : ''}`
          : `${mins} minute${mins !== 1 ? 's' : ''}`;
        
        nextRemText = `Your next task is: ${next.r.title}, scheduled at ${next.r.time}, which is coming up in ${countdownStr}.`;
      }
      
      speechText = `Hello! Welcome to EasyHelp, your simple digital helper. ${greeting} ${clockText} ${nextRemText} You can open your reminders or contacts using the large buttons at the bottom of the screen. We are here to help you!`;
    } 
    else if (activeTab === 'reminders') {
      if (reminders.length === 0) {
        speechText = "You have no tasks set right now. Tap the green Add Reminder button at the top if you want to write down a new task.";
      } else {
        const listText = reminders.map((r, i) => {
          const targetTime = parseReminderTimeToDate(r.date, r.time);
          const diff = targetTime.getTime() - currentTime.getTime();
          let statusStr = "upcoming";
          if (r.completed) {
            statusStr = "done for today";
          } else if (diff < -30000) {
            statusStr = "done for today";
          } else if (diff >= -30000 && diff <= 30000) {
            statusStr = "due right now";
          }
          return `Item ${i + 1}: ${r.title} at ${r.time}. This task is: ${statusStr}.`;
        }).join('. ');
        speechText = `Here is your reminder list. You have ${reminders.length} tasks today. ${listText}`;
      }
    } 
    else if (activeTab === 'contacts') {
      if (contacts.length === 0) {
        speechText = "You do not have any trusted contacts saved yet. Tap the green Add Contact button to save a phone number.";
      } else {
        const listText = contacts.map((c, i) => {
          return `Contact ${i + 1}: ${c.name}, who is listed as ${c.relationship}.`;
        }).join('. ');
        speechText = `Here are the people you can call. You have ${contacts.length} trusted contacts. ${listText}`;
      }
    } 
    else if (activeTab === 'help') {
      const familyContact = contacts.find(c => c.relationship === 'Family') || contacts[0];
      const familyName = familyContact ? familyContact.name : "your family";
      speechText = `Do you need help right now? You have three simple options on this screen. First: you can call ${familyName}. Second: you can call your family doctor. Or third: if it is a real emergency, click the big red Emergency button to get urgent assistance. We want you to stay safe.`;
    }

    speakText(speechText);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        activeTab,
        setActiveTab,
        textSize,
        setTextSize: handleTextSizeChange,
        increaseTextSize,
        decreaseTextSize,
        highContrast,
        setHighContrast,
        toggleHighContrast,
        theme,
        changeTheme,
        currentTime,
        isPlayingSpeech,
        speakText,
        stopSpeaking,
        readAloudCurrentTab,
        ttsLanguage,
        changeTtsLanguage,
        reminders,
        addReminder,
        deleteReminder,
        toggleReminderCompleted,
        contacts,
        addContact,
        deleteContact,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        isAddReminderModalOpen,
        setIsAddReminderModalOpen,
        isAddContactModalOpen,
        setIsAddContactModalOpen,
        announcement,
        showAnnouncement
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
