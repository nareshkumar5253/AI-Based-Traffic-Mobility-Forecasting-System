from pydantic import BaseModel
from datetime import datetime


class AlertResponse(BaseModel):
    route_id: str
    congestion_level: str
    predicted_vehicle_count: float
    message: str
    severity: str
    created_at: datetime

    class Config:
        from_attributes = True