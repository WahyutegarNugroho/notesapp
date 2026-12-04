import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface AuthUser {
  id: string;
  email: string | null;
  user_metadata?: Record<string, unknown>;
  created_at?: string;
}

export interface AuthSession {
  user: AuthUser;
}

interface AuthContextType {
  session: AuthSession | null;
  user: AuthUser | null;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function fetchSessionUser(): Promise<AuthUser | null> {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
    });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return data?.user ?? null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    const fetchedUser = await fetchSessionUser();
    setUser(fetchedUser);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetchSessionUser().then((fetchedUser) => {
      if (!active) return;
      setUser(fetchedUser);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const signOut = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      setUser(null);
    }
  }, []);

  const session: AuthSession | null = user ? { user } : null;

  return (
    <AuthContext.Provider value={{ session, user, signOut, refreshSession, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
