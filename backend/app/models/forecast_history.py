from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import DateTime
from sqlalchemy.sql import func

from app.database import Base


class ForecastHistory(Base):

    __tablename__ = "forecast_history"

    id = Column(Integer, primary_key=True, index=True)

    model = Column(String(50))

    route_id = Column(String(50))

    forecast_period = Column(Integer)

    mae = Column(Float)

    rmse = Column(Float)

    created_at = Column(
        DateTime,
        server_default=func.now()
    )

    total_predictions = Column(Integer)