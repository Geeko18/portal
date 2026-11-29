import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { LocalDB } from '@/services/LocalDatabase';
import { supabase } from '@/lib/supabase';

interface User {
  email: string;
}

interface AdminAuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  signIn: async () => ({ error: null }),
  signOut: async () => {},
});

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const applySession = async (session: { user: { id: string; email?: string } } | null) => {
      if (!session) {
        if (!active) return;
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      const admin = await LocalDB.checkIsAdmin(session.user.id);
      if (!active) return;
      setUser(admin ? { email: session.user.email ?? '' } : null);
      setIsAdmin(admin);
      setLoading(false);
    };

    supabase.auth.getSession().then(({ data: { session } }) => applySession(session));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // Defer to avoid deadlocks inside the auth callback
      setTimeout(() => applySession(session), 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await LocalDB.login(email, password);
    if (error) return { error };
    
    setUser({ email: data.user.email ?? email });
    setIsAdmin(data.isAdmin);
    return { error: null };
  };

  const signOut = async () => {
    LocalDB.logout();
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AdminAuthContext.Provider value={{ user, isAdmin, loading, signIn, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
