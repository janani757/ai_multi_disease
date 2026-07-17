import React, { useState, useEffect } from "react";

const initialState = {

  name: "",

  age: "",

  gender: "",

  phone: "",

  email: "",

  address: "",

  blood_group: ""

};

function PatientForm({ save, edit }) {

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

        {edit ? "Update Patient" : "Add Patient"}

      </h2>

      <input
        name="name"
        placeholder="Patient Name"
        value={form.name}
        onChange={change}
      />

      <input
        name="age"
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={change}
      />

      <input
        name="gender"
        placeholder="Gender"
        value={form.gender}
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
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={change}
      />

      <input
        name="blood_group"
        placeholder="Blood Group"
        value={form.blood_group}
        onChange={change}
      />

      <br />
      <br />

      <button onClick={submit}>

        {edit ? "Update Patient" : "Add Patient"}

      </button>

    </div>

  );

}

export default PatientForm;