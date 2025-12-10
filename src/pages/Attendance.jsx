import React, { useState } from "react";
import Navbar from "../components/Navbar";
import studentServices from "../services/studentServices";
import attendanceServices from "../services/attendanceServices";

const Attendance = () => {
  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const loadStudents = async () => {
    try {
      const res = await studentServices.getStudentsByClass(className);
      setStudents(res.data);

      // Set default = present
      const initial = {};
      res.data.forEach(std => {
        initial[std._id] = "present";
      });
      setAttendance(initial);

      setErr("");
    } catch (error) {
      setErr("Failed to load students");
    }
  };

  const handleStatus = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const submitAttendance = async () => {
    setMsg("");
    setErr("");

    try {
      const promises = students.map((std) => {
        const status = attendance[std._id] || "present";
        return attendanceServices.markAttendance({
          studentId: std._id,
          date: new Date(),
          status,
        });
      });

      await Promise.all(promises);
      setMsg("Attendance submitted successfully!");
    } catch (error) {
      setErr("Failed to submit attendance");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Mark Attendance</h2>

        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        <div className="d-flex mb-4">
          <input
            type="text"
            className="form-control w-25 me-2"
            placeholder="Enter Class (e.g., 10A)"
            onChange={(e) => setClassName(e.target.value)}
          />
          <button className="btn btn-primary" onClick={loadStudents}>
            Load Students
          </button>
        </div>

        {students.length > 0 && (
          <>
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((std) => (
                  <tr key={std._id}>
                    <td>{std.name}</td>
                    <td>{std.rollNumber}</td>
                    <td>
                      <select
                        className="form-select"
                        value={attendance[std._id] || "present"}
                        onChange={(e) =>
                          handleStatus(std._id, e.target.value)
                        }
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              className="btn btn-success w-100"
              onClick={submitAttendance}
            >
              Submit Attendance
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default Attendance;
