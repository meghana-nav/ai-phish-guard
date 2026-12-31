from flask import Flask, request, jsonify
from flask_cors import CORS
from pathlib import Path
import joblib

from feature_extraction import extract_features

app = Flask(__name__)
CORS(app)

# Model directory
MODEL_DIR = Path(__file__).resolve().parent / "model"

# Load both trained models
text_model = joblib.load(MODEL_DIR / "text_model.pkl")
rf_model = joblib.load(MODEL_DIR / "rf_model.pkl")


# Normalize URL for text model
def normalize_url(url):
    url = str(url).strip().lower()

    if url.startswith("https://"):
        url = url[8:]
    elif url.startswith("http://"):
        url = url[7:]

    return url


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "AI PhishGuard Hybrid API is running",
        "status": "success",
        "model": "Hybrid Machine Learning"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True) or {}
        url = data.get("url", "")

        if not isinstance(url, str) or not url.strip():
            return jsonify({
                "error": "Please enter a valid URL",
                "status": "error"
            }), 400

        url = url.strip()

        # Text-based prediction
        text_prob = text_model.predict_proba(
            [normalize_url(url)]
        )[0][1]

        # Random Forest prediction
        features = extract_features(url)

        feature_values = [
            features[name]
            for name in rf_model.feature_names_in_
        ]

        rf_prob = rf_model.predict_proba(
            [feature_values]
        )[0][1]

        # Hybrid prediction
        hybrid_prob = (
            0.8 * text_prob +
            0.2 * rf_prob
        )

        prediction = (
            "Phishing"
            if hybrid_prob >= 0.5
            else "Legitimate"
        )

        confidence = max(
            hybrid_prob,
            1 - hybrid_prob
        ) * 100

        return jsonify({
            "url": url,
            "prediction": prediction,
            "result": prediction,
            "confidence": round(float(confidence), 2),
            "phishing_score": round(float(hybrid_prob) * 100, 2),
            "model": "Hybrid",
            "status": "success"
        })

    except Exception:
        app.logger.exception("Prediction failed")

        return jsonify({
            "error": "Prediction failed",
            "status": "error"
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
