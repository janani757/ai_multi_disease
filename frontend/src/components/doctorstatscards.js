import React from "react";
import {
    FaUserInjured,
    FaCalendarCheck,
    FaFileMedical,
    FaRobot
} from "react-icons/fa";

const iconMap = {
    patients: <FaUserInjured />,
    appointments: <FaCalendarCheck />,
    reports: <FaFileMedical />,
    predictions: <FaRobot />
};

const colorMap = {
    patients: "#1976d2",
    appointments: "#43a047",
    reports: "#fb8c00",
    predictions: "#8e24aa"
};

export default function DoctorStatCard({

    title,

    value,

    type

}) {

    return (

        <div
            style={{
                background: "#ffffff",
                borderRadius: 12,
                padding: 20,
                boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                minHeight: 110
            }}
        >

            <div>

                <h4
                    style={{
                        margin: 0,
                        color: "#666"
                    }}
                >
                    {title}
                </h4>

                <h2
                    style={{
                        marginTop: 10,
                        color: colorMap[type]
                    }}
                >
                    {value}
                </h2>

            </div>

            <div
                style={{
                    fontSize: 42,
                    color: colorMap[type]
                }}
            >
                {iconMap[type]}
            </div>

        </div>

    );

}
