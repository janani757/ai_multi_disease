import os
import joblib

PROJECT_ROOT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..")
)

MODEL_DIR = os.path.join(PROJECT_ROOT, "models")

diabetes = joblib.load(os.path.join(MODEL_DIR, "diabetes_model.pkl"))
cardio = joblib.load(os.path.join(MODEL_DIR, "cardio_model.pkl"))
kidney = joblib.load(os.path.join(MODEL_DIR, "kidney_model.pkl"))

print("Diabetes:", diabetes.n_features_in_)
print("Cardio:", cardio.n_features_in_)
print("Kidney:", kidney.n_features_in_)