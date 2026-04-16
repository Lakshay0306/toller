import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
});

export const boards = {
  getAll: () => api.get('/boards'),
  getById: (id) => api.get(`/boards/${id}`),
  create: (data) => api.post('/boards', data),
  update: (id, data) => api.put(`/boards/${id}`, data),
  delete: (id) => api.delete(`/boards/${id}`),
};

export const lists = {
  getByBoard: (boardId) => api.get(`/boards/${boardId}/lists`),
  create: (data) => api.post('/lists', data),
  update: (id, data) => api.put(`/lists/${id}`, data),
  delete: (id) => api.delete(`/lists/${id}`),
  reorder: (lists) => api.patch('/lists/reorder', { lists }),
};

export const cards = {
  getByList: (listId) => api.get(`/lists/${listId}/cards`),
  create: (data) => api.post('/cards', data),
  update: (id, data) => api.put(`/cards/${id}`, data),
  delete: (id) => api.delete(`/cards/${id}`),
  reorder: (cards) => api.patch('/cards/reorder', { cards }),
  move: (data) => api.patch('/cards/move', data),
};

export default api;
