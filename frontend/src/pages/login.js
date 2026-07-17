import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    try {

      const res = await api.post("/auth/login", form);

      localStorage.setItem(
        "token",
        res.data.token || res.data.access_token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user || {})
      );

      navigate("/dashboard");

    } catch (err) {

      alert("Invalid Email or Password");

      console.log(err);

    }

  };

  return (

    <div style={{ width: 400, margin: "80px auto" }}>

      <h1>AI Hospital Login</h1>

      <form onSubmit={login}>

        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={change}
          style={{ width: "100%", padding: 12 }}
          required
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={change}
          style={{ width: "100%", padding: 12 }}
          required
        />

        <br />
        <br />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 12,
          }}
        >
          Login
        </button>

      </form>

      <br />

      <Link to="/register">
        Create New Account
      </Link>

    </div>

  );

}

export default Login;