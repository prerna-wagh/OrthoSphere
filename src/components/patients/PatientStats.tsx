interface PatientStatsProps {
  totalPatients: number;
  totalConditions: number;
}

const PatientStats = ({
  totalPatients,
  totalConditions,
}: PatientStatsProps) => {
  return (
    <div className="patient-stats">
      <div className="stat-card">
        <div className="stat-icon teal-icon">♙</div>
        <div>
          <p>Total Patients</p>
          <h2>{totalPatients}</h2>
          <span>Registered patients</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon purple-icon">♡</div>
        <div>
          <p>Medical Conditions</p>
          <h2>{totalConditions}</h2>
          <span>Unique conditions</span>
        </div>
      </div>
    </div>
  );
};

export default PatientStats;
