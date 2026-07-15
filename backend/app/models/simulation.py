from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)

    scenario = Column(String(100), nullable=False)

    route_id = Column(String(50), nullable=False)

    estimated_congestion = Column(Float)

    expected_delay = Column(Float)

    travel_time_change = Column(Float)

    recommendation = Column(String(255))

    created_at = Column(DateTime(timezone=True), server_default=func.now())