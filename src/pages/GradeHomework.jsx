import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import homeworkServices from "../services/homeworkServices";
import Navbar from "../components/Navbar";

const GradeHomework = () => {
  const { homeworkId } = useParams();
  const [homework, setHomework] = useState(null);
  const [studentId, setStudentId] = useState("");
  const [grade, setGrade] = useState("");
  const [remarks, setRemarks] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    loadHomework();
  }, []);

  const loadHomework = async () => {
    try {
      const res = await homeworkServices.listHomework();
      console.log("HOMEWORK LIST:", res.data);
      console.log("ID FROM URL:", homeworkId);
      // find this homework
      const hw = res.data.homework.find((h) => h._id === homeworkId);

      if (!hw) {
        setErr("Homework not found");
        return;
      }

      setHomework(hw);
    } catch (error) {
      setErr("Failed to load homework");
    }
  };

  const submitGrade = async () => {
    setMsg("");
    setErr("");

    if (!studentId || !grade) {
      setErr("Student and grade are required");
      return;
    }

    try {
      await homeworkServices.gradeHomework(homeworkId, {
        studentId,
        grade,
        remarks,
      });

      setMsg("Grade submitted successfully!");
    } catch (error) {
      setErr("Failed to grade homework");
    }
  };

  if (!homework) return <div>Loading...</div>;

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Grade Homework</h2>

        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        {/* Student selection dropdown */}
        <label>Select Student</label>
        <select
          className="form-select mb-3"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        >
          <option value="">Choose student</option>

          {homework.submissions.map((s) => (
            <option key={s.studentId} value={s.studentId}>
              {s.studentName} ({s.studentId})
            </option>
          ))}
        </select>

        <input
          className="form-control mb-3"
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={submitGrade}>
          Submit Grade
        </button>
      </div>
    </>
  );
};

export default GradeHomework;
