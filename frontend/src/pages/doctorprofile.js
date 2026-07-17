import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const API = "http://127.0.0.1:5000";

export default function DoctorProfile() {

    const [doctor, setDoctor] = useState({

        username: "",
        role: "",
        email: "",
        specialization: "General Physician",
        experience: "5 Years",
        phone: "",
        hospital: "AI Hospital"

    });

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(

                `${API}/auth/profile`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setDoctor({

                ...doctor,

                username: res.data.username,
                role: res.data.role,
                email: res.data.email || "",
                phone: res.data.phone || ""

            });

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

                        padding: "30px",

                        background: "#f3f4f6",

                        minHeight: "100vh"

                    }}
                >

                    <h1>Doctor Profile</h1>

                    <div
                        style={{

                            background: "#fff",

                            borderRadius: "12px",

                            padding: "30px",

                            boxShadow: "0 4px 10px rgba(0,0,0,.1)",

                            width: "650px"

                        }}
                    >

                        <div
                            style={{

                                display: "flex",

                                alignItems: "center",

                                marginBottom: "20px"

                            }}
                        >

                            <img

                                src="https://cdn-icons-png.flaticon.com/512/387/387561.png"

                                alt="doctor"

                                width="100"

                            />

                            <div style={{ marginLeft: "20px" }}>

                                <h2>

                                    Dr. {doctor.username}

                                </h2>

                                <p>

                                    {doctor.specialization}

                                </p>

                            </div>

                        </div>

                        <hr />

                        <p>

                            <strong>Role :</strong>

                            {" "}

                            {doctor.role}

                        </p>

                        <p>

                            <strong>Email :</strong>

                            {" "}

                            {doctor.email || "Not Available"}

                        </p>

                        <p>

                            <strong>Phone :</strong>

                            {" "}

                            {doctor.phone || "Not Available"}

                        </p>

                        <p>

                            <strong>Experience :</strong>

                            {" "}

                            {doctor.experience}

                        </p>

                        <p>

                            <strong>Hospital :</strong>

                            {" "}

                            {doctor.hospital}

                        </p>

                        <p>

                            <strong>Specialization :</strong>

                            {" "}

                            {doctor.specialization}

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}