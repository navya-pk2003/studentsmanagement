import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import StudentForm from "./assets/components/StudentsForm";
import StudentList from "./assets/components/StudentsList";

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <h2 className="text-center mb-4">Student Management System</h2>
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/add" element={<StudentForm />} />
          <Route path="/edit/:id" element={<StudentForm />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </BrowserRouter>
  );
}

export default App;
