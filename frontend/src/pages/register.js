import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e) => {

    e.preventDefault();

    try {

      await api.post("/auth/register", form);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {

      alert("Registration Failed");

      console.log(err);

    }

  };

  return (

    <div style={{ width: 450, margin: "80px auto" }}>

      <h1>Create Account</h1>

      <form onSubmit={register}>

        <br />

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={change}
          style={{ width: "100%", padding: 12 }}
          required
        />

        <br />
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
          Register
        </button>

      </form>

    </div>

  );

}

export default Register;