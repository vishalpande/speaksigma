// src/store.js
import { configureStore } from '@reduxjs/toolkit';

// You can add real reducers later (e.g., auth, user, progress)
// For now, an empty reducer is fine to make it compile
const store = configureStore({
  reducer: {},
  // Optional: middleware, devTools, etc. (defaults are good)
});

export default store;