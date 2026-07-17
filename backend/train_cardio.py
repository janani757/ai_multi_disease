import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

df = pd.read_csv("../datasets/cardio_dataset.csv", sep=";")

df["bmi"] = df["weight"] / ((df["height"] / 100) ** 2)

features = [
    "age",
    "gender",
    "height",
    "weight",
    "bmi",
    "ap_hi",
    "ap_lo",
    "cholesterol",
    "gluc",
    "smoke",
    "alco",
    "active"
]

X = df[features]
y = df["cardio"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

model = RandomForestClassifier(
    n_estimators=300,
    random_state=42
)

model.fit(X_train, y_train)

os.makedirs("../models", exist_ok=True)

joblib.dump(model, "../models/cardio_model.pkl")
joblib.dump(scaler, "../models/cardio_scaler.pkl")
joblib.dump(features, "../models/cardio_features.pkl")

print("✅ Cardio Model Trained Successfully")