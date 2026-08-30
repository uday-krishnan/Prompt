// LocalStorage safe storage helpers for EasyHelp

const INITIAL_REMINDERS = [
  {
    id: 'rem-1',
    title: 'Take Medicine',
    date: 'Today',
    time: '10:00 AM',
    category: 'health',
    icon: 'pill',
    completed: false
  },
  {
    id: 'rem-2',
    title: 'Doctor Appointment',
    date: 'Today',
    time: '3:00 PM',
    category: 'doctor',
    icon: 'hospital',
    completed: false
  },
  {
    id: 'rem-3',
    title: 'Drink Water',
    date: 'Today',
    time: '5:00 PM',
    category: 'health',
    icon: 'droplet',
    completed: false
  }
];

const INITIAL_CONTACTS = [
  {
    id: 'con-1',
    name: 'Son (Michael)',
    relationship: 'Family',
    phone: '555-0101',
    role: 'Primary Family Contact',
    avatar: '👨'
  },
  {
    id: 'con-2',
    name: 'Daughter (Sarah)',
    relationship: 'Family',
    phone: '555-0102',
    role: 'Family Contact',
    avatar: '👩'
  },
  {
    id: 'con-3',
    name: 'Family Doctor',
    relationship: 'Doctor',
    phone: '555-0109',
    role: 'Medical Clinic',
    avatar: '🏥'
  }
];

export const getStoredReminders = () => {
  try {
    const data = localStorage.getItem('easyhelp_reminders');
    if (!data) {
      localStorage.setItem('easyhelp_reminders', JSON.stringify(INITIAL_REMINDERS));
      return INITIAL_REMINDERS;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : INITIAL_REMINDERS;
  } catch (error) {
    console.error('Error reading reminders from localStorage:', error);
    return INITIAL_REMINDERS;
  }
};

export const saveReminders = (reminders) => {
  try {
    localStorage.setItem('easyhelp_reminders', JSON.stringify(reminders));
  } catch (error) {
    console.error('Error saving reminders to localStorage:', error);
  }
};

export const getStoredContacts = () => {
  try {
    const data = localStorage.getItem('easyhelp_contacts');
    if (!data) {
      localStorage.setItem('easyhelp_contacts', JSON.stringify(INITIAL_CONTACTS));
      return INITIAL_CONTACTS;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : INITIAL_CONTACTS;
  } catch (error) {
    console.error('Error reading contacts from localStorage:', error);
    return INITIAL_CONTACTS;
  }
};

export const saveContacts = (contacts) => {
  try {
    localStorage.setItem('easyhelp_contacts', JSON.stringify(contacts));
  } catch (error) {
    console.error('Error saving contacts to localStorage:', error);
  }
};

export const getStoredTextSize = () => {
  try {
    return localStorage.getItem('easyhelp_text_size') || 'md';
  } catch (e) {
    return 'md';
  }
};

export const saveTextSize = (size) => {
  try {
    localStorage.setItem('easyhelp_text_size', size);
  } catch (e) {
    console.error('Error saving text size:', e);
  }
};

export const getStoredHighContrast = () => {
  try {
    const val = localStorage.getItem('easyhelp_high_contrast');
    return val === 'true';
  } catch (e) {
    return false;
  }
};

export const saveHighContrast = (isHighContrast) => {
  try {
    localStorage.setItem('easyhelp_high_contrast', String(isHighContrast));
  } catch (e) {
    console.error('Error saving high contrast:', e);
  }
};

export const getStoredTheme = () => {
  try {
    return localStorage.getItem('easyhelp_theme') || 'light';
  } catch (e) {
    return 'light';
  }
};

export const saveTheme = (theme) => {
  try {
    localStorage.setItem('easyhelp_theme', theme);
  } catch (e) {
    console.error('Error saving theme:', e);
  }
};

export const getStoredLanguage = () => {
  try {
    return localStorage.getItem('easyhelp_language') || 'en-US';
  } catch (e) {
    return 'en-US';
  }
};

export const saveLanguage = (lang) => {
  try {
    localStorage.setItem('easyhelp_language', lang);
  } catch (e) {
    console.error('Error saving language:', e);
  }
};
