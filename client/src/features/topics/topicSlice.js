import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import topicService from '../../services/topicService';

const initialState = {
  topics: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

// Create topic
export const createTopic = createAsyncThunk(
  'topics/create',
  async (topicData, thunkAPI) => {
    try {
      return await topicService.createTopic(topicData);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get topics
export const getTopics = createAsyncThunk('topics/getAll', async (_, thunkAPI) => {
  try {
    return await topicService.getTopics();
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Update topic
export const updateTopic = createAsyncThunk(
  'topics/update',
  async ({ id, topicData }, thunkAPI) => {
    try {
      return await topicService.updateTopic(id, topicData);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete topic
export const deleteTopic = createAsyncThunk('topics/delete', async (id, thunkAPI) => {
  try {
    await topicService.deleteTopic(id);
    return id;
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const topicSlice = createSlice({
  name: 'topic',
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTopic.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createTopic.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.topics.push(action.payload.data);
      })
      .addCase(createTopic.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getTopics.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTopics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.topics = action.payload.data;
      })
      .addCase(getTopics.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateTopic.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateTopic.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.topics = state.topics.map((topic) =>
          topic._id === action.payload.data._id ? action.payload.data : topic
        );
      })
      .addCase(updateTopic.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteTopic.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteTopic.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.topics = state.topics.filter(
          (topic) => topic._id !== action.payload
        );
      })
      .addCase(deleteTopic.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = topicSlice.actions;
export default topicSlice.reducer;