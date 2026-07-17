import React from "react";

export default function RecentPatients({

    patients = []

}) {

    return (

        <div
            style={{
                background: "#ffffff",
                borderRadius: 12,
                padding: 20,
                marginTop: 20,
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
        >

            <h2
                style={{
                    marginBottom: 20
                }}
            >
                Recent Patients
            </h2>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr
                        style={{
                            background: "#1976d2",
                            color: "#ffffff"
                        }}
                    >

                        <th style={styles.header}>ID</th>

                        <th style={styles.header}>Name</th>

                        <th style={styles.header}>Age</th>

                        <th style={styles.header}>Gender</th>

                        <th style={styles.header}>Disease</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        patients.length > 0 ?

                        patients.map((patient) => (

                            <tr
                                key={patient.id}
                            >

                                <td style={styles.cell}>
                                    {patient.id}
                                </td>

                                <td style={styles.cell}>
                                    {patient.name}
                                </td>

                                <td style={styles.cell}>
                                    {patient.age}
                                </td>

                                <td style={styles.cell}>
                                    {patient.gender}
                                </td>

                                <td style={styles.cell}>
                                    {patient.disease}
                                </td>

                            </tr>

                        ))

                        :

                        (

                            <tr>

                                <td
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: 25
                                    }}
                                >

                                    No Patients Found

                                </td>

                            </tr>

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}

const styles = {

    header: {

        padding: 12,

        textAlign: "left"

    },

    cell: {

        padding: 12,

        borderBottom: "1px solid #ddd"

    }

};