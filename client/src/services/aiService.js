import axios from 'axios';

const API_URL = 'http://localhost:3000/api/ai/';

const getRecommendations = async (userId, progressData) => {
  const response = await axios.post(API_URL + 'recommendations', {
    user_id: userId,
    progress_data: progressData,
  });
  return response.data;
};

const aiService = {
  getRecommendations,
};

export default aiService;