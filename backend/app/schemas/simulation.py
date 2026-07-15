from pydantic import BaseModel
from datetime import datetime


class SimulationResponse(BaseModel):

    scenario: str

    route_id: str

    estimated_congestion: float

    expected_delay: float

    travel_time_change: float

    recommendation: str

    created_at: datetime

    class Config:
        from_attributes = True