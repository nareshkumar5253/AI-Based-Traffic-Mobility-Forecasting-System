import pandas as pd

from sklearn.ensemble import IsolationForest


def detect_anomalies(df):

    features = df[
        [
            "vehicle_count",
            "average_speed",
            "congestion_level"
        ]
    ]

    model = IsolationForest(
        contamination=0.05,
        random_state=42
    )

    df["prediction"] = model.fit_predict(features)

    df["score"] = model.decision_function(features)

    return df