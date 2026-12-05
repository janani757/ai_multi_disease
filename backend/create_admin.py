from getpass import getpass
import bcrypt

from backend.app import app
from backend.extensions import db
from backend.models import User

with app.app_context():

    username = input("Admin username: ").strip().lower()
    password = getpass("Admin password (minimum 8 characters): ")

    if not username or len(password) < 8:
        raise SystemExit("Invalid admin credentials.")

    user = User.query.filter(
        db.func.lower(User.username) == username
    ).first()

    if user:
        user.role = "Admin"
        print("Existing user promoted to Admin. Password unchanged.")

    else:
        hashed = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        user = User(
            username=username,
            password=hashed,
            role="Admin"
        )

        db.session.add(user)

    db.session.commit()

    print("ADMIN ACCOUNT READY:", username)
