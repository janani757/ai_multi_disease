import React from "react";
import {
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaBirthdayCake,
    FaVenusMars,
    FaMapMarkerAlt
} from "react-icons/fa";

export default function PatientProfile({

    patient

}) {

    if (!patient) {

        return (

            <div
                style={{
                    background: "#ffffff",
                    padding: 20,
                    borderRadius: 12,
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                }}
            >

                Loading Patient Profile...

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

                    <FaUser />

                </div>

                <div>

                    <h2
                        style={{
                            margin: 0
                        }}
                    >

                        {patient.name}

                    </h2>

                    <p
                        style={{
                            color: "#666",
                            marginTop: 8
                        }}
                    >

                        Patient ID : {patient.id}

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

                    icon={<FaEnvelope />}

                    label="Email"

                    value={patient.email}

                />

                <Info

                    icon={<FaPhoneAlt />}

                    label="Phone"

                    value={patient.phone}

                />

                <Info

                    icon={<FaBirthdayCake />}

                    label="Age"

                    value={patient.age}

                />

                <Info

                    icon={<FaVenusMars />}

                    label="Gender"

                    value={patient.gender}

                />

                <Info

                    icon={<FaMapMarkerAlt />}

                    label="Address"

                    value={patient.address}

                />

                <Info

                    icon={<FaUser />}

                    label="Blood Group"

                    value={patient.blood_group}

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

                <strong>

                    {label}

                </strong>

                <br />

                {value}

            </div>

        </div>

    );

}