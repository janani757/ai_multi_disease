
from flask import Blueprint, request, jsonify
import numpy as np

from backend.extensions import db
from backend.ml.load_models import loader
from backend.models import PredictionHistory

predict_bp = Blueprint("predict", __name__)


def risk_level(prob):
    if prob < 0.30:
        return "Low Risk"
    elif prob < 0.70:
        return "Medium Risk"
    return "High Risk"


def recommendation(risk, disease):
    if risk == "High Risk":
        return f"Immediate consultation recommended for {disease}"
    elif risk == "Medium Risk":
        return f"Regular monitoring recommended for {disease}"
    return "Maintain a healthy lifestyle."


@predict_bp.route("/<disease>", methods=["POST"])
def predict(disease):

    try:
        disease = disease.lower()

        if disease not in ["diabetes", "cardio", "kidney"]:
            return jsonify({"error": "Invalid disease"}), 404

        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({"error": "Invalid JSON input"}), 400

        print("\n==============================")
        print("Incoming Prediction Request")
        print("Disease:", disease)
        print("==============================")

        # Only one disease model is loaded at a time.
        with loader.use(disease) as model_data:

            model = model_data["model"]
            scaler = model_data["scaler"]
            features = model_data["features"]

            values = []

            for feature in features:

                # DIABETES
                if disease == "diabetes":

                    if feature == "gender":
                        values.append(
                            1 if str(data.get("gender", "")).lower() == "male" else 0
                        )
                        continue

                    if feature == "smoking_history":
                        smoke_map = {
                            "never": 0,
                            "former": 1,
                            "current": 2,
                            "ever": 3,
                            "not current": 4,
                            "no info": 5,
                            "yes": 2,
                            "no": 0
                        }

                        values.append(
                            smoke_map.get(
                                str(data.get("smoking_history", "")).lower(),
                                0
                            )
                        )
                        continue

                # CARDIO
                if disease == "cardio":

                    if feature == "gender":
                        values.append(
                            2 if str(data.get("gender", "")).lower() == "male" else 1
                        )
                        continue

                    if feature == "bmi":
                        height = float(data.get("height", 0)) / 100
                        weight = float(data.get("weight", 0))

                        bmi = 0

                        if height > 0:
                            bmi = round(weight / (height * height), 2)

                        values.append(bmi)
                        continue

                # KIDNEY
                if disease == "kidney":

                    if feature == "Hypertension (yes/no)":
                        values.append(
                            1 if str(data.get(feature, "")).lower() == "yes" else 0
                        )
                        continue

                    if feature == "Diabetes mellitus (yes/no)":
                        values.append(
                            1 if str(data.get(feature, "")).lower() == "yes" else 0
                        )
                        continue

                    if feature == "Smoking status":
                        values.append(
                            1 if str(data.get(feature, "")).lower()
                            in ["yes", "current"] else 0
                        )
                        continue

                values.append(float(data.get(feature, 0)))

            x = np.array(values, dtype=float).reshape(1, -1)

            x = scaler.transform(x)

            prediction = int(model.predict(x)[0])

            if not hasattr(model, "predict_proba"):
                raise ValueError(
                    "This model does not support probability prediction"
                )

            probabilities = model.predict_proba(x)[0]

            if len(probabilities) < 2:
                raise ValueError(
                    "Model does not provide two-class probabilities"
                )

            probability = float(probabilities[1])

            risk = risk_level(probability)
            advice = recommendation(risk, disease)

            # Save history while prediction result is available.
            patient_id = data.get("patient_id")

            if patient_id not in [None, ""]:

                history = PredictionHistory(
                    patient_id=int(patient_id),
                    disease=disease,
                    prediction=prediction,
                    probability=round(probability * 100, 2),
                    risk=risk,
                    recommendation=advice
                )

                db.session.add(history)
                db.session.commit()

                print("Prediction History Saved")

            else:
                print("Patient ID Missing")

            result = {
                "prediction": prediction,
                "probability": round(probability * 100, 2),
                "risk": risk,
                "recommendation": advice
            }

        # Model references are released after leaving loader.use()
        return jsonify(result), 200

    except Exception as e:

        db.session.rollback()

        print("Prediction Error:", str(e))

        return jsonify({
            "error": str(e)
        }), 500
