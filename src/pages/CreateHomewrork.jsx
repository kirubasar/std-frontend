import React, { useState } from "react";
import Navbar from "../components/Navbar";
import homeworkServices from "../services/homeworkServices";

const CreateHomework = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    className: "",
    subject: "",
    givenDate: "",
    dueDate: "",
  });

  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!form.title || !form.className || !form.dueDate) {
      setErr("Title, class and due date are required");
      return;
    }

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) =>
        formData.append(key, form[key])
      );
      if (file) formData.append("file", file);

      const res = await homeworkServices.createHomework(formData);

      setMsg("Homework created successfully!");
      setForm({
        title: "",
        description: "",
        className: "",
        subject: "",
        givenDate: "",
        dueDate: "",
      });
      setFile(null);
    } catch (error) {
      setErr("Failed to create homework");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "600px" }}>
        <h3>Create Homework</h3>

        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            className="form-control mb-3"
            type="text"
            placeholder="Class (e.g., 10A)"
            value={form.className}
            onChange={(e) =>
              setForm({ ...form, className: e.target.value })
            }
          />

          <input
            className="form-control mb-3"
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />

          <label>Given Date</label>
          <input
            className="form-control mb-3"
            type="date"
            value={form.givenDate}
            onChange={(e) =>
              setForm({ ...form, givenDate: e.target.value })
            }
          />

          <label>Due Date</label>
          <input
            className="form-control mb-3"
            type="date"
            value={form.dueDate}
            onChange={(e) =>
              setForm({ ...form, dueDate: e.target.value })
            }
          />

          <label>Attach File (optional)</label>
          <input
            className="form-control mb-3"
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button className="btn btn-primary w-100" type="submit">
            Create Homework
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateHomework;
