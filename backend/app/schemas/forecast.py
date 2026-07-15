from pydantic import BaseModel


class ForecastRequest(BaseModel):

    model: str = "prophet"

    period: int = 24

    route_id: str | None = None