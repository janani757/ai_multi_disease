
import os
import gc
import joblib
import threading
from contextlib import contextmanager

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, "..", ".."))
MODEL_DIR = os.path.join(PROJECT_ROOT, "models")


class ModelLoader:

    def __init__(self):
        self.model_files = {
            "diabetes": {
                "model": "diabetes_model.pkl",
                "scaler": "diabetes_scaler.pkl",
                "features": "diabetes_features.pkl"
            },
            "cardio": {
                "model": "cardio_model.pkl",
                "scaler": "cardio_scaler.pkl",
                "features": "cardio_features.pkl"
            },
            "kidney": {
                "model": "kidney_model.pkl",
                "scaler": "kidney_scaler.pkl",
                "features": "kidney_features.pkl"
            }
        }

        self.lock = threading.Lock()

        print("AI Model Loader Ready")
        print("Models will load one at a time")

    def load_file(self, filename):
        filepath = os.path.join(MODEL_DIR, filename)

        if not os.path.isfile(filepath):
            raise FileNotFoundError(
                f"Model file not found: {filepath}"
            )

        print("Loading:", filename)
        return joblib.load(filepath)

    @contextmanager
    def use(self, disease):
        disease = disease.lower()

        if disease not in self.model_files:
            raise ValueError(f"{disease} model not found")

        with self.lock:
            model_data = None

            try:
                print(f"Loading {disease} model...")

                files = self.model_files[disease]

                model_data = {
                    "model": self.load_file(files["model"]),
                    "scaler": self.load_file(files["scaler"]),
                    "features": self.load_file(files["features"])
                }

                print(f"{disease} model loaded successfully")

                yield model_data

            finally:
                if model_data is not None:
                    model_data.clear()
                    del model_data

                gc.collect()

                print(f"{disease} model cleanup completed")


loader = ModelLoader()
