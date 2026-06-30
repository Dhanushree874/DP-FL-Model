"""
Database models for CardioRisk Predictor.

Two tables:
  - users        : login/signup accounts
  - predictions  : one row per prediction a user makes
                    (stores the 13 input feature values + model output)

This file does NOT store model weights. Model weights live in
heart_model.pth and are loaded once at server startup (see app.py).
Weights and prediction records are two completely separate things.
"""

from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False, default="user")  # "user" or "admin"
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    predictions = db.relationship(
        "Prediction", backref="user", lazy=True, cascade="all, delete-orphan"
    )

    def to_dict(self):
        return {"id": self.id, "name": self.name, "email": self.email, "role": self.role}


class Prediction(db.Model):
    __tablename__ = "predictions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)

    # ---- the 13 input features (patient data the user entered) ----
    age = db.Column(db.Float, nullable=False)
    sex = db.Column(db.Float, nullable=False)
    cp = db.Column(db.Float, nullable=False)
    trestbps = db.Column(db.Float, nullable=False)
    chol = db.Column(db.Float, nullable=False)
    fbs = db.Column(db.Float, nullable=False)
    restecg = db.Column(db.Float, nullable=False)
    thalach = db.Column(db.Float, nullable=False)
    exang = db.Column(db.Float, nullable=False)
    oldpeak = db.Column(db.Float, nullable=False)
    slope = db.Column(db.Float, nullable=False)
    ca = db.Column(db.Float, nullable=False)
    thal = db.Column(db.Float, nullable=False)

    # ---- model output (NOT weights — just this one prediction's result) ----
    probability = db.Column(db.Float, nullable=False)
    prediction = db.Column(db.Integer, nullable=False)  # 0 = low risk, 1 = high risk

    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)

    FEATURE_ORDER = [
        "age", "sex", "cp", "trestbps", "chol", "fbs",
        "restecg", "thalach", "exang", "oldpeak", "slope", "ca", "thal",
    ]

    def features_list(self):
        """Return the 13 features in the exact order the model expects."""
        return [getattr(self, f) for f in self.FEATURE_ORDER]

    def to_dict(self):
        return {
            "id": self.id,
            "features": {f: getattr(self, f) for f in self.FEATURE_ORDER},
            "probability": self.probability,
            "prediction": self.prediction,
            "message": "High Risk" if self.prediction == 1 else "Low Risk",
            "created_at": self.created_at.isoformat(),
        }

    def admin_to_dict(self):
        """Same as to_dict(), plus which patient/user this record belongs to.
        Used only by admin-only routes."""
        data = self.to_dict()
        data["user"] = {
            "id": self.user.id,
            "name": self.user.name,
            "email": self.user.email,
        } if self.user else None
        return data