from app.ml.forecasting.prophet_model import ProphetForecast


class AutoForecast:

    def get_best_model(self, df):

        # Placeholder implementation.
        # Later this can compare Prophet, ARIMA,
        # Linear Regression, and LSTM using
        # validation metrics.

        model = ProphetForecast()

        model.train(df)

        return model