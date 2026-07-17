import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const API = "http://127.0.0.1:5000";

export default function DoctorPatients() {

    const [patients, setPatients] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadPatients();

    }, []);

    const loadPatients = async () => {

        try {

            const res = await axios.get(
                `${API}/patient/`
            );

            setPatients(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const filteredPatients = patients.filter((patient) =>

        patient.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        patient.disease
            .toLowerCase()
            .includes(search.toLowerCase())

    );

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

                    <h1>My Patients</h1>

                    <input

                        type="text"

                        placeholder="Search Patient..."

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                        style={{
                            width: "300px",
                            padding: "10px",
                            marginBottom: "20px",
                            borderRadius: "8px",
                            border: "1px solid #ccc"
                        }}

                    />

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

                                <th>Name</th>

                                <th>Age</th>

                                <th>Gender</th>

                                <th>Disease</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredPatients.length === 0 ?

                                (

                                    <tr>

                                        <td colSpan="5">

                                            No Patients Found

                                        </td>

                                    </tr>

                                )

                                :

                                filteredPatients.map((patient)=>(

                                    <tr key={patient.id}>

                                        <td>{patient.id}</td>

                                        <td>{patient.name}</td>

                                        <td>{patient.age}</td>

                                        <td>{patient.gender}</td>

                                        <td>{patient.disease}</td>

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