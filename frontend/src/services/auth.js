import { api, clearToken, getToken, setToken } from './api';

export async function loginAdmin(email, password) {
  const data = await api.login(email, password);
  setToken(data.access_token);
  return data.user;
}

export async function logoutAdmin() {
  try {
    if (getToken()) {
      await api.logout();
    }
  } catch {
    // Ignore logout API errors when clearing local session
  } finally {
    clearToken();
  }
}

export async function fetchCurrentAdmin() {
  const token = getToken();
  if (!token) return null;
  try {
    return await api.getMe();
  } catch {
    clearToken();
    return null;
  }
}
