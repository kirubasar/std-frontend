import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CardContainer from "../components/CardContainer";
import { useParams, useNavigate } from "react-router-dom";
import studentServices from "../services/studentServices";

const UpdateStudent = () => {
  const { id } = useParams();  // student id from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    className: "",
    rollNumber: "",
    parentEmail: ""
  });

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  // ⭐ Step 1 - Load student details
  useEffect(() => {
    (async () => {
      try {
        const res = await studentServices.getStudent(id);
        console.log("STUDENT LOADED:", res.data);

        setForm({
          name: res.data.name,
          className: res.data.className,
          rollNumber: res.data.rollNumber,
          parentEmail: res.data.parentEmail
        });

        setLoading(false);
      } catch (error) {
        console.log("LOAD ERROR:", error);
        setErr("Student not found");
        setLoading(false);
      }
    })();
  }, [id]);

  // ⭐ Step 2 - Update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    try {
      const payload = {
        name: form.name,
        className: form.className,
        rollNumber: Number(form.rollNumber),
        parentEmail: form.parentEmail
      };

      const res = await studentServices.updateStudent(id, payload);
      console.log("UPDATE RESPONSE:", res.data);

      setMsg("Student updated successfully!");

      setTimeout(() => navigate("/students"), 1200);

    } catch (error) {
      console.log("UPDATE ERROR:", error);
      setErr(error.response?.data?.message || "Failed to update student");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="Edit Student">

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
              placeholder="Class"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Roll Number"
              value={form.rollNumber}
              onChange={(e) =>
                setForm({ ...form, rollNumber: e.target.value })
              }
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Parent Email"
              value={form.parentEmail}
              onChange={(e) =>
                setForm({ ...form, parentEmail: e.target.value })
              }
            />

            <button type="submit" className="btn btn-primary w-100">
              Update Student
            </button>
          </form>
        </CardContainer>
      </div>
    </>
  );
};

export default UpdateStudent;
