



# import os
# import functools
# import torch
# import numpy as np
# import joblib
# import bcrypt
# from dotenv import load_dotenv

# load_dotenv()  # reads .env in this directory, if present

# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from flask_jwt_extended import (
#     JWTManager,
#     create_access_token,
#     jwt_required,
#     get_jwt_identity,
# )

# from model import HeartDiseaseModel
# from database import db, User, Prediction

# # ─────────────────────────────────────────────────────────────
# # App / DB / JWT configuration
# # ─────────────────────────────────────────────────────────────

# app = Flask(__name__)
# CORS(app)

# # MySQL connection. Set these via environment variables in production.
# DB_USER = os.environ.get("DB_USER", "root")
# DB_PASSWORD = os.environ.get("DB_PASSWORD", "password")
# DB_HOST = os.environ.get("DB_HOST", "localhost")
# DB_PORT = os.environ.get("DB_PORT", "3306")
# DB_NAME = os.environ.get("DB_NAME", "cardiorisk")

# app.config["SQLALCHEMY_DATABASE_URI"] = (
#     f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
# )
# app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
# app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "change-this-in-production")

# db.init_app(app)
# jwt = JWTManager(app)

# with app.app_context():
#     db.create_all()  # creates users + predictions tables if they don't exist

# # ─────────────────────────────────────────────────────────────
# # Model loading (weights only — loaded once at startup)
# # ─────────────────────────────────────────────────────────────

# model = HeartDiseaseModel()
# scaler = joblib.load("scaler.pkl")
# if os.path.exists("heart_model.pth"):
#     model.load_state_dict(torch.load("heart_model.pth", weights_only=True))
#     print("✅ Trained model loaded!")
# else:
#     print("⚠️  No saved model found, using random weights!")
# model.eval()

# # ─────────────────────────────────────────────────────────────
# # Admin-only access control
# # ─────────────────────────────────────────────────────────────


# def admin_required(fn):
#     """Use after @jwt_required(). Blocks the request unless the
#     logged-in user's role is 'admin'."""

#     @functools.wraps(fn)
#     @jwt_required()
#     def wrapper(*args, **kwargs):
#         user_id = get_jwt_identity()
#         user = User.query.get(int(user_id))
#         if not user or user.role != "admin":
#             return jsonify({"error": "Admin access required"}), 403
#         return fn(*args, **kwargs)

#     return wrapper

# # ─────────────────────────────────────────────────────────────
# # Auth routes
# # ─────────────────────────────────────────────────────────────

# @app.route("/signup", methods=["POST"])
# def signup():
#     data = request.get_json() or {}
#     name = (data.get("name") or "").strip()
#     email = (data.get("email") or "").strip().lower()
#     password = data.get("password") or ""

#     if not name or not email or not password:
#         return jsonify({"error": "name, email and password are required"}), 400

#     if User.query.filter_by(email=email).first():
#         return jsonify({"error": "An account with this email already exists"}), 409

#     password_hash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
#     user = User(name=name, email=email, password_hash=password_hash)
#     db.session.add(user)
#     db.session.commit()

#     token = create_access_token(identity=str(user.id))
#     return jsonify({"token": token, "user": user.to_dict()}), 201


# @app.route("/login", methods=["POST"])
# def login():
#     data = request.get_json() or {}
#     email = (data.get("email") or "").strip().lower()
#     password = data.get("password") or ""

#     user = User.query.filter_by(email=email).first()
#     if not user or not bcrypt.checkpw(password.encode("utf-8"), user.password_hash.encode("utf-8")):
#         return jsonify({"error": "Invalid email or password"}), 401

#     token = create_access_token(identity=str(user.id))
#     return jsonify({"token": token, "user": user.to_dict()}), 200


# @app.route("/me", methods=["GET"])
# @jwt_required()
# def me():
#     user_id = get_jwt_identity()
#     user = User.query.get(int(user_id))
#     if not user:
#         return jsonify({"error": "User not found"}), 404
#     return jsonify(user.to_dict())


# # ─────────────────────────────────────────────────────────────
# # Predict — requires login, stores the input + result in MySQL
# # ─────────────────────────────────────────────────────────────

# @app.route("/predict", methods=["POST"])
# @jwt_required()
# def predict():
#     user_id = get_jwt_identity()
#     data = request.get_json() or {}

#     try:
#         raw_features = data["features"]
#         if len(raw_features) != 13:
#             return jsonify({"error": "Expected 13 features"}), 400
#         features = np.array(raw_features, dtype=np.float32).reshape(1, -1)
#     except (KeyError, ValueError, TypeError):
#         return jsonify({"error": "Invalid 'features' payload"}), 400

#     features_scaled = scaler.transform(features)
#     tensor = torch.FloatTensor(features_scaled)

#     with torch.no_grad():
#         prob = model(tensor).item()

#     prediction = 1 if prob > 0.5 else 0
#     prob_rounded = round(prob, 4)

#     # Save the input features + result (NOT model weights) to MySQL
#     record = Prediction(
#         user_id=int(user_id),
#         age=raw_features[0], sex=raw_features[1], cp=raw_features[2],
#         trestbps=raw_features[3], chol=raw_features[4], fbs=raw_features[5],
#         restecg=raw_features[6], thalach=raw_features[7], exang=raw_features[8],
#         oldpeak=raw_features[9], slope=raw_features[10], ca=raw_features[11],
#         thal=raw_features[12],
#         probability=prob_rounded,
#         prediction=prediction,
#     )
#     db.session.add(record)
#     db.session.commit()

#     return jsonify({
#         "id": record.id,
#         "prediction": prediction,
#         "probability": prob_rounded,
#         "message": "High Risk" if prediction == 1 else "Low Risk",
#         "created_at": record.created_at.isoformat(),
#     })


# # ─────────────────────────────────────────────────────────────
# # History — fetch this user's past predictions from MySQL
# # ─────────────────────────────────────────────────────────────

# @app.route("/history", methods=["GET"])
# @jwt_required()
# def history():
#     user_id = get_jwt_identity()
#     records = (
#         Prediction.query.filter_by(user_id=int(user_id))
#         .order_by(Prediction.created_at.desc())
#         .all()
#     )
#     return jsonify([r.to_dict() for r in records])


# @app.route("/history", methods=["DELETE"])
# @jwt_required()
# def delete_all_history():
#     user_id = get_jwt_identity()
#     Prediction.query.filter_by(user_id=int(user_id)).delete()
#     db.session.commit()
#     return jsonify({"deleted": True})


# @app.route("/history/<int:prediction_id>", methods=["DELETE"])
# @jwt_required()
# def delete_history_item(prediction_id):
#     user_id = get_jwt_identity()
#     record = Prediction.query.filter_by(id=prediction_id, user_id=int(user_id)).first()
#     if not record:
#         return jsonify({"error": "Not found"}), 404
#     db.session.delete(record)
#     db.session.commit()
#     return jsonify({"deleted": True})


# # ─────────────────────────────────────────────────────────────
# # Admin routes — view / delete ANY patient's prediction record
# # ─────────────────────────────────────────────────────────────


# @app.route("/admin/predictions", methods=["GET"])
# @admin_required
# def admin_list_predictions():
#     """Return every prediction record across every user, newest first."""
#     records = Prediction.query.order_by(Prediction.created_at.desc()).all()
#     return jsonify([r.admin_to_dict() for r in records])


# @app.route("/admin/predictions/<int:prediction_id>", methods=["DELETE"])
# @admin_required
# def admin_delete_prediction(prediction_id):
#     """Admin can delete ANY user's prediction record, not just their own."""
#     record = Prediction.query.get(prediction_id)
#     if not record:
#         return jsonify({"error": "Not found"}), 404
#     db.session.delete(record)
#     db.session.commit()
#     return jsonify({"deleted": True})


# @app.route("/admin/users", methods=["GET"])
# @admin_required
# def admin_list_users():
#     """Return every registered user, with how many predictions they have saved."""
#     users = User.query.order_by(User.created_at.desc()).all()
#     return jsonify([
#         {**u.to_dict(), "prediction_count": len(u.predictions)} for u in users
#     ])


# if __name__ == "__main__":
#     print("🚀 Flask API running...")
#     print("🌐 API available at: http://127.0.0.1:5000")
#     print("🔒 Differential Privacy | ε = 10.0 | FedAvg + DP-SGD")
#     app.run(debug=True)


import os
import functools
import torch
import numpy as np
import joblib
import bcrypt
from dotenv import load_dotenv

load_dotenv()  # reads .env in this directory, if present

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity,
)

from model import HeartDiseaseModel
from database import db, User, Prediction

# ─────────────────────────────────────────────────────────────
# App / DB / JWT configuration
# ─────────────────────────────────────────────────────────────

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

# MySQL connection. Set these via environment variables in production.
DB_USER = os.environ.get("DB_USER", "root")
DB_PASSWORD = os.environ.get("DB_PASSWORD", "password")
DB_HOST = os.environ.get("DB_HOST", "localhost")
DB_PORT = os.environ.get("DB_PORT", "3306")
DB_NAME = os.environ.get("DB_NAME", "cardiorisk")

app.config["SQLALCHEMY_DATABASE_URI"] = (
    f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "change-this-in-production")

db.init_app(app)
jwt = JWTManager(app)

with app.app_context():
    db.create_all()  # creates users + predictions tables if they don't exist

# ─────────────────────────────────────────────────────────────
# Model loading (weights only — loaded once at startup)
# ─────────────────────────────────────────────────────────────

model = HeartDiseaseModel()
scaler = joblib.load("scaler.pkl")
if os.path.exists("heart_model.pth"):
    model.load_state_dict(torch.load("heart_model.pth", weights_only=True))
    print("✅ Trained model loaded!")
else:
    print("⚠️  No saved model found, using random weights!")
model.eval()

# ─────────────────────────────────────────────────────────────
# Admin-only access control
# ─────────────────────────────────────────────────────────────

def admin_required(fn):
    """Use after @jwt_required(). Blocks the request unless the
    logged-in user's role is 'admin'."""

    @functools.wraps(fn)
    @jwt_required()
    def wrapper(*args, **kwargs):
        user_id = get_jwt_identity()
        user = User.query.get(int(user_id))
        if not user or user.role != "admin":
            return jsonify({"error": "Admin access required"}), 403
        return fn(*args, **kwargs)

    return wrapper

# ─────────────────────────────────────────────────────────────
# Auth routes
# ─────────────────────────────────────────────────────────────

@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json() or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not name or not email or not password:
        return jsonify({"error": "name, email and password are required"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "An account with this email already exists"}), 409

    password_hash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
    user = User(name=name, email=email, password_hash=password_hash)
    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 201


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    user = User.query.filter_by(email=email).first()
    if not user or not bcrypt.checkpw(password.encode("utf-8"), user.password_hash.encode("utf-8")):
        return jsonify({"error": "Invalid email or password"}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 200


@app.route("/me", methods=["GET"])
@jwt_required()
def me():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user.to_dict())


# ─────────────────────────────────────────────────────────────
# Predict — requires login, stores the input + result in MySQL
# ─────────────────────────────────────────────────────────────

@app.route("/predict", methods=["POST"])
@jwt_required()
def predict():
    user_id = get_jwt_identity()
    data = request.get_json() or {}

    try:
        raw_features = data["features"]
        if len(raw_features) != 13:
            return jsonify({"error": "Expected 13 features"}), 400
        features = np.array(raw_features, dtype=np.float32).reshape(1, -1)
    except (KeyError, ValueError, TypeError):
        return jsonify({"error": "Invalid 'features' payload"}), 400

    features_scaled = scaler.transform(features)
    tensor = torch.FloatTensor(features_scaled)

    with torch.no_grad():
        prob = model(tensor).item()

    prediction = 1 if prob > 0.5 else 0
    prob_rounded = round(prob, 4)

    # Save the input features + result (NOT model weights) to MySQL
    record = Prediction(
        user_id=int(user_id),
        age=raw_features[0], sex=raw_features[1], cp=raw_features[2],
        trestbps=raw_features[3], chol=raw_features[4], fbs=raw_features[5],
        restecg=raw_features[6], thalach=raw_features[7], exang=raw_features[8],
        oldpeak=raw_features[9], slope=raw_features[10], ca=raw_features[11],
        thal=raw_features[12],
        probability=prob_rounded,
        prediction=prediction,
    )
    db.session.add(record)
    db.session.commit()

    return jsonify({
        "id": record.id,
        "prediction": prediction,
        "probability": prob_rounded,
        "message": "High Risk" if prediction == 1 else "Low Risk",
        "created_at": record.created_at.isoformat(),
    })


# ─────────────────────────────────────────────────────────────
# History — fetch this user's past predictions from MySQL
# ─────────────────────────────────────────────────────────────

@app.route("/history", methods=["GET"])
@jwt_required()
def history():
    user_id = get_jwt_identity()
    records = (
        Prediction.query.filter_by(user_id=int(user_id))
        .order_by(Prediction.created_at.desc())
        .all()
    )
    return jsonify([r.to_dict() for r in records])


@app.route("/history", methods=["DELETE"])
@jwt_required()
def delete_all_history():
    user_id = get_jwt_identity()
    Prediction.query.filter_by(user_id=int(user_id)).delete()
    db.session.commit()
    return jsonify({"deleted": True})


@app.route("/history/<int:prediction_id>", methods=["DELETE"])
@jwt_required()
def delete_history_item(prediction_id):
    user_id = get_jwt_identity()
    record = Prediction.query.filter_by(id=prediction_id, user_id=int(user_id)).first()
    if not record:
        return jsonify({"error": "Not found"}), 404
    db.session.delete(record)
    db.session.commit()
    return jsonify({"deleted": True})


# ─────────────────────────────────────────────────────────────
# Admin routes — view / delete ANY patient's prediction record
# ─────────────────────────────────────────────────────────────

@app.route("/admin/predictions", methods=["GET"])
@admin_required
def admin_list_predictions():
    """Return every prediction record across every user, newest first."""
    records = Prediction.query.order_by(Prediction.created_at.desc()).all()
    return jsonify([r.admin_to_dict() for r in records])


@app.route("/admin/predictions/<int:prediction_id>", methods=["DELETE"])
@admin_required
def admin_delete_prediction(prediction_id):
    """Admin can delete ANY user's prediction record, not just their own."""
    record = Prediction.query.get(prediction_id)
    if not record:
        return jsonify({"error": "Not found"}), 404
    db.session.delete(record)
    db.session.commit()
    return jsonify({"deleted": True})


@app.route("/admin/users", methods=["GET"])
@admin_required
def admin_list_users():
    """Return every registered user, with how many predictions they have saved."""
    users = User.query.order_by(User.created_at.desc()).all()
    return jsonify([
        {**u.to_dict(), "prediction_count": len(u.predictions)} for u in users
    ])


@app.route("/admin/users/<int:user_id>", methods=["DELETE"])
@admin_required
def admin_delete_user(user_id):
    """Admin can delete any user and all their predictions."""
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    if user.role == "admin":
        return jsonify({"error": "Cannot delete an admin account"}), 403
    db.session.delete(user)  # cascade will also delete their predictions
    db.session.commit()
    return jsonify({"deleted": True})


if __name__ == "__main__":
    print("🚀 Flask API running...")
    print("🌐 API available at: http://127.0.0.1:5000")
    print("🔒 Differential Privacy | ε = 10.0 | FedAvg + DP-SGD")
    app.run(debug=True)