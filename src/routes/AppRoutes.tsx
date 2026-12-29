import { Routes, Route, Navigate } from "react-router-dom";

import { paths } from "./paths";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Patients from "../pages/patients/Patients";
import PatientDetails from "../pages/patients/PatientsDetails";
import Settings from "../pages/settings/Settings";
//import PatientFlags from "../pages/settings/PatientFlags";
import Scheduling from "../pages/scheduling/Scheduling";

import ProtectedRoute from "../auth/ProtectedRoute";
import PatientFlags from "../pages/settings/PatientFlags";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Login */}
      <Route path={paths.login} element={<Login />} />

      {/* Protected Pages */}
      <Route element={<ProtectedRoute />}>
        <Route path={paths.dashboard} element={<Dashboard />} />

        <Route path={paths.patients} element={<Patients />} />
        <Route path={paths.scheduling} element={<Scheduling />} />

        <Route path={paths.patientDetails} element={<PatientDetails />} />
      </Route>

      {/* Settings */}
      <Route path={paths.settings} element={<Settings />} />

      {/* Separate Patient Flags Page */}
      <Route path={paths.patientFlags} element={<PatientFlags />} />

      {/* Default Redirects */}
      <Route path="/" element={<Navigate to={paths.login} replace />} />

      <Route path="*" element={<Navigate to={paths.login} replace />} />
    </Routes>
  );
};

export default AppRoutes;
