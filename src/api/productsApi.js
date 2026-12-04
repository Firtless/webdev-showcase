import axios from 'axios';

const API_URL = 'http://localhost:5001/api/products';

export const getProducts = async (filters = {}) => {
  const params = {};

  if (filters.category) {
    params.category = filters.category;
  }

  if (filters.light) {
    params.light = filters.light;
  }

  if (filters.sortBy) {
    params.sortBy = filters.sortBy;
  }

  const response = await axios.get(API_URL, { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};