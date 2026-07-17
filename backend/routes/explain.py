from flask import Blueprint
from flask import request
from flask import jsonify

from backend.services.shap_service import service

explain_bp = Blueprint(
    "explain",
    __name__
)


@explain_bp.route("/<disease>", methods=["POST"])
def explain(disease):

    try:

        data = request.json

        values = data["features"]

        result = service.explain(

            disease,

            values

        )

        return jsonify(result)

    except Exception as e:

        return jsonify({

            "message": str(e)

        }), 500