
from functools import wraps

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

import bcrypt

from backend.extensions import db
from backend.models import User

user_bp = Blueprint("user", __name__)


# ==========================================
# ADMIN AUTHORIZATION
# ==========================================
def admin_required(function):

    @wraps(function)
    @jwt_required()
    def wrapper(*args, **kwargs):

        identity = get_jwt_identity()

        try:
            user_id = int(identity)
        except (TypeError, ValueError):
            return jsonify({
                "message": "Invalid authentication token"
            }), 401

        current_user = db.session.get(User, user_id)

        if current_user is None:
            return jsonify({
                "message": "User account not found"
            }), 401

        if current_user.role.lower() != "admin":
            return jsonify({
                "message": "Admin access required"
            }), 403

        return function(*args, **kwargs)

    return wrapper


# ==========================================
# GET ALL USERS
# ==========================================
@user_bp.route("/", methods=["GET"])
@admin_required
def get_users():

    users = User.query.order_by(User.id.desc()).all()

    return jsonify([
        {
            "id": user.id,
            "username": user.username,
            "role": user.role
        }
        for user in users
    ]), 200


# ==========================================
# GET SINGLE USER
# ==========================================
@user_bp.route("/<int:id>", methods=["GET"])
@admin_required
def get_user(id):

    user = db.session.get(User, id)

    if user is None:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "id": user.id,
        "username": user.username,
        "role": user.role
    }), 200


# ==========================================
# CREATE USER
# ==========================================
@user_bp.route("/", methods=["POST"])
@admin_required
def add_user():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "message": "Invalid JSON data"
        }), 400

    username = data.get("username")
    password = data.get("password")
    role = data.get("role")

    if not all([username, password, role]):
        return jsonify({
            "message": "Username, password and role are required"
        }), 400

    if not all(isinstance(value, str) for value in [username, password, role]):
        return jsonify({
            "message": "Invalid input format"
        }), 400

    username = username.strip()
    role = role.strip()

    if not username or not password or not role:
        return jsonify({
            "message": "Fields cannot be empty"
        }), 400

    if len(password.encode("utf-8")) > 72:
        return jsonify({
            "message": "Password must not exceed 72 bytes"
        }), 400

    existing_user = User.query.filter_by(
        username=username
    ).first()

    if existing_user:
        return jsonify({
            "message": "Username already exists"
        }), 409

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    new_user = User(
        username=username,
        password=hashed_password,
        role=role
    )

    try:
        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "User Created Successfully",
            "user": {
                "id": new_user.id,
                "username": new_user.username,
                "role": new_user.role
            }
        }), 201

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Unable to create user"
        }), 500


# ==========================================
# UPDATE USER
# ==========================================
@user_bp.route("/<int:id>", methods=["PUT"])
@admin_required
def update_user(id):

    user = db.session.get(User, id)

    if user is None:
        return jsonify({
            "message": "User not found"
        }), 404

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "message": "Invalid JSON data"
        }), 400

    username = data.get("username", user.username)
    role = data.get("role", user.role)

    if not isinstance(username, str) or not isinstance(role, str):
        return jsonify({
            "message": "Invalid input format"
        }), 400

    username = username.strip()
    role = role.strip()

    if not username or not role:
        return jsonify({
            "message": "Username and role cannot be empty"
        }), 400

    existing_user = User.query.filter(
        User.username == username,
        User.id != id
    ).first()

    if existing_user:
        return jsonify({
            "message": "Username already exists"
        }), 409

    user.username = username
    user.role = role

    try:
        db.session.commit()

        return jsonify({
            "message": "User Updated Successfully"
        }), 200

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Unable to update user"
        }), 500


# ==========================================
# DELETE USER
# ==========================================
@user_bp.route("/<int:id>", methods=["DELETE"])
@admin_required
def delete_user(id):

    user = db.session.get(User, id)

    if user is None:
        return jsonify({
            "message": "User not found"
        }), 404

    try:
        db.session.delete(user)
        db.session.commit()

        return jsonify({
            "message": "User Deleted Successfully"
        }), 200

    except Exception:
        db.session.rollback()

        return jsonify({
            "message": "Unable to delete user"
        }), 500
