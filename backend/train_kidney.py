import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

df = pd.read_csv("../datasets/kidney_disease_dataset.csv")

replace_map = {
    "yes": 1,
    "no": 0,
    "normal": 0,
    "abnormal": 1,
    "present": 1,
    "not present": 0,
    "good": 0,
    "poor": 1,
    "low": 0,
    "moderate": 1,
    "high": 2
}

df = df.replace(replace_map)

target_map = {
    "No_Disease": 0,
    "Low_Risk": 1,
    "Medium_Risk": 1,
    "High_Risk": 1
}

df["Target"] = df["Target"].map(target_map)

for col in df.columns:
    df[col] = pd.to_numeric(df[col], errors="coerce")

df = df.fillna(df.median(numeric_only=True))

features = [
    "Age of the patient",
    "Blood pressure (mm/Hg)",
    "Specific gravity of urine",
    "Albumin in urine",
    "Sugar in urine",
    "Blood urea (mg/dl)",
    "Serum creatinine (mg/dl)",
    "Hemoglobin level (gms)",
    "Hypertension (yes/no)",
    "Diabetes mellitus (yes/no)",
    "Smoking status",
    "Body Mass Index (BMI)"
]

encoder = LabelEncoder()

df["Smoking status"] = encoder.fit_transform(df["Smoking status"])

X = df[features]
y = df["Target"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

model = RandomForestClassifier(
    n_estimators=400,
    random_state=42
)

model.fit(X_train, y_train)

os.makedirs("../models", exist_ok=True)

joblib.dump(model, "../models/kidney_model.pkl")
joblib.dump(scaler, "../models/kidney_scaler.pkl")
joblib.dump(features, "../models/kidney_features.pkl")
joblib.dump(encoder, "../models/kidney_smoking_encoder.pkl")

print("✅ Kidney Model Trained Successfully")