import eventlet
eventlet.monkey_patch()

import os

from flask import Flask
from flask_cors import CORS

from backend.extensions import db, jwt, bcrypt
from backend.socket_server import socketio

from backend.routes.auth import auth_bp
from backend.routes.patient import patient_bp
from backend.routes.doctor import doctor_bp
from backend.routes.appointment import appointment_bp
from backend.routes.predict import predict_bp
from backend.routes.history import history_bp
from backend.routes.analytics import analytics_bp
from backend.routes.chatbot import chatbot_bp
from backend.routes.reports import report_bp


def create_app():

    app = Flask(__name__)

    # ===============================
    # DATABASE CONFIGURATION
    # ===============================

    database_url = os.getenv("DATABASE_URL")

    if database_url:

        database_url = database_url.replace(
            "postgres://",
            "postgresql://",
            1
        )

        app.config["SQLALCHEMY_DATABASE_URI"] = database_url

        print("Using PostgreSQL Database")

    else:

        app.config["SQLALCHEMY_DATABASE_URI"] = (
            "sqlite:///hospital.db"
        )

        print("Using SQLite Database")

    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # ===============================
    # JWT CONFIG
    # ===============================

    app.config["JWT_SECRET_KEY"] = os.getenv(
        "JWT_SECRET_KEY",
        "ai-hospital-secret-key"
    )

    # ===============================
    # CORS
    # ===============================

    CORS(
        app,
        resources={
            r"/*": {
                "origins": "*"
            }
        }
    )

    # ===============================
    # INITIALIZE EXTENSIONS
    # ===============================

    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)

    # ===============================
    # REGISTER ROUTES
    # ===============================

    app.register_blueprint(auth_bp, url_prefix="/auth")
    app.register_blueprint(patient_bp, url_prefix="/patients")
    app.register_blueprint(doctor_bp, url_prefix="/doctors")
    app.register_blueprint(appointment_bp, url_prefix="/appointments")
    app.register_blueprint(predict_bp, url_prefix="/predict")
    app.register_blueprint(history_bp, url_prefix="/history")
    app.register_blueprint(analytics_bp, url_prefix="/analytics")
    app.register_blueprint(chatbot_bp, url_prefix="/chatbot")
    app.register_blueprint(report_bp, url_prefix="/reports")

    # ===============================
    # HEALTH CHECK
    # ===============================

    @app.route("/")
    def home():
        return {
            "status": "success",
            "message": "AI Multi Disease Backend is running"
        }, 200

    # ===============================
    # CREATE DATABASE TABLES
    # ===============================

    with app.app_context():
        db.create_all()

    # ===============================
    # SOCKET.IO
    # ===============================

    socketio.init_app(
        app,
        cors_allowed_origins="*"
    )

    return app


# ===============================
# GUNICORN ENTRY POINT
# ===============================

app = create_app()


# ===============================
# LOCAL RUN
# ===============================

if __name__ == "__main__":

    socketio.run(
        app,
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5000)),
        debug=False
    )