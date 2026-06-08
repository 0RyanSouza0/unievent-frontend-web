import { request } from './apiClient.js';

export async function listStudents() {
  try {
    const response = await request('/Aluno', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar alunos:', error);
    throw error;
  }
}

export async function getStudentById(id) {
  try {
    const response = await request(`/Aluno/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar aluno ${id}:`, error);
    throw error;
  }
}

export async function saveStudent(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PATCH' : 'POST';
    const endpoint = isUpdate ? `/Aluno/${payload.id}` : '/Aluno';

    const response = await request(endpoint, {
      method,
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
      headers: payload instanceof FormData ? {} : { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar aluno:', error);
    throw error;
  }
}

export async function deleteStudent(id) {
  try {
    await request(`/Aluno/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar aluno ${id}:`, error);
    throw error;
  }
}
