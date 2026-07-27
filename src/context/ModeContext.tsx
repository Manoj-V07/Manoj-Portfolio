'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Mode } from '@/types/portfolio';

interface ModeContextType {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
  hasVisitedBefore: boolean;
  markVisited: () => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<Mode>('cinematic');
  const [hasVisitedBefore, setHasVisitedBefore] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedMode = localStorage.getItem('mv_portfolio_mode') as Mode;
      if (savedMode === 'cinematic' || savedMode === 'recruiter') {
        setModeState(savedMode);
      }
      const visited = localStorage.getItem('mv_portfolio_visited');
      if (visited === 'true') {
        setHasVisitedBefore(true);
      }
    } catch {
      // Ignore localStorage errors in restricted environments
    }
  }, []);

  const setMode = (newMode: Mode) => {
    setModeState(newMode);
    try {
      localStorage.setItem('mv_portfolio_mode', newMode);
    } catch {
      // Ignore
    }
  };

  const toggleMode = () => {
    const nextMode = mode === 'cinematic' ? 'recruiter' : 'cinematic';
    setMode(nextMode);
  };

  const markVisited = () => {
    setHasVisitedBefore(true);
    try {
      localStorage.setItem('mv_portfolio_visited', 'true');
    } catch {
      // Ignore
    }
  };

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        hasVisitedBefore,
        markVisited,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
};

export const useMode = () => {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
};
