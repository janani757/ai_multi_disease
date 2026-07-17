import React, { useEffect, useState } from "react";
import socket from "../socket";

export default function Notifications() {

    const [messages, setMessages] = useState([]);

    useEffect(() => {

        socket.on("appointment_created", (data) => {

            setMessages((prev) => [
                ...prev,
                "📅 New Appointment: " + data.patient_name
            ]);

        });

        socket.on("appointment_update", (data) => {

            setMessages((prev) => [
                ...prev,
                "🔔 Appointment Updated ID: " + data.id
            ]);

        });

        socket.on("notification", (data) => {

            setMessages((prev) => [
                ...prev,
                data.message
            ]);

        });

    }, []);

    return (

        <div style={{
            position: "fixed",
            right: "20px",
            top: "20px",
            width: "250px"
        }}>

            {messages.map((msg, i) => (

                <div key={i} style={{
                    background: "#111",
                    color: "#fff",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "8px"
                }}>

                    {msg}

                </div>

            ))}

        </div>

    );

}