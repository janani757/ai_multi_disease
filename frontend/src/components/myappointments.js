import React from "react";

export default function MyAppointments({

    appointments = []

}) {

    return (

        <div
            style={{
                background: "#ffffff",
                borderRadius: 12,
                padding: 20,
                marginTop: 20,
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
        >

            <h2
                style={{
                    marginBottom: 20
                }}
            >

                📅 My Appointments

            </h2>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr
                        style={{
                            background: "#1976d2",
                            color: "#ffffff"
                        }}
                    >

                        <th style={styles.header}>
                            Appointment ID
                        </th>

                        <th style={styles.header}>
                            Doctor
                        </th>

                        <th style={styles.header}>
                            Date
                        </th>

                        <th style={styles.header}>
                            Time
                        </th>

                        <th style={styles.header}>
                            Status
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        appointments.length > 0 ?

                        appointments.map((appointment) => (

                            <tr
                                key={appointment.id}
                            >

                                <td style={styles.cell}>
                                    {appointment.id}
                                </td>

                                <td style={styles.cell}>
                                    {appointment.doctor_name}
                                </td>

                                <td style={styles.cell}>
                                    {appointment.date}
                                </td>

                                <td style={styles.cell}>
                                    {appointment.time}
                                </td>

                                <td style={styles.cell}>

                                    <span
                                        style={{
                                            padding: "6px 12px",
                                            borderRadius: 20,
                                            background:
                                                appointment.status === "completed"
                                                ? "#43a047"
                                                : appointment.status === "cancelled"
                                                ? "#e53935"
                                                : "#fb8c00",
                                            color: "#ffffff",
                                            fontSize: 13
                                        }}
                                    >

                                        {appointment.status}

                                    </span>

                                </td>

                            </tr>

                        ))

                        :

                        (

                            <tr>

                                <td
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: 25
                                    }}
                                >

                                    No Appointments Found

                                </td>

                            </tr>

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}

const styles = {

    header: {

        padding: 12,

        textAlign: "left"

    },

    cell: {

        padding: 12,

        borderBottom: "1px solid #ddd"

    }

};