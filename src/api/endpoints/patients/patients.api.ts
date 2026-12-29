
import api from "../../apiClient";

import {
  Patient,
  PatientsListResponse,
  PatientDetailsResponse,
} from "./patients.types";

// Get all patients
export const getPatients = async (): Promise<PatientsListResponse> => {
  const response = await api.get<PatientsListResponse>("/patients");

  return response.data;
};

// Get patient by ID
export const getPatientById = async (
  id: number
): Promise<PatientDetailsResponse> => {
  const response = await api.get<PatientDetailsResponse>(`/patients/${id}`);

  return response.data;
};
