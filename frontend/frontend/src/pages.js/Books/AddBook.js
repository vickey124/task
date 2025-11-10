import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [story, setStory] = useState("");
  const navigate = useNavigate();

  const handleAddBook = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access"); // JWT access token
    if (!token) {
      alert("You are not logged in!");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Correct JWT format
        },
        body: JSON.stringify({ title, author, price, story }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        alert("Book added successfully!");
        navigate("/books");
      } else {
        console.error("Add book failed:", data);
        alert("Error adding book: " + (data.detail || response.statusText));
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error: " + err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleAddBook}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Add Book</h2>

        <input
          type="text"
          placeholder="Title"
          className="border p-2 w-full mb-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Author"
          className="border p-2 w-full mb-3 rounded"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Write story..."
          className="border p-2 w-full mb-3 rounded h-24"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full mb-3 rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600"
        >
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;
