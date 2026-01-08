import { useEffect, useState } from "react";
import MyEditor from "./pages/MyEditor"; 
import "bootstrap/dist/css/bootstrap.min.css";

export default function CmsPageForm() {
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    status: "active",
    content: "",
    image: null,
  });

  const generateSlug = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  const fetchPages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cms-pages");
      const data = await res.json();
      setPages(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm((prev) => ({ ...prev, image: files[0] }));
    } else if (name === "name") {
      setForm((prev) => ({ 
        ...prev, 
        name: value, 
        slug: generateSlug(value) 
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("slug", form.slug);
    formData.append("status", form.status);
    formData.append("content", form.content);
    if (form.image) formData.append("image", form.image);

    try {
      const res = await fetch("http://localhost:5000/api/cms-pages", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        alert("Page added successfully");
        setForm({ name: "", slug: "", status: "active", content: "", image: null });
        fetchPages();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Add New CMS Page</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label fw-bold">Page Name</label>
                <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} placeholder="Enter Page Name" required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Slug (Auto-generated)</label>
                <input type="text" name="slug" className="form-control bg-light" value={form.slug} onChange={handleChange} placeholder="page-slug" required />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Status</label>
              <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Page Content</label>
              <MyEditor 
                data={form.content} 
                onChange={(event, editor) => setForm({ ...form, content: editor.getData() })} 
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Banner Image</label>
              <input type="file" name="image" className="form-control" onChange={handleChange} accept="image/*" />
            </div>

            <button type="submit" className="btn btn-primary px-4">Add Page</button>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-0">
          <table className="table table-striped table-bordered mb-0">
            <thead className="table-light">
              <tr>
                <th style={{ width: "60px" }}>ID</th>
                <th>Page Name</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.id}>
                  <td>{page.id}</td>
                  <td>{page.name}</td>
                  <td>{page.slug}</td>
                  <td>{page.status}</td>
                  <td>
                    {page.image ? (
                      <img src={`http://localhost:5000/cmsuploads/${page.image}`} alt={page.name} style={{ width: "70px", height: "50px", objectFit: "cover", borderRadius: "4px" }} />
                    ) : <span className="text-muted">No image</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}