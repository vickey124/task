import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const BookList = () => {
  const [novels, setNovels] = useState([]);
  const [filteredNovels, setFilteredNovels] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/books/")
      .then((res) => {
        setNovels(res.data);
        setFilteredNovels(res.data); // Initialize filtered list
      })
      .catch((err) => console.error(err));
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  // Handle search input
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = novels.filter((book) => {
      return (
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        (book.price && book.price.toString().includes(term))
      );
    });

    setFilteredNovels(filtered);
  };

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 style={{ color: "#2c3e50" }}>📚 Book Collection</h1>

        <div>
          <Link to="/books/add" className="btn btn-primary me-2">
            <i className="bi bi-plus-circle me-1"></i> Add Book
          </Link>

          <button className="btn btn-danger" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1"></i> Logout
          </button>
        </div>
      </div>

      {/* ✅ Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search by title, author, or price..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="row g-4">
        {filteredNovels.map((novel) => (
          <div className="col-lg-4 col-md-6" key={novel.id}>
            <div className="card h-100 shadow-sm border-0">
              <div
                className="card-header"
                style={{ color: "white", backgroundColor: "#2c3e50" }}
              >
                <h5 className="card-title mb-0">
                  <Link
                    to={`/book/${novel.id}`}
                    className="text-white text-decoration-none"
                  >
                    <i className="bi bi-book-half me-2"></i>
                    {novel.title}
                  </Link>
                </h5>
              </div>

              <div className="card-body">
                <div className="mb-3">
                  <small style={{ color: "#2c3e50" }}>
                    <i className="bi bi-person me-1"></i>
                    <strong>Author:</strong> {novel.author || "Unknown"}
                  </small>
                  <br />
                  <small style={{ color: "#2c3e50" }}>
                    <i className="bi bi-currency-dollar me-1"></i>
                    <strong>Price:</strong> {novel.price || "0"}
                  </small>
                  <br />
                  
                </div>
                <p className="card-text" style={{ color: "#2c3e50" }}>
                  {novel.story && novel.story.length > 120
                    ? novel.story.slice(0, 120) + "..."
                    : novel.story}
                </p>
              </div>

              <div className="card-footer bg-transparent">
                <Link
                  to={`/book/${novel.id}`}
                  className="btn w-100 text-white"
                  style={{ backgroundColor: "#c39ff8" }}
                >
                  <i className="bi bi-arrow-right me-1"></i> Read More
                </Link>
              </div>
            </div>
          </div>
        ))}

        {filteredNovels.length === 0 && (
          <div className="text-center text-muted py-5">No books found.</div>
        )}
      </div>
    </div>
  );
};

export default BookList;
