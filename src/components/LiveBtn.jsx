import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startRecording, stopRecording } from "../redux/slices/liveSlice";



function LiveBtn({ disabled }) {

    const dispatch = useDispatch();
    const isRecording = useSelector((state) => state.live.isRecording);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    console.log(disabled)

    const handleStart = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) audioChunksRef.current.push(event.data);
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                dispatch(stopRecording(audioBlob));
            };

            mediaRecorder.start();
            dispatch(startRecording());
        } catch (err) {
            console.error("Microphone access denied", err);
        }
    };

    const handleStop = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    return (
        <button disabled={disabled} onClick={isRecording ? handleStop : handleStart} className="live-btn"

            style={{
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.6 : 1,
                background: disabled ? "#9f9f9f" : "#DF1C41",
                color: disabled ? "#fff" : "",
                border:disabled?"#9f9f9f":"1px solid #DF1C41",
                display: "flex", alignItems: "center", justifyContent: "center"
            }}>

            {isRecording ?
                <>

                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.5 15C3.35775 15 0 11.6422 0 7.5C0 3.35775 3.35775 0 7.5 0C11.6422 0 15 3.35775 15 7.5C15 11.6422 11.6422 15 7.5 15ZM7.5 13.5C9.0913 13.5 10.6174 12.8679 11.7426 11.7426C12.8679 10.6174 13.5 9.0913 13.5 7.5C13.5 5.9087 12.8679 4.38258 11.7426 3.25736C10.6174 2.13214 9.0913 1.5 7.5 1.5C5.9087 1.5 4.38258 2.13214 3.25736 3.25736C2.13214 4.38258 1.5 5.9087 1.5 7.5C1.5 9.0913 2.13214 10.6174 3.25736 11.7426C4.38258 12.8679 5.9087 13.5 7.5 13.5V13.5ZM7.5 9.75C6.90326 9.75 6.33097 9.51295 5.90901 9.09099C5.48705 8.66903 5.25 8.09674 5.25 7.5C5.25 6.90326 5.48705 6.33097 5.90901 5.90901C6.33097 5.48705 6.90326 5.25 7.5 5.25C8.09674 5.25 8.66903 5.48705 9.09099 5.90901C9.51295 6.33097 9.75 6.90326 9.75 7.5C9.75 8.09674 9.51295 8.66903 9.09099 9.09099C8.66903 9.51295 8.09674 9.75 7.5 9.75Z" fill="white" />
                    </svg>

                    <p>pause</p>
                </>

                : <>

                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.532 10.312L7.58275 15.6115C7.52628 15.6491 7.46067 15.6706 7.39292 15.6739C7.32516 15.6771 7.2578 15.6619 7.198 15.6299C7.1382 15.5979 7.0882 15.5502 7.05334 15.4921C7.01847 15.4339 7.00004 15.3673 7 15.2995V4.70049C7.00004 4.63266 7.01847 4.56611 7.05334 4.50792C7.0882 4.44974 7.1382 4.4021 7.198 4.37008C7.2578 4.33807 7.32516 4.32287 7.39292 4.32611C7.46067 4.32935 7.52628 4.35091 7.58275 4.38849L15.532 9.68799C15.5834 9.72224 15.6255 9.76863 15.6546 9.82306C15.6837 9.87749 15.699 9.93826 15.699 9.99999C15.699 10.0617 15.6837 10.1225 15.6546 10.1769C15.6255 10.2313 15.5834 10.2777 15.532 10.312V10.312Z" fill="white" />
                    </svg>

                    <p>
                        Go Live
                    </p>
                </>}
        </button>



    );
}


export default React.memo(LiveBtn);