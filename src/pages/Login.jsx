import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authServices from "../services/authServices";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();   // <-- IMPORTANT

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (!form.email || !form.password) {
      setErr("All fields are required");
      return;
    }

    try {
      const res = await authServices.login(form);
      const token = res.data.token;
      const user = res.data.user;
      login(user, token); 
      setMsg(res.data.message);

      setTimeout(() => navigate("/dashboard"), 800);

    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      setErr(message);
      setMsg("");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card p-4 shadow-sm" style={{ width: "400px" }}>
        <h3 className="mb-4 text-center">Login</h3>

        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-danger">{err}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              className="form-control mb-3"
              type="email"
              placeholder="Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <input
              className="form-control mb-3"
              type="password"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>
        </form>

        <p className="mt-3 text-center">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

