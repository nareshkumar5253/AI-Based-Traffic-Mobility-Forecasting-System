from pydantic import BaseModel
from datetime import datetime


class RecommendationResponse(BaseModel):
    route_id: str
    recommendation: str
    expected_delay: float
    travel_time_saved: float
    congestion_level: str
    created_at: datetime

    class Config:
        from_attributes = True