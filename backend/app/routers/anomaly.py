from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import pandas as pd

from app.database import get_db

from app.models.traffic import TrafficData
from app.models.anomaly import Anomaly

from app.services.anomaly import detect_anomalies

router = APIRouter(
    prefix="/anomaly",
    tags=["Traffic Anomaly Detection"]
)


@router.post("/detect")
def detect(db: Session = Depends(get_db)):

    traffic = db.query(TrafficData).all()

    if len(traffic) < 20:
        return {
            "message": "Need at least 20 records."
        }

    df = pd.DataFrame([
        {
            "route_id": row.route_id,
            "timestamp": row.timestamp,
            "vehicle_count": row.vehicle_count,
            "average_speed": row.average_speed,
            "congestion_level": row.congestion_level
        }
        for row in traffic
    ])

    result = detect_anomalies(df)

    anomalies = []

    for _, row in result.iterrows():

        if row["prediction"] == -1:

            anomaly = Anomaly(
                route_id=row["route_id"],
                timestamp=row["timestamp"],
                vehicle_count=int(row["vehicle_count"]),
                average_speed=float(row["average_speed"]),
                anomaly_type="Traffic Spike",
                score=float(row["score"])
            )

            db.add(anomaly)

            anomalies.append({
                "route": row["route_id"],
                "time": row["timestamp"],
                "vehicles": int(row["vehicle_count"]),
                "score": round(float(row["score"]), 3)
            })

    db.commit()

    return anomalies


@router.get("/")
def get_anomalies(db: Session = Depends(get_db)):

    return db.query(Anomaly).all()