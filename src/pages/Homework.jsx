import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CardContainer from "../components/CardContainer";
import homeworkServices from "../services/homeworkServices";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Homework = () => {
  const [list, setList] = useState([]);
  const [err, setErr] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        const res = await homeworkServices.listHomework({className: user.className});
        setList(res.data.homework || []);
      } catch (e) {
        setErr("Failed to load homework");
      }
    })();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="Homework">
          <div className="d-flex justify-content-between mb-3">
            
            {/* Teacher & Admin can create homework */}
            {(user?.role === "teacher" || user?.role === "admin") && (
              <Link to="/homework/create" className="btn btn-primary">+ Create Homework</Link>
            )}
          </div>

          {err && <div className="alert alert-danger">{err}</div>}

          <table className="table table-hover">
            <thead className="table-dark">
              <tr>
                <th>Title</th><th>Class</th><th>Subject</th><th>Given</th><th>Due</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map(hw => (
                <tr key={hw._id}>
                  <td>{hw.title}</td>
                  <td>{hw.className}</td>
                  <td>{hw.subject}</td>
                  <td>{hw.givenDate ? new Date(hw.givenDate).toLocaleDateString() : "-"}</td>
                  <td>{hw.dueDate ? new Date(hw.dueDate).toLocaleDateString() : "-"}</td>
                  <td>
                    {/* Students submit */}
                    {user?.role === "student" && (
                      <Link to={`/homework/submit/${hw._id}`} className="btn btn-sm btn-success me-2">Submit</Link>
                    )}
                    {/* Teacher can grade (and view submissions) */}
                    {(user?.role === "teacher" || user?.role === "admin") && (
                      <Link to={`/homework/grade/${hw._id}`} className="btn btn-sm btn-warning">Grade</Link>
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

export default Homework;
