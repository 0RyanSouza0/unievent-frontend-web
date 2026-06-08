import { request } from './apiClient.js';

export async function listUsersSecretary() {
  try {
    const response = await request('/UsuarioSecretaria', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar usuários da secretaria:', error);
    throw error;
  }
}

export async function getUserSecretaryById(id) {
  try {
    const response = await request(`/UsuarioSecretaria/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar usuário ${id}:`, error);
    throw error;
  }
}

export async function saveUserSecretary(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PUT' : 'POST';
    const endpoint = isUpdate ? `/UsuarioSecretaria/${payload.id}` : '/UsuarioSecretaria';

    const response = await request(endpoint, {
      method,
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar usuário da secretaria:', error);
    throw error;
  }
}

export async function deleteUserSecretary(id) {
  try {
    await request(`/UsuarioSecretaria/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar usuário ${id}:`, error);
    throw error;
  }
}
