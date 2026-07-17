import React from "react";

function PatientTable({ patients, onEdit, onDelete }) {
  return (
    <table
      border="1"
      cellPadding="8"
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Phone</th>
          <th>Email</th>
          <th>Blood Group</th>
          <th>Address</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {patients.length === 0 ? (
          <tr>
            <td colSpan="9" align="center">
              No Patients Found
            </td>
          </tr>
        ) : (
          patients.map((patient) => (
            <tr key={patient.id}>
              <td>P{String(patient.id).padStart(3, "0")}</td>

              <td>{patient.name}</td>

              <td>{patient.age}</td>

              <td>{patient.gender}</td>

              <td>{patient.phone}</td>

              <td>{patient.email}</td>

              <td>{patient.blood_group}</td>

              <td>{patient.address}</td>

              <td>
                <button
                  onClick={() => onEdit(patient)}
                  style={{
                    marginRight: "8px",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(patient.id)}
                  style={{
                    background: "red",
                    color: "white",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default PatientTable;