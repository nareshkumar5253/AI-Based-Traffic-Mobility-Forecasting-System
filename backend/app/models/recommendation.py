from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String(50), nullable=False)

    recommendation = Column(String(255), nullable=False)

    expected_delay = Column(Float)

    travel_time_saved = Column(Float)

    congestion_level = Column(String(20))

    created_at = Column(DateTime(timezone=True), server_default=func.now())