import React, { useEffect, useState } from "react";
import axios from "axios";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts";

export default function SHAPChart({ patientId }) {

    const [data, setData] = useState([]);

    useEffect(() => {

        loadSHAP();

    }, [patientId]);

    const loadSHAP = async () => {

        try {

            const res = await axios.get(
                `http://127.0.0.1:5000/explain/patient/${patientId}`
            );

            const formatted = res.data.features.map((f, i) => ({

                feature: f,
                value: res.data.values[i]

            }));

            setData(formatted);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div>

            <h2>🧠 SHAP Feature Importance</h2>

            <BarChart width={500} height={300} data={data}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="feature" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="value" fill="#2563eb" />

            </BarChart>

        </div>

    );

}