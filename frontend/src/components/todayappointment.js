import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TodayAppointments() {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        loadAppointments();

    }, []);

    const loadAppointments = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:5000/appointment/"
            );

            const today = new Date().toISOString().split("T")[0];

            const todaysAppointments = res.data.filter(

                (appointment) =>

                    appointment.appointment_date === today

            );

            setAppointments(todaysAppointments);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="dashboard-section">

            <h2>📅 Today's Appointments</h2>

            <table className="dashboard-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Patient</th>

                        <th>Doctor</th>

                        <th>Date</th>

                        <th>Time</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        appointments.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="6">

                                        No Appointments Today

                                    </td>

                                </tr>

                            )

                            :

                            (

                                appointments.map((appointment) => (

                                    <tr key={appointment.id}>

                                        <td>{appointment.id}</td>

                                        <td>{appointment.patient_name}</td>

                                        <td>{appointment.doctor_name}</td>

                                        <td>{appointment.appointment_date}</td>

                                        <td>{appointment.appointment_time}</td>

                                        <td>

                                            <span
                                                style={{
                                                    color:
                                                        appointment.status === "Approved"
                                                            ? "green"
                                                            : appointment.status === "Rejected"
                                                            ? "red"
                                                            : "orange",
                                                    fontWeight: "bold"
                                                }}
                                            >
                                                {appointment.status}
                                            </span>

                                        </td>

                                    </tr>

                                ))

                            )

                    }

                </tbody>

            </table>

        </div>

    );

}