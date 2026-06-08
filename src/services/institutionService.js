import { request } from './apiClient.js';

export async function listInstitutions() {
  try {
    const response = await request('/Instituicao', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar instituições:', error);
    throw error;
  }
}

export async function getInstitutionById(id) {
  try {
    const response = await request(`/Instituicao/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar instituição ${id}:`, error);
    throw error;
  }
}

export async function saveInstitution(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PATCH' : 'POST';
    const endpoint = isUpdate ? `/Instituicao/${payload.id}` : '/Instituicao';

    const response = await request(endpoint, {
      method,
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
      headers: payload instanceof FormData ? {} : { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar instituição:', error);
    throw error;
  }
}

export async function deleteInstitution(id) {
  try {
    await request(`/Instituicao/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar instituição ${id}:`, error);
    throw error;
  }
}
