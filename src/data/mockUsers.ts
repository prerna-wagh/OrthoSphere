export const mockUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@orthosphere.com",
    password: "Admin123",
    role: "admin",
    permissions: ["dashboard.view", "patients.view", "patients.create"],
  },
  {
    id: "2",
    name: "Doctor User",
    email: "doctor@orthosphere.com",
    password: "Doctor123",
    role: "doctor",
    permissions: ["dashboard.view", "patients.view"],
  },
];