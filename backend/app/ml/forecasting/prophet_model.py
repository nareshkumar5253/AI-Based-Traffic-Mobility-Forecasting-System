from prophet import Prophet


class ProphetForecast:

    def __init__(self):

        self.model = Prophet(
            daily_seasonality=True,
            weekly_seasonality=True
        )

    def train(self, df):

        prophet_df = df.rename(
            columns={
                "timestamp": "ds",
                "vehicle_count": "y"
            }
        )

        prophet_df["ds"] = prophet_df["ds"].astype("datetime64[ns]")

        self.model.fit(
            prophet_df[
                ["ds", "y"]
            ]
        )

    def forecast(self, periods=24):

        future = self.model.make_future_dataframe(
            periods=periods,
            freq="h"
        )

        forecast = self.model.predict(future)

        return forecast[
            [
                "ds",
                "yhat"
            ]
        ]