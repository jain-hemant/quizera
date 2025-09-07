import axios from 'axios';

const API_URL = 'http://localhost:3000/api/progresses/';

const createProgress = async (progressData) => {
  const response = await axios.post(API_URL, progressData);
  return response.data;
};

const getProgresses = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getProgressById = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

const updateProgress = async (id, progressData) => {
  const response = await axios.put(API_URL + id, progressData);
  return response.data;
};

const deleteProgress = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};

const progressService = {
  createProgress,
  getProgresses,
  getProgressById,
  updateProgress,
  deleteProgress,
};

export default progressService;