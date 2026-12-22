
import os

from flask import Flask, jsonify
from flask_cors import CORS
from flask_socketio import SocketIO
from dotenv import load_dotenv

# Configuration and extensions
from backend.config import Config
from backend.extensions import db, jwt, migrate

# Route blueprints
from backend.routes.auth import auth_bp
from backend.routes.patient import patient_bp
from backend.routes.doctor import doctor_bp
from backend.routes.appointment import appointment_bp
from backend.routes.user import user_bp
from backend.routes.predict import predict_bp
from backend.routes.analytics import analytics_bp
from backend.routes.chatbot import chatbot_bp
from backend.routes.monitoring import monitoring_bp
from backend.routes.history import history_bp
from backend.routes.reports import report_bp


# Load environment variables
load_dotenv()

# Initialize Flask application
app = Flask(__name__)
app.config.from_object(Config)

# CORS configuration for Vercel frontend
allowed_origins = [
    "https://ai-multi-disease-nm2s.vercel.app",
    "https://ai-multi-disease.vercel.app",
    "https://ai-multi-disease-djxh.vercel.app",
]

CORS(
    app,
    resources={
        r"/*": {
            "origins": allowed_origins,
            "methods": [
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS",
            ],
            "allow_headers": [
                "Content-Type",
                "Authorization",
            ],
        }
    },
    supports_credentials=False,
)

# Initialize extensions
db.init_app(app)
jwt.init_app(app)
migrate.init_app(app, db)

# Initialize SocketIO
socketio = SocketIO(
    app,
    cors_allowed_origins=allowed_origins,
    async_mode="threading",
)


# Register API blueprints
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(patient_bp, url_prefix="/api/patients")
app.register_blueprint(doctor_bp, url_prefix="/api/doctors")
app.register_blueprint(appointment_bp, url_prefix="/api/appointments")
app.register_blueprint(user_bp, url_prefix="/api/users")

app.register_blueprint(predict_bp, url_prefix="/api/predict")
app.register_blueprint(analytics_bp, url_prefix="/api/analytics")
app.register_blueprint(chatbot_bp, url_prefix="/api/chatbot")
app.register_blueprint(monitoring_bp, url_prefix="/api/monitoring")

app.register_blueprint(history_bp, url_prefix="/api/history")
app.register_blueprint(report_bp, url_prefix="/api/reports")


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": "AI Multi Disease Detection API Running",
        "status": "success",
    })


# Health check route
@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
    })


# Run application
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))

    socketio.run(
        app,
        host="0.0.0.0",
        port=port,
        debug=False,
    )
