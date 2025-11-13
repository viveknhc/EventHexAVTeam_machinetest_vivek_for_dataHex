import { createSlice } from "@reduxjs/toolkit";
import users from "../../data/dummyData.json";
import { setSessions } from "./sessionSlice";

const storedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
  user: storedUser || null,
  isAuthenticated: !!storedUser,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const code = action.payload;
      const foundUser = users.find((u) => u.avCode === code);

      if (foundUser) {
        state.user = foundUser;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("user", JSON.stringify(foundUser));
      } else {
        state.error = "Incorrect AV Code"; 
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("user");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;

export const loginWithSessions = (code) => (dispatch) => {
  const foundUser = users.find((u) => u.avCode === code);

  if (foundUser) {
    dispatch(login(code));
    dispatch(setSessions(foundUser.sessions));
  } else {
    dispatch(login(code)); 
  }
};

export default authSlice.reducer;
