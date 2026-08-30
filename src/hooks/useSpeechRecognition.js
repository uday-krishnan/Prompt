import { useState, useEffect, useRef, useCallback } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

export const useSpeechRecognition = () => {
  const {
    setActiveTab,
    increaseTextSize,
    decreaseTextSize,
    setIsEmergencyModalOpen,
    showAnnouncement
  } = useAccessibility();

  const [isSupported, setIsSupported] = useState(true);
  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'processing' | 'captured' | 'error'
  const [transcript, setTranscript] = useState('');
  const [recognizedCommand, setRecognizedCommand] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      setErrorMessage('Voice input is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setStatus('listening');
        setErrorMessage('');
        setRecognizedCommand('');
      };

      recognition.onresult = (event) => {
        setStatus('processing');
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMessage('Microphone permission was denied. You can still use the buttons below.');
        } else if (event.error === 'no-speech') {
          setErrorMessage('No speech detected. Please try tapping the microphone again.');
        } else {
          setErrorMessage(`Speech recognition notice: ${event.error}. You can also type commands below.`);
        }
        setStatus('error');
      };

      recognition.onend = () => {
        setStatus(prev => (prev === 'listening' || prev === 'processing' ? 'captured' : prev));
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.error('Failed to initialize Speech Recognition:', e);
      setIsSupported(false);
      setErrorMessage('Could not start voice recognition engine.');
    }
  }, []);

  // Process text command (either from Speech API or manual text input)
  const processCommand = useCallback((text) => {
    if (!text || !text.trim()) return;

    const lower = text.toLowerCase().trim();
    setTranscript(text);

    let matched = '';

    if (lower.includes('home') || lower.includes('go home') || lower.includes('dashboard')) {
      matched = 'Go to Home';
      setActiveTab('home');
      showAnnouncement('Navigating to Home');
    } else if (
      lower.includes('reminder') ||
      lower.includes('reminders') ||
      lower.includes('show reminders') ||
      lower.includes('open reminders')
    ) {
      matched = 'Open Reminders';
      setActiveTab('reminders');
      showAnnouncement('Navigating to Reminders');
    } else if (
      lower.includes('contact') ||
      lower.includes('contacts') ||
      lower.includes('show contacts') ||
      lower.includes('open contacts') ||
      lower.includes('call someone')
    ) {
      matched = 'Open Contacts';
      setActiveTab('contacts');
      showAnnouncement('Navigating to Contacts');
    } else if (lower.includes('emergency')) {
      matched = 'Trigger Emergency';
      setActiveTab('help');
      setIsEmergencyModalOpen(true);
      showAnnouncement('Opening Emergency Confirmation');
    } else if (
      lower.includes('help') ||
      lower.includes('i need help') ||
      lower.includes('open help')
    ) {
      matched = 'Open Help Screen';
      setActiveTab('help');
      showAnnouncement('Navigating to Help Screen');
    } else if (
      lower.includes('increase text') ||
      lower.includes('bigger text') ||
      lower.includes('make text bigger') ||
      lower.includes('larger text') ||
      lower.includes('text size up')
    ) {
      matched = 'Increase Text Size';
      increaseTextSize();
    } else if (
      lower.includes('decrease text') ||
      lower.includes('smaller text') ||
      lower.includes('make text smaller') ||
      lower.includes('text size down')
    ) {
      matched = 'Decrease Text Size';
      decreaseTextSize();
    } else {
      matched = 'Unrecognized command';
      showAnnouncement(`Command "${text}" not recognized. Try saying "Show reminders" or "Help"`);
    }

    setRecognizedCommand(matched);
  }, [setActiveTab, increaseTextSize, decreaseTextSize, setIsEmergencyModalOpen, showAnnouncement]);

  // Execute processing when final transcript captured
  useEffect(() => {
    if (status === 'captured' && transcript.trim()) {
      processCommand(transcript);
    }
  }, [status, transcript, processCommand]);

  const startListening = () => {
    if (!isSupported) return;
    setTranscript('');
    setRecognizedCommand('');
    setErrorMessage('');
    try {
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    } catch (e) {
      // In case recognition is already running
      try {
        recognitionRef.current.stop();
        setTimeout(() => recognitionRef.current.start(), 200);
      } catch (err) {
        console.error('Mic start error:', err);
      }
    }
  };

  const stopListening = () => {
    try {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } catch (e) {
      console.error('Mic stop error:', e);
    }
  };

  return {
    isSupported,
    status,
    transcript,
    recognizedCommand,
    errorMessage,
    startListening,
    stopListening,
    processCommand
  };
};
