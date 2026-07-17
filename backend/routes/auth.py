from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token

auth_bp = Blueprint("auth", __name__)

users = []

@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.json

    users.append(data)

    return jsonify({
        "message": "Registered Successfully"
    }), 201


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.json

    token = create_access_token(identity=data["email"])

    return jsonify({

        "access_token": token,

        "user": {

            "name": data.get("email"),

            "role": "Admin"

        }

    })