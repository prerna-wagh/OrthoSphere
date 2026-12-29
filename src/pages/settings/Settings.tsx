
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { paths } from "../../routes/paths";
import TopNavbar from "../../components/layout/Topnav";
import "./Settings.css";

const Settings = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("General Settings");

  return (
    <div className="settings-page">
      <TopNavbar />

      <main className="settings-content">
        <div className="settings-heading">
          <span>CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Manage your application preferences and configurations.</p>
        </div>

        <div className="settings-layout">
          <aside className="settings-sidebar">
            <h3>Settings Menu</h3>

            {["General Settings", "Clinical Settings"].map(
              (section) => (
                <button
                  key={section}
                  className={`settings-menu-item ${
                    activeSection === section ? "active" : ""
                  }`}
                  onClick={() => {
                    if (section === "Patient Flags") {
                      navigate(paths.patientFlags);
                    } else {
                      setActiveSection(section);
                    }
                  }}
                >
                  {section}
                </button>
              )
            )}
          </aside>

          <section className="settings-main">
            {activeSection === "General Settings" && (
              <>
                <h2>General Settings</h2>
                <p>Manage your general application preferences.</p>
              </>
            )}

            {activeSection === "Clinical Settings" && (
              <>
                <h2>Clinical Settings</h2>
                <p>
                  Manage clinical configurations and patient-related settings.
                </p>

                <div
                  className="settings-option-card"
                  onClick={() => navigate(paths.patientFlags)}
                >
                  <div>
                    <h3>Patient Flags</h3>
                    <p>
                      View and manage predefined flags for patient records.
                    </p>
                  </div>

                  <span className="settings-arrow">→</span>
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Settings;
