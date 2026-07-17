from flask import Blueprint, jsonify
from backend.extensions import db
from backend.models import PredictionHistory, Patient

history_bp = Blueprint(
    "history",
    __name__
)


# ==========================================
# GET ALL HISTORY
# ==========================================
@history_bp.route("/", methods=["GET"])
def get_history():

    history = PredictionHistory.query.order_by(
        PredictionHistory.id.desc()
    ).all()

    result = []

    for h in history:

        patient = Patient.query.get(h.patient_id)

        result.append({

            "id": h.id,

            "patient_id": h.patient_id,

            "patient_name": patient.name if patient else "Unknown",

            "disease": h.disease,

            "prediction": "Positive" if h.prediction else "Negative",

            "probability": h.probability,

            "risk": h.risk,

            "recommendation": h.recommendation,

            "created_at": (
                h.created_at.strftime("%d-%m-%Y %H:%M")
                if h.created_at
                else ""
            )

        })

    return jsonify(result)


# ==========================================
# DELETE HISTORY
# ==========================================
@history_bp.route("/<int:id>", methods=["DELETE"])
def delete_history(id):

    history = PredictionHistory.query.get_or_404(id)

    db.session.delete(history)

    db.session.commit()

    return jsonify({

        "message": "Prediction history deleted successfully"

    })


# ==========================================
# CLEAR ALL HISTORY
# ==========================================
@history_bp.route("/clear", methods=["DELETE"])
def clear_history():

    PredictionHistory.query.delete()

    db.session.commit()

    return jsonify({

        "message": "All prediction history cleared"

    })