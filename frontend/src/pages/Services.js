import { useEffect, useState } from "react";
import api from "../api/api";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaCode, FaMobile, FaChartLine, FaCloud } from "react-icons/fa";
import * as FaIcons from "react-icons/fa";

export default function Services() {
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [icon, setIcon] = useState("");

  // 🔹 SLUG GENERATOR
  const generateSlug = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

  useEffect(() => {
    fetchServices();
  }, []);

  // 🔹 FETCH SERVICES
  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      alert("Failed to load services");
    }
  };

  // 🔹 ADD / UPDATE SERVICE
  const submitService = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      description,
      icon,
      slug: generateSlug(title),
    };

    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post("/services", payload);
      }

      setTitle("");
      setDescription("");
      setIcon("");
      setEditingId(null);
      fetchServices();
    } catch (err) {
      alert("Error saving service");
    }
  };

  // 🔹 EDIT
  const editService = (service) => {
    setEditingId(service.id);
    setTitle(service.title);
    setDescription(service.description);
    setIcon(service.icon || "");
  };

  // 🔹 DELETE
  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch (err) {
      alert("Error deleting service");
    }
  };

  const iconOptions = [
    "FaCode",
    "FaMobile",
    "FaChartLine",
    "FaCloud",
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Add Services</h2>

      {/* 🔹 ADD / EDIT FORM */}
      <form onSubmit={submitService} className="card p-4 mb-5 shadow">
        <h5 className="mb-3">
          {editingId ? "Edit Service" : "Add New Service"}
        </h5>

        <input
          className="form-control mb-2"
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-2"
          placeholder="Service Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        {title && (
          <small className="text-muted mb-3 d-block">
            Slug: <b>{generateSlug(title)}</b>
          </small>
        )}

        <select
          className="form-control mb-3"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          required
        >
          <option value="">Select Icon</option>
          {iconOptions.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>

        <button className="btn btn-primary">
          {editingId ? "Update Service" : "Add Service"}
        </button>
      </form>

      {/* 🔹 SERVICES LIST */}
      <div className="row">
        {services.map((s) => (
          <div className="col-md-4 mb-4" key={s.id}>
            <div className="card h-100 shadow">
              <div className="card-body d-flex flex-column">

                {FaIcons[s.icon] && (
                  <div className="mb-2 text-primary">
                    {FaIcons[s.icon]({ size: 30 })}
                  </div>
                )}

                <h5 className="card-title">{s.title}</h5>
                <p className="card-text flex-grow-1">{s.description}</p>

                <small className="text-muted mb-2">
                  /{s.slug || generateSlug(s.title)}
                </small>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => editService(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteService(s.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
