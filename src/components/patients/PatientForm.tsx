
import type { FormEvent } from "react";
import Button from "../UI/Button/Button";
import InputField from "../UI/InputField/InputField";
import SelectField from "../UI/SelectField/SelectField";

export interface PatientFormData {
  name: string;
  email: string;
  phone: string;
  condition: string;
}

interface PatientFormProps {
  formData: PatientFormData;
  setFormData: (data: PatientFormData) => void;
  editingPatient: boolean;
  phoneError: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

const PatientForm = ({
  formData,
  setFormData,
  editingPatient,
  phoneError,
  onSubmit,
  onCancel,
}: PatientFormProps) => {
  return (
    <div className="patient-form-card">
      <div className="form-heading">
        <div>
          <h2>{editingPatient ? "Edit Patient" : "Add New Patient"}</h2>
          <p>Enter patient information below.</p>
        </div>

        <button
          className="close-form-btn"
          onClick={onCancel}
          type="button"
        >
          ×
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="patient-form-grid">
          <div className="form-group">
            <InputField
              label="Patient Name"
              id="patient-name"
              type="text"
              placeholder="Enter patient name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="form-group">
            <InputField
              label="Email Address"
              id="patient-email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="form-group">
            <InputField
              label="Phone Number"
              id="patient-phone"
              type="tel"
              placeholder="Enter 10 digit phone number"
              value={formData.phone}
              maxLength={10}
              minLength={10}
              pattern="[0-9]{10}"
              inputMode="numeric"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value.replace(/\D/g, ""),
                })
              }
              required
            />

            {phoneError && (
              <span className="phone-error">{phoneError}</span>
            )}
          </div>

          <div className="form-group">
            <SelectField
              label="Medical Condition"
              id="patient-condition"
              value={formData.condition}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  condition: e.target.value,
                })
              }
              options={[
                { label: "Select Condition", value: "" },
                { label: "Knee Pain", value: "Knee Pain" },
                { label: "Back Pain", value: "Back Pain" },
                { label: "Shoulder Injury", value: "Shoulder Injury" },
                { label: "Hip Pain", value: "Hip Pain" },
              ]}
              required
            />
          </div>
        </div>

        <div className="patient-form-actions">
          <Button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button type="submit" className="save-btn">
            {editingPatient ? "Update Patient" : "Save Patient"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PatientForm;
