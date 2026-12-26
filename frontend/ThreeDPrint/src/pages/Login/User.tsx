import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../../types';

interface Auth {
  user: User | null;
  signIn: () => void;
  logout: () => void;
}

const User = createContext<Auth | null>(null);

// Fake auth so you can try both menu states. Replace with your real one.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  return (
    <User.Provider
      value={{ user, signIn: () => setUser({ name: 'Victor' }), logout: () => setUser(null) }}
    >
      {children}
    </User.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(User);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
