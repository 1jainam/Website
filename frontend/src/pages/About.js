import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function About() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Calling the new specific slug API
    axios.get("http://localhost:5000/api/cms/about")
      .then((res) => {
        // res.data is now the single object returned from the backend
        setPage(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching about page:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-5"><h5>Loading...</h5></div>;
  
  if (!page) return (
    <div className="text-center mt-5">
      <h3>Page Not Found</h3>
      <p>Ensure you have a page with the slug <b>about</b> in your CMS dashboard.</p>
    </div>
  );

  return (
    <div className="container my-5">
      {page.image && (
        <img 
          src={`http://localhost:5000/cmsuploads/${page.image}`} 
          className="img-fluid rounded mb-4 shadow-sm" 
          alt={page.name} 
          style={{ width: '100%', maxHeight: '450px', objectFit: 'cover' }}
        />
      )}
      
      <h1 className="fw-bold mb-4">{page.name}</h1>
      
      <div 
        className="lh-lg cms-content" 
        dangerouslySetInnerHTML={{ __html: page.content }} 
      />
    </div>
  );
}