import pandas as pd
from prophet import Prophet
from sklearn.metrics import mean_absolute_error, mean_squared_error
import numpy as np


def train_prophet(df: pd.DataFrame):

    df = df.copy()

    df["timestamp"] = pd.to_datetime(df["timestamp"])

    prophet_df = df.rename(
        columns={
            "timestamp": "ds",
            "vehicle_count": "y"
        }
    )

    prophet_df = prophet_df[["ds", "y"]]

    model = Prophet(
        daily_seasonality=True,
        weekly_seasonality=True
    )

    model.fit(prophet_df)

    return model


def forecast_hours(model, hours):

    future = model.make_future_dataframe(
        periods=hours,
        freq="h"
    )

    forecast = model.predict(future)

    return forecast


def forecast_days(model, days):

    future = model.make_future_dataframe(
        periods=days,
        freq="D"
    )

    forecast = model.predict(future)

    return forecast


def calculate_accuracy(actual, predicted):

    mae = mean_absolute_error(actual, predicted)

    rmse = np.sqrt(
        mean_squared_error(actual, predicted)
    )

    return {
        "MAE": round(mae, 2),
        "RMSE": round(rmse, 2)
    }