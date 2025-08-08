import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AccessibilityContextType {
  textToSpeech: boolean;
  highContrast: boolean;
  language: 'en' | 'es';
  fontSize: 'normal' | 'large';
  reducedMotion: boolean;
  toggleTextToSpeech: () => void;
  toggleHighContrast: () => void;
  setLanguage: (lang: 'en' | 'es') => void;
  setFontSize: (size: 'normal' | 'large') => void;
  toggleReducedMotion: () => void;
  speak: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

interface AccessibilityProviderProps {
  children: ReactNode;
}

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const [textToSpeech, setTextToSpeech] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [language, setLanguageState] = useState<'en' | 'es'>('en');
  const [fontSize, setFontSizeState] = useState<'normal' | 'large'>('normal');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);
  const [lastSpokenText, setLastSpokenText] = useState<string>('');

  useEffect(() => {
    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
    }

    // Load settings from localStorage
    const savedTextToSpeech = localStorage.getItem('textToSpeech') === 'true';
    const savedHighContrast = localStorage.getItem('highContrast') === 'true';
    const savedLanguage = localStorage.getItem('language') as 'en' | 'es' || 'en';
    const savedFontSize = localStorage.getItem('fontSize') as 'normal' | 'large' || 'normal';
    const savedReducedMotion = localStorage.getItem('reducedMotion') === 'true';

    setTextToSpeech(savedTextToSpeech);
    setHighContrast(savedHighContrast);
    setLanguageState(savedLanguage);
    setFontSizeState(savedFontSize);
    setReducedMotion(savedReducedMotion);
  }, []);

  useEffect(() => {
    // Apply CSS classes to document
    const html = document.documentElement;
    
    if (highContrast) {
      html.classList.add('high-contrast');
    } else {
      html.classList.remove('high-contrast');
    }

    if (fontSize === 'large') {
      html.classList.add('font-large');
    } else {
      html.classList.remove('font-large');
    }

    if (reducedMotion) {
      html.classList.add('reduced-motion');
    } else {
      html.classList.remove('reduced-motion');
    }

    // Save to localStorage
    localStorage.setItem('textToSpeech', textToSpeech.toString());
    localStorage.setItem('highContrast', highContrast.toString());
    localStorage.setItem('language', language);
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('reducedMotion', reducedMotion.toString());
  }, [textToSpeech, highContrast, language, fontSize, reducedMotion]);

  const toggleTextToSpeech = () => setTextToSpeech(!textToSpeech);
  const toggleHighContrast = () => setHighContrast(!highContrast);
  const toggleReducedMotion = () => setReducedMotion(!reducedMotion);

  const setLanguage = (lang: 'en' | 'es') => setLanguageState(lang);
  const setFontSize = (size: 'normal' | 'large') => setFontSizeState(size);

  const speak = (text: string) => {
    if (textToSpeech && speechSynthesis && text !== lastSpokenText) {
      // Cancel any ongoing speech
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = 0.9; // Slightly slower for better comprehension
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      // Update last spoken text
      setLastSpokenText(text);
      
      speechSynthesis.speak(utterance);
    }
  };

  const value: AccessibilityContextType = {
    textToSpeech,
    highContrast,
    language,
    fontSize,
    reducedMotion,
    toggleTextToSpeech,
    toggleHighContrast,
    setLanguage,
    setFontSize,
    toggleReducedMotion,
    speak
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};
