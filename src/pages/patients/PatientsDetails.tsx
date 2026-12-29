
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./PatientDetails.css";
import { paths } from "../../routes/paths";
import { patientFlagLibrary } from "../../data/patientFlags";

interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  condition: string;
  flags?: number[];
}

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patients, setPatients] = useState<Patient[]>(() => {
    const savedPatients = localStorage.getItem("patients");
    return savedPatients ? JSON.parse(savedPatients) : [];
  });

  const [showFlagList, setShowFlagList] = useState(false);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const patient = patients.find(
    (item) => item.id === Number(id)
  );

  const assignedFlags = patientFlagLibrary.filter((flag) =>
    patient?.flags?.includes(flag.id)
  );

  const handleFlagSelection = (flagId: number) => {
    setPatients((previousPatients) =>
      previousPatients.map((item) => {
        if (item.id !== Number(id)) return item;

        const currentFlags = item.flags || [];

        const updatedFlags = currentFlags.includes(flagId)
          ? currentFlags.filter((id) => id !== flagId)
          : [...currentFlags, flagId];

        return {
          ...item,
          flags: updatedFlags,
        };
      })
    );
  };

  if (!patient) {
    return (
      <div className="patient-details-page">
        <h2>Patient not found</h2>
        <button onClick={() => navigate(paths.patients)}>
          Back to Patients
        </button>
      </div>
    );
  }

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  return (
    <div className="patient-details-page">
      <div className="patient-details-container">
        <button
          className="back-btn"
          onClick={() => navigate("/patients")}
        >
          ← Back to Patients
        </button>

        <div className="patient-details-card">
          <div className="details-profile">
            <div className="details-avatar">
              {getInitials(patient.name)}
            </div>

            <h1>{patient.name}</h1>

            <span>
              PT-{String(patient.id).padStart(3, "0")}
            </span>
          </div>

          <div className="details-information">
            <h2>Patient Information</h2>

            <div className="details-row">
              <span>Email Address</span>
              <strong>{patient.email}</strong>
            </div>

            <div className="details-row">
              <span>Phone Number</span>
              <strong>{patient.phone}</strong>
            </div>

            <div className="details-row">
              <span>Medical Condition</span>
              <strong>{patient.condition}</strong>
            </div>
          </div>

          {/* Patient Flags */}
          <div className="patient-flags-card">
            <div className="patient-flags-heading">
              <h2>Flags</h2>

              <button
                className="add-patient-flag"
                onClick={() => setShowFlagList(!showFlagList)}
                title="Add patient flag"
              >
                +
              </button>
            </div>

            <div className="assigned-patient-flags">
              {assignedFlags.length === 0 ? (
                <p>No flags assigned to this patient.</p>
              ) : (
                assignedFlags.map((flag) => (
                  <span
                    className="assigned-flag"
                    key={flag.id}
                    style={{
                      backgroundColor: flag.color,
                    }}
                  >
                    {flag.name}
                  </span>
                ))
              )}
            </div>

            {showFlagList && (
              <div className="patient-flag-dropdown">
                <h3>Select Patient Flag</h3>

                {patientFlagLibrary
                  .filter((flag) => flag.status === "Active")
                  .map((flag) => {
                    const isSelected = patient.flags?.includes(flag.id);

                    return (
                      <button
                        key={flag.id}
                        className={`patient-flag-option ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => handleFlagSelection(flag.id)}
                      >
                        <span
                          className="flag-option-color"
                          style={{ backgroundColor: flag.color }}
                        />

                        <span>{flag.name}</span>

                        {isSelected && <span>✓</span>}
                      </button>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
