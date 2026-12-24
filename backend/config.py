import os
from datetime import timedelta


class Config:

    DATABASE_URL = os.getenv("DATABASE_URL")

    if DATABASE_URL:
        SQLALCHEMY_DATABASE_URI = DATABASE_URL.replace(
            "postgres://", "postgresql://", 1
        )
    else:
        SQLALCHEMY_DATABASE_URI = "sqlite:///hospital.db"

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    DATABASE_HOSTADDR = os.getenv("DATABASE_HOSTADDR")
    SQLALCHEMY_ENGINE_OPTIONS = (
        {"connect_args": {"hostaddr": DATABASE_HOSTADDR}}
        if DATABASE_HOSTADDR
        else {}
    )

    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY",
        "local-development-secret-change-before-deploy"
    )

    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)

