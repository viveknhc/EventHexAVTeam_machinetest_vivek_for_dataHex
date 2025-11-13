import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import SessionTable from "../components/SessionTable";


const Sessions = () => {
  const { list } = useSelector((state) => state.sessions);


  return (
    <div className="session-page">




      <div className="page-width">



        <div className="heading-box">
          <div className="left">
            <h3>Assigned Sessions</h3>
            <p>Manage and monitor your active recording sessions.</p>
          </div>

          <div className="right">

            <div className="search-btn">
              <button>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.0232 10.9627L15.2355 14.1742L14.1742 15.2355L10.9627 12.0232C9.7678 12.9812 8.2815 13.5022 6.75 13.5C3.024 13.5 0 10.476 0 6.75C0 3.024 3.024 0 6.75 0C10.476 0 13.5 3.024 13.5 6.75C13.5022 8.2815 12.9812 9.7678 12.0232 10.9627ZM10.5187 10.4062C11.4706 9.42741 12.0021 8.11532 12 6.75C12 3.849 9.65025 1.5 6.75 1.5C3.849 1.5 1.5 3.849 1.5 6.75C1.5 9.65025 3.849 12 6.75 12C8.11532 12.0021 9.42741 11.4706 10.4062 10.5187L10.5187 10.4062V10.4062Z" fill="#525866" />
                </svg>

              </button>
            </div>

            <div className="filters">
              <button>
                <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.2 7.2H6.6V6H4.2V7.2ZM0 0V1.2H10.8V0H0ZM1.8 4.2H9V3H1.8V4.2Z" fill="#0A0D14" />
                </svg>

                <p>
                  Filter
                </p>

              </button>

              <button>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 1.2H11.4C11.5591 1.2 11.7117 1.26321 11.8243 1.37574C11.9368 1.48826 12 1.64087 12 1.8V11.4C12 11.5591 11.9368 11.7117 11.8243 11.8243C11.7117 11.9368 11.5591 12 11.4 12H0.6C0.44087 12 0.288258 11.9368 0.175736 11.8243C0.0632141 11.7117 0 11.5591 0 11.4V1.8C0 1.64087 0.0632141 1.48826 0.175736 1.37574C0.288258 1.26321 0.44087 1.2 0.6 1.2H3V0H4.2V1.2H7.8V0H9V1.2ZM7.8 2.4H4.2V3.6H3V2.4H1.2V4.8H10.8V2.4H9V3.6H7.8V2.4ZM10.8 6H1.2V10.8H10.8V6Z" fill="#525866" />
                </svg>

                <p>
                  Sort by
                </p>
              </button>
            </div>

          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <>
          <div className="nothing" style={{ height: "50vh", display: "flex", alignItems: "center", justifyContent: "center" }}>

            <div className="page-width">
              <p>No sessions assigned.</p>
            </div>

          </div>

        </>

      ) : (
        <SessionTable />
      )}
    </div>
  );
};

export default Sessions;
