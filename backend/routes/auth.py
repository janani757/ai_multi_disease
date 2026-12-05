from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
import bcrypt

from backend.extensions import db
from backend.models import User, Patient

auth_bp = Blueprint("auth", __name__)


def ensure_patient_schema():

    if db.engine.url.get_backend_name() == "sqlite":

        with db.engine.begin() as connection:

            print("AUTH DATABASE:", connection.exec_driver_sql(
                "PRAGMA database_list"
            ).fetchall())

            columns = connection.exec_driver_sql(
                "PRAGMA table_info(patients)"
            ).fetchall()

            names = [column[1] for column in columns]

            print("PATIENT COLUMNS BEFORE:", names)

            if not names:
                raise RuntimeError("patients table not found")

            if "user_id" not in names:
                connection.exec_driver_sql(
                    "ALTER TABLE patients ADD COLUMN user_id INTEGER REFERENCES users(id)"
                )

            columns = connection.exec_driver_sql(
                "PRAGMA table_info(patients)"
            ).fetchall()

            names = [column[1] for column in columns]

            print("PATIENT COLUMNS AFTER:", names)

            if "user_id" not in names:
                raise RuntimeError("user_id migration failed")


@auth_bp.route("/register", methods=["POST"])
def register():

    try:
        ensure_patient_schema()

        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({"message": "Invalid JSON"}), 400

        username = data.get("username") or data.get("email")
        password = data.get("password")
        name = data.get("name")

        if not isinstance(username, str) or not isinstance(password, str):
            return jsonify({"message": "Username and password required"}), 400

        username = username.strip().lower()

        if len(password) < 8 or len(password.encode("utf-8")) > 72:
            return jsonify({"message": "Password must be 8-72 bytes"}), 400

        existing = User.query.filter(
            db.func.lower(User.username) == username
        ).first()

        if existing:
            return jsonify({"message": "User already exists"}), 409

        if not isinstance(name, str) or not name.strip():
            name = username

        hashed = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        user = User(
            username=username,
            password=hashed,
            role="Patient"
        )

        db.session.add(user)
        db.session.flush()

        patient = Patient(
            user_id=user.id,
            name=name.strip(),
            email=username,
            age=data.get("age"),
            gender=data.get("gender"),
            phone=data.get("phone"),
            address=data.get("address"),
            blood_group=data.get("blood_group")
        )

        db.session.add(patient)
        db.session.commit()

        return jsonify({
            "message": "Registered Successfully",
            "user": {
                "id": user.id,
                "name": user.username,
                "role": user.role
            },
            "patient": {
                "id": patient.id,
                "user_id": patient.user_id,
                "name": patient.name
            }
        }), 201

    except Exception as error:
        db.session.rollback()
        print("REGISTER ERROR:", repr(error))
        return jsonify({"message": "Registration failed"}), 500


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid JSON"}), 400

    username = data.get("username") or data.get("email")
    password = data.get("password")

    if not isinstance(username, str) or not isinstance(password, str):
        return jsonify({"message": "Username and password required"}), 400

    user = User.query.filter(
        db.func.lower(User.username) == username.strip().lower()
    ).first()

    if not user:
        return jsonify({"message": "Invalid username or password"}), 401

    try:
        valid = bcrypt.checkpw(
            password.encode("utf-8"),
            user.password.encode("utf-8")
        )
    except Exception:
        valid = False

    if not valid:
        return jsonify({"message": "Invalid username or password"}), 401

    token = create_access_token(
        identity=str(user.id),
        additional_claims={"role": user.role}
    )

    return jsonify({
        "message": "Login Successful",
        "access_token": token,
        "user": {
            "id": user.id,
            "name": user.username,
            "role": user.role
        }
    }), 200


@auth_bp.route("/health", methods=["GET"])
def auth_health():
    return jsonify({"status": "Authentication service running"}), 200
