import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type OwnerDetails = {
  fullName: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
};

export type OwnerContextValue = {
  owner: OwnerDetails;
  updateOwner: (updates: Partial<OwnerDetails>) => void;
  resetOwner: () => void;
};

const DEFAULT_OWNER: OwnerDetails = {
  fullName: 'Kizito AbdulRashid',
  title: 'Founder & CEO',
  bio:
    "Kizito is a technologist and entrepreneur leading AR-K's mission to deliver innovative technology solutions across Africa. He drives product strategy, research partnerships, client solutions, and the company's youth empowerment programs.",
  email: 'info@ar-k.tech',
  phone: '+254 700 000 000',
  location: 'Kampala, Uganda',
};

const STORAGE_KEY = 'ark.owner.v1';

const OwnerContext = createContext<OwnerContextValue | undefined>(undefined);

export function OwnerProvider({ children }: { children: React.ReactNode }) {
  const [owner, setOwner] = useState<OwnerDetails>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_OWNER, ...JSON.parse(raw) } as OwnerDetails;
    } catch {}
    return DEFAULT_OWNER;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(owner));
    } catch {}
  }, [owner]);

  const updateOwner = (updates: Partial<OwnerDetails>) => {
    setOwner((prev) => ({ ...prev, ...updates }));
  };

  const resetOwner = () => setOwner(DEFAULT_OWNER);

  const value = useMemo<OwnerContextValue>(
    () => ({ owner, updateOwner, resetOwner }),
    [owner]
  );

  return <OwnerContext.Provider value={value}>{children}</OwnerContext.Provider>;
}

export function useOwner() {
  const ctx = useContext(OwnerContext);
  if (!ctx) throw new Error('useOwner must be used within OwnerProvider');
  return ctx;
}
