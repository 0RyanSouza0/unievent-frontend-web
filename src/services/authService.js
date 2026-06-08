import { request } from './apiClient.js';

export async function loginAdmin(email, password) {
  const response = await request('/Auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  return {
    user: response.usuario || response.data?.usuario,
    token: response.token || response.data?.token,
  };
}

export async function loginStudent(email, password) {
  const response = await request('/Auth/login-aluno', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  return {
    user: response.usuario || response.data?.usuario,
    token: response.token || response.data?.token,
  };
}

export function logout() {
  // Limpar dados locais
  localStorage.removeItem('authToken');
  localStorage.removeItem('authUser');
}

export function getStoredToken() {
  return localStorage.getItem('authToken');
}

export function getStoredUser() {
  const user = localStorage.getItem('authUser');
  return user ? JSON.parse(user) : null;
}
