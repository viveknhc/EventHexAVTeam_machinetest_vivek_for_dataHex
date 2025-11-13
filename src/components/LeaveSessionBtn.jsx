import React from 'react'
import { useNavigate } from "react-router-dom";


export const LeaveSessionBtn = React.memo(({ disabled }) => {

    const navigate = useNavigate();

    const handleLeaveSection = (session) => {
        navigate("/sessions");
        console.log("leave clicked")
    };


    return (
        <>
            <button
                disabled={disabled}

                style={{
                    cursor: disabled ? "not-allowed" : "pointer",
                    opacity: disabled ? 0.6 : 1,
                    background: disabled ? "#9f9f9f" : "#EBF1FF",
                    color: disabled ? "#fff" : "",
                    border: disabled ? "#9f9f9f" : "1px solid #C2D6FF",



                    display: "flex", alignItems: "center", justifyContent: "center"
                }}
                onClick={handleLeaveSection} className='leave-btn' >
                {
                    disabled ?
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.0001 8.93949L13.7126 5.22699L14.7731 6.28749L11.0606 9.99999L14.7731 13.7125L13.7126 14.773L10.0001 11.0605L6.28755 14.773L5.22705 13.7125L8.93955 9.99999L5.22705 6.28749L6.28755 5.22699L10.0001 8.93949Z" fill="#ffffffff" />
                        </svg>
                        :

                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.0001 8.93949L13.7126 5.22699L14.7731 6.28749L11.0606 9.99999L14.7731 13.7125L13.7126 14.773L10.0001 11.0605L6.28755 14.773L5.22705 13.7125L8.93955 9.99999L5.22705 6.28749L6.28755 5.22699L10.0001 8.93949Z" fill="#375DFB" />
                        </svg>

                }

                <p>
                    {
                        disabled ?
                            "Can't Leave" :
                            "Leave Section"
                    }

                </p>
            </button>
        </>
    );
});