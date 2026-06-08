import { request } from './apiClient.js';

export async function listResponsiblePeople() {
  try {
    const response = await request('/ResponsavelEvento', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar responsáveis:', error);
    throw error;
  }
}

export async function getResponsibleById(id) {
  try {
    const response = await request(`/ResponsavelEvento/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar responsável ${id}:`, error);
    throw error;
  }
}

export async function saveResponsible(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PUT' : 'POST';
    const endpoint = isUpdate ? `/ResponsavelEvento/${payload.id}` : '/ResponsavelEvento';

    const response = await request(endpoint, {
      method,
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
      headers: payload instanceof FormData ? {} : { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar responsável:', error);
    throw error;
  }
}

export async function deleteResponsible(id) {
  try {
    await request(`/ResponsavelEvento/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar responsável ${id}:`, error);
    throw error;
  }
}
