
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", form);

      alert("Registration Successful! Please Login.");

      navigate("/login");

    } catch (err) {
      console.error("Registration error:", err);

      alert(
        err.response?.data?.message ||
        "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: 450, margin: "80px auto" }}>
      <h1>Create Account</h1>

      <form onSubmit={register}>
        <br />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={change}
          style={{ width: "100%", padding: 12 }}
          required
        />

        <br />
        <br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={change}
          style={{ width: "100%", padding: 12 }}
          minLength={8}
          required
        />

        <br />
        <br />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 12,
          }}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <br />

      <Link to="/login">
        Already have an account? Login
      </Link>
    </div>
  );
}

export default Register;
