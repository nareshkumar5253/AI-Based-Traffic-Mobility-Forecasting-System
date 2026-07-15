from pydantic import BaseModel
from datetime import datetime


class TrafficResponse(BaseModel):
    id: int
    timestamp: datetime
    route_id: str
    vehicle_count: int
    average_speed: float
    congestion_level: float
    weather: str | None = None

    class Config:
        from_attributes = True