import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import progressService from '../../services/progressService';

const initialState = {
  progresses: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

// Create progress
export const createProgress = createAsyncThunk(
  'progresses/create',
  async (progressData, thunkAPI) => {
    try {
      return await progressService.createProgress(progressData);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get progresses
export const getProgresses = createAsyncThunk('progresses/getAll', async (_, thunkAPI) => {
  try {
    return await progressService.getProgresses();
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Update progress
export const updateProgress = createAsyncThunk(
  'progresses/update',
  async ({ id, progressData }, thunkAPI) => {
    try {
      return await progressService.updateProgress(id, progressData);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete progress
export const deleteProgress = createAsyncThunk('progresses/delete', async (id, thunkAPI) => {
  try {
    await progressService.deleteProgress(id);
    return id;
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.progresses.push(action.payload.data);
      })
      .addCase(createProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getProgresses.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProgresses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.progresses = action.payload.data;
      })
      .addCase(getProgresses.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.progresses = state.progresses.map((progress) =>
          progress._id === action.payload.data._id ? action.payload.data : progress
        );
      })
      .addCase(updateProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.progresses = state.progresses.filter(
          (progress) => progress._id !== action.payload
        );
      })
      .addCase(deleteProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = progressSlice.actions;
export default progressSlice.reducer;