
from pathlib import Path

import joblib
import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)
from sklearn.model_selection import train_test_split

from feature_extraction import extract_features


BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = BASE_DIR / "data" / "urls.csv"
MODEL_PATH = BASE_DIR / "model" / "phishing_model.pkl"


def main():

    # Load dataset
    data = pd.read_csv(DATA_PATH)

    data = data.dropna(
        subset=["url", "label"]
    )

    data["url"] = data["url"].astype(str)

    data["label"] = pd.to_numeric(
        data["label"]
    ).astype(int)

    if not set(data["label"].unique()).issubset({0, 1}):
        raise ValueError(
            "Labels must be 0 or 1."
        )

    data = data.drop_duplicates(
        subset=["url"]
    )

    print("Total URLs:", len(data))

    print(data["label"].value_counts())

    # Extract numerical features
    X = pd.DataFrame(
        data["url"].apply(extract_features).tolist()
    )

    # Target labels
    y = data["label"]

    # 80% training, 20% testing
    X_train, X_test, y_train, y_test = (
        train_test_split(
            X,
            y,
            test_size=0.2,
            random_state=42,
            stratify=y
        )
    )

    # Create model
    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42,
        class_weight="balanced",
        n_jobs=-1
    )

    # Train
    print("\nTraining model...")

    model.fit(X_train, y_train)

    # Predict test data
    predictions = model.predict(X_test)

    # Evaluate
    print(
        "\nAccuracy:",
        accuracy_score(y_test, predictions)
    )

    print("\nClassification Report:")

    print(
        classification_report(
            y_test,
            predictions,
            target_names=[
                "Legitimate",
                "Phishing"
            ],
            zero_division=0
        )
    )

    print("\nConfusion Matrix:")

    print(
        confusion_matrix(
            y_test,
            predictions
        )
    )

    # Save trained model
    MODEL_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    joblib.dump(model, MODEL_PATH)

    print("\nModel saved successfully!")


if __name__ == "__main__":
    main()
