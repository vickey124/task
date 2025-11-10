import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/books/${id}/`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching book:", err);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
  if (!window.confirm("Are you sure you want to delete this book?")) return;

  const token = localStorage.getItem("access");
  if (!token) {
    alert("You are not logged in!");
    navigate("/login");
    return;
  }

  try {
    await axios.delete(`http://127.0.0.1:8000/api/books/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    alert("Book deleted successfully!");
    navigate("/books");
  } catch (error) {
    console.error("Error deleting book:", error.response || error);
    alert(
      "Failed to delete book. Make sure you are logged in and have permission."
    );
  }
};


  if (loading) {
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading book details...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container text-center my-5">
        <h3 className="text-danger">Book not found.</h3>
        <button className="btn btn-outline-secondary mt-3" onClick={() => navigate("/books")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="mb-4">
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/books")}
        >
          <i className="bi bi-arrow-left me-2"></i>Back to Home
        </button>
      </div>

      <div className="card shadow border-0">
        <div className="card-header bg-primary bg-gradient text-white text-center py-4">
          <h1 className="fw-bold mb-0">{book.title}</h1>
        </div>

        <div className="card-body">
          <div className="row mb-4">
            <div className="col-md-6 mb-2">
              <div className="d-flex align-items-center">
                <i className="bi bi-person-circle text-primary me-2 fs-5"></i>
                <span>
                  <strong>Author:</strong> {book.author}
                </span>
              </div>
            </div>
            <div className="col-md-6 mb-2">
              <div className="d-flex align-items-center">
                <i className="bi bi-calendar-event text-primary me-2 fs-5"></i>
                <span>
                  <strong>Uploaded on:</strong>{" "}
                  {new Date(book.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-light rounded-3 p-4 mb-4">
            <p
              className="fs-6 lh-lg"
              style={{ whiteSpace: "pre-line", textAlign: "justify" }}
            >
              {book.story}
            </p>
          </div>

          <div className="d-flex justify-content-end mt-4">
           
           
            <button
              onClick={() => navigate(`/books/edit/${book.id}`)}
              className="btn btn-primary me-2"
            >
              <i className="bi bi-pencil-square me-2"></i>Edit
            </button>

            <button onClick={handleDelete} className="btn btn-danger">
              <i className="bi bi-trash me-2"></i>Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
