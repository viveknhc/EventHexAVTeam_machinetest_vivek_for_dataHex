import { createSlice } from "@reduxjs/toolkit";

const storedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
  list: storedUser?.sessions || [],
};

const sessionSlice = createSlice({
  name: "sessions",
  initialState,
  reducers: {
    setSessions: (state, action) => {
      state.list = action.payload; 
    },
  },
});

export const { setSessions } = sessionSlice.actions; 
export default sessionSlice.reducer;
