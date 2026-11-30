import React, { createContext, useContext, useState, useEffect } from 'react';

type FontSize = 'normal' | 'large' | 'xlarge';

interface AccessibilityContextType {
  highContrast: boolean;
  fontSize: FontSize;
  signLanguageModalOpen: boolean;
  activeSignVideoId: string | null;
  toggleHighContrast: () => void;
  setFontSize: (size: FontSize) => void;
  openSignVideoModal: (videoId?: string) => void;
  closeSignVideoModal: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    return localStorage.getItem('ab_travel_a11y_contrast') === 'true';
  });

  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const saved = localStorage.getItem('ab_travel_a11y_fontsize') as FontSize;
    return saved === 'large' || saved === 'xlarge' ? saved : 'normal';
  });

  const [signLanguageModalOpen, setSignLanguageModalOpen] = useState(false);
  const [activeSignVideoId, setActiveSignVideoId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    localStorage.setItem('ab_travel_a11y_contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-normal', 'font-large', 'font-xlarge');
    root.classList.add(`font-${fontSize}`);
    localStorage.setItem('ab_travel_a11y_fontsize', fontSize);
  }, [fontSize]);

  const toggleHighContrast = () => setHighContrast(prev => !prev);

  const setFontSize = (size: FontSize) => setFontSizeState(size);

  const openSignVideoModal = (videoId?: string) => {
    setActiveSignVideoId(videoId || 'intro');
    setSignLanguageModalOpen(true);
  };

  const closeSignVideoModal = () => {
    setSignLanguageModalOpen(false);
    setActiveSignVideoId(null);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        fontSize,
        signLanguageModalOpen,
        activeSignVideoId,
        toggleHighContrast,
        setFontSize,
        openSignVideoModal,
        closeSignVideoModal,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextType => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
