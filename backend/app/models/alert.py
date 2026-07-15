from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String(50), nullable=False)

    congestion_level = Column(String(20), nullable=False)

    predicted_vehicle_count = Column(Float, nullable=False)

    message = Column(String(255), nullable=False)

    severity = Column(String(20), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())