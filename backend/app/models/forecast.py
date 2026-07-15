from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Forecast(Base):
    __tablename__ = "forecasts"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String(50), nullable=False)

    forecast_time = Column(DateTime, nullable=False)

    predicted_vehicle_count = Column(Float, nullable=False)

    model_name = Column(String(50), default="Prophet")

    created_at = Column(DateTime(timezone=True), server_default=func.now())