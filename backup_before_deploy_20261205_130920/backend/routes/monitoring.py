from flask import Blueprint, jsonify


monitoring_bp = Blueprint(
    "monitoring",
    __name__
)


@monitoring_bp.route("/", methods=["GET"])
def monitoring_status():

    return jsonify({

        "status": "success",

        "service": "AI Multi Disease Monitoring",

        "server": "running"

    })


@monitoring_bp.route("/health", methods=["GET"])
def health_check():

    return jsonify({

        "database": "active",

        "ml_models": "loaded",

        "api": "healthy"

    })