import { createSlice } from '@reduxjs/toolkit';

const initialState = { text: '', results: null };

const speechSlice = createSlice({
  name: 'speech',
  initialState,
  reducers: {
    setText: (state, action) => { state.text = action.payload; },
    setResults: (state, action) => { state.results = action.payload; },
  },
});

export const { setText, setResults } = speechSlice.actions;
export default speechSlice.reducer;