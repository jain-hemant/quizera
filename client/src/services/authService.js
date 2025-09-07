import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth';

const register = async (name, email, password) => {
  try {
    const response = await axios.post(API_URL + '/register', {
      name,
      email,
      password,
    }, { withCredentials: true });
    console.log('Register success response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Register error:', error.response ? error.response.data : error.message);
    throw error;
  }
};

const login = async (email, password) => {

  try {
    const response = await axios.post(
      `${API_URL}/login`, // ✅ safer
      { email, password },
      { withCredentials: true }
    );

    console.log("Login success response:", response.data);


    // Adjust depending on backend response
    const userData = response.data.data || response.data.user || null;

    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      console.log("User data stored in localStorage:", userData);
    }

    console.log("Login success response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Login error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

const logout = async () => {
  try {
    localStorage.removeItem('user');
    const response = await axios.get(API_URL + '/logout', { withCredentials: true });
    console.log('Logout success response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Logout error:', error.response ? error.response.data : error.message);
    throw error;
  }
};

const authService = {
  register,
  login,
  logout,
};

export default authService;