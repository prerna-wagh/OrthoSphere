
// Patient details returned by the backend API

export interface Patient {
  id: number;
  userId: number;
  medicalRecordNo: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  emergencyContact: string;
  createdAt: string;
  
}

// Response for GET /patients/{id}

export type PatientDetailsResponse = Patient;

// Response for GET /patients

export type PatientsListResponse = Patient[];
