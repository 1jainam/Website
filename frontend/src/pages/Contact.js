import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Contact() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactno: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    // FETCH CMS DATA FOR 'contact' SLUG
    axios.get("http://localhost:5000/api/cms/contact")
      .then((res) => {
        setPage(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching contact CMS:", err);
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);
      setStatus("✅ " + res.data.message);
      setFormData({ name: "", email: "", contactno: "", message: "" });
    } catch (err) {
      setStatus("❌ Error: " + (err.response?.data?.message || "Something went wrong"));
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="pages contact mt-5">
      <div>

             {page?.image && (
              <img 
                src={`http://localhost:5000/cmsuploads/${page.image}`} 
                className="img-fluid rounded mb-4 shadow-sm" 
                alt="Contact" 
                style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
              />
            )}
      </div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-8">
            
            {/* DYNAMIC IMAGE FROM CMS */}
       

            {/* DYNAMIC HEADING FROM CMS */}
            <h2 className="mb-4 fw-bold text-center">{page?.name || "Contact Us"}</h2>

            {/* DYNAMIC CONTENT FROM CMS */}
            {page?.content && (
              <div 
                className="mb-4 text-center"
                dangerouslySetInnerHTML={{ __html: page.content }} 
              />
            )}

            {status && <div className="alert alert-info">{status}</div>}
            
            <form onSubmit={handleSubmit} className="shadow-sm p-4 rounded bg-white border">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Your Name*</label>
                  <input className="form-control" name="name" value={formData.name} onChange={handleChange} required type="text" placeholder="Enter Your Name" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Your Email*</label>
                  <input className="form-control" name="email" value={formData.email} onChange={handleChange} required type="email" placeholder="Enter Your Email" />
                </div>
              </div>
              <div className="mb-3">
                <label>Phone Number*</label>
                <input className="form-control" name="contactno" value={formData.contactno} onChange={handleChange} required type="tel" placeholder="Enter Your Number" />
              </div>
              <div className="mb-3">
                <label>Message*</label>
                <textarea className="form-control" name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder="Description Here"></textarea>
              </div>
              <button type="submit" className="btn btn-primary px-5 w-100 fw-bold">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}