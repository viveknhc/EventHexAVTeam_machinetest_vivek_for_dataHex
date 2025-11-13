// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import sessionReducer from "./slices/sessionSlice";
import liveReducer from "./slices/liveSlice"
import soundCheckReducer from "./slices/soundCheckSlice"

const store = configureStore({
  reducer: {
    auth: authReducer,
    sessions: sessionReducer,
    live: liveReducer,
    soundCheck: soundCheckReducer,
  },
});

export default store;
