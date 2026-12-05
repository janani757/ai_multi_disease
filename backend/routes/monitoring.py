from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity

from backend.extensions import db
from backend.models import User, Patient, MonitoringRecord

monitoring_bp = Blueprint("monitoring", __name__)


def current_user():
    try:
        return db.session.get(User, int(get_jwt_identity()))
    except (TypeError, ValueError):
        return None


def is_admin(user):
    return user is not None and user.role.lower() == "admin"


def record_dict(record):

    alerts = []

    if record.heart_rate is not None:
        if record.heart_rate < 60 or record.heart_rate > 100:
            alerts.append("Heart rate outside configured range")

    if record.systolic_bp is not None:
        if record.systolic_bp < 90 or record.systolic_bp >= 140:
            alerts.append("Systolic BP outside configured range")

    if record.diastolic_bp is not None:
        if record.diastolic_bp < 60 or record.diastolic_bp >= 90:
            alerts.append("Diastolic BP outside configured range")

    if record.temperature is not None:
        if record.temperature < 35 or record.temperature >= 38:
            alerts.append("Temperature outside configured range")

    if record.spo2 is not None and record.spo2 < 95:
        alerts.append("SpO2 below configured threshold")

    return {
        "id": record.id,
        "patient_id": record.patient_id,
        "patient_name": record.patient.name if record.patient else None,
        "heart_rate": record.heart_rate,
        "systolic_bp": record.systolic_bp,
        "diastolic_bp": record.diastolic_bp,
        "temperature": record.temperature,
        "spo2": record.spo2,
        "notes": record.notes,
        "recorded_at": (
            record.recorded_at.isoformat()
            if record.recorded_at else None
        ),
        "alerts": alerts,
        "alert_status": "Alert" if alerts else "Normal"
    }


@monitoring_bp.route("/", methods=["GET"])
def monitoring_status():
    return jsonify({
        "status": "success",
        "service": "AI Multi Disease Patient Monitoring",
        "server": "running"
    }), 200


@monitoring_bp.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "database": "active",
        "api": "healthy"
    }), 200


@monitoring_bp.route("/records", methods=["GET"])
@jwt_required()
def get_records():

    user = current_user()

    if user is None:
        return jsonify({"message": "User account not found"}), 401

    if is_admin(user):
        records = MonitoringRecord.query.order_by(
            MonitoringRecord.recorded_at.desc()
        ).all()

    elif user.role.lower() == "patient":

        patient = Patient.query.filter_by(user_id=user.id).first()

        if patient is None:
            return jsonify({"message": "Patient profile not found"}), 404

        records = MonitoringRecord.query.filter_by(
            patient_id=patient.id
        ).order_by(MonitoringRecord.recorded_at.desc()).all()

    else:
        return jsonify({"message": "Access denied"}), 403

    return jsonify([record_dict(r) for r in records]), 200


@monitoring_bp.route("/records", methods=["POST"])
@jwt_required()
def add_record():

    user = current_user()

    if user is None:
        return jsonify({"message": "User account not found"}), 401

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid JSON"}), 400

    if is_admin(user):

        try:
            patient_id = int(data.get("patient_id"))
        except (TypeError, ValueError):
            return jsonify({"message": "Valid patient_id required"}), 400

        patient = db.session.get(Patient, patient_id)

    elif user.role.lower() == "patient":
        patient = Patient.query.filter_by(user_id=user.id).first()

    else:
        return jsonify({"message": "Access denied"}), 403

    if patient is None:
        return jsonify({"message": "Patient not found"}), 404

    fields = [
        "heart_rate",
        "systolic_bp",
        "diastolic_bp",
        "temperature",
        "spo2"
    ]

    values = {}

    try:
        for field in fields:
            value = data.get(field)
            values[field] = float(value) if value not in (None, "") else None
    except (ValueError, TypeError):
        return jsonify({"message": "Monitoring values must be numeric"}), 400

    if all(value is None for value in values.values()):
        return jsonify({"message": "At least one reading required"}), 400

    if values["heart_rate"] is not None and not 20 <= values["heart_rate"] <= 250:
        return jsonify({"message": "Invalid heart rate"}), 400

    if values["spo2"] is not None and not 0 <= values["spo2"] <= 100:
        return jsonify({"message": "Invalid SpO2"}), 400

    if values["temperature"] is not None and not 25 <= values["temperature"] <= 45:
        return jsonify({"message": "Invalid temperature"}), 400

    if values["systolic_bp"] is not None and not 40 <= values["systolic_bp"] <= 300:
        return jsonify({"message": "Invalid systolic BP"}), 400

    if values["diastolic_bp"] is not None and not 20 <= values["diastolic_bp"] <= 200:
        return jsonify({"message": "Invalid diastolic BP"}), 400

    record = MonitoringRecord(
        patient_id=patient.id,
        heart_rate=values["heart_rate"],
        systolic_bp=values["systolic_bp"],
        diastolic_bp=values["diastolic_bp"],
        temperature=values["temperature"],
        spo2=values["spo2"],
        notes=data.get("notes")
    )

    try:
        db.session.add(record)
        db.session.commit()

        return jsonify({
            "message": "Monitoring record saved",
            "record": record_dict(record)
        }), 201

    except Exception as e:
        db.session.rollback()
        print("MONITORING ERROR:", str(e))
        return jsonify({"message": "Unable to save monitoring record"}), 500


@monitoring_bp.route("/patient/<int:patient_id>", methods=["GET"])
@jwt_required()
def patient_monitoring(patient_id):

    user = current_user()

    if user is None:
        return jsonify({"message": "User account not found"}), 401

    patient = db.session.get(Patient, patient_id)

    if patient is None:
        return jsonify({"message": "Patient not found"}), 404

    if not is_admin(user):
        if user.role.lower() != "patient" or patient.user_id != user.id:
            return jsonify({"message": "Access denied"}), 403

    records = MonitoringRecord.query.filter_by(
        patient_id=patient_id
    ).order_by(MonitoringRecord.recorded_at.desc()).all()

    return jsonify([record_dict(r) for r in records]), 200


@monitoring_bp.route("/records/<int:record_id>", methods=["DELETE"])
@jwt_required()
def delete_record(record_id):

    user = current_user()

    if not is_admin(user):
        return jsonify({"message": "Admin access required"}), 403

    record = db.session.get(MonitoringRecord, record_id)

    if record is None:
        return jsonify({"message": "Record not found"}), 404

    try:
        db.session.delete(record)
        db.session.commit()
        return jsonify({"message": "Record deleted"}), 200

    except Exception as e:
        db.session.rollback()
        print("DELETE ERROR:", str(e))
        return jsonify({"message": "Delete failed"}), 500
