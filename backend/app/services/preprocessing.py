import pandas as pd


REQUIRED_COLUMNS = [
    "timestamp",
    "route_id",
    "vehicle_count",
    "average_speed",
    "congestion_level",
]


def validate_dataset(df: pd.DataFrame):

    missing = [
        col
        for col in REQUIRED_COLUMNS
        if col not in df.columns
    ]

    if missing:
        return False, f"Missing columns: {missing}"

    return True, "Valid Dataset"


def preprocess(df):

    df["timestamp"] = pd.to_datetime(df["timestamp"])

    df = df.dropna()

    return df