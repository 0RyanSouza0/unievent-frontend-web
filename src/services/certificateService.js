import { request } from './apiClient.js';

export async function listCertificates() {
  try {
    const response = await request('/Certificado', {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error('Erro ao listar certificados:', error);
    throw error;
  }
}

export async function getCertificateById(id) {
  try {
    const response = await request(`/Certificado/${id}`, {
      method: 'GET',
    });
    return response.data || response;
  } catch (error) {
    console.error(`Erro ao carregar certificado ${id}:`, error);
    throw error;
  }
}

export async function saveCertificate(payload) {
  try {
    const isUpdate = payload.id;
    const method = isUpdate ? 'PATCH' : 'POST';
    const endpoint = isUpdate ? `/Certificado/${payload.id}` : '/Certificado';

    const response = await request(endpoint, {
      method,
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });

    return response.data || response;
  } catch (error) {
    console.error('Erro ao salvar certificado:', error);
    throw error;
  }
}

export async function deleteCertificate(id) {
  try {
    await request(`/Certificado/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error(`Erro ao deletar certificado ${id}:`, error);
    throw error;
  }
}
