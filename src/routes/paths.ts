
export const paths = {
  login: "/login",
  dashboard: "/dashboard",
  patients: "/patients",
  patientDetails: "/patients/:id",

  patientDetailsById: (id: number) => `/patients/${id}`,

  scheduling: "/scheduling",
  communication: "/communication",
  billing: "/billing",
  settings: "/settings",

  patientFlags: "/settings/clinical/patient-flags",
};
