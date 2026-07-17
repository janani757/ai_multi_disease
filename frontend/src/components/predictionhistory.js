import React from "react";

export default function PredictionHistory({

    predictions = [],

    onDownloadReport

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

                🤖 AI Prediction History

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

                        <th style={styles.header}>
                            ID
                        </th>

                        <th style={styles.header}>
                            Disease
                        </th>

                        <th style={styles.header}>
                            Prediction
                        </th>

                        <th style={styles.header}>
                            Probability
                        </th>

                        <th style={styles.header}>
                            Date
                        </th>

                        <th style={styles.header}>
                            Report
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        predictions.length > 0 ?

                        predictions.map((prediction) => (

                            <tr
                                key={prediction.id}
                            >

                                <td style={styles.cell}>
                                    {prediction.id}
                                </td>

                                <td style={styles.cell}>
                                    {prediction.disease}
                                </td>

                                <td style={styles.cell}>

                                    <span
                                        style={{
                                            color:
                                                prediction.prediction === "Positive"
                                                ? "#e53935"
                                                : "#43a047",

                                            fontWeight: "bold"
                                        }}
                                    >

                                        {prediction.prediction}

                                    </span>

                                </td>

                                <td style={styles.cell}>
                                    {prediction.probability}%
                                </td>

                                <td style={styles.cell}>
                                    {prediction.date}
                                </td>

                                <td style={styles.cell}>

                                    <button

                                        onClick={() =>
                                            onDownloadReport(prediction.id)
                                        }

                                        style={{
                                            background: "#1976d2",
                                            color: "#ffffff",
                                            border: "none",
                                            padding: "8px 14px",
                                            borderRadius: 6,
                                            cursor: "pointer"
                                        }}

                                    >

                                        📄 Download

                                    </button>

                                </td>

                            </tr>

                        ))

                        :

                        (

                            <tr>

                                <td
                                    colSpan="6"
                                    style={{
                                        textAlign: "center",
                                        padding: 25
                                    }}
                                >

                                    No Prediction History Available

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