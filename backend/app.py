from flask import Flask, request, jsonify
from flask_cors import CORS
from pathlib import Path
import joblib

from feature_extraction import extract_features

app = Flask(__name__)
CORS(app)

# Load trained AI model
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model" / "phishing_model.pkl"

model = joblib.load(MODEL_PATH)


# Home route
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "AI PhishGuard API is running",
        "status": "success"
    })


# Prediction route
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)

        if not data or "url" not in data:
            return jsonify({
                "error": "URL is required"
            }), 400

        url = data["url"]

        if not isinstance(url, str) or not url.strip():
            return jsonify({
                "error": "Enter a valid URL"
            }), 400

        url = url.strip()

        # Extract URL features as a dictionary
        features = extract_features(url)

        # Convert dictionary into numerical list
        # Must match the feature order used during training
        if not isinstance(features, dict):
            raise TypeError(
                "extract_features must return a dictionary"
            )

        if hasattr(model, "feature_names_in_"):
            feature_values = [
                features[name]
                for name in model.feature_names_in_
            ]
        else:
            feature_values = list(features.values())

        # Predict using trained Random Forest model
        prediction = int(
            model.predict([feature_values])[0]
        )

        result = (
            "Phishing"
            if prediction == 1
            else "Legitimate"
        )

        return jsonify({
            "url": url,
            "prediction": prediction,
            "result": result,
            "status": "success"
        })

    except Exception as e:
        return jsonify({
            "error": str(e),
            "status": "failed"
        }), 500


# Run Flask server
if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )