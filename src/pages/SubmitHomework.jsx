import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import homeworkServices from "../services/homeworkServices";

const SubmitHomework = () => {
  const { homeworkId } = useParams();
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setErr("Please upload a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      await homeworkServices.submitHomework(homeworkId, formData);

      setMsg("Homework submitted!");
      setTimeout(() => navigate("/homework"), 1000);

    } catch (error) {
      setErr("Submission failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <h3>Submit Homework</h3>

        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="file"
            className="form-control mb-3"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button className="btn btn-primary w-100" type="submit">
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default SubmitHomework;
