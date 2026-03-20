import { AuthUser } from '@/types';

const AUTH_KEY = 'finance_dashboard_user';

const DEMO_USERS: Array<AuthUser & { password: string }> = [
  {
    id: 'usr-owner',
    name: 'Enrique Bobadilla',
    email: 'owner@finanzas.demo',
    role: 'owner',
    password: 'demo123'
  },
  {
    id: 'usr-analyst',
    name: 'Camila Vega',
    email: 'analyst@finanzas.demo',
    role: 'analyst',
    password: 'demo123'
  },
  {
    id: 'usr-viewer',
    name: 'Luis Acosta',
    email: 'viewer@finanzas.demo',
    role: 'viewer',
    password: 'demo123'
  }
];

export function getDemoUsers() {
  return DEMO_USERS.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }));
}

export function login(email: string, password: string): { ok: boolean; message: string } {
  if (typeof window === 'undefined') {
    return { ok: false, message: 'No disponible en servidor.' };
  }

  const user = DEMO_USERS.find((item) => item.email === email && item.password === password);

  if (!user) {
    return { ok: false, message: 'Credenciales invalidas.' };
  }

  const safeUser: AuthUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };

  window.localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
  return { ok: true, message: 'Login correcto.' };
}

export function logout(): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.localStorage.getItem(AUTH_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getCurrentUser());
}

export { AUTH_KEY };
