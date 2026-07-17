import React from "react";

function AppointmentTable({
  appointments,
  onDelete,
  onStatus
}) {
  return (
    <table border="1" cellPadding="8" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>Patient</th>
          <th>Doctor</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {appointments.length === 0 ? (
          <tr>
            <td colSpan="7" align="center">
              No Appointments Found
            </td>
          </tr>
        ) : (
          appointments.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.id}</td>

              <td>
                {appointment.patient_name}
              </td>

              <td>
                {appointment.doctor_name}
              </td>

              <td>{appointment.date}</td>

              <td>{appointment.time}</td>

              <td>{appointment.status}</td>

              <td>
                <button
                  onClick={() =>
                    onStatus(
                      appointment.id,
                      "Confirmed"
                    )
                  }
                >
                  Confirm
                </button>

                {" "}

                <button
                  onClick={() =>
                    onDelete(appointment.id)
                  }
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

export default AppointmentTable;