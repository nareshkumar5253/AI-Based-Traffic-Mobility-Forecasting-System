import pandas as pd
from sklearn.linear_model import LinearRegression


class LinearRegressionForecast:

    def __init__(self):
        self.model = LinearRegression()

    def prepare_data(self, df):

        df = df.copy()

        df["timestamp"] = pd.to_datetime(df["timestamp"])

        df["hour"] = df["timestamp"].dt.hour
        df["day"] = df["timestamp"].dt.day
        df["month"] = df["timestamp"].dt.month
        df["dayofweek"] = df["timestamp"].dt.dayofweek

        X = df[[
            "hour",
            "day",
            "month",
            "dayofweek"
        ]]

        y = df["vehicle_count"]

        return X, y

    def train(self, df):

        X, y = self.prepare_data(df)

        self.model.fit(X, y)

    def forecast(self, periods=24):

        future = pd.date_range(
            start=pd.Timestamp.now(),
            periods=periods,
            freq="h"
        )

        future_df = pd.DataFrame()

        future_df["hour"] = future.hour
        future_df["day"] = future.day
        future_df["month"] = future.month
        future_df["dayofweek"] = future.dayofweek

        prediction = self.model.predict(future_df)

        result = pd.DataFrame({
            "ds": future,
            "yhat": prediction
        })

        return result