

// import TopNavbar from "../../components/layout/TopNavbar";
import TopNavbar from "../../components/layout/Topnav";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-page">

      <TopNavbar />

      <main className="dashboard-content">

        <div className="dashboard-heading">
          <div>
            <h1>Welcome to OrthoSphere</h1>
            <p>Here's what's happening with your practice today.</p>
          </div>

          <button className="dashboard-date">
            Today's Overview
          </button>
        </div>

        <div className="dashboard-stats">

          <div className="stat-card">
            <h3>Total Patients</h3>
            <h2>1,250</h2>
            <p>Registered patients</p>
          </div>

          <div className="stat-card">
            <h3>Appointments</h3>
            <h2>48</h2>
            <p>Scheduled today</p>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>12</h2>
            <p>Tasks awaiting action</p>
          </div>

          <div className="stat-card">
            <h3>Available Doctors</h3>
            <h2>8</h2>
            <p>Currently available</p>
          </div>

        </div>

        <div className="dashboard-sections">

          <div className="dashboard-panel">
            <h2>Recent Activities</h2>
            <p>New patient registered</p>
            <p>Appointment scheduled</p>
            <p>Patient record updated</p>
          </div>

          <div className="dashboard-panel">
            <h2>Upcoming Appointments</h2>
            <p>09:30 AM - John Smith</p>
            <p>10:30 AM - Sarah Wilson</p>
            <p>11:30 AM - David Brown</p>
          </div>

        </div>

      </main>

    </div>
  );
};

export default Dashboard;
