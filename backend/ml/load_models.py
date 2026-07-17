import os
import joblib


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

PROJECT_ROOT = os.path.abspath(
    os.path.join(BASE_DIR, "..", "..")
)

MODEL_DIR = os.path.join(PROJECT_ROOT, "models")


class ModelLoader:

    def __init__(self):

        print("=" * 60)
        print("PROJECT ROOT :", PROJECT_ROOT)
        print("MODEL DIR    :", MODEL_DIR)
        print("=" * 60)

        self.models = {}

        self.models["diabetes"] = {
            "model": self.load_file("diabetes_model.pkl"),
            "scaler": self.load_file("diabetes_scaler.pkl"),
            "features": self.load_file("diabetes_features.pkl")
        }

        self.models["cardio"] = {
            "model": self.load_file("cardio_model.pkl"),
            "scaler": self.load_file("cardio_scaler.pkl"),
            "features": self.load_file("cardio_features.pkl")
        }

        self.models["kidney"] = {
            "model": self.load_file("kidney_model.pkl"),
            "scaler": self.load_file("kidney_scaler.pkl"),
            "features": self.load_file("kidney_features.pkl")
        }

        print("\nAll AI Models Loaded Successfully.\n")

    def load_file(self, filename):

        filepath = os.path.join(
            MODEL_DIR,
            filename
        )

        print("Loading :", filepath)

        if not os.path.exists(filepath):
            raise FileNotFoundError(
                f"\nModel file not found:\n{filepath}"
            )

        return joblib.load(filepath)

    def get(self, disease):

        disease = disease.lower()

        if disease not in self.models:
            raise Exception(f"{disease} model not found")

        return self.models[disease]


loader = ModelLoader()