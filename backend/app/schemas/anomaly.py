from pydantic import BaseModel
from datetime import datetime


class AnomalyResponse(BaseModel):

    route_id: str
    timestamp: datetime
    vehicle_count: int
    average_speed: float
    anomaly_type: str
    score: float

    class Config:
        from_attributes = True