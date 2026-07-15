import numpy as np
import pandas as pd

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
)

from app.ml.forecasting.forecast_factory import ForecastFactory


class ModelComparison:

    def compare(self, df):

        results = []

        actual = df["vehicle_count"].values

        models = [
            "prophet",
            "linear_regression",
            
        ]

        for model_name in models:

            try:

                model = ForecastFactory.get_model(model_name)

                model.train(df)

                forecast = model.forecast(len(actual))

                predictions = forecast["yhat"].values[: len(actual)]

                mae = mean_absolute_error(
                    actual,
                    predictions
                )

                rmse = np.sqrt(
                    mean_squared_error(
                        actual,
                        predictions
                    )
                )

                mape = (
                    np.mean(
                        np.abs(
                            (actual - predictions) / actual
                        )
                    )
                    * 100
                )

                r2 = r2_score(
                    actual,
                    predictions
                )

                results.append(
                    {
                        "model": model_name.upper(),
                        "MAE": round(mae, 2),
                        "RMSE": round(rmse, 2),
                        "MAPE": round(mape, 2),
                        "R2": round(r2, 3),
                    }
                )

            except Exception as e:

                print(model_name, e)

        best = min(results, key=lambda x: x["RMSE"])

        return {

            "models": results,

            "best_model": best["model"]

        }