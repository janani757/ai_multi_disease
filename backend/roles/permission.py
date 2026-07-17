from flask_jwt_extended import (
    get_jwt_identity
)

def admin_required():

    user = get_jwt_identity()

    if user["role"] != "admin":
        return False

    return True


def doctor_required():

    user = get_jwt_identity()

    if user["role"] != "doctor":
        return False

    return True