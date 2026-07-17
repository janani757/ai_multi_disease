from flask import Blueprint, jsonify

from backend.models import Appointment, PredictionHistory

analytics_bp = Blueprint(
    "analytics",
    __name__
)


@analytics_bp.route("/", methods=["GET"])
def analytics():

    disease = {
        "Diabetes": 0,
        "Cardio": 0,
        "Kidney": 0
    }

    history = PredictionHistory.query.all()

    for item in history:

        if item.disease in disease:
            disease[item.disease] += 1

    appointment_status = {}

    appointments = Appointment.query.all()

    for item in appointments:

        appointment_status[item.status] = (
            appointment_status.get(item.status, 0) + 1
        )

    return jsonify({

        "disease_distribution": [
            {"name": k, "value": v}
            for k, v in disease.items()
        ],

        "appointments": [
            {"status": k, "count": v}
            for k, v in appointment_status.items()
        ],

        "monthly_predictions": [
            {"month": "Jan", "count": 5},
            {"month": "Feb", "count": 9},
            {"month": "Mar", "count": 14},
            {"month": "Apr", "count": 18},
            {"month": "May", "count": 23},
            {"month": "Jun", "count": 31},
            {"month": "Jul", "count": 40}
        ]

    })