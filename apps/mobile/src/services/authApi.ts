import Constants from 'expo-constants';
import { Platform } from 'react-native';

export interface MobileAuthUser {
  id: string;
  fullName: string;
  email: string | null;
  mobile: string | null;
  role: 'citizen' | 'responder' | 'admin';
  organisation: string;
  isVerified: boolean;
}

export interface MobileAuthResponse {
  token: string;
  user: MobileAuthUser;
}

function resolveApiBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl) return envUrl;

  if (Platform.OS === 'web') {
    return 'http://localhost:5000/api';
  }

  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host) return `http://${host}:5000/api`;
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:5000/api';
  }

  return 'http://localhost:5000/api';
}

const API_BASE_URL = resolveApiBaseUrl();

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
    throw new Error(data.message || 'Unable to reach AEGIS server.');
  }
  return data as T;
}

export async function loginCitizen(
  identifier: string,
  password: string
): Promise<MobileAuthResponse> {
  return requestJson<MobileAuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
  });
}

export async function registerCitizen(payload: {
  fullName: string;
  mobile: string;
  password: string;
}): Promise<MobileAuthResponse> {
  return requestJson<MobileAuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function requestPasswordReset(identifier: string): Promise<{ message: string }> {
  return requestJson<{ message: string }>('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ identifier }),
  });
}
