import "./ScheduleAppointment.css";
import SelectField from "../../components/UI/SelectField/SelectField";
import DatePicker from "../../components/UI/DatePicker/DatePicker";

interface ScheduleAppointmentProps {
  onClose: () => void;
}

const ScheduleAppointment = ({ onClose }: ScheduleAppointmentProps) => {
  return (
    <div className="schedule-drawer">
      {/* Drawer Header */}
      <div className="schedule-drawer-header">
        <h2>Schedule Appointment</h2>

        <button type="button" onClick={onClose}>
          ×
        </button>
      </div>

      {/* Form Fields */}
      <div className="schedule-form">
        {/* Patient */}
        <div className="schedule-field">
          <div className="schedule-field-header">
            <label htmlFor="patient">
              Patient <span className="required">*</span>
            </label>

            <button
              type="button"
              className="add-patient-link"
              onClick={() => alert("Add Patient form will open here")}
            >
              + Add New Patient
            </button>
          </div>

          <select id="patient" defaultValue="" required>
            <option value="" disabled>
              Search or select patient
            </option>
          </select>
        </div>

        {/* Appointment Type */}
        <SelectField
          label="Appointment Type"
          id="appointmentType"
          defaultValue=""
          required
          options={[
            { label: "Select appointment type", value: "" },
            { label: "Initial Consultation", value: "initial" },
            { label: "Follow-up", value: "follow-up" },
            { label: "Physical Therapy", value: "therapy" },
          ]}
        />

        <div className="schedule-two-column">
          {/* Body Part */}
          <SelectField
            label="Body Part"
            id="bodyPart"
            defaultValue=""
            required
            options={[
              { label: "Select body part", value: "" },
              { label: "Knee", value: "knee" },
              { label: "Shoulder", value: "shoulder" },
              { label: "Hip", value: "hip" },
              { label: "Back", value: "back" },
              { label: "Ankle", value: "ankle" },
              { label: "Elbow", value: "elbow" },
              { label: "Wrist", value: "wrist" },
            ]}
          />

          {/* Affected Side */}
          <SelectField
            label="Affected Side"
            id="affectedSide"
            defaultValue=""
            required
            options={[
              { label: "Select affected side", value: "" },
              { label: "Left", value: "left" },
              { label: "Right", value: "right" },
              { label: "Both", value: "both" },
              { label: "Not Applicable", value: "not-applicable" },
            ]}
          />
        </div>
        {/* Reason for Visit */}
        <SelectField
          label="Reason for Visit"
          id="reasonForVisit"
          defaultValue=""
          required
          options={[
            { label: "Select reason for visit", value: "" },
            { label: "Pain", value: "pain" },
            { label: "Injury", value: "injury" },
            { label: "Follow-up", value: "follow-up" },
            { label: "Post-Surgery Consultation", value: "post-surgery" },
            { label: "Mobility Issues", value: "mobility" },
            { label: "Other", value: "other" },
          ]}
        />
        {/* Provider */}
        <SelectField
          label="Provider"
          id="provider"
          defaultValue=""
          required
          options={[
            { label: "Select provider", value: "" },
            { label: "Dr. Smith", value: "smith" },
            { label: "Dr. Johnson", value: "johnson" },
            { label: "Dr. Williams", value: "williams" },
          ]}
        />
        {/* Coverage Case */}
        <SelectField
          label="Coverage Case"
          id="coverageCase"
          defaultValue=""
          options={[
            { label: "Select coverage case", value: "" },
            { label: "Workers' Compensation", value: "workers-compensation" },
            { label: "Auto Insurance", value: "auto-insurance" },
            { label: "Personal Insurance", value: "personal-insurance" },
            { label: "Self Pay", value: "self-pay" },
          ]}
        />
        {/* Appointment Date */}
        <DatePicker
          label="Appointment Date"
          id="appointmentDate"
          required
          min={new Date().toISOString().split("T")[0]}
        />
      </div>
    </div>
  );
};

export default ScheduleAppointment;
