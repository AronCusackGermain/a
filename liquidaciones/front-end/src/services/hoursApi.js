import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'
});

export const fetchHours = async () => {
  const response = await api.get('/hours');
  return response.data;
};

export const createHour = async (hourRecord) => {
  const response = await api.post('/hours', hourRecord);
  return response.data;
};

export const updateHour = async (id, hourRecord) => {
  const response = await api.put(`/hours/${id}`, hourRecord);
  return response.data;
};

export const deleteHour = async (id) => {
  await api.delete(`/hours/${id}`);
};
