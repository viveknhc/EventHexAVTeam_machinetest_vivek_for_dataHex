import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isRecording: false,
    recordedData: null, 
};

const liveSlice = createSlice({
    name: "live",
    initialState,
    reducers: {
        startRecording: (state) => {
            state.isRecording = true;
            state.recordedData = null;
        },
        stopRecording: (state, action) => {
            state.isRecording = false;
            state.recordedData = action.payload || null;
        },
        clearRecording: (state) => {
            state.isRecording = false;
            state.recordedData = null;
        },
    },
});

export const { startRecording, stopRecording, clearRecording } = liveSlice.actions;

export default liveSlice.reducer;
