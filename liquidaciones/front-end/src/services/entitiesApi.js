import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'
});

export const listEntities = async (entity) => {
  const response = await api.get(`/${entity}`);
  return response.data;
};

export const createEntity = async (entity, payload) => {
  const response = await api.post(`/${entity}`, payload);
  return response.data;
};

export const updateEntity = async (entity, id, payload) => {
  const response = await api.put(`/${entity}/${id}`, payload);
  return response.data;
};

export const deleteEntity = async (entity, id) => {
  await api.delete(`/${entity}/${id}`);
};
