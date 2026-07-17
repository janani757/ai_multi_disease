import React from "react";

function DoctorTable({

  doctors,

  onEdit,

  onDelete,

  onView

}) {

  return (

    <table

      border="1"

      cellPadding="8"

      style={{

        width: "100%",

        borderCollapse: "collapse"

      }}

    >

      <thead>

        <tr>

          <th>ID</th>

          <th>Name</th>

          <th>Specialization</th>

          <th>Experience</th>

          <th>Availability</th>

          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {doctors.length === 0 ? (

          <tr>

            <td colSpan="6">

              No Doctors Found

            </td>

          </tr>

        ) : (

          doctors.map((doctor) => (

            <tr key={doctor.id}>

              <td>

                D{String(doctor.id).padStart(3, "0")}

              </td>

              <td>{doctor.name}</td>

              <td>{doctor.specialization}</td>

              <td>{doctor.experience} Years</td>

              <td>{doctor.availability}</td>

              <td>

                <button

                  onClick={() => onView(doctor)}

                >

                  View

                </button>

                <button

                  onClick={() => onEdit(doctor)}

                >

                  Edit

                </button>

                <button

                  onClick={() => onDelete(doctor.id)}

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

export default DoctorTable;