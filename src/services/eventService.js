import { request } from './apiClient.js';

export async function listEvents() {
  try {
    const response = await request('/Evento', {
      method: 'GET',
    });
    // Adaptar resposta da API se necessário
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar eventos:', error);
    throw error;
  }
}

export async function getEventById(id) {
  try {
    const response = await request(`/Evento/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar evento ${id}:`, error);
    throw error;
  }
}

export async function saveEvent(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PATCH' : 'POST';
    const endpoint = isUpdate ? `/Evento/${payload.id}` : '/Evento';

    const response = await request(endpoint, {
      method,
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
      headers: payload instanceof FormData ? {} : { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar evento:', error);
    throw error;
  }
}

export async function deleteEvent(id) {
  try {
    await request(`/Evento/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar evento ${id}:`, error);
    throw error;
  }
}

export async function getEventCategories() {
  try {
    const response = await request('/Evento/categorias', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao carregar categorias:', error);
    throw error;
  }
}
