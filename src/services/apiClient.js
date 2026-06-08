const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export async function request(path, options = {}) {
  const token = localStorage.getItem('authToken');
  
  const headers = {
    ...options.headers,
  };

  // Adicionar Authorization header se houver token
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Adicionar Content-Type apenas se não for FormData
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  // Tratar resposta
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.mensagem || errorData.message || `Erro na API: ${response.status}`;
    
    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = errorData;
    throw error;
  }

  // Tentar parsear JSON
  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
