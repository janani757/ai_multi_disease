
import os
import gc
import joblib
import threading
from contextlib import contextmanager
from backend.ml.compact_forest import StreamingForest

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

    def load_file(self, filename):
        path = os.path.join(MODEL_DIR, filename)
        if not os.path.isfile(path):
            raise FileNotFoundError(path)
        return joblib.load(path)

    @contextmanager
    def use(self, disease):
        disease = disease.lower()
        if disease not in self.model_files:
            raise ValueError(f"{disease} model not found")

        with self.lock:
            data = None
            try:
                files = self.model_files[disease]

                if disease == "cardio":
                    data = {
                        "model": StreamingForest(
                            os.path.join(MODEL_DIR, "cardio_compact")
                        ),
                        "scaler": self.load_file(files["scaler"]),
                        "features": self.load_file(files["features"])
                    }
                else:
                    data = {
                        "model": self.load_file(files["model"]),
                        "scaler": self.load_file(files["scaler"]),
                        "features": self.load_file(files["features"])
                    }

                yield data
            finally:
                if data is not None:
                    data.clear()
                del data
                gc.collect()

loader = ModelLoader()
