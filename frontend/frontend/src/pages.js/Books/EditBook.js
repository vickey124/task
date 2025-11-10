import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
    story: "",
  });
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/books/${id}/`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading book:", err);
        setLoading(false);
      });
  }, [id]);

  // ✅ Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/books/${id}/`,
        book,
        {
          headers: {
            "Content-Type": "application/json",
            
          },
        }
      );

      if (response.status === 200) {
        alert("Book updated successfully!");
        navigate(`/book/${id}`);
      }
    } catch (error) {
      console.error("Error updating book:", error);
      alert("Failed to update book");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5 text-secondary">Loading book...</div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card shadow border-0">
        <div className="card-header bg-warning text-white text-center">
          <h3 className="mb-0">
            <i className="bi bi-pencil-square me-2"></i>Edit Book
          </h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Title</label>
              <input
                type="text"
                className="form-control"
                value={book.title}
                onChange={(e) => setBook({ ...book, title: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Author</label>
              <input
                type="text"
                className="form-control"
                value={book.author}
                onChange={(e) => setBook({ ...book, author: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Price</label>
              <input
                type="number"
                className="form-control"
                value={book.price}
                onChange={(e) => setBook({ ...book, price: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Story</label>
              <textarea
                className="form-control"
                rows="5"
                value={book.story || ""}
                onChange={(e) => setBook({ ...book, story: e.target.value })}
              ></textarea>
            </div>

            <div className="d-flex justify-content-end mt-4">
              <button
                type="button"
                className="btn btn-secondary me-2"
                onClick={() => navigate(`/book/${id}`)}
              >
                <i className="bi bi-arrow-left me-1"></i>Cancel
              </button>
              <button type="submit" className="btn btn-success">
                <i className="bi bi-save me-2"></i>Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBook;
