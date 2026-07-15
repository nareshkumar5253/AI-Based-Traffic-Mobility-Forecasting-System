from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.traffic import TrafficData
from app.models.alert import Alert
from app.services.congestion import generate_alert

router = APIRouter(
    prefix="/alerts",
    tags=["Traffic Alerts"]
)


@router.post("/generate")
def generate_alerts(db: Session = Depends(get_db)):

    data = db.query(TrafficData).all()

    if not data:
        return {"message": "No traffic data available"}

    alerts = []

    for row in data:

        result = generate_alert(
            row.route_id,
            row.vehicle_count
        )

        alert = Alert(
            route_id=row.route_id,
            congestion_level=result["congestion"],
            predicted_vehicle_count=row.vehicle_count,
            message=result["message"],
            severity=result["severity"]
        )

        db.add(alert)

        alerts.append({
            "route": row.route_id,
            "message": result["message"],
            "severity": result["severity"]
        })

    db.commit()

    return alerts


@router.get("/")
def get_alerts(db: Session = Depends(get_db)):
    return db.query(Alert).all()


@router.get("/high")
def high_alerts(db: Session = Depends(get_db)):

    return db.query(Alert).filter(
        Alert.severity == "High"
    ).all()