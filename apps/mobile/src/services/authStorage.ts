import type { MobileAuthUser } from './authApi';

let memorySession: { token: string; user: MobileAuthUser } | null = null;

export function setAuthSession(token: string, user: MobileAuthUser): void {
  memorySession = { token, user };
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
    try {
      globalThis.localStorage.setItem('aegis_mobile_token', token);
      globalThis.localStorage.setItem('aegis_mobile_user', JSON.stringify(user));
    } catch {
      // Ignore storage failures in restricted environments.
    }
  }
}

export function getAuthSession(): { token: string; user: MobileAuthUser } | null {
  if (memorySession) return memorySession;
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
    try {
      const token = globalThis.localStorage.getItem('aegis_mobile_token');
      const rawUser = globalThis.localStorage.getItem('aegis_mobile_user');
      if (token && rawUser) {
        memorySession = { token, user: JSON.parse(rawUser) as MobileAuthUser };
        return memorySession;
      }
    } catch {
      return null;
    }
  }
  return null;
}

export function clearAuthSession(): void {
  memorySession = null;
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
    try {
      globalThis.localStorage.removeItem('aegis_mobile_token');
      globalThis.localStorage.removeItem('aegis_mobile_user');
    } catch {
      // Ignore storage failures.
    }
  }
}
