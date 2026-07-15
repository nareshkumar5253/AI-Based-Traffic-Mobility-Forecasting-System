from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.traffic import TrafficData
from app.models.recommendation import Recommendation
from app.services.optimization import optimize_route


router = APIRouter(
    prefix="/recommendations",
    tags=["Mobility Optimization"]
)


@router.post("/generate")
def generate_recommendations(
    db: Session = Depends(get_db)
):

    traffic = db.query(TrafficData).all()

    if not traffic:
        return {
            "message": "No traffic data available."
        }

    output = []

    for row in traffic:

        result = optimize_route(
            row.vehicle_count,
            row.average_speed,
            row.congestion_level
        )

        recommendation = Recommendation(
            route_id=row.route_id,
            recommendation=result["recommendation"],
            expected_delay=result["delay"],
            travel_time_saved=result["saved"],
            congestion_level=str(row.congestion_level)
        )

        db.add(recommendation)

        output.append({
            "route": row.route_id,
            "recommendation": result["recommendation"],
            "expected_delay": result["delay"],
            "travel_time_saved": result["saved"]
        })

    db.commit()

    return {
        "recommendations": output
    }


@router.get("/")
def get_recommendations(
    db: Session = Depends(get_db)
):

    recommendations = db.query(Recommendation).all()

    return {
        "recommendations": recommendations
    }