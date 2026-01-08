import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import * as FaIcons from "react-icons/fa"; // ✅ REQUIRED

export default function ServicesPublic() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublicServices();
  }, []);

  const fetchPublicServices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/services/public"
      );
      setServices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h5>Loading services...</h5>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">
        Our Services
      </h2>

      <div className="row">
        {services.map((service) => (
          <div className="col-md-4 mb-4" key={service.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">

                {/* ✅ ICON RENDER (ONLY REQUIRED ADDITION) */}
                {FaIcons[service.icon] && (
                  <div className="mb-3 text-primary">
                    {FaIcons[service.icon]({ size: 40 })}
                  </div>
                )}

                <h5 className="card-title fw-bold">
                  {service.title}
                </h5>

                <p className="card-text">
                  {service.description}
                </p>

                <small className="text-muted">
                  
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
