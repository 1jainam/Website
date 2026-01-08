import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // ✅ SAVE TOKEN
      localStorage.setItem("token", res.data.token);

      // ✅ SAVE USER (THIS WAS MISSING)
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ REDIRECT
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "90vh", backgroundColor: "#f5f7fa" }}
    >
      <div className="card shadow-lg p-4" style={{ width: "420px" }}>
        <h3 className="text-center mb-3 fw-bold" style={{ color: "#0a2540" }}>
          OPAL INFOTECH
        </h3>
        <p className="text-center text-muted mb-4">
          Secure Login Portal
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="admin@opalinfotech.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <div className="d-grid mb-3">
            <button className="btn btn-primary btn-lg" type="submit">
              Login
            </button>
          </div>

          <div className="d-flex justify-content-between">
            <Link to="/forgot-password" className="text-decoration-none">
              Forgot password?
            </Link>
            <Link to="/register" className="text-decoration-none">
              Create account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
