import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const API = "http://127.0.0.1:5000";

export default function DoctorAppointments() {

    const [appointments, setAppointments] = useState([]);

    const doctorName = localStorage.getItem("doctor_name") || "Doctor";

    useEffect(() => {

        loadAppointments();

    }, []);

    const loadAppointments = async () => {

        try {

            const res = await axios.get(
                `${API}/doctor/appointments/${doctorName}`
            );

            setAppointments(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const updateStatus = async (id, action) => {

        try {

            await axios.put(
                `${API}/doctor/${action}/${id}`
            );

            loadAppointments();

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ display: "flex" }}>

                <Sidebar />

                <div
                    style={{
                        flex: 1,
                        padding: "25px",
                        background: "#f3f4f6",
                        minHeight: "100vh"
                    }}
                >

                    <h1>Doctor Appointments</h1>

                    <table
                        style={{
                            width: "100%",
                            background: "#fff",
                            borderCollapse: "collapse",
                            borderRadius: "10px",
                            overflow: "hidden"
                        }}
                    >

                        <thead
                            style={{
                                background: "#2563eb",
                                color: "#fff"
                            }}
                        >

                            <tr>

                                <th>ID</th>

                                <th>Patient</th>

                                <th>Date</th>

                                <th>Time</th>

                                <th>Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                appointments.length === 0 ?

                                (

                                    <tr>

                                        <td colSpan="6">

                                            No Appointments

                                        </td>

                                    </tr>

                                )

                                :

                                appointments.map((item)=>(

                                    <tr key={item.id}>

                                        <td>{item.id}</td>

                                        <td>{item.patient_name}</td>

                                        <td>{item.date}</td>

                                        <td>{item.time}</td>

                                        <td>{item.status}</td>

                                        <td>

                                            {

                                                item.status==="pending" &&

                                                <>

                                                <button

                                                    onClick={()=>

                                                        updateStatus(

                                                            item.id,

                                                            "approve"

                                                        )

                                                    }

                                                    style={{

                                                        background:"#16a34a",

                                                        color:"#fff",

                                                        border:"none",

                                                        padding:"8px",

                                                        marginRight:"8px",

                                                        borderRadius:"5px",

                                                        cursor:"pointer"

                                                    }}

                                                >

                                                    Approve

                                                </button>

                                                <button

                                                    onClick={()=>

                                                        updateStatus(

                                                            item.id,

                                                            "reject"

                                                        )

                                                    }

                                                    style={{

                                                        background:"#dc2626",

                                                        color:"#fff",

                                                        border:"none",

                                                        padding:"8px",

                                                        borderRadius:"5px",

                                                        cursor:"pointer"

                                                    }}

                                                >

                                                    Reject

                                                </button>

                                                </>

                                            }

                                            {

                                                item.status==="approved" &&

                                                <button

                                                    onClick={()=>

                                                        updateStatus(

                                                            item.id,

                                                            "complete"

                                                        )

                                                    }

                                                    style={{

                                                        background:"#2563eb",

                                                        color:"#fff",

                                                        border:"none",

                                                        padding:"8px",

                                                        borderRadius:"5px",

                                                        cursor:"pointer"

                                                    }}

                                                >

                                                    Complete

                                                </button>

                                            }

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}