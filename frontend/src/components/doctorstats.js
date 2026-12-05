import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorStats() {

    const [stats, setStats] = useState({

        patients: 0,
        appointments: 0,
        pending: 0,
        predictions: 0

    });

    useEffect(() => {

        loadStats();

    }, []);

    const loadStats = async () => {

        try {

            const patientRes =
                await axios.get("http://127.0.0.1:5000/api/patients/");

            const appointmentRes =
                await axios.get("http://127.0.0.1:5000/api/appointments/");

            const appointments = appointmentRes.data;

            setStats({

                patients: patientRes.data.length,

                appointments: appointments.length,

                pending: appointments.filter(
                    (a) => a.status === "Pending"
                ).length,

                predictions: 0

            });

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "20px"
            }}
        >

            <div className="card">

                <h2>{stats.patients}</h2>

                <p>Total Patients</p>

            </div>

            <div className="card">

                <h2>{stats.appointments}</h2>

                <p>Appointments</p>

            </div>

            <div className="card">

                <h2>{stats.pending}</h2>

                <p>Pending</p>

            </div>

            <div className="card">

                <h2>{stats.predictions}</h2>

                <p>Predictions</p>

            </div>

        </div>

    );

}
