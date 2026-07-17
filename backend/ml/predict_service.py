import numpy as np

from backend.ml.load_models import loader


class PredictionService:

    @staticmethod
    def predict(disease, values):

        obj = loader.get(disease)

        model = obj["model"]

        scaler = obj["scaler"]

        features = obj["features"]

        if len(values) != len(features):

            raise Exception(

                f"{disease} expects {len(features)} features"

            )

        data = np.array(values).reshape(1, -1)

        scaled = scaler.transform(data)

        prediction = model.predict(scaled)[0]

        probability = float(

            model.predict_proba(scaled)[0][1]

        )

        return {

            "disease": disease,

            "prediction": int(prediction),

            "probability": round(probability * 100, 2),

            "features": features

        }
