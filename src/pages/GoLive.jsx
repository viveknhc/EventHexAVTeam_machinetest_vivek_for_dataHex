import { useState } from "react";
import { useLocation } from "react-router-dom";
import RecordBox from "../components/RecordBox";

const GoLive = () => {
    const location = useLocation();
    const session = location.state?.session;


    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState({
        label: "English",
        icon: (
            <svg
                width="16"
                height="15"
                viewBox="0 0 16 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12.375 6L15.675 14.25H14.0588L13.158 12H10.0905L9.19125 14.25H7.57575L10.875 6H12.375ZM6 0V1.5H10.5V3H9.024C8.44547 4.74156 7.52211 6.34876 6.309 7.72575C6.84998 8.20846 7.43676 8.63724 8.061 9.006L7.49775 10.4145C6.69189 9.95744 5.9382 9.41399 5.25 8.79375C3.91019 10.0063 2.32353 10.9141 0.59925 11.4548L0.19725 10.008C1.67463 9.53693 3.03602 8.7595 4.1925 7.7265C3.33652 6.75745 2.62355 5.67095 2.07525 4.5H3.75525C4.17326 5.27164 4.6745 5.9952 5.25 6.65775C6.18758 5.57708 6.92648 4.33898 7.4325 3.00075L0 3V1.5H4.5V0H6ZM11.625 8.16375L10.6898 10.5H12.5588L11.625 8.16375Z"
                    fill="#525866"
                />
            </svg>
        ),
    });

    const language_options = [
        {
            label: "English",
            icon: (
                <svg
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12.375 6L15.675 14.25H14.0588L13.158 12H10.0905L9.19125 14.25H7.57575L10.875 6H12.375ZM6 0V1.5H10.5V3H9.024C8.44547 4.74156 7.52211 6.34876 6.309 7.72575C6.84998 8.20846 7.43676 8.63724 8.061 9.006L7.49775 10.4145C6.69189 9.95744 5.9382 9.41399 5.25 8.79375C3.91019 10.0063 2.32353 10.9141 0.59925 11.4548L0.19725 10.008C1.67463 9.53693 3.03602 8.7595 4.1925 7.7265C3.33652 6.75745 2.62355 5.67095 2.07525 4.5H3.75525C4.17326 5.27164 4.6745 5.9952 5.25 6.65775C6.18758 5.57708 6.92648 4.33898 7.4325 3.00075L0 3V1.5H4.5V0H6ZM11.625 8.16375L10.6898 10.5H12.5588L11.625 8.16375Z"
                        fill="#525866"
                    />
                </svg>
            ),
        },
        {
            label: "French",
            icon: (
                <svg
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="8" cy="7.5" r="6.5" stroke="#525866" strokeWidth="1.5" />
                </svg>
            ),
        },
        {
            label: "German",
            icon: (
                <svg
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect x="2" y="3" width="12" height="9" stroke="#525866" />
                </svg>
            ),
        },
    ];

    const handleSelect = (opt) => {
        setSelected(opt);
        setOpen(false);
    };



    return (
        <div className="go-live">
            <div className="page-width-sm">

                <div className="heading-box">

                    <div className="left">

                        {session ? (
                            <>
                                <h2>
                                    {session.session}
                                </h2>
                                <p>
                                    {session.date} | {session.time}
                                </p>
                            </>
                        ) : (
                            <p>No session data found.</p>
                        )}

                    </div>

                    <div className="right">


                        <div className="language-dropdown-menu">
                            <button className="dropdown-toggle" onClick={() => setOpen(!open)}>
                                {selected.icon}
                                <span>{selected.label}</span>
                                <svg
                                    className={`arrow ${open ? "rotate" : ""}`}
                                    width="12"
                                    height="8"
                                    viewBox="0 0 12 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M1 1L6 6L11 1" stroke="#525866" strokeWidth="1.5" />
                                </svg>
                            </button>

                            {open && (
                                <div className="dropdown-menu">
                                    {language_options.map((opt) => (
                                        <div
                                            key={opt.label}
                                            className="dropdown-option"
                                            onClick={() => handleSelect(opt)}
                                        >
                                            {opt.icon}
                                            <span>{opt.label}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>


                    </div>




                </div>

                <RecordBox session={session} />





            </div>


        </div>
    );
};

export default GoLive;
