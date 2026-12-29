
export interface PatientFlag {
  id: number;
  name: string;
  color: string;
  status: "Active" | "Inactive";
}

export const patientFlagLibrary: PatientFlag[] = [
  {
    id: 1,
    name: "Auto",
    color: "#42DCCB",
    status: "Active",
  },
  {
    id: 2,
    name: "MMI",
    color: "#7041B5",
    status: "Active",
  },
  {
    id: 3,
    name: "Do Not Charge Patient Per Provider",
    color: "#E5F500",
    status: "Active",
  },
  {
    id: 4,
    name: "Do Not Schedule Large Balance",
    color: "#F21F2A",
    status: "Active",
  },
  {
    id: 5,
    name: "Fever",
    color: "#A09A25",
    status: "Active",
  },
  {
    id: 6,
    name: "Cold",
    color: "#369653",
    status: "Active",
  },
];
