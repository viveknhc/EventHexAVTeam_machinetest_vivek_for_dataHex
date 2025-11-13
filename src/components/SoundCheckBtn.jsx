import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startSoundCheck, stopSoundCheck } from "../redux/slices/soundCheckSlice";

export const SoundCheckBtn = React.memo(({ disabled }) => {

    console.log(disabled)

    const dispatch = useDispatch();
    const isRecording = useSelector((state) => state.soundCheck.isRecording);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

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
                dispatch(stopSoundCheck(audioBlob));
            };

            mediaRecorder.start();
            dispatch(startSoundCheck());
        } catch (err) {
            console.error("Microphone access denied", err);
        }
    };

    const handleStop = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
        }
    };


    return (
        <>
            <button disabled={disabled} onClick={isRecording ? handleStop : handleStart} className='sound-check-btn'
                style={{
                    cursor: disabled ? "not-allowed" : "pointer",
                    opacity: disabled ? 0.6 : 1,
                    background: disabled ? "#9f9f9f" : "#375DFB",

                    color: disabled ? "#fff" : "",

                    border: disabled ? "#9f9f9f" : "1px solid #375DFB",

                    display: "flex", alignItems: "center", justifyContent: "center"
                }}

            >


                {!isRecording ?

                    <>

                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">

                            <path d="M4.75 6.25H6.25V13.75H4.75V6.25ZM1.75 8.5H3.25V11.5H1.75V8.5ZM7.75 2.5H9.25V16H7.75V2.5ZM10.75 4H12.25V17.5H10.75V4ZM13.75 6.25H15.25V13.75H13.75V6.25ZM16.75 8.5H18.25V11.5H16.75V8.5Z" fill="white" />
                        </svg>



                        <p>
                            Sound Check
                        </p>
                    </>


                    :


                    <>

                        <div class="sound-check-btn-anime">
                            <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.75 6.25H6.25V13.75H4.75V6.25Z" class="bar bar1" />
                                <path d="M1.75 8.5H3.25V11.5H1.75V8.5Z" class="bar bar2" />
                                <path d="M7.75 2.5H9.25V16H7.75V2.5Z" class="bar bar3" />
                                <path d="M10.75 4H12.25V17.5H10.75V4Z" class="bar bar4" />
                                <path d="M13.75 6.25H15.25V13.75H13.75V6.25Z" class="bar bar5" />
                                <path d="M16.75 8.5H18.25V11.5H16.75V8.5Z" class="bar bar6" />
                            </svg>
                        </div>





                        <p>
                            Stop
                        </p>
                    </>


                }


            </button>
        </>
    )
});
