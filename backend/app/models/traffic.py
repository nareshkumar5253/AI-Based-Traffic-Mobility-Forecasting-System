from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


class TrafficData(Base):
    __tablename__ = "traffic_data"

    id = Column(Integer, primary_key=True, index=True)

    timestamp = Column(DateTime, nullable=False)

    route_id = Column(String(50), nullable=False)

    vehicle_count = Column(Integer, nullable=False)

    average_speed = Column(Float, nullable=False)

    congestion_level = Column(Float, nullable=False)

    weather = Column(String(50), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())