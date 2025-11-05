import { useEffect, useState } from 'react';
import { authService, User } from '../utils/authService';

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

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(authService.getUser());
  const isAuthenticated = authService.isAuthenticated();

  useEffect(() => {
    // Subscribe to auth changes
    const unsubscribe = authService.subscribe((newUser) => {
      setUser(newUser);
    });

    // Load Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      unsubscribe();
      // Cleanup script if component unmounts
      const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (existingScript && document.head.contains(existingScript)) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleGoogleSignIn = async (response: { credential: string }) => {
    try {
      // Decode the JWT token to get user info
      // In production, you should verify this token on your backend
      const payload = JSON.parse(atob(response.credential.split('.')[1]));
      
      const user: User = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
      };

      authService.setUser(user);
      return true;
    } catch (error) {
      console.error('Error handling Google sign-in:', error);
      return false;
    }
  };

  const loginWithGoogle = () => {
    if (!window.google) {
      console.error('Google Identity Services not loaded. Please wait a moment and try again.');
      // Try to reload the script
      setTimeout(() => {
        if (window.google) {
          initializeGoogleSignIn();
        }
      }, 1000);
      return;
    }

    initializeGoogleSignIn();
  };

  const initializeGoogleSignIn = () => {
    if (!window.google) return;

    // Use a demo client ID for testing
    // In production, get your client ID from: https://console.cloud.google.com/apis/credentials
    const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 
      'YOUR_GOOGLE_CLIENT_ID_HERE';

    if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE') {
      // For demo: Create a popup window with Google sign-in
      // In production, you should set up proper OAuth credentials
      const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${encodeURIComponent(window.location.origin)}&response_type=code&scope=email profile&access_type=offline`;
      
      // For now, show a message that they need to set up OAuth
      console.warn('Google OAuth Client ID not configured. Please set VITE_GOOGLE_CLIENT_ID in your .env file.');
      // For demo purposes, we'll simulate a successful login
      handleGoogleSignInDemo();
      return;
    }

    try {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleSignIn,
      });

      // Use One Tap or button-based sign-in
      window.google.accounts.id.prompt();
    } catch (error) {
      console.error('Error initializing Google Sign-In:', error);
      // Fallback to demo mode
      handleGoogleSignInDemo();
    }
  };

  const handleGoogleSignInDemo = () => {
    // Demo mode: Create a mock user for testing
    const demoUser: User = {
      id: `google_${Date.now()}`,
      email: 'demo@google.com',
      name: 'Demo Google User',
      picture: 'https://via.placeholder.com/150',
    };
    authService.setUser(demoUser);
  };

  const loginWithEmail = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // For demo purposes, accept any email/password
        // In production, verify credentials with your backend
        const user: User = {
          id: `email_${Date.now()}`,
          email,
          name: email.split('@')[0],
        };
        authService.setUser(user);
        resolve(true);
      }, 1000);
    });
  };

  const logout = () => {
    authService.logout();
  };

  return {
    user,
    isAuthenticated,
    loginWithGoogle,
    loginWithEmail,
    logout,
  };
};

