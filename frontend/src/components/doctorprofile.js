import React from "react";
import {
    FaUserMd,
    FaEnvelope,
    FaPhoneAlt,
    FaStethoscope,
    FaHospital,
    FaIdBadge
} from "react-icons/fa";

export default function DoctorProfile({

    doctor

}) {

    if (!doctor) {

        return (

            <div
                style={{
                    background: "#ffffff",
                    padding: 20,
                    borderRadius: 12,
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                }}
            >

                Loading Doctor Profile...

            </div>

        );

    }

    return (

        <div
            style={{
                background: "#ffffff",
                borderRadius: 12,
                padding: 25,
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
        >

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 20
                }}
            >

                <div
                    style={{
                        width: 90,
                        height: 90,
                        borderRadius: "50%",
                        background: "#1976d2",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "#ffffff",
                        fontSize: 40,
                        marginRight: 20
                    }}
                >

                    <FaUserMd />

                </div>

                <div>

                    <h2
                        style={{
                            margin: 0
                        }}
                    >

                        Dr. {doctor.name}

                    </h2>

                    <p
                        style={{
                            color: "#666",
                            marginTop: 8
                        }}
                    >

                        {doctor.specialization}

                    </p>

                </div>

            </div>

            <hr />

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 15,
                    marginTop: 20
                }}
            >

                <Info
                    icon={<FaIdBadge />}
                    label="Doctor ID"
                    value={doctor.id}
                />

                <Info
                    icon={<FaEnvelope />}
                    label="Email"
                    value={doctor.email}
                />

                <Info
                    icon={<FaPhoneAlt />}
                    label="Phone"
                    value={doctor.phone}
                />

                <Info
                    icon={<FaHospital />}
                    label="Department"
                    value={doctor.department}
                />

                <Info
                    icon={<FaStethoscope />}
                    label="Experience"
                    value={`${doctor.experience} Years`}
                />

                <Info
                    icon={<FaUserMd />}
                    label="Specialization"
                    value={doctor.specialization}
                />

            </div>

        </div>

    );

}

function Info({

    icon,

    label,

    value

}) {

    return (

        <div
            style={{
                display: "flex",
                alignItems: "center",
                background: "#f7f7f7",
                padding: 12,
                borderRadius: 8
            }}
        >

            <div
                style={{
                    color: "#1976d2",
                    fontSize: 22,
                    marginRight: 12
                }}
            >

                {icon}

            </div>

            <div>

                <strong>{label}</strong>

                <br />

                {value}

            </div>

        </div>

    );

}