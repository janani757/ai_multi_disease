import React, { useState, useEffect } from "react";

const initialState = {
  name: "",
  specialization: "",
  experience: "",
  phone: "",
  email: "",
  availability: ""
};

function DoctorForm({ save, edit }) {

  const [form, setForm] = useState(initialState);

  useEffect(() => {

    if (edit) {
      setForm(edit);
    } else {
      setForm(initialState);
    }

  }, [edit]);

  const change = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };

  const submit = () => {

    save(form);

    setForm(initialState);

  };

  return (

    <div>

      <h2>

        {edit ? "Update Doctor" : "Add Doctor"}

      </h2>

      <input
        name="name"
        placeholder="Doctor Name"
        value={form.name}
        onChange={change}
      />

      <input
        name="specialization"
        placeholder="Specialization"
        value={form.specialization}
        onChange={change}
      />

      <input
        name="experience"
        placeholder="Experience"
        type="number"
        value={form.experience}
        onChange={change}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={change}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={change}
      />

      <input
        name="availability"
        placeholder="Availability"
        value={form.availability}
        onChange={change}
      />

      <br />
      <br />

      <button onClick={submit}>

        {edit ? "Update Doctor" : "Add Doctor"}

      </button>

    </div>

  );

}

export default DoctorForm;