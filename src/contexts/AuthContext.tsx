import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import authService, { User } from '../utils/authService';
import api from '../api/axios';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          prompt: () => void;
        };
      };
    };
  }
}

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  loginWithEmail: (email: string, password: string, remember?: boolean) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(authService.getUser());
  const [loading, setLoading] = useState(false);
  const isAuthenticated = !!user;

  useEffect(() => {
    const unsub = authService.subscribe((u) => setUser(u));
    return unsub;
  }, []);

  // email login calls API; backend should set refresh cookie and return access token + user
  const loginWithEmail = useCallback(async (email: string, password: string, remember = false) => {
    setLoading(true);
    try {
      const resp = await api.post('/auth/login', { email, password }, { withCredentials: true });
      const { accessToken, user } = resp.data;
      // persist only if remember=true
      authService.setAuth(user, accessToken, remember);
      return { ok: true };
    } catch (err: any) {
      console.error('login error', err?.response?.data || err.message);
      // For demo: If API fails, use demo mode
      if (!import.meta.env.VITE_API_URL || err.code === 'ERR_NETWORK') {
        // Demo mode - create a mock user
        const demoUser: User = {
          id: `email_${Date.now()}`,
          email,
          name: email.split('@')[0],
        };
        authService.setAuth(demoUser, 'demo_token', remember);
        setLoading(false);
        return { ok: true };
      }
      return { ok: false, error: err?.response?.data?.message ?? 'Login failed' };
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      // Load Google Identity Services if not already loaded
      if (!window.google) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
        
        await new Promise((resolve) => {
          script.onload = resolve;
          setTimeout(resolve, 2000); // Fallback timeout
        });
      }

      const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE';

      if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE' || !window.google) {
        // Demo mode for Google login
        const demoUser: User = {
          id: `google_${Date.now()}`,
          email: 'demo@google.com',
          name: 'Demo Google User',
          picture: 'https://via.placeholder.com/150',
        };
        authService.setAuth(demoUser, 'demo_google_token', true);
        setLoading(false);
        return;
      }

      // Real Google OAuth flow
      let callbackExecuted = false;
      
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response: { credential: string }) => {
          callbackExecuted = true;
          try {
            // Send credential to backend for verification
            const resp = await api.post('/auth/google', { credential: response.credential }, { withCredentials: true });
            const { accessToken, user } = resp.data;
            authService.setAuth(user, accessToken, true);
          } catch (err: any) {
            console.error('Google login error', err);
            // Fallback: decode JWT directly (not recommended for production)
            const payload = authService.decodeToken(response.credential);
            if (payload) {
              const user: User = {
                id: payload.sub,
                email: payload.email,
                name: payload.name,
                picture: payload.picture,
              };
              authService.setAuth(user, response.credential, true);
            }
          } finally {
            setLoading(false);
          }
        },
      });

      window.google.accounts.id.prompt();
      
      // Fallback: if user cancels/closes the prompt, reset loading after 10 seconds
      setTimeout(() => {
        if (!callbackExecuted) {
          setLoading(false);
        }
      }, 10000);
    } catch (err) {
      console.error('Google login initialization error', err);
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout', {}, { withCredentials: true }); // backend clears refresh cookie
    } catch (e) {
      console.warn('logout error', e);
    } finally {
      authService.clear();
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, loginWithEmail, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

