import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import "../index.css";
import { useNavigate } from "react-router-dom";

const SessionTable = () => {
    const { list } = useSelector((state) => state.sessions);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true); // loading state

    const handleGoLive = (session) => {
        navigate("/go-live", { state: { session } });
    };



    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 200);
        return () => clearTimeout(timer);
    }, [list]);




    return (

        <>



            <div className="session-table">
                <div className="page-width">




                    <div className="content-box">
                        
                        <table>
                            <thead>
                                <tr>
                                    <th>Session</th>
                                    <th>Event Name</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {isLoading ? (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: "center", padding: "20px" }}>
                                            Loading sessions...
                                        </td>
                                    </tr>
                                ) : list.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: "center", padding: "20px" }}>
                                            No sessions available
                                        </td>
                                    </tr>
                                ) : (
                                    list.map((session, index) => (
                                        <tr key={index}>
                                            <td>
                                                <div className="box">
                                                    <div className="icon">
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 14 14"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M7.5 13.5V6H13.5V13.5H7.5ZM0 7.5V0H6V7.5H0ZM4.5 6V1.5H1.5V6H4.5ZM0 13.5V9H6V13.5H0ZM1.5 12H4.5V10.5H1.5V12ZM9 12H12V7.5H9V12ZM7.5 0H13.5V4.5H7.5V0ZM9 1.5V3H12V1.5H9Z"
                                                                fill="#525866"
                                                            />
                                                        </svg>
                                                    </div>

                                                    <h4>{session.session}</h4>
                                                    <p>
                                                        {session.date} | {session.time}
                                                    </p>
                                                </div>
                                            </td>

                                            <td>
                                                <p className="event-name">{session.eventName}</p>
                                            </td>

                                            <td>
                                                {session.status === "Pending" && (
                                                    <div className="status" style={{ background: "#FEF3EB" }}>
                                                        <svg
                                                            width="12"
                                                            height="12"
                                                            viewBox="0 0 12 12"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M6 12C2.6862 12 0 9.3138 0 6C0 2.6862 2.6862 0 6 0C9.3138 0 12 2.6862 12 6C12 9.3138 9.3138 12 6 12ZM6.6 6V3H5.4V7.2H9V6H6.6Z"
                                                                fill="#F27B2C"
                                                            />
                                                        </svg>
                                                        <p style={{ color: "#F17B2C" }}>{session.status}</p>
                                                    </div>
                                                )}
                                                {session.status === "Processed" && (
                                                    <div className="status" style={{ background: "#EFFAF6" }}>
                                                        <svg
                                                            width="12"
                                                            height="12"
                                                            viewBox="0 0 12 12"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M6 12C2.6862 12 0 9.3138 0 6C0 2.6862 2.6862 0 6 0C9.3138 0 12 2.6862 12 6C12 9.3138 9.3138 12 6 12ZM5.4018 8.4L9.6438 4.1574L8.7954 3.309L5.4018 6.7032L3.7044 5.0058L2.856 5.8542L5.4018 8.4Z"
                                                                fill="#38C793"
                                                            />
                                                        </svg>
                                                        <p style={{ color: "#38C793" }}>{session.status}</p>
                                                    </div>
                                                )}
                                            </td>

                                            <td>
                                                {session.status === "Pending" ? (
                                                    <button
                                                        onClick={() => handleGoLive(session)}
                                                        style={{
                                                            background: "#375DFB",
                                                            border: "1px solid #375DFB",
                                                            color: "#fff",
                                                        }}
                                                    >
                                                        Start Recording
                                                    </button>
                                                ) : (
                                                    <button
                                                        style={{
                                                            background: "#EBF1FF",
                                                            border: "1px solid #C2D6FF",
                                                            color: "#375DFB",
                                                        }}
                                                    >
                                                        View
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </>


    );
};

export default SessionTable;
