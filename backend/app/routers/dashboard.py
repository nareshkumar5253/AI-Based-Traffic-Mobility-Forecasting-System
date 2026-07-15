from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.traffic import TrafficData
from app.models.forecast import Forecast
from app.models.alert import Alert
from app.models.anomaly import Anomaly
from app.models.recommendation import Recommendation

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)
@router.get("/overview")
def overview(db: Session = Depends(get_db)):

    total_records = db.query(TrafficData).count()

    total_routes = db.query(
        TrafficData.route_id
    ).distinct().count()

    avg_vehicle = db.query(
        func.avg(TrafficData.vehicle_count)
    ).scalar()

    avg_speed = db.query(
        func.avg(TrafficData.average_speed)
    ).scalar()

    avg_congestion = db.query(
        func.avg(TrafficData.congestion_level)
    ).scalar()

    total_forecasts = db.query(Forecast).count()

    total_alerts = db.query(Alert).count()

    total_anomalies = db.query(Anomaly).count()

    total_recommendations = db.query(
        Recommendation
    ).count()

    return {
        "traffic_records": total_records,
        "routes": total_routes,
        "average_vehicle_count": round(avg_vehicle or 0, 2),
        "average_speed": round(avg_speed or 0, 2),
        "average_congestion": round(avg_congestion or 0, 2),
        "forecasts": total_forecasts,
        "alerts": total_alerts,
        "anomalies": total_anomalies,
        "recommendations": total_recommendations
    }
@router.get("/routes")
def route_summary(db: Session = Depends(get_db)):

    routes = db.query(
        TrafficData.route_id,
        func.avg(TrafficData.vehicle_count),
        func.avg(TrafficData.average_speed),
        func.avg(TrafficData.congestion_level)
    ).group_by(
        TrafficData.route_id
    ).all()

    output = []

    for route in routes:

        output.append({

            "route": route[0],

            "average_vehicle_count": round(route[1],2),

            "average_speed": round(route[2],2),

            "average_congestion": round(route[3],2)

        })

    return output
@router.get("/top-congested")
def top_congested(db: Session = Depends(get_db)):

    routes = db.query(

        TrafficData.route_id,

        func.avg(TrafficData.congestion_level)

    ).group_by(

        TrafficData.route_id

    ).order_by(

        func.avg(TrafficData.congestion_level).desc()

    ).limit(5).all()

    return [

        {

            "route": r[0],

            "average_congestion": round(r[1],2)

        }

        for r in routes

    ]
@router.get("/vehicle-trend")
def vehicle_trend(db: Session = Depends(get_db)):

    traffic = db.query(TrafficData).order_by(
        TrafficData.timestamp
    ).all()

    return [

        {

            "timestamp": row.timestamp,

            "vehicle_count": row.vehicle_count

        }

        for row in traffic

    ]