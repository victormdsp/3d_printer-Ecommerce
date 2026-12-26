const API_URL = import.meta.env.VITE_API_URL;

// Change these to match your .NET routes.
const ROUTES = {
  signUp: '/api/login/register',
  signIn: '/api/login',
  forgot: '/api/login/forgot-password',
};

export type LoginMode = keyof typeof ROUTES;

export interface LoginPayload {
  UserName?: string;
  UserEmail: string;
  UserPassword?: string;
}

export async function loginRequest(mode: LoginMode, payload: LoginPayload) {
  const res = await fetch(`${API_URL}${ROUTES[mode]}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    if (mode === 'signIn' && res.status === 401) throw new Error('Wrong email or password.');
    if (mode === 'signUp' && res.status === 409) throw new Error('That email already has an account.');
    throw new Error(`Something went wrong (error ${res.status}). Please try again.`);
  }

  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}
