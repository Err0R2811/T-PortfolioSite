import React, { createContext, useContext, useEffect, useState } from 'react';

interface PreferencesContextValue {
  reducedMotion: boolean;
  particles: boolean;
  setReducedMotion: (v: boolean) => void;
  setParticles: (v: boolean) => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  reducedMotion: false,
  particles: true,
  setReducedMotion: () => {},
  setParticles: () => {},
});

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('pref-reduced-motion');
      if (stored !== null) return stored === 'true';
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  const [particles, setParticles] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('pref-particles');
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pref-reduced-motion', String(reducedMotion));
    } catch {
      // ignore storage errors
    }
  }, [reducedMotion]);

  useEffect(() => {
    try {
      localStorage.setItem('pref-particles', String(particles));
    } catch {
      // ignore storage errors
    }
  }, [particles]);

  return (
    <PreferencesContext.Provider value={{ reducedMotion, particles, setReducedMotion, setParticles }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
