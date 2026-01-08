import { useEffect, useState } from "react";
import ProfessionalEditor from "./ProfessionalEditor";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CmsPages() {
  const [pages, setPages] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    status: "active",
    content: "",
    image: null,
  });

  // HELPER: Generate URL-friendly slug
  const generateSlug = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")           // Replace spaces with -
      .replace(/[^\w-]+/g, "")         // Remove all non-word chars
      .replace(/--+/g, "-");          // Replace multiple - with single -
  };

  /* ======================
     FETCH CMS PAGES
  ====================== */
  const fetchPages = async () => {
    const res = await fetch("http://localhost:5000/api/cms-pages");
    const data = await res.json();
    setPages(data);
  };

  useEffect(() => {
    fetchPages();
  }, []);

  /* ======================
     INPUT HANDLER (WITH AUTO-SLUG)
  ====================== */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm((prev) => ({ ...prev, image: files[0] }));
    } else if (name === "name") {
      // Auto-generate slug when Name is typed
      setForm((prev) => ({ 
        ...prev, 
        name: value, 
        slug: generateSlug(value) 
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* ======================
     ADD / UPDATE SUBMIT
  ====================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("slug", form.slug);
    formData.append("status", form.status);
    formData.append("content", form.content);
    if (form.image) formData.append("image", form.image);

    const url = editingId 
      ? `http://localhost:5000/api/cms-pages/${editingId}` 
      : "http://localhost:5000/api/cms-pages";
    
    const method = editingId ? "PUT" : "POST";

    await fetch(url, { method, body: formData });
    setEditingId(null);
    setForm({ name: "", slug: "", status: "active", content: "", image: null });
    fetchPages();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this page?")) {
      await fetch(`http://localhost:5000/api/cms-pages/${id}`, { method: "DELETE" });
      fetchPages();
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      slug: p.slug,
      status: p.status,
      content: p.content,
      image: null, // Keep existing image unless changed
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">{editingId ? "Edit CMS Page" : "Add CMS Page"}</h2>
      
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-5">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Page Name</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label>Slug (Auto-generated)</label>
            <input name="slug" className="form-control bg-light" value={form.slug} onChange={handleChange} required />
          </div>
        </div>
        <div className="mb-3">
          <label>Status</label>
          <select name="status" className="form-control" value={form.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Content</label>
          <ProfessionalEditor 
            value={form.content} 
            onChange={(data) => setForm({ ...form, content: data })} 
          />
        </div>
        <div className="mb-3">
          <label>Banner Image</label>
          <input type="file" name="image" className="form-control" onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">{editingId ? "Update Page" : "Add Page"}</button>
        {editingId && <button className="btn btn-secondary ms-2" onClick={() => setEditingId(null)}>Cancel</button>}
      </form>

      <div className="card shadow-sm">
        <table className="table table-bordered mb-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.slug}</td>
                <td>{p.status}</td>
                <td>
                  {p.image ? (
                    <img src={`http://localhost:5000/cmsuploads/${p.image}`} alt={p.name} style={{ width: "70px", height: "50px", objectFit: "cover", borderRadius: "4px" }} />
                  ) : <span className="text-muted">No image</span>}
                </td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}