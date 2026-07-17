import React, { useEffect, useState } from "react";

import doctorService from "../services/doctorService";

import DoctorStatCard from "../components/DoctorStatCard";
import DoctorProfile from "../components/DoctorProfile";
import TodayAppointments from "../components/TodayAppointments";
import AssignedPatients from "../components/AssignedPatients";

export default function DoctorDashboard() {

    const [dashboard, setDashboard] = useState({

        patients: 0,

        appointments: 0,

        reports: 0,

        predictions: 0

    });

    const [doctor, setDoctor] = useState(null);

    const [appointments, setAppointments] = useState([]);

    const [patients, setPatients] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const dashboardData =
                await doctorService.getDashboard();

            const doctorData =
                await doctorService.getProfile();

            const appointmentData =
                await doctorService.getTodayAppointments();

            const patientData =
                await doctorService.getPatients();

            setDashboard(dashboardData);

            setDoctor(doctorData);

            setAppointments(appointmentData);

            setPatients(patientData);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load Doctor Dashboard");

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div
                style={{
                    textAlign: "center",
                    padding: 60
                }}
            >

                <h2>Loading Doctor Dashboard...</h2>

            </div>

        );

    }

    return (

        <div
            style={{
                padding: 30,
                background: "#f4f7fb",
                minHeight: "100vh"
            }}
        >

            <h1
                style={{
                    color: "#1976d2",
                    marginBottom: 30
                }}
            >

                🩺 Doctor Dashboard

            </h1>

            {/* ===========================
                Statistics
            ============================ */}

            <div
                style={{

                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(230px,1fr))",

                    gap: 20

                }}
            >

                <DoctorStatCard

                    title="Assigned Patients"

                    value={dashboard.patients}

                    type="patients"

                />

                <DoctorStatCard

                    title="Today's Appointments"

                    value={dashboard.appointments}

                    type="appointments"

                />

                <DoctorStatCard

                    title="Medical Reports"

                    value={dashboard.reports}

                    type="reports"

                />

                <DoctorStatCard

                    title="AI Predictions"

                    value={dashboard.predictions}

                    type="predictions"

                />

            </div>

            {/* ===========================
                Doctor Profile
            ============================ */}

            <div
                style={{
                    marginTop: 30
                }}
            >

                <DoctorProfile

                    doctor={doctor}

                />

            </div>

            {/* ===========================
                Today's Appointments
            ============================ */}

            <TodayAppointments

                appointments={appointments}

            />

            {/* ===========================
                Assigned Patients
            ============================ */}

            <AssignedPatients

                patients={patients}

            />

        </div>

    );

}