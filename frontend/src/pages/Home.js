import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="hero bg-light py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold">
              Welcome to OPAL INFOTECH
            </h1>
            <p className="lead mt-3">
              We build secure, scalable & modern digital solutions.
            </p>

            {!isLoggedIn && (
              <button
                className="btn btn-primary btn-lg mt-4"
                onClick={handleGetStarted}
              >
                Get Started
              </button>
            )}
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/6033/6033716.png"
              alt="Tech"
              className="img-fluid"
              style={{ maxHeight: "320px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
