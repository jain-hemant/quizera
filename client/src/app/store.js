import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import topicReducer from '../features/topics/topicSlice';
import quizReducer from '../features/quizzes/quizSlice';
import progressReducer from '../features/progress/progressSlice';
import recommendationReducer from '../features/recommendations/recommendationSlice';
import userReducer from '../features/users/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    topics: topicReducer,
    quizzes: quizReducer,
    progresses: progressReducer,
    recommendations: recommendationReducer,
    users: userReducer,
  },
});