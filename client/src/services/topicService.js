import axios from 'axios';

const API_URL = 'http://localhost:3000/api/topics/';

const createTopic = async (topicData) => {
  const response = await axios.post(API_URL, topicData);
  return response.data;
};

const getTopics = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getTopicById = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

const updateTopic = async (id, topicData) => {
  const response = await axios.put(API_URL + id, topicData);
  return response.data;
};

const deleteTopic = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};

const topicService = {
  createTopic,
  getTopics,
  getTopicById,
  updateTopic,
  deleteTopic,
};

export default topicService;