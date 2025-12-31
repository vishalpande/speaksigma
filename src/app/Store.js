import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import feedbackReducer from '../features/feedback/feedbackSlice';
import speechReducer from '../features/speech/speechSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    feedback: feedbackReducer,
    speech: speechReducer,
  },
});

export default store;