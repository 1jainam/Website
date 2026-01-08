import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  React.useEffect(() => {
    const user = localStorage.getItem("opalUser");
    if (!user) {
      window.location.href = "/login";
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("opalUser");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome to OPAL INFOTECH Dashboard</h2>
      <p>Manage your IT services and client projects from here.</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h4>Web Development</h4>
          <p>Create modern, responsive websites and web apps.</p>
        </div>
        <div className="dashboard-card">
          <h4>Mobile Apps</h4>
          <p>Build Android and iOS apps for your business.</p>
        </div>
        <div className="dashboard-card">
          <h4>Cloud Solutions</h4>
          <p>Deploy scalable cloud infrastructures and services.</p>
        </div>
        <div className="dashboard-card">
          <h4>IT Consultancy</h4>
          <p>Strategize your IT projects with expert guidance.</p>
        </div>
      </div>

      <button onClick={handleLogout}>Log Out</button>
    </div>
  );
};

export default Dashboard;
