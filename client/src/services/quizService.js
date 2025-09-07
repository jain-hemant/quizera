import axios from 'axios';

const API_URL = 'http://localhost:3000/api/quizzes/';

const createQuiz = async (quizData) => {
  const response = await axios.post(API_URL, quizData);
  return response.data;
};

const getQuizzes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getQuizById = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

const updateQuiz = async (id, quizData) => {
  const response = await axios.put(API_URL + id, quizData);
  return response.data;
};

const deleteQuiz = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};

const quizService = {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
};

export default quizService;