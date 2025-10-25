import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const API_URL = "http://localhost:5000/api/students";

const StudentForm = () => {
  const [student, setStudent] = useState({ name: "",email: "",course: "",batch: "",grade: "",
  });
  const navigate = useNavigate();
  const { id } = useParams();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`${API_URL}/${id}`, student);
        toast.success("Student updated successfully");
      } else {
        await axios.post(API_URL, student);
        toast.success("Student added successfully");
      }
      navigate("/");
    } catch (err) {
      toast.error("Failed to save student");
    }
  };

  useEffect(() => {
    if (id) {
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => setStudent(res.data))
        .catch(() => toast.error("Failed to fetch student details"));
    }
  }, [id]);

  return (
    <div className="card p-4 shadow-sm">
      <h3 className="text-center mb-3">{id ? "Edit Student" : "Add Student"}</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input className="form-control"name="name"placeholder="Name"value={student.name}onChange={handleChange}required
          />
        </div>
        <div className="mb-2">
          <input className="form-control" name="email" placeholder="Email" value={student.email} onChange={handleChange} required
          />
        </div>
        <div className="mb-2">
          <input className="form-control" name="course" placeholder="Course" value={student.course} onChange={handleChange} required
          />
        </div>
        <div className="mb-2">
          <input className="form-control" name="batch" placeholder="Batch" value={student.batch} onChange={handleChange} required
          />
        </div>
        <div className="mb-3">
          <input className="form-control"name="grade"placeholder="Grade"value={student.grade}onChange={handleChange}
            required
          />
        </div>
        <button className="btn btn-success w-100">
          {id ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
