// context/FarmContext.tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';

type FarmContextType = {
  isPumpOn: boolean;
  setPumpOn: (status: boolean) => void;
  isDrainOn: boolean;
  setDrainOn: (status: boolean) => void;
};

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export const FarmProvider = ({ children }: { children: ReactNode }) => {
  const [isPumpOn, setPumpOn] = useState(false);
  const [isDrainOn, setDrainOn] = useState(false);

  return (
    <FarmContext.Provider value={{ isPumpOn, setPumpOn, isDrainOn, setDrainOn }}>
      {children}
    </FarmContext.Provider>
  );
};

export const useFarmContext = () => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarmContext must be used within a FarmProvider');
  }
  return context;
};