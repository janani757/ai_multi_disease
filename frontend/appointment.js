import React, { useState, useEffect } from "react";
import API from "../api/api";

export default function Appointments() {

  const [form, setForm] = useState({
    name: "",
    doctor: "",
    date: ""
  });

  const [list, setList] = useState([]);

  const load = async () => {
    const res = await API.get("/appointments");
    setList(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const book = async () => {
    await API.post("/appointments", form);
    load();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📅 Appointment Booking</h1>

      <input placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Doctor"
        onChange={e => setForm({ ...form, doctor: e.target.value })} />

      <input placeholder="Date"
        onChange={e => setForm({ ...form, date: e.target.value })} />

      <button onClick={book}>Book</button>

      <h2>Appointments</h2>

      {list.map((a, i) => (
        <div key={i}>
          {a.name} → {a.doctor} → {a.date}
        </div>
      ))}
    </div>
  );
}