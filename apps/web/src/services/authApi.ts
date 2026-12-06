const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'aegis_web_token';
const USER_KEY = 'aegis_web_user';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string | null;
  mobile: string | null;
  role: 'citizen' | 'responder' | 'admin';
  organisation: string;
  isVerified: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

async function requestJson<T>(path: string, options: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed.');
  }
  return data as T;
}

export async function login(payload: {
  email: string;
  password: string;
  portalRole: 'responder' | 'admin';
  otp?: string;
}): Promise<AuthResponse> {
  const data = await requestJson<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data;
}

export async function forgotPassword(identifier: string): Promise<{ message: string }> {
  return requestJson<{ message: string }>('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ identifier }),
  });
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;

  try {
    const data = await requestJson<{ user: AuthUser }>('/auth/me', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    return data.user;
  } catch {
    logout();
    return null;
  }
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
