import { createContext, useContext, useState, type ReactNode } from 'react';
import type { IUser } from '../../Interfaces/IUser';

interface Auth {
  user: IUser | null;
  staff: boolean;
  signIn: () => void;
  logout: () => void;
}

const User = createContext<Auth | null>(null);

// Fake auth so you can try both menu states. Replace with your real one.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<IUser | null>(null);
  const [staff, setStaff] = useState<boolean>(false);

  const userInfo = () => {
    setUser({
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatarUrl: 'https://i.pravatar.cc/150?img=3',
    });
    setStaff(true);
  };

  return (
    <User.Provider
      value={{ user, staff, signIn: () => userInfo(), logout: () => setUser(null) }}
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
