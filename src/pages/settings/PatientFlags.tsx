
import TopNavbar from "../../components/layout/Topnav";

import { patientFlagLibrary } from "../../data/patientFlags";
import "./PatientFlags.css";

const PatientFlags = () => {
  return (
    <div className="patient-flags-page">
      <TopNavbar />

      <main className="patient-flags-content">
        <div className="patient-flags-title">
          <span>CONFIGURATION</span>
          <h1>Patient Flags</h1>
          <p>
            View and manage predefined flags available for patient records.
          </p>
        </div>

        <div className="patient-flags-table-card">
          <table className="patient-flags-table">
            <thead>
              <tr>
                <th>Patient Flag Name</th>
                <th>Color</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {patientFlagLibrary.map((flag) => (
                <tr key={flag.id}>
                  <td>{flag.name}</td>

                  <td>
                    <span
                      className="library-flag-color"
                      style={{ backgroundColor: flag.color }}
                    />
                  </td>

                  <td>
                    <span
                      className={`library-flag-status ${
                        flag.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {flag.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default PatientFlags;
