import "bootstrap/dist/css/bootstrap.min.css";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // Sample dynamic data (replace this with actual data fetching or logic)
  const totalServices = 15; // Example dynamic value for total services
  const securityStatus = "Active"; // Example dynamic value for security status
  const systemStatus = "System running normally"; // Example dynamic value for status

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4 text-center">
        OPAL INFOTECH Dashboard
      </h2>

      <div className="row g-4">
        {/* Total Services Section */}
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-4 h-100">
            <h5>Total Services</h5>
            <h2 className="text-primary fw-bold">{totalServices}</h2> {/* Display total services dynamically */}
            <p className="text-muted">Create & maintain services</p>
          </div>
        </div>

        {/* Security Section */}
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-4 h-100">
            <h5>Security</h5>
            <h2 className="text-success fw-bold">{securityStatus}</h2> {/* Display security status dynamically */}
            <p className="text-muted">Protected & authenticated</p>
          </div>
        </div>

        {/* Status Section */}
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-4">
            <h5>Status</h5>
            <h2 className="text-info fw-bold">{systemStatus}</h2> {/* Display system status dynamically */}
            <p className="text-muted">System running normally</p>
          </div>
        </div>
      </div>
    </div>
  );
}
