import { diseaseFields } from "../config/diseaseFields";

export default function DiseaseForm({
  disease,
  values,
  setValues
}) {

  const fields = diseaseFields[disease];

  return (
    <div className="form-card">

      <h2>{disease.toUpperCase()} Prediction</h2>

      {fields.map((field, index) => (

        <input
          key={index}
          type="number"
          placeholder={field}
          value={values[index] || ""}
          onChange={(e) => {

            const updated = [...values];
            updated[index] = e.target.value;

            setValues(updated);

          }}
        />

      ))}

    </div>
  );
}