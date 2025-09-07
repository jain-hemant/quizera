import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import aiService from '../../services/aiService';

const initialState = {
  recommendations: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

// Get recommendations
export const getRecommendations = createAsyncThunk(
  'recommendations/get',
  async ({ userId, progressData }, thunkAPI) => {
    try {
      return await aiService.getRecommendations(userId, progressData);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.detail) || // FastAPI error detail
        (error.response && error.response.data && error.response.data.message) || // Express error message
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const recommendationSlice = createSlice({
  name: 'recommendation',
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getRecommendations.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRecommendations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.recommendations = action.payload;
      })
      .addCase(getRecommendations.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.recommendations = [];
      });
  },
});

export const { reset } = recommendationSlice.actions;
export default recommendationSlice.reducer;