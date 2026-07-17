import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

# Load dataset
df = pd.read_csv("../datasets/diabetes_dataset.csv")

df = df.dropna()

# Encode categorical columns
label_gender = LabelEncoder()
label_smoking = LabelEncoder()

df["gender"] = label_gender.fit_transform(df["gender"])
df["smoking_history"] = label_smoking.fit_transform(df["smoking_history"])

# Features
features = [
    "age",
    "gender",
    "hypertension",
    "heart_disease",
    "smoking_history",
    "bmi",
    "hbA1c_level",
    "blood_glucose_level"
]

X = df[features]
y = df["diabetes"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Scale
scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Model
model = RandomForestClassifier(
    n_estimators=300,
    random_state=42
)

model.fit(X_train, y_train)

# Save
os.makedirs("../models", exist_ok=True)

joblib.dump(model, "../models/diabetes_model.pkl")
joblib.dump(scaler, "../models/diabetes_scaler.pkl")
joblib.dump(features, "../models/diabetes_features.pkl")
joblib.dump(label_gender, "../models/diabetes_gender_encoder.pkl")
joblib.dump(label_smoking, "../models/diabetes_smoking_encoder.pkl")

print("✅ Diabetes Model Trained Successfully")