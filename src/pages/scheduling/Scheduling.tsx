import TopNavbar from "../../components/layout/Topnav";
import { useState, useEffect } from "react";
import Button from "../../components/UI/Button/Button";
//import ScheduleAppointment from "./ScheduleAppointment";
import "./Scheduling.css";
import ScheduleAppointment from "./ScheduleAppointment";

const Scheduling = () => {
  const [showForm, setShowForm] = useState(false);
  useEffect(() => {
    document.body.style.overflow = showForm ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);
  return (
    <div className="scheduling-page">
      <TopNavbar />

      <div className="scheduling-layout">
        {/* Left Sidebar */}
        <aside className="scheduling-sidebar">
          <h3>⚲ Quick Filters</h3>
        </aside>

        {/* Right Workspace */}
        <main className="scheduling-main">
          <div className="scheduling-toolbar">
            <h3>Appointments</h3>

            <Button
              type="button"
              variant="primary"
              onClick={() => setShowForm(true)}
            >
              + Schedule
            </Button>
          </div>
        </main>
      </div>
      {showForm && <ScheduleAppointment onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Scheduling;
