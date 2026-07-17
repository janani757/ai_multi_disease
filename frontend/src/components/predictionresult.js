import React from "react";

function PredictionResult({ result }) {

    if (!result) return null;

    if (result.error) {

        return (

            <div className="prediction-card">

                <h2>Prediction Error</h2>

                <p>{result.error}</p>

            </div>

        );

    }

    return (

        <div className="prediction-card">

            <h2>AI Prediction Result</h2>

            <hr />

            <p>

                <strong>Status :</strong>{" "}

                {result.prediction === 1
                    ? "Positive"
                    : "Negative"}

            </p>

            <p>

                <strong>Probability :</strong>{" "}

                {result.probability}%

            </p>

            <p>

                <strong>Risk :</strong>{" "}

                {result.risk}

            </p>

            <p>

                <strong>Recommendation :</strong>

            </p>

            <p>

                {result.recommendation}

            </p>

        </div>

    );

}

export default PredictionResult;