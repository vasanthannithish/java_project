import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const memeApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const memeService = {
  // Get all memes
  getMemes: async () => {
    try {
      const response = await memeApi.get('/memes');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch memes');
    }
  },

  // Get meme by ID
  getMemeById: async (id) => {
    try {
      const response = await memeApi.get(`/memes/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch meme');
    }
  },

  // Create new meme
  createMeme: async (memeData) => {
    try {
      const response = await memeApi.post('/memes', memeData);
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(JSON.stringify(error.response.data));
      }
      throw new Error('Failed to create meme');
    }
  },

  // Update meme
  updateMeme: async (id, updateData) => {
    try {
      const response = await memeApi.patch(`/memes/${id}`, updateData);
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw new Error(JSON.stringify(error.response.data));
      }
      throw new Error('Failed to update meme');
    }
  },

  // Search memes by name
  searchByName: async (query) => {
    try {
      const response = await memeApi.get(`/memes/search/name?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search memes');
    }
  },

  // Search memes by caption
  searchByCaption: async (query) => {
    try {
      const response = await memeApi.get(`/memes/search/caption?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search memes');
    }
  },
};

export default memeService; 