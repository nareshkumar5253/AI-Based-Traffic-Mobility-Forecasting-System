from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Anomaly(Base):
    __tablename__ = "anomalies"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String(50), nullable=False)

    timestamp = Column(DateTime, nullable=False)

    vehicle_count = Column(Integer)

    average_speed = Column(Float)

    anomaly_type = Column(String(50))

    score = Column(Float)

    created_at = Column(DateTime(timezone=True), server_default=func.now())