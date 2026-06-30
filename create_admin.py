"""
One-off script to create (or promote) an admin account.

Usage:
    python create_admin.py admin@example.com "Admin User" "yourpassword"

If a user with that email already exists, it just promotes them to
role='admin' (password left unchanged). Otherwise it creates a new
admin account with the given name/password.
"""

import sys
import bcrypt

from app import app, db
from database import User


def main():
    if len(sys.argv) != 4:
        print('Usage: python create_admin.py <email> "<name>" "<password>"')
        sys.exit(1)

    email = sys.argv[1].strip().lower()
    name = sys.argv[2].strip()
    password = sys.argv[3]

    with app.app_context():
        user = User.query.filter_by(email=email).first()

        if user:
            user.role = "admin"
            db.session.commit()
            print(f"✅ Existing user '{email}' promoted to admin.")
        else:
            password_hash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
            user = User(name=name, email=email, password_hash=password_hash, role="admin")
            db.session.add(user)
            db.session.commit()
            print(f"✅ New admin account created: {email}")


if __name__ == "__main__":
    main()
