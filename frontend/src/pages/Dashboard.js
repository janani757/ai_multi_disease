import React, { useEffect, useState } from "react";

import { getPatients } from "../services/patientservice";
import { getDoctors } from "../services/doctorservice";
import { getAppointments } from "../services/appointmentservice";

function Dashboard() {

    const [patients, setPatients] = useState(0);
    const [doctors, setDoctors] = useState(0);
    const [appointments, setAppointments] = useState(0);

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        try {

            const p = await getPatients();
            const d = await getDoctors();
            const a = await getAppointments();

            setPatients(p.data.length);
            setDoctors(d.data.length);
            setAppointments(a.data.length);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div>

            <h1>Hospital Dashboard</h1>

            <div className="dashboard-grid">

                <div className="card">

                    <h2>{patients}</h2>

                    <p>Total Patients</p>

                </div>

                <div className="card">

                    <h2>{doctors}</h2>

                    <p>Total Doctors</p>

                </div>

                <div className="card">

                    <h2>{appointments}</h2>

                    <p>Total Appointments</p>

                </div>

                <div className="card">

                    <h2>3</h2>

                    <p>AI Disease Models</p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;