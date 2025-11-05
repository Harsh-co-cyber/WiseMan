// src/utils/authService.ts
import { jwtDecode } from 'jwt-decode';

export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

type Listener = (user: User | null) => void;

class AuthService {
  private user: User | null = null;
  private accessToken: string | null = null; // in-memory access token
  private listeners: Listener[] = [];

  constructor() {
    // optionally restore from localStorage - careful with XSS
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('accessToken');
    if (storedUser && storedToken) {
      try {
        this.user = JSON.parse(storedUser);
        this.accessToken = storedToken;
      } catch (e) {
        console.error('Failed to parse stored auth', e);
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      }
    }
  }

  private notify() {
    this.listeners.forEach((l) => {
      try { l(this.user); } catch (e) { console.error('Auth listener error', e); }
    });
  }

  getUser() { return this.user; }
  getAccessToken() { return this.accessToken; }
  isAuthenticated() { return !!this.user; }

  setAuth(user: User | null, accessToken?: string | null, remember = false) {
    this.user = user;
    this.accessToken = accessToken ?? null;

    if (user && remember && accessToken) {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', accessToken);
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
    }
    this.notify();
  }

  subscribe(listener: Listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  clear() {
    this.setAuth(null, null, false);
  }

  decodeToken(token: string) {
    try { return jwtDecode<any>(token); } catch { return null; }
  }
}

export const authService = new AuthService();
export default authService;
