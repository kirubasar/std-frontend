import React, { useState } from "react";
import Navbar from "../components/Navbar";
import CardContainer from "../components/CardContainer";
import studentServices from "../services/studentServices";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    className: "",
    rollNumber: "",
    parentEmail: "",
  });

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    // Validation
    if (!form.name || !form.className || !form.rollNumber || !form.parentEmail) {
      setErr("All fields are required");
      return;
    }

    // ⭐ FINAL PAYLOAD (no userId)
    const payload = {
      name: form.name,
      className: form.className,
      rollNumber: Number(form.rollNumber),
      parentEmail: form.parentEmail,
    };

    console.log("FINAL PAYLOAD SENT:", payload);

    try {
      const res = await studentServices.createStudent(payload);

      console.log("STUDENT ADD RESPONSE:", res.data);

      setMsg("Student added successfully!");

      // Redirect after delay
      setTimeout(() => navigate("/students"), 1200);

    } catch (error) {
      console.log("STUDENT ADD ERROR:", error);
      setErr(error.response?.data?.message || "Failed to add student");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="Add Student">
          {msg && <div className="alert alert-success">{msg}</div>}
          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={handleSubmit}>
            
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Student Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Class (e.g., 10A)"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Roll Number"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Parent Email"
              value={form.parentEmail}
              onChange={(e) => setForm({ ...form, parentEmail: e.target.value })}
            />

            <button type="submit" className="btn btn-primary w-100">
              Add Student
            </button>
          
          </form>
        </CardContainer>
      </div>
    </>
  );
};

export default AddStudent;