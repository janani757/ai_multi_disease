import React, { useState } from "react";
import API from "../services/api";
import PredictionForm from "../components/PredictionForm";
import PredictionResult from "../components/PredictionResult";
import Reports from "./Reports";

export default function PredictionPage() {

    const [disease, setDisease] = useState("diabetes");

    const [result, setResult] = useState(null);

    const [shapData, setShapData] = useState([]);

    const [patient, setPatient] = useState({

        name: "",

        age: "",

        gender: "",

        doctor: ""

    });

    const featureMap = {

        diabetes: [

            "Pregnancies",
            "Glucose",
            "BloodPressure",
            "SkinThickness",
            "Insulin",
            "BMI",
            "DiabetesPedigreeFunction",
            "Age"

        ],

        cardio: [

            "Age",
            "Gender",
            "Cholesterol",
            "Glucose",
            "Smoking",
            "Alcohol",
            "Active",
            "Systolic BP",
            "Diastolic BP",
            "BMI"

        ],

        kidney: [

            "Age",
            "Blood Pressure",
            "Specific Gravity",
            "Albumin",
            "Sugar",
            "Blood Urea",
            "Serum Creatinine",
            "Hemoglobin"

        ]

    };

    const handlePatient = (e) => {

        setPatient({

            ...patient,

            [e.target.name]: e.target.value

        });

    };

    const predict = async (values) => {

        try {

            const prediction = await API.post(

                `/predict/${disease}`,

                {

                    features: values.map(Number)

                }

            );

            setResult(prediction.data);

            try {

                const shap = await API.post(

                    `/explain/${disease}`,

                    {

                        features: values.map(Number)

                    }

                );

                setShapData(shap.data);

            }

            catch {

                setShapData([]);

            }

        }

        catch (err) {

            console.log(err);

            alert("Prediction Failed");

        }

    };

    return (

        <div
            style={{
                maxWidth: "900px",
                margin: "auto",
                padding: "25px"
            }}
        >

            <h1>🏥 AI Hospital Prediction System</h1>

            <hr />

            <h2>Patient Details</h2>

            <input

                placeholder="Patient Name"

                name="name"

                value={patient.name}

                onChange={handlePatient}

            />

            <br /><br />

            <input

                placeholder="Age"

                name="age"

                type="number"

                value={patient.age}

                onChange={handlePatient}

            />

            <br /><br />

            <select

                name="gender"

                value={patient.gender}

                onChange={handlePatient}

            >

                <option value="">Gender</option>

                <option value="Male">Male</option>

                <option value="Female">Female</option>

            </select>

            <br /><br />

            <input

                placeholder="Doctor Name"

                name="doctor"

                value={patient.doctor}

                onChange={handlePatient}

            />

            <hr />

            <h2>Select Disease</h2>

            <select

                value={disease}

                onChange={(e) => {

                    setDisease(e.target.value);

                    setResult(null);

                    setShapData([]);

                }}

            >

                <option value="diabetes">

                    Diabetes

                </option>

                <option value="cardio">

                    Heart Disease

                </option>

                <option value="kidney">

                    Kidney Disease

                </option>

            </select>

            <PredictionForm

                disease={disease}

                featureNames={featureMap[disease]}

                onPredict={predict}

            />

            <PredictionResult

                result={result}

                shap={shapData}

            />

            {

                result && (

                    <Reports

                        patient={patient}

                        prediction={result}

                        shap={shapData}

                    />

                )

            }

        </div>

    );

}