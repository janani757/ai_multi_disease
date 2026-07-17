import React, { useState, useEffect } from "react";
import { getPatients } from "../services/patientservice";

function PredictionForm({ disease, onPredict }) {

  const [patients, setPatients] = useState([]);

  const [form, setForm] = useState({});

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    setForm({});
  }, [disease]);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = () => {

    if (!form.patient_id) {
      alert("Please select a patient.");
      return;
    }

    onPredict(form);

    setForm({});
  };

  return (
    <div>

      <h2>{disease.toUpperCase()} Prediction</h2>

      <select
        name="patient_id"
        value={form.patient_id || ""}
        onChange={change}
      >
        <option value="">Select Patient</option>

        {patients.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} (ID : {p.id})
          </option>
        ))}
      </select>

      <br /><br />

      {disease === "diabetes" && (
        <>
          <input
            name="age"
            placeholder="Age"
            value={form.age || ""}
            onChange={change}
          />

          <input
            name="gender"
            placeholder="male/female"
            value={form.gender || ""}
            onChange={change}
          />

          <input
            name="hypertension"
            placeholder="0 or 1"
            value={form.hypertension || ""}
            onChange={change}
          />

          <input
            name="heart_disease"
            placeholder="0 or 1"
            value={form.heart_disease || ""}
            onChange={change}
          />

          <select
            name="smoking_history"
            value={form.smoking_history || ""}
            onChange={change}
          >
            <option value="">Smoking History</option>
            <option value="never">Never</option>
            <option value="former">Former</option>
            <option value="current">Current</option>
            <option value="ever">Ever</option>
            <option value="not current">Not Current</option>
            <option value="no info">No Info</option>
          </select>

          <input
            name="bmi"
            placeholder="BMI"
            value={form.bmi || ""}
            onChange={change}
          />

          <input
            name="hbA1c_level"
            placeholder="HbA1c"
            value={form.hbA1c_level || ""}
            onChange={change}
          />

          <input
            name="blood_glucose_level"
            placeholder="Blood Glucose"
            value={form.blood_glucose_level || ""}
            onChange={change}
          />
        </>
      )}

      {disease === "cardio" && (
        <>
          <input name="age" placeholder="Age" value={form.age || ""} onChange={change}/>
          <input name="gender" placeholder="male/female" value={form.gender || ""} onChange={change}/>
          <input name="height" placeholder="Height(cm)" value={form.height || ""} onChange={change}/>
          <input name="weight" placeholder="Weight(kg)" value={form.weight || ""} onChange={change}/>
          <input name="ap_hi" placeholder="Systolic BP" value={form.ap_hi || ""} onChange={change}/>
          <input name="ap_lo" placeholder="Diastolic BP" value={form.ap_lo || ""} onChange={change}/>
          <input name="cholesterol" placeholder="Cholesterol" value={form.cholesterol || ""} onChange={change}/>
          <input name="gluc" placeholder="Glucose" value={form.gluc || ""} onChange={change}/>
          <input name="smoke" placeholder="Smoke (0/1)" value={form.smoke || ""} onChange={change}/>
          <input name="alco" placeholder="Alcohol (0/1)" value={form.alco || ""} onChange={change}/>
          <input name="active" placeholder="Active (0/1)" value={form.active || ""} onChange={change}/>
        </>
      )}

      {disease === "kidney" && (
        <>
          <input name="Age of the patient" placeholder="Age" value={form["Age of the patient"] || ""} onChange={change}/>
          <input name="Blood pressure (mm/Hg)" placeholder="Blood Pressure" value={form["Blood pressure (mm/Hg)"] || ""} onChange={change}/>
          <input name="Specific gravity of urine" placeholder="Specific Gravity" value={form["Specific gravity of urine"] || ""} onChange={change}/>
          <input name="Albumin in urine" placeholder="Albumin" value={form["Albumin in urine"] || ""} onChange={change}/>
          <input name="Sugar in urine" placeholder="Sugar" value={form["Sugar in urine"] || ""} onChange={change}/>
          <input name="Blood urea (mg/dl)" placeholder="Blood Urea" value={form["Blood urea (mg/dl)"] || ""} onChange={change}/>
          <input name="Serum creatinine (mg/dl)" placeholder="Serum Creatinine" value={form["Serum creatinine (mg/dl)"] || ""} onChange={change}/>
          <input name="Hemoglobin level (gms)" placeholder="Hemoglobin" value={form["Hemoglobin level (gms)"] || ""} onChange={change}/>
          <input name="Hypertension (yes/no)" placeholder="yes/no" value={form["Hypertension (yes/no)"] || ""} onChange={change}/>
          <input name="Diabetes mellitus (yes/no)" placeholder="yes/no" value={form["Diabetes mellitus (yes/no)"] || ""} onChange={change}/>
          <input name="Smoking status" placeholder="yes/current/no" value={form["Smoking status"] || ""} onChange={change}/>
          <input name="Body Mass Index (BMI)" placeholder="BMI" value={form["Body Mass Index (BMI)"] || ""} onChange={change}/>
        </>
      )}

      <br /><br />

      <button onClick={submit}>
        Predict
      </button>

    </div>
  );
}

export default PredictionForm;