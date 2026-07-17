import React, { useEffect, useState } from "react";

import patientService from "../services/patientService";

import PatientStatCard from "../components/PatientStatCard";
import PatientProfile from "../components/PatientProfile";
import MyAppointments from "../components/MyAppointments";
import PredictionHistory from "../components/PredictionHistory";

export default function PatientDashboard() {

    const [dashboard, setDashboard] = useState({

        appointments: 0,

        reports: 0,

        predictions: 0,

        health: "100%"

    });

    const [patient, setPatient] = useState(null);

    const [appointments, setAppointments] = useState([]);

    const [predictions, setPredictions] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const dashboardData =
                await patientService.getDashboard();

            const profileData =
                await patientService.getProfile();

            const appointmentData =
                await patientService.getAppointments();

            const predictionData =
                await patientService.getPredictionHistory();

            setDashboard(dashboardData);

            setPatient(profileData);

            setAppointments(appointmentData);

            setPredictions(predictionData);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load Patient Dashboard");

        }

        finally {

            setLoading(false);

        }

    };

    const downloadReport = async (predictionId) => {

        try {

            const blob =
                await patientService.downloadReport(predictionId);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = `Prediction_Report_${predictionId}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);

        }

        catch (err) {

            console.log(err);

            alert("Unable to download report");

        }

    };

    if (loading) {

        return (

            <div
                style={{
                    padding: 50,
                    textAlign: "center"
                }}
            >

                <h2>Loading Patient Dashboard...</h2>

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
                    color: "#1976d2",
                    marginBottom: 30
                }}
            >

                🏥 Patient Dashboard

            </h1>

            {/* Dashboard Cards */}

            <div
                style={{

                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(220px,1fr))",

                    gap: 20

                }}
            >

                <PatientStatCard

                    title="Appointments"

                    value={dashboard.appointments}

                    type="appointments"

                />

                <PatientStatCard

                    title="Reports"

                    value={dashboard.reports}

                    type="reports"

                />

                <PatientStatCard

                    title="AI Predictions"

                    value={dashboard.predictions}

                    type="predictions"

                />

                <PatientStatCard

                    title="Health Score"

                    value={dashboard.health}

                    type="health"

                />

            </div>

            {/* Profile */}

            <div
                style={{
                    marginTop: 30
                }}
            >

                <PatientProfile

                    patient={patient}

                />

            </div>

            {/* Appointments */}

            <MyAppointments

                appointments={appointments}

            />

            {/* Prediction History */}

            <PredictionHistory

                predictions={predictions}

                onDownloadReport={downloadReport}

            />

        </div>

    );

}