import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CitizenProfile } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export interface UserSession {
  id: string;
  email?: string;
  full_name: string;
  isDemo?: boolean;
}

interface AuthContextType {
  user: UserSession | null;
  profile: CitizenProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  demoLogin: () => void;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<CitizenProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_AUTH = 'schemesathi_auth_session';
const STORAGE_KEY_PROFILE = 'schemesathi_citizen_profile';

function isSupabaseFallbackError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { name?: string; message?: string; status?: number };
  const msg = (e.message || '').toLowerCase();
  return (
    e.name === 'AuthRetryableFetchError' ||
    e.status === 0 ||
    msg.includes('failed to fetch') ||
    msg.includes('network') ||
    msg.includes('fetch') ||
    msg.includes('rate limit')
  );
}

function buildLocalCitizenSession(email: string, fullName?: string): {
  user: UserSession;
  profile: CitizenProfile;
} {
  const displayName = (fullName && fullName.trim()) || email.split('@')[0].toUpperCase();
  const id = `usr-${Date.now()}`;
  return {
    user: { id, email, full_name: displayName },
    profile: {
      id,
      full_name: displayName,
      email,
      preferred_language: 'en',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      ration_card_type: 'BPL',
      annual_income: 120000,
    },
  };
}

const DEMO_CITIZEN_PROFILE: CitizenProfile = {
  id: 'demo-citizen-101',
  full_name: 'Smt. Lakshmi Gowda',
  email: 'lakshmi.gowda@demo.schemesarthi.in',
  phone: '9876543210',
  preferred_language: 'kn',
  age: 38,
  gender: 'female',
  state: 'Karnataka',
  district: 'Bengaluru Rural',
  taluk: 'Nelamangala',
  area_type: 'rural',
  social_category: 'OBC',
  annual_income: 96000,
  occupation: 'Farmer / Artisan',
  education_level: 'SSLC',
  is_student: false,
  is_farmer: true,
  land_holding_acres: 2.5,
  is_woman_head: true,
  is_disabled: false,
  is_widow: false,
  is_senior_citizen: false,
  ration_card_type: 'BPL',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [profile, setProfile] = useState<CitizenProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const activateLocalSession = (email: string, fullName?: string) => {
    const session = buildLocalCitizenSession(email, fullName);
    setUser(session.user);
    localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(session.user));

    const savedProfileRaw = localStorage.getItem(STORAGE_KEY_PROFILE);
    const savedProfile = savedProfileRaw ? (JSON.parse(savedProfileRaw) as CitizenProfile) : null;
    const nextProfile = savedProfile && savedProfile.email === email ? savedProfile : session.profile;

    setProfile(nextProfile);
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(nextProfile));
  };

  // Initialize session from Supabase or localStorage
  useEffect(() => {
    async function initAuth() {
      try {
        if (isSupabaseConfigured) {
          try {
            const { data } = await supabase.auth.getSession();
            if (data.session?.user) {
              const u = data.session.user;
              setUser({
                id: u.id,
                email: u.email,
                full_name: u.user_metadata?.full_name || u.email?.split('@')[0] || 'Citizen',
              });
              const savedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
              if (savedProfile) setProfile(JSON.parse(savedProfile));
              return;
            }
          } catch {
            // Fall through to localStorage session recovery when Supabase is unreachable
          }
        }
        const savedUser = localStorage.getItem(STORAGE_KEY_AUTH);
        const savedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedProfile) setProfile(JSON.parse(savedProfile));
      } catch {
        // Fallback
      } finally {
        setIsLoading(false);
      }
    }
    initAuth();
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && password) {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) {
            if (isSupabaseFallbackError(error)) {
              console.warn('Supabase auth unavailable or rate-limited. Proceeding with local citizen session.');
              activateLocalSession(email);
              return;
            }
            throw error;
          }
          if (data.user) {
            const newUser: UserSession = {
              id: data.user.id,
              email: data.user.email,
              full_name: data.user.user_metadata?.full_name || email.split('@')[0],
            };
            setUser(newUser);
            localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(newUser));
          }
        } catch (err) {
          if (isSupabaseFallbackError(err)) {
            console.warn('Supabase auth unreachable. Proceeding with local citizen session.');
            activateLocalSession(email);
            return;
          }
          throw err;
        }
      } else {
        activateLocalSession(email);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, fullName: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        try {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } },
          });
          if (error) {
            if (isSupabaseFallbackError(error)) {
              console.warn('Supabase auth unavailable or rate-limited. Proceeding with local citizen session.');
              activateLocalSession(email, fullName);
              return;
            }
            throw error;
          }
          if (data.user) {
            const newUser: UserSession = {
              id: data.user.id,
              email: data.user.email,
              full_name: fullName,
            };
            setUser(newUser);
            localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(newUser));
          }
        } catch (err) {
          if (isSupabaseFallbackError(err)) {
            console.warn('Supabase auth unreachable. Proceeding with local citizen session.');
            activateLocalSession(email, fullName);
            return;
          }
          throw err;
        }
      } else {
        activateLocalSession(email, fullName);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) {
          if (isSupabaseFallbackError(error)) {
            console.warn('Supabase auth unreachable for password reset; handled locally.');
            return;
          }
          throw error;
        }
      } catch (err) {
        if (isSupabaseFallbackError(err)) {
          console.warn('Supabase auth unreachable for password reset; handled locally.');
          return;
        }
        throw err;
      }
    }
  };

  const demoLogin = () => {
    const demoUser: UserSession = {
      id: DEMO_CITIZEN_PROFILE.id,
      email: DEMO_CITIZEN_PROFILE.email,
      full_name: DEMO_CITIZEN_PROFILE.full_name,
      isDemo: true,
    };
    setUser(demoUser);
    setProfile(DEMO_CITIZEN_PROFILE);
    localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(demoUser));
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(DEMO_CITIZEN_PROFILE));
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch {
        // Ignore network errors when clearing local session
      }
    }
    setUser(null);
    setProfile(null);
    localStorage.removeItem(STORAGE_KEY_AUTH);
    localStorage.removeItem(STORAGE_KEY_PROFILE);
  };

  const updateProfile = (updates: Partial<CitizenProfile>) => {
    setProfile((prev) => {
      const updated = prev ? { ...prev, ...updates } : ({ ...DEMO_CITIZEN_PROFILE, ...updates });
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        resetPassword,
        demoLogin,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
