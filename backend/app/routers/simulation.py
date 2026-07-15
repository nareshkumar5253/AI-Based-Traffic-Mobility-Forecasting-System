from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.traffic import TrafficData
from app.models.simulation import Simulation

from app.services.simulation import simulate

router = APIRouter(
    prefix="/simulation",
    tags=["Scenario Simulation"]
)


@router.post("/{scenario}")
def run_simulation(
    scenario: str,
    route_id: str,
    db: Session = Depends(get_db)
):

    traffic = db.query(TrafficData).filter(
        TrafficData.route_id == route_id
    ).first()

    if not traffic:
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    result = simulate(
        traffic.route_id,
        traffic.congestion_level,
        scenario
    )

    simulation = Simulation(

        scenario=scenario,

        route_id=result["route"],

        estimated_congestion=result["congestion"],

        expected_delay=result["delay"],

        travel_time_change=result["travel"],

        recommendation=result["recommendation"]
    )

    db.add(simulation)

    db.commit()

    db.refresh(simulation)

    return simulation


@router.get("/")
def simulation_history(db: Session = Depends(get_db)):

    return db.query(Simulation).all()