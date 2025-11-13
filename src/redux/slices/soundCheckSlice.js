
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isRecording: false,
  recordedData: null,
};

const soundCheckSlice = createSlice({
  name: "soundCheck",
  initialState,
  reducers: {
    startSoundCheck: (state) => {
      state.isRecording = true;
      state.recordedData = null;
    },
    stopSoundCheck: (state, action) => {
      state.isRecording = false;
      state.recordedData = action.payload || null;
    },
    clearSoundCheck: (state) => {
      state.isRecording = false;
      state.recordedData = null;
    },
  },
});

export const { startSoundCheck, stopSoundCheck, clearSoundCheck } = soundCheckSlice.actions;
export default soundCheckSlice.reducer;
