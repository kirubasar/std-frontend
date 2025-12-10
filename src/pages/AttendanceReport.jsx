import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import studentServices from "../services/studentServices";
import attendanceServices from "../services/attendanceServices";

const AttendanceReport = () => {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [records, setRecords] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await studentServices.getAllStudents();
      setStudents(res.data.students);
    } catch (error) {
      setErr("Failed to load students");
    }
  };

  const loadReport = async () => {
    setMsg("");
    setErr("");
    setRecords([]);

    if (!studentId || !month || !year) {
      setErr("Please select student, month and year");
      return;
    }

    try {
      const res = await attendanceServices.getMonthlyReport(
        studentId,
        month,
        year
      );
      setRecords(res.data);

      if (res.data.length === 0) {
        setMsg("No attendance records found for this month.");
      }
    } catch (error) {
      setErr("Failed to load attendance report");
    }
  };

  // Count Present & Absent
  const totalPresent = records.filter((r) => r.status === "present").length;
  const totalAbsent = records.filter((r) => r.status === "absent").length;

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Monthly Attendance Report</h2>

        {msg && <div className="alert alert-info">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        {/* Filters */}
        <div className="row mt-4 mb-4">
          <div className="col-md-4">
            <select
              className="form-select"
              onChange={(e) => setStudentId(e.target.value)}
            >
              <option value="">Select Student</option>
              {students.map((std) => (
                <option value={std._id} key={std._id}>
                  {std.name} ({std.className})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="">Month</option>
              {Array.from({ length: 12 }).map((_, i) => (
                <option value={i + 1} key={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Year (e.g., 2025)"
              onChange={(e) => setYear(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={loadReport}>
              Load Report
            </button>
          </div>
        </div>

        {/* Report Table */}
        {records.length > 0 && (
          <>
            <table className="table table-bordered mt-3">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {records.map((r) => (
                  <tr key={r._id}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td
                      className={
                        r.status === "present"
                          ? "text-success fw-bold"
                          : "text-danger fw-bold"
                      }
                    >
                      {r.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Summary */}
            <div className="mt-3">
              <p>
                <strong>Total Present:</strong> {totalPresent}
              </p>
              <p>
                <strong>Total Absent:</strong> {totalAbsent}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default AttendanceReport;
