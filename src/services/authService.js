import { request } from './apiClient.js';

const ADMIN_ROLE = 'UsuarioSecretaria';

export async function loginAdmin(email, password) {
  const response = await request('/Auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  const user = response.usuario || response.data?.usuario;
  const token = response.token || response.data?.token;

  // Validar que é um UsuarioSecretaria
  if (user && user.tipoUsuario !== ADMIN_ROLE) {
    throw new Error('Apenas administradores (UsuarioSecretaria) podem acessar este sistema');
  }

  return {
    user,
    token,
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

export function isUserAdmin(user) {
  return user && user.tipoUsuario === ADMIN_ROLE;
}
