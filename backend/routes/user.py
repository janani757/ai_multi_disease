from flask import Blueprint, request, jsonify
import bcrypt

from backend.database import db
from backend.models import User

user_bp = Blueprint("user", __name__)


# ===========================================
# GET ALL USERS
# ===========================================

@user_bp.route("/", methods=["GET"])
def get_users():

    users = User.query.order_by(User.id.desc()).all()

    return jsonify([

        {
            "id": u.id,
            "username": u.username,
            "role": u.role
        }

        for u in users

    ])


# ===========================================
# GET SINGLE USER
# ===========================================

@user_bp.route("/<int:id>", methods=["GET"])
def get_user(id):

    user = User.query.get(id)

    if user is None:

        return jsonify({

            "message": "User not found"

        }), 404

    return jsonify({

        "id": user.id,
        "username": user.username,
        "role": user.role

    })


# ===========================================
# CREATE USER
# ===========================================

@user_bp.route("/", methods=["POST"])
def add_user():

    data = request.get_json()

    if User.query.filter_by(
        username=data["username"]
    ).first():

        return jsonify({

            "message": "Username already exists"

        }), 400

    hashed_password = bcrypt.hashpw(

        data["password"].encode("utf-8"),

        bcrypt.gensalt()

    ).decode("utf-8")

    user = User(

        username=data["username"],

        password=hashed_password,

        role=data["role"]

    )

    db.session.add(user)

    db.session.commit()

    return jsonify({

        "message": "User Created Successfully"

    })


# ===========================================
# UPDATE USER
# ===========================================

@user_bp.route("/<int:id>", methods=["PUT"])
def update_user(id):

    user = User.query.get(id)

    if user is None:

        return jsonify({

            "message": "User not found"

        }), 404

    data = request.get_json()

    user.username = data.get(

        "username",

        user.username

    )

    user.role = data.get(

        "role",

        user.role

    )

    db.session.commit()

    return jsonify({

        "message": "User Updated"

    })


# ===========================================
# DELETE USER
# ===========================================

@user_bp.route("/<int:id>", methods=["DELETE"])
def delete_user(id):

    user = User.query.get(id)

    if user is None:

        return jsonify({

            "message": "User not found"

        }), 404

    db.session.delete(user)

    db.session.commit()

    return jsonify({

        "message": "User Deleted"

    })