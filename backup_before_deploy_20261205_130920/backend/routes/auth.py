
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
import bcrypt

from backend.extensions import db
from backend.models import User, Patient

auth_bp = Blueprint("auth", __name__)


# ==========================================
# REGISTER
# ==========================================

@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid JSON data"}), 400

    username = data.get("username") or data.get("email")
    password = data.get("password")
    name = data.get("name")

    if not isinstance(username, str) or not isinstance(password, str):
        return jsonify({
            "message": "Username/email and password are required"
        }), 400

    username = username.strip()

    if not username or not password:
        return jsonify({
            "message": "Username and password cannot be empty"
        }), 400

    if len(password.encode("utf-8")) > 72:
        return jsonify({
            "message": "Password must not exceed 72 bytes"
        }), 400

    if User.query.filter_by(username=username).first():
        return jsonify({
            "message": "User already exists"
        }), 409

    if not isinstance(name, str) or not name.strip():
        name = username

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    new_user = User(
        username=username,
        password=hashed_password,
        role="Patient"
    )

    try:
        print("REGISTER DATABASE:", db.engine.url.database)

        db.session.add(new_user)
        db.session.flush()

        new_patient = Patient(
            user_id=new_user.id,
            name=name.strip(),
            email=username
        )

        db.session.add(new_patient)
        db.session.commit()

        print("REGISTERED USER ID:", new_user.id)
        print("CREATED PATIENT ID:", new_patient.id)

        return jsonify({
            "message": "Registered Successfully",
            "user": {
                "id": new_user.id,
                "name": new_user.username,
                "role": new_user.role
            },
            "patient": {
                "id": new_patient.id,
                "name": new_patient.name,
                "user_id": new_patient.user_id
            }
        }), 201

    except Exception as e:
        db.session.rollback()

        print("REGISTRATION ERROR:", str(e))

        return jsonify({
            "message": "Registration failed"
        }), 500


# ==========================================
# LOGIN
# ==========================================

@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid JSON data"}), 400

    username = data.get("username") or data.get("email")
    password = data.get("password")

    if not isinstance(username, str) or not isinstance(password, str):
        return jsonify({
            "message": "Username/email and password are required"
        }), 400

    user = User.query.filter_by(
        username=username.strip()
    ).first()

    if user is None:
        return jsonify({
            "message": "Invalid username or password"
        }), 401

    if not bcrypt.checkpw(
        password.encode("utf-8"),
        user.password.encode("utf-8")
    ):
        return jsonify({
            "message": "Invalid username or password"
        }), 401

    access_token = create_access_token(
        identity=str(user.id)
    )

    return jsonify({
        "message": "Login Successful",
        "access_token": access_token,
        "user": {
            "id": user.id,
            "name": user.username,
            "role": user.role
        }
    }), 200
s