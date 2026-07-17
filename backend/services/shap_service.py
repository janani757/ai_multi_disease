import shap
import joblib
import numpy as np
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_DIR = os.path.join(
    BASE_DIR,
    "..",
    "ml",
    "models"
)


class SHAPService:

    def __init__(self):

        self.models = {

            "diabetes": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "diabetes_model.pkl"
                )
            ),

            "cardio": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "cardio_rf_model.pkl"
                )
            ),

            "kidney": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "kidney_model.pkl"
                )
            )

        }

        self.scalers = {

            "diabetes": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "diabetes_scaler.pkl"
                )
            ),

            "cardio": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "cardio_scaler.pkl"
                )
            ),

            "kidney": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "kidney_scaler.pkl"
                )
            )

        }

        self.features = {

            "diabetes": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "diabetes_features.pkl"
                )
            ),

            "cardio": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "cardio_features.pkl"
                )
            ),

            "kidney": joblib.load(
                os.path.join(
                    MODEL_DIR,
                    "kidney_features.pkl"
                )
            )

        }

    def explain(self, disease, values):

        model = self.models[disease]

        scaler = self.scalers[disease]

        feature_names = self.features[disease]

        values = np.array(values).reshape(1, -1)

        scaled = scaler.transform(values)

        explainer = shap.TreeExplainer(model)

        shap_values = explainer.shap_values(scaled)

        if isinstance(shap_values, list):
            shap_values = shap_values[1][0]
        else:
            shap_values = shap_values[0]

        explanation = []

        for i in range(len(feature_names)):

            explanation.append({

                "feature": feature_names[i],

                "value": float(values[0][i]),

                "importance": round(
                    float(shap_values[i]),
                    5
                )

            })

        explanation.sort(

            key=lambda x: abs(x["importance"]),

            reverse=True

        )

        return explanation


service = SHAPService()