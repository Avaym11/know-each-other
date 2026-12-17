import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'hwdykeo_session_v1';

const defaultSession = {
  username: '',
  category: '',
  partnerUsername: '',
  roomId: '',
};

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultSession, ...JSON.parse(saved) } : defaultSession;
    } catch {
      return defaultSession;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota errors
    }
  }, [session]);

  const setUsername = (username) =>
    setSession((prev) => ({ ...prev, username }));

  const setCategory = (category) =>
    setSession((prev) => ({
      ...prev,
      category,
      partnerUsername: '',
      roomId: '',
    }));

  const setMatchInfo = (partnerUsername, roomId) =>
    setSession((prev) => ({ ...prev, partnerUsername, roomId }));

  const clearMatch = () =>
    setSession((prev) => ({ ...prev, partnerUsername: '', roomId: '' }));

  const logout = () => {
    setSession(defaultSession);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <UserContext.Provider
      value={{
        ...session,
        setUsername,
        setCategory,
        setMatchInfo,
        clearMatch,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
}
