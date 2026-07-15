from app.ml.forecasting.prophet_model import ProphetForecast
from app.ml.forecasting.linear_regression import LinearRegressionForecast



class ForecastFactory:

    @staticmethod
    def get_model(model_name: str):

        if not model_name:
            raise ValueError("Model name is required.")

        model_name = model_name.lower().strip()

        models = {
            "prophet": ProphetForecast(),
            "linear_regression": LinearRegressionForecast(),
            
            
        }

        if model_name not in models:
            raise ValueError(
                f"Unsupported forecasting model: '{model_name}'. "
                "Available models: prophet, linear_regression"
            )

        return models[model_name]

    @staticmethod
    def available_models():

        return [
            {
                "id": "prophet",
                "name": "Prophet",
                "description": "Facebook Prophet time-series forecasting"
            },
            {
                "id": "linear_regression",
                "name": "Linear Regression",
                "description": "Regression-based forecasting"
            },
            
        ]