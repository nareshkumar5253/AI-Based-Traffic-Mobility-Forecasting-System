from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.utils.security import get_current_user

from app.routers.auth import router as auth_router
from app.routers.dataset import router as dataset_router
from app.routers.forecast import router as forecast_router
from app.routers.alerts import router as alerts_router

from app.routers.anomaly import router as anomaly_router
from app.routers.dashboard import router as dashboard_router
from app.routers.simulation import router as simulation_router
from app.routers import recommendations

from app.routers.user import router as user_router
app = FastAPI(
    title="AI Traffic & Mobility Forecasting",
    version="1.0"
)

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(dataset_router, dependencies=[Depends(get_current_user)])
app.include_router(forecast_router, dependencies=[Depends(get_current_user)])
app.include_router(alerts_router, dependencies=[Depends(get_current_user)])
app.include_router(anomaly_router, dependencies=[Depends(get_current_user)])
app.include_router(dashboard_router, dependencies=[Depends(get_current_user)])
app.include_router(simulation_router, dependencies=[Depends(get_current_user)])
app.include_router(user_router, dependencies=[Depends(get_current_user)])
app.include_router(recommendations.router)
@app.get("/")
def home():

    return {
        "message": "Traffic Forecasting API Running"
    }