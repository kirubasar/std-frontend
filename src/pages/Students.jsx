import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CardContainer from "../components/CardContainer";
import studentServices from "../services/studentServices";
import { useAuth } from "../context/AuthContext";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [err, setErr] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await studentServices.getAllStudents(); // :contentReference[oaicite:5]{index=5}
        setStudents(res.data.students || []);
      } catch (e) {
        setErr("Failed to load students");
      }
    })();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete student?")) return;
    try {
      await studentServices.deleteStudent(id);
      setStudents(students.filter(s => s._id !== id));
    } catch (e) {
      setErr("Delete failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="Students">
          <div className="d-flex justify-content-between mb-3">
            <div></div>
            {/* Admin & Teacher can add student */}
            {(user?.role === "admin" || user?.role === "teacher") && (
              <Link to="/students/add" className="btn btn-primary">+ Add Student</Link>
            )}
          </div>

          {err && <div className="alert alert-danger">{err}</div>}

          <table className="table table-hover">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Roll</th>
                <th>Parent</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.className}</td>
                  <td>{s.rollNumber}</td>
                  <td>{s.parentEmail}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => navigate(`/students/update/${s._id}`)}>Edit</button>

                    {/* Only admin can delete; teacher cannot (as you requested earlier) */}
                    {user?.role === "admin" && (
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s._id)}>Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContainer>
      </div>
    </>
  );
};

export default Students;
