import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/services", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const service = res.data.find((s) => s.id == id);
        if (service) {
          setTitle(service.title);
          setDescription(service.description);
        }
      });
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/services/${id}`,
      { title, description },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    navigate("/dashboard");
  };

  return (
    <div className="section">
      <div className="container">
        <h2>Edit Service</h2>

        <form onSubmit={submit} className="card-glass mt-4">
          <input
            className="form-control mb-3"
            placeholder="Service title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <button className="btn btn-primary">Update Service</button>
        </form>
      </div>
    </div>
  );
}
