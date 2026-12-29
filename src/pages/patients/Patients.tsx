import { useState, useEffect, type FormEvent } from "react";
import "./Patients.css";
import TopNavbar from "../../components/layout/Topnav";
import { useNavigate } from "react-router-dom";
import { paths } from "../../routes/paths";
//import Button from "../../components/UI/Button";
import Button from "../../components/UI/Button/Button";
import InputField from "../../components/UI/InputField/InputField";
import SelectField from "../../components/UI/SelectField/SelectField";
import PatientForm from "../../components/patients/PatientForm";
import PatientStats from "../../components/patients/PatientStats";
import PatientTable from "../../components/patients/PatientTable";
import Modal from "../../components/UI/Modal/Modal";

interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  condition: string;
  status: "Active" | "Inactive";
}

const initialPatients: Patient[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@gmail.com",
    phone: "9876543210",
    condition: "Knee Pain",
    status: "Active",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah@gmail.com",
    phone: "9876543211",
    condition: "Back Pain",
    status: "Active",
  },
  {
    id: 3,
    name: "David Brown",
    email: "david@gmail.com",
    phone: "9876543212",
    condition: "Shoulder Injury",
    status: "Active",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@gmail.com",
    phone: "9876543213",
    condition: "Hip Pain",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  condition: "",
};

const Patients = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState<Patient[]>(() => {
    const savedPatients = localStorage.getItem("patients");

    if (savedPatients) {
      return JSON.parse(savedPatients).map((patient: Patient) => ({
        ...patient,
        status: patient.status || "Active",
      }));
    }

    return initialPatients;
  });
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [deletePatientId, setDeletePatientId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 5;
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  // Open Add Patient Form
  const handleAdd = () => {
    setEditingPatient(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // Open Edit Patient Form
  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);

    setFormData({
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      condition: patient.condition,
    });

    setShowForm(true);
  };

  // Add or Update Patient
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingPatient) {
      setPatients((previous) =>
        previous.map((patient) =>
          patient.id === editingPatient.id
            ? { ...patient, ...formData }
            : patient,
        ),
      );
    } else {
      setPatients((previous) => [
        ...previous,
        {
          id: Math.max(0, ...previous.map((patient) => patient.id)) + 1,
          ...formData,
          status: "Active",
        },
      ]);
    }

    setFormData(emptyForm);
    setEditingPatient(null);
    setShowForm(false);
  };
  const handleToggleStatus = (id: number) => {
    setPatients((previous) =>
      previous.map((patient) =>
        patient.id === id
          ? {
              ...patient,
              status: patient.status === "Active" ? "Inactive" : "Active",
            }
          : patient,
      ),
    );
  };

  // Delete Patient
  const handleDelete = (id: number) => {
    setDeletePatientId(id);
  };

  // Confirm Delete
  const confirmDelete = () => {
    if (deletePatientId !== null) {
      setPatients((previous) =>
        previous.filter((patient) => patient.id !== deletePatientId),
      );

      setDeletePatientId(null);
    }
  };
  // Close Form
  const handleCancel = () => {
    setShowForm(false);
    setEditingPatient(null);
    setFormData(emptyForm);
  };
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Search Patients
  const filteredPatients = patients.filter((patient) =>
    `${patient.name} ${patient.email} ${patient.phone} ${patient.condition}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  const startIndex = (currentPage - 1) * patientsPerPage;

  const currentPatients = filteredPatients.slice(
    startIndex,
    startIndex + patientsPerPage,
  );

  // Calculate Unique Medical Conditions
  const totalConditions = new Set(
    patients.map((patient) => patient.condition.toLowerCase()),
  ).size;

  return (
    <div className="patients-page">
      <TopNavbar />

      <main className="patients-content">
        {/* Page Heading */}
        <div className="patients-heading">
          <div>
            <span className="page-label">PATIENT MANAGEMENT</span>

            <h1>Patients</h1>

            <p>Manage and monitor your registered patients.</p>
          </div>

          <Button className="add-patient-btn" onClick={handleAdd}>
            <span>+</span> Add Patient
          </Button>
        </div>

        {/* Statistics Cards */}
        <PatientStats
          totalPatients={patients.length}
          totalConditions={totalConditions}
        />

        {/* Add / Edit Patient Form */}
        {showForm && (
          <PatientForm
            formData={formData}
            setFormData={setFormData}
            editingPatient={Boolean(editingPatient)}
            phoneError={phoneError}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}

        {/* Patients Table */}
        <PatientTable
          patients={currentPatients}
          totalPatients={patients.length}
          search={search}
          onSearchChange={setSearch}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onViewDetails={(id) => navigate(paths.patientDetailsById(id))}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onToggleStatus={handleToggleStatus}
        />
      </main>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deletePatientId !== null}
        title="Confirm Delete"
        onClose={() => setDeletePatientId(null)}
        footer={
          <>
            <Button type="button" onClick={() => setDeletePatientId(null)}>
              Cancel
            </Button>

            <Button type="button" variant="danger" onClick={confirmDelete}>
              Confirm Delete
            </Button>
          </>
        }
      >
        <p>Are you sure you want to delete this patient?</p>
        <p>This action cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default Patients;
