from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity

from backend.extensions import db
from backend.models import User


def get_authenticated_user():
    try:
        identity = get_jwt_identity()
        return db.session.get(User, int(identity))
    except (TypeError, ValueError):
        return None


def role_required(role):

    def decorator(function):

        @wraps(function)
        def wrapper(*args, **kwargs):

            verify_jwt_in_request()

            user = get_authenticated_user()

            if user is None:
                return jsonify({"message": "User account not found"}), 401

            if user.role.lower() != role.lower():
                return jsonify({"message": "Access denied"}), 403

            return function(*args, **kwargs)

        return wrapper

    return decorator


def admin_required(function):
    return role_required("Admin")(function)
