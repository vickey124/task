import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages.js/Login";
import Signup from "./pages.js/Signup";          
import BookList from "./pages.js/Books/BookList";
import AddBook from "./pages.js/Books/AddBook";
import EditBook from "./pages.js/Books/EditBook";
import BookDetail from "./pages.js/Books/BookDetail";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={token ? "/books" : "/login"} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/books"
          element={token ? <BookList /> : <Navigate to="/login" />}/>
        <Route
          path="/books/add"
          element={token ? <AddBook /> : <Navigate to="/login" />}/>
        <Route path="/books/edit/:id" element={token ? <EditBook /> : <Navigate to="/login" />} />
        <Route path="/book/:id" element={token ? <BookDetail /> : <Navigate to="/login" />} />

      </Routes>
    </Router>
  );
}
