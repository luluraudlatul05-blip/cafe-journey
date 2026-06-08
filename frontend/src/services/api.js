const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchAPI(endpoint, options = {}) {
  const token = localStorage.getItem('adminToken');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.');
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: `Request gagal (${response.status})`,
    }));
    throw new Error(error.error || 'Terjadi kesalahan');
  }

  return response.json();
}

export const api = {
  getStats: () => fetchAPI('/stats'),
  getCafes: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
    ).toString();
    return fetchAPI(`/cafes${query ? `?${query}` : ''}`);
  },
  getCafe: (id) => fetchAPI(`/cafes/${id}`),
  createCafe: (data) => fetchAPI('/cafes', { method: 'POST', body: JSON.stringify(data) }),
  updateCafe: (id, data) => fetchAPI(`/cafes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCafe: (id) => fetchAPI(`/cafes/${id}`, { method: 'DELETE' }),

  getDesserts: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
    ).toString();
    return fetchAPI(`/desserts${query ? `?${query}` : ''}`);
  },
  createDessert: (data) => fetchAPI('/desserts', { method: 'POST', body: JSON.stringify(data) }),
  updateDessert: (id, data) => fetchAPI(`/desserts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteDessert: (id) => fetchAPI(`/desserts/${id}`, { method: 'DELETE' }),

  getReviews: () => fetchAPI('/reviews'),
  createReview: (data) => fetchAPI('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  updateReview: (id, data) => fetchAPI(`/reviews/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteReview: (id) => fetchAPI(`/reviews/${id}`, { method: 'DELETE' }),

  getMenus: () => fetchAPI('/menus'),
  createMenu: (data) => fetchAPI('/menus', { method: 'POST', body: JSON.stringify(data) }),
  updateMenu: (id, data) => fetchAPI(`/menus/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteMenu: (id) => fetchAPI(`/menus/${id}`, { method: 'DELETE' }),

  getAIRecommendation: (data) =>
    fetchAPI('/ai/recommend', { method: 'POST', body: JSON.stringify(data) }),

  login: (password) =>
    fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify({ password }) }),
};
