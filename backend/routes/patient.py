
from functools import wraps

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from backend.extensions import db
from backend.models import Patient, User


patient_bp = Blueprint("patient", __name__)


# ==========================================
# HELPER: GET CURRENT LOGGED-IN USER
# ==========================================

def get_current_user():

    identity = get_jwt_identity()

    try:
        user_id = int(identity)
    except (TypeError, ValueError):
        return None

    return db.session.get(User, user_id)


# ==========================================
# HELPER: ADMIN AUTHORIZATION
# ==========================================

def admin_required(function):

    @wraps(function)
    def wrapper(*args, **kwargs):

        user = get_current_user()

        if user is None:
            return jsonify({
                "message": "User account not found"
            }), 401

        if user.role.lower() != "admin":
            return jsonify({
                "message": "Admin access required"
            }), 403

        return function(*args, **kwargs)

    return wrapper


# ==========================================
# HELPER: FORMAT PATIENT DATA
# ==========================================

def patient_to_dict(patient):

    return {
        "id": patient.id,
        "user_id": patient.user_id,
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "phone": patient.phone,
        "email": patient.email,
        "address": patient.address,
        "blood_group": patient.blood_group,
        "created_at": (
            patient.created_at.isoformat()
            if patient.created_at else None
        )
    }


# ==========================================
# GET PATIENTS
# ADMIN: ALL PATIENTS
# PATIENT: OWN PROFILE ONLY
# ==========================================

@patient_bp.route("/", methods=["GET"])
@jwt_required()
def get_patients():

    user = get_current_user()

    if user is None:
        return jsonify({
            "message": "User account not found"
        }), 401

    if user.role.lower() == "admin":

        patients = Patient.query.order_by(
            Patient.id.desc()
        ).all()

    elif user.role.lower() == "patient":

        patients = Patient.query.filter_by(
            user_id=user.id
        ).all()

    else:
        return jsonify({
            "message": "Access denied"
        }), 403

    return jsonify([
        patient_to_dict(patient)
        for patient in patients
    ]), 200


# ==========================================
# GET MY PROFILE
# PATIENT: OWN PROFILE ONLY
# ==========================================

@patient_bp.route("/me", methods=["GET"])
@jwt_required()
def get_my_profile():

    user = get_current_user()

    if user is None:
        return jsonify({
            "message": "User account not found"
        }), 401

    if user.role.lower() != "patient":
        return jsonify({
            "message": "Patient access required"
        }), 403

    patient = Patient.query.filter_by(
        user_id=user.id
    ).first()

    if patient is None:
        return jsonify({
            "message": "Patient profile not found"
        }), 404

    return jsonify(
        patient_to_dict(patient)
    ), 200


# ==========================================
# GET SINGLE PATIENT
# ADMIN: ANY PATIENT
# PATIENT: OWN PROFILE ONLY
# ==========================================

@patient_bp.route("/<int:id>", methods=["GET"])
@jwt_required()
def get_patient(id):

    user = get_current_user()

    if user is None:
        return jsonify({
            "message": "User account not found"
        }), 401

    patient = Patient.query.get_or_404(id)

    if user.role.lower() == "admin":

        return jsonify(
            patient_to_dict(patient)
        ), 200

    if user.role.lower() == "patient":

        if patient.user_id != user.id:
            return jsonify({
                "message": "You cannot access another patient's data"
            }), 403

        return jsonify(
            patient_to_dict(patient)
        ), 200

    return jsonify({
        "message": "Access denied"
    }), 403


# ==========================================
# ADD PATIENT
# ADMIN ONLY
# ==========================================

@patient_bp.route("/", methods=["POST"])
@jwt_required()
@admin_required
def add_patient():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "message": "Invalid JSON data"
        }), 400

    name = data.get("name")

    if not isinstance(name, str) or not name.strip():
        return jsonify({
            "message": "Patient name is required"
        }), 400

    user_id = data.get("user_id")

    if user_id is not None:

        try:
            user_id = int(user_id)
        except (TypeError, ValueError):
            return jsonify({
                "message": "Invalid user_id"
            }), 400

        linked_user = db.session.get(User, user_id)

        if linked_user is None or linked_user.role.lower() != "patient":
            return jsonify({
                "message": "Valid Patient user account required"
            }), 400

        existing_profile = Patient.query.filter_by(
            user_id=user_id
        ).first()

        if existing_profile:
            return jsonify({
                "message": "This user already has a patient profile"
            }), 409

    patient = Patient(
        user_id=user_id,
        name=name.strip(),
        age=data.get("age"),
        gender=data.get("gender"),
        phone=data.get("phone"),
        email=data.get("email"),
        address=data.get("address"),
        blood_group=data.get("blood_group")
    )

    try:
        db.session.add(patient)
        db.session.commit()

        return jsonify({
            "message": "Patient Added Successfully",
            "patient": patient_to_dict(patient)
        }), 201

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Failed to add patient"
        }), 500


# ==========================================
# UPDATE PATIENT
# ADMIN ONLY
# ==========================================

@patient_bp.route("/<int:id>", methods=["PUT"])
@jwt_required()
@admin_required
def update_patient(id):

    patient = db.session.get(Patient, id)

    if patient is None:
        return jsonify({
            "message": "Patient not found"
        }), 404

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "message": "Invalid JSON data"
        }), 400

    allowed_fields = [
        "name",
        "age",
        "gender",
        "phone",
        "email",
        "address",
        "blood_group"
    ]

    for field in allowed_fields:

        if field in data:

            value = data[field]

            if field == "name":

                if not isinstance(value, str) or not value.strip():
                    return jsonify({
                        "message": "Invalid patient name"
                    }), 400

                value = value.strip()

            setattr(patient, field, value)

    # Admin can link or unlink a patient account.
    if "user_id" in data:

        user_id = data["user_id"]

        if user_id is not None:

            try:
                user_id = int(user_id)
            except (TypeError, ValueError):
                return jsonify({
                    "message": "Invalid user_id"
                }), 400

            linked_user = db.session.get(User, user_id)

            if linked_user is None or linked_user.role.lower() != "patient":
                return jsonify({
                    "message": "Valid Patient user account required"
                }), 400

            existing_profile = Patient.query.filter(
                Patient.user_id == user_id,
                Patient.id != id
            ).first()

            if existing_profile:
                return jsonify({
                    "message": "This user already has another patient profile"
                }), 409

        patient.user_id = user_id

    try:
        db.session.commit()

        return jsonify({
            "message": "Patient Updated Successfully",
            "patient": patient_to_dict(patient)
        }), 200

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Failed to update patient"
        }), 500


# ==========================================
# DELETE PATIENT
# ADMIN ONLY
# ==========================================

@patient_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
@admin_required
def delete_patient(id):

    patient = db.session.get(Patient, id)

    if patient is None:
        return jsonify({
            "message": "Patient not found"
        }), 404

    try:
        db.session.delete(patient)
        db.session.commit()

        return jsonify({
            "message": "Patient Deleted Successfully"
        }), 200

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Failed to delete patient"
        }), 500
