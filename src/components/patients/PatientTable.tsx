import Button from "../UI/Button/Button";
import SearchBar from "../UI/SearchBar/SearchBar";
import Avatar from "../UI/Avatar/Avatar";
import Pagination from "../UI/Pagination/Pagination";
import StatusBadge from "../UI/StatusBadge/StatusBadge";

interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  condition: string;
  status: "Active" | "Inactive";
}

interface PatientTableProps {
  patients: Patient[];
  totalPatients: number;
  search: string;
  onSearchChange: (value: string) => void;
  onEdit: (patient: Patient) => void;
  onDelete: (id: number) => void;
  onViewDetails: (id: number) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onToggleStatus: (id: number) => void;
}

const PatientTable = ({
  patients,
  totalPatients,
  search,
  onSearchChange,
  onEdit,
  onDelete,
  onViewDetails,
  currentPage,
  totalPages,
  onPageChange,
  onToggleStatus,
}: PatientTableProps) => {
  return (
    <div className="patients-table-card">
      <div className="patients-toolbar">
        <div>
          <h2>All Patients</h2>
          <p>View and manage your patient records.</p>
        </div>

        <div className="patient-search">
          <SearchBar
            placeholder="Search patients..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="patients-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Email Address</th>
              <th>Phone Number</th>
              <th>Condition</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.length > 0 ? (
              patients.map((patient) => (
                <tr key={patient.id}>
                  <td className="patient-id">
                    PT-{String(patient.id).padStart(3, "0")}
                  </td>

                  <td>
                    <div className="patient-name-cell">
                      <Avatar
                        name={patient.name}
                        size="small"
                        className="patient-avatar"
                      />
                      <button
                        type="button"
                        className="patient-name-link"
                        onClick={() => onViewDetails(patient.id)}
                      >
                        {patient.name}
                      </button>
                    </div>
                  </td>

                  <td className="patient-email">{patient.email}</td>

                  <td>{patient.phone}</td>

                  <td>
                    <span className="condition-badge">{patient.condition}</span>
                  </td>
                  <td>
                    <StatusBadge status={patient.status} />
                  </td>

                  <td>
                    <div className="patient-actions">
                      <Button
                        type="button"
                        className="edit-btn"
                        onClick={() => onEdit(patient)}
                      >
                        Edit
                      </Button>

                      <Button
                        type="button"
                        className="delete-btn"
                        onClick={() => onDelete(patient.id)}
                      >
                        Delete
                      </Button>
                      {/* status */}

                      <details
                        className="patient-menu"
                        onToggle={(e) => {
                          if (!e.currentTarget.open) return;
                        }}
                      >
                        <summary>⋮</summary>

                        <Button
                          type="button"
                          className="status-toggle-btn"
                          onClick={(e) => {
                            onToggleStatus(patient.id);

                            const details = (
                              e.currentTarget as HTMLButtonElement
                            ).closest("details");

                            if (details) {
                              details.open = false;
                            }
                          }}
                        >
                          {patient.status === "Active"
                            ? "Set Inactive"
                            : "Set Active"}
                        </Button>
                      </details>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="no-patients">
                  No patients found. Try another search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {patients.length} of {totalPatients} patients
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default PatientTable;
