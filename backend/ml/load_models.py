import os
import joblib


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

PROJECT_ROOT = os.path.abspath(
    os.path.join(BASE_DIR, "..", "..")
)

MODEL_DIR = os.path.join(
    PROJECT_ROOT,
    "models"
)


class ModelLoader:

    def __init__(self):

        print("=" * 60)
        print("PROJECT ROOT :", PROJECT_ROOT)
        print("MODEL DIR    :", MODEL_DIR)
        print("=" * 60)


        # Store only file names initially
        # Actual models will load only when requested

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


        # Already loaded models will be stored here

        self.loaded_models = {}


        print("\nAI Model Loader Ready")
        print("Models will load on demand\n")



    def load_file(self, filename):

        filepath = os.path.join(
            MODEL_DIR,
            filename
        )


        print("Loading:", filepath)


        if not os.path.exists(filepath):

            raise FileNotFoundError(
                f"Model file not found: {filepath}"
            )


        return joblib.load(filepath)



    def get(self, disease):

        disease = disease.lower()


        if disease not in self.model_files:

            raise Exception(
                f"{disease} model not found"
            )


        # Return already loaded model

        if disease in self.loaded_models:

            return self.loaded_models[disease]



        print(
            f"\nLoading {disease} AI model..."
        )


        files = self.model_files[disease]


        model_data = {


            "model": self.load_file(
                files["model"]
            ),


            "scaler": self.load_file(
                files["scaler"]
            ),


            "features": self.load_file(
                files["features"]
            )

        }


        self.loaded_models[disease] = model_data


        print(
            f"{disease} model loaded successfully"
        )


        return model_data



# Single loader instance

loader = ModelLoader()