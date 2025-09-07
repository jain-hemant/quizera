import axios from 'axios';

const API_URL = 'http://localhost:3000/api/users/'; // Assuming a user API endpoint

const getUsers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const userService = {
  getUsers,
};

export default userService;