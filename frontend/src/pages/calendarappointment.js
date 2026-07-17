import React, { useState, useEffect } from "react";
import API from "../api/api";

export default function CalendarAppointments() {

  const [form, setForm] = useState({
    name: "",
    doctor: "",
    date: ""
  });

  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const bookAppointment = async () => {
    try {
      await API.post("/appointments", form);
      loadAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📅 Calendar Appointment System</h1>

      <div style={{ display: "grid", gap: "10px", maxWidth: "300px" }}>

        <input
          placeholder="Patient Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Doctor Name"
          onChange={(e) => setForm({ ...form, doctor: e.target.value })}
        />

        <input
          type="date"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button onClick={bookAppointment}>
          Book Appointment
        </button>

      </div>

      <h2>📌 Appointments List</h2>

      {appointments.map((a, i) => (
        <div key={i} style={{
          background: "#111827",
          color: "white",
          padding: "10px",
          marginTop: "10px",
          borderRadius: "8px"
        }}>
          {a.name} → {a.doctor} → {a.date}
        </div>
      ))}

    </div>
  );
}