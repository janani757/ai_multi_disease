class Config:

    SQLALCHEMY_DATABASE_URI = "sqlite:///hospital.db"

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    JWT_SECRET_KEY = "ai-hospital-secret-key"