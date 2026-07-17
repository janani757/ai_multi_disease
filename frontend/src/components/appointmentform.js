import React, { useEffect, useState } from "react";

import {
  getPatients,
  getDoctors
} from "../services/appointmentservice";

function AppointmentForm({ save }) {

  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({

    patient_id: "",

    doctor_id: "",

    date: "",

    time: ""

  });

  useEffect(() => {

    load();

  }, []);

  const load = async () => {

    const p = await getPatients();

    const d = await getDoctors();

    setPatients(p.data);

    setDoctors(d.data);

  };

  const change = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };

  const submit = () => {

    if (
      !form.patient_id ||
      !form.doctor_id ||
      !form.date
    ) {

      alert("Fill all fields");

      return;

    }

    save(form);

    setForm({

      patient_id: "",

      doctor_id: "",

      date: "",

      time: ""

    });

  };

  return (

    <div>

      <h2>Book Appointment</h2>

      <select

        name="patient_id"

        value={form.patient_id}

        onChange={change}

      >

        <option value="">

          Select Patient

        </option>

        {patients.map((p) => (

          <option

            key={p.id}

            value={p.id}

          >

            {p.name} (P{String(p.id).padStart(3,"0")})

          </option>

        ))}

      </select>

      <br /><br />

      <select

        name="doctor_id"

        value={form.doctor_id}

        onChange={change}

      >

        <option value="">

          Select Doctor

        </option>

        {doctors.map((d) => (

          <option

            key={d.id}

            value={d.id}

          >

            {d.name} ({d.specialization})

          </option>

        ))}

      </select>

      <br /><br />

      <input

        type="date"

        name="date"

        value={form.date}

        onChange={change}

      />

      <br /><br />

      <input

        type="time"

        name="time"

        value={form.time}

        onChange={change}

      />

      <br /><br />

      <button onClick={submit}>

        Book Appointment

      </button>

    </div>

  );

}

export default AppointmentForm;