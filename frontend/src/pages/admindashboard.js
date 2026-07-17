import React, { useEffect, useState } from "react";

import DashboardCard from "../components/DashboardCard";
import AnalyticsChart from "../components/AnalyticsChart";
import RecentPatients from "../components/RecentPatients";

import adminService from "../services/adminService";

export default function AdminDashboard() {

    const [stats, setStats] = useState({

        patients: 0,

        doctors: 0,

        appointments: 0,

        predictions: 0,

        diseaseStats: []

    });

    const [patients, setPatients] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const dashboard =
                await adminService.getDashboardStats();

            const recentPatients =
                await adminService.getRecentPatients();

            setStats(dashboard);

            setPatients(recentPatients);

        }

        catch (err) {

            console.log(err);

            alert("Failed to load dashboard");

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div
                style={{
                    padding: 40,
                    textAlign: "center"
                }}
            >

                <h2>Loading Dashboard...</h2>

            </div>

        );

    }

    return (

        <div
            style={{
                padding: 30,
                background: "#f5f7fb",
                minHeight: "100vh"
            }}
        >

            <h1
                style={{
                    marginBottom: 30,
                    color: "#1976d2"
                }}
            >

                🏥 AI Hospital Admin Dashboard

            </h1>

            {/* =======================
                TOP CARDS
            ======================= */}

            <div
                style={{

                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(250px,1fr))",

                    gap: 20

                }}
            >

                <DashboardCard

                    title="Patients"

                    value={stats.patients}

                    type="patients"

                />

                <DashboardCard

                    title="Doctors"

                    value={stats.doctors}

                    type="doctors"

                />

                <DashboardCard

                    title="Appointments"

                    value={stats.appointments}

                    type="appointments"

                />

                <DashboardCard

                    title="AI Predictions"

                    value={stats.predictions}

                    type="predictions"

                />

            </div>

            {/* =======================
                ANALYTICS
            ======================= */}

            <div
                style={{
                    marginTop: 30
                }}
            >

                <AnalyticsChart

                    title="Disease Distribution"

                    data={stats.diseaseStats}

                />

            </div>

            {/* =======================
                RECENT PATIENTS
            ======================= */}

            <RecentPatients

                patients={patients}

            />

        </div>

    );

}