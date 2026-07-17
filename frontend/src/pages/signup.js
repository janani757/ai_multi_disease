import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://127.0.0.1:5000";

export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "doctor"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await axios.post(
        `${API}/signup`,
        form
      );

      alert(
        "Signup Successful"
      );

      navigate("/login");

    } catch (err) {

      alert(
        err?.response?.data?.error ||
        "Signup Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a"
      }}
    >

      <form
        onSubmit={handleSubmit}
        style={{
          width: "420px",
          background: "#1e293b",
          padding: "40px",
          borderRadius: "12px",
          color: "white"
        }}
      >

        <h1>
          🏥 Hospital Signup
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "none"
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "none"
          }}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px"
          }}
        >

          <option value="doctor">
            Doctor
          </option>

          <option value="admin">
            Admin
          </option>

        </select>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          {
            loading
              ? "Creating..."
              : "Create Account"
          }
        </button>

        <p
          style={{
            marginTop: "20px"
          }}
        >
          Already have an account?
          {" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </form>

    </div>

  );

}