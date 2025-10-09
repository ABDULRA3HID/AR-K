import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type OwnerProfile = {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  avatarUrl: string;
};

const defaultProfile: OwnerProfile = {
  name: 'Kizito AbdulRashid',
  title: 'Founder & CEO',
  bio:
    "Kizito is a technologist and entrepreneur leading AR-K's mission to deliver innovative technology solutions across Africa. He drives product strategy, research partnerships, client solutions, and the company's youth empowerment programs.",
  email: 'info@ar-k.tech',
  phone: '+254 700 000 000',
  location: 'Nairobi, Kenya',
  avatarUrl: '',
};

const STORAGE_KEY = 'ownerProfile:v1';

export type ProfileContextValue = {
  profile: OwnerProfile;
  updateProfile: (partial: Partial<OwnerProfile>) => void;
  resetProfile: () => void;
};

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export const ProfileProvider = ({ children }: { children: React.ReactNode }) => {
  const [profile, setProfile] = useState<OwnerProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...defaultProfile, ...parsed } as OwnerProfile;
      }
    } catch (error) {
      // ignore
    }
    return defaultProfile;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      // ignore
    }
  }, [profile]);

  const updateProfile = (partial: Partial<OwnerProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const resetProfile = () => setProfile(defaultProfile);

  const value = useMemo<ProfileContextValue>(
    () => ({ profile, updateProfile, resetProfile }),
    [profile]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = (): ProfileContextValue => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
};
