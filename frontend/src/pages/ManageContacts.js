import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ManageContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/contacts");
      setContacts(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching contacts", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  if (loading) return <div className="p-5 text-center"><h5>Loading Inquiries...</h5></div>;

  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center py-3">
          <h5 className="mb-0">Contact Inquiries</h5>
          <span className="badge bg-primary">{contacts.length} Total</span>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light text-secondary">
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {contacts.length > 0 ? (
                  contacts.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontSize: "0.85rem" }}>
                        {item.created_at ? new Date(item.created_at).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="fw-bold">{item.name}</td>
                      <td>
                        <a href={`mailto:${item.email}`} className="text-decoration-none">
                          {item.email}
                        </a>
                      </td>
                      <td>{item.contactno}</td>
                      <td>
                        <div style={{ maxWidth: "400px", fontSize: "0.9rem", color: "#555" }}>
                          {item.message}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">
                      No inquiries found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}