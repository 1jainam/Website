import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
  <img
    src="/logo.png"
    alt="Opal Infotech"
    style={{
      height: "40px",
      marginRight: "10px",
    }}
  />
  <span className="fw-bold">OPAL INFOTECH</span>
</Link>


        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#opalNav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="opalNav">
          <ul className="navbar-nav ms-auto">
  <li className="nav-item">
    <Link className="nav-link" to="/">Home</Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/about">About</Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/services-public">Services</Link>
  </li>

  <li className="nav-item">
    <Link className="nav-link" to="/contact">Contact</Link>
  </li>
</ul>


          {loggedIn ? (
            <ul className="navbar-nav">
              <li className="nav-item dropdown">
                <button
                  className="btn btn-outline-light dropdown-toggle rounded-circle"
                  data-bs-toggle="dropdown"
                >
                  <i className="bi bi-person-circle"></i>
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li>
                    <Link className="dropdown-item" to="/dashboard">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services">
                     Add Services
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/cms-pages">
                   ADD CMS
                    </Link>
                  </li>
                  <li className="nav-item">
  <Link className="dropdown-item" to="/manage-contacts">
    Manage Contacts
  </Link>
</li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={logout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          ) : (
            <Link className="btn btn-outline-light" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
