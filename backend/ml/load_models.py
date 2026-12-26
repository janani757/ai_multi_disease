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
                "scaler": "diabetes_scaler.pkl",
                "features": "diabetes_features.pkl"
            },
            "cardio": {
                "scaler": "cardio_scaler.pkl",
                "features": "cardio_features.pkl"
            },
            "kidney": {
                "scaler": "kidney_scaler.pkl",
                "features": "kidney_features.pkl"
            }
        }
        self.lock = threading.Lock()
        print("AI Model Loader Ready", flush=True)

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
                compact_dir = os.path.join(MODEL_DIR, f"{disease}_compact")

                data = {
                    "model": StreamingForest(compact_dir),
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
