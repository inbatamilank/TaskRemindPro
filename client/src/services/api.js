import axios from 'axios';

const API_BASE_URL = '/api/tasks';

export const taskService = {
  getAllTasks: async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  },

  getTaskById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  getTasksByStatus: async (status) => {
    const response = await axios.get(`${API_BASE_URL}/status/${status}`);
    return response.data;
  },

  createTask: async (task) => {
    const response = await axios.post(API_BASE_URL, task);
    return response.data;
  },

  updateTask: async (id, task) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, task);
    return response.data;
  },

  deleteTask: async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
  }
};
