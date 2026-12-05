import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000/api/appointments/";

export default function PendingAppointments() {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        loadPending();

    }, []);

    const loadPending = async () => {

        try {

            const res = await axios.get(API);

            const pending = res.data.filter(

                (appointment) =>

                    appointment.status === "Pending"

            );

            setAppointments(pending);

        }

        catch (err) {

            console.log(err);

        }

    };

    const updateStatus = async (id, status) => {

        try {

            await axios.put(

                `${API}/${id}`,

                {

                    status: status

                }

            );

            loadPending();

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="dashboard-section">

            <h2>â³ Pending Appointment Requests</h2>

            <table className="dashboard-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Patient</th>

                        <th>Doctor</th>

                        <th>Date</th>

                        <th>Time</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        appointments.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="6">

                                        No Pending Appointments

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

                                            <button

                                                style={{

                                                    background: "#16a34a",

                                                    color: "white",

                                                    border: "none",

                                                    padding: "8px 14px",

                                                    borderRadius: "6px",

                                                    cursor: "pointer",

                                                    marginRight: "10px"

                                                }}

                                                onClick={() =>

                                                    updateStatus(

                                                        appointment.id,

                                                        "Approved"

                                                    )

                                                }

                                            >

                                                Approve

                                            </button>

                                            <button

                                                style={{

                                                    background: "#dc2626",

                                                    color: "white",

                                                    border: "none",

                                                    padding: "8px 14px",

                                                    borderRadius: "6px",

                                                    cursor: "pointer"

                                                }}

                                                onClick={() =>

                                                    updateStatus(

                                                        appointment.id,

                                                        "Rejected"

                                                    )

                                                }

                                            >

                                                Reject

                                            </button>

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
