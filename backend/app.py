import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_socketio import SocketIO
from dotenv import load_dotenv

from config import Config
from database import db

# Blueprints
from auth import auth_bp
from patient import patient_bp
from routes.predict import predict_bp
from routes.analytics import analytics_bp
from routes.chatbot import chatbot_bp
from routes.monitoring import monitoring_bp
from routes.mri import mri_bp

load_dotenv()

app = Flask(__name__)

# Config
app.config.from_object(Config)

# Extensions
CORS(app, resources={r"/*": {"origins": "*"}})

db.init_app(app)

jwt = JWTManager(app)

# Python 3.14 compatible SocketIO
socketio = SocketIO(
    app,
    cors_allowed_origins="*",
    async_mode="threading"
)

# Register APIs
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(patient_bp, url_prefix="/api/patients")
app.register_blueprint(predict_bp, url_prefix="/api/predict")
app.register_blueprint(analytics_bp, url_prefix="/api/analytics")
app.register_blueprint(chatbot_bp, url_prefix="/api/chatbot")
app.register_blueprint(monitoring_bp, url_prefix="/api/monitoring")
app.register_blueprint(mri_bp, url_prefix="/api/mri")


@app.route("/")
def home():
    return jsonify({
        "message": "AI Multi Disease Detection API Running",
        "status": "success"
    })


@app.route("/health")
def health():
    return jsonify({
        "status": "healthy"
    })


# Database initialization
with app.app_context():
    db.create_all()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))

    socketio.run(
        app,
        host="0.0.0.0",
        port=port
    )