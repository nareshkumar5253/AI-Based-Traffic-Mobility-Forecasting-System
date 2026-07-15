from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
import pandas as pd

from app.database import get_db
from app.models.traffic import TrafficData
from app.services.preprocessing import (
    validate_dataset,
    preprocess,
)

router = APIRouter(
    prefix="/dataset",
    tags=["Dataset"],
)


@router.post("/upload")
async def upload_dataset(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):

    # Check file type
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Upload CSV files only."
        )

    # Read CSV file
    try:
        df = pd.read_csv(file.file)

        print("Uploaded Columns:")
        print(df.columns.tolist())

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to read CSV: {str(e)}"
        )


    # Rename alternative column names
    df.rename(
        columns={
            "speed": "average_speed",
            "average_congestion": "congestion_level",
        },
        inplace=True,
    )


    # Validate dataset
    try:
        valid, message = validate_dataset(df)

        if not valid:
            raise HTTPException(
                status_code=400,
                detail=message
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Dataset validation error: {str(e)}"
        )


    # Preprocess dataset
    try:

        df = preprocess(df)

        print("After preprocessing:")
        print(df.columns.tolist())
        print(df.head())

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=f"Preprocessing error: {str(e)}"
        )


        # Save data into database
    try:

        congestion_map = {
            "Low": 1,
            "Medium": 2,
            "High": 3
        }


        for _, row in df.iterrows():

            congestion_value = row["congestion_level"]

            if isinstance(congestion_value, str):
                congestion_value = congestion_map.get(
                    congestion_value,
                    0
                )


            traffic = TrafficData(

                timestamp=row["timestamp"],

                route_id=str(
                    row["route_id"]
                ),

                vehicle_count=int(
                    row["vehicle_count"]
                ),

                average_speed=float(
                    row["average_speed"]
                ),

                congestion_level=float(
                    congestion_value
                ),

                weather=(
                    str(row["weather"])
                    if "weather" in row
                    else None
                ),
            )


            db.add(traffic)


        db.commit()


    except Exception as e:

        db.rollback()

        print(
            "DATABASE ERROR:",
            repr(e)
        )

        raise HTTPException(
            status_code=500,
            detail=f"Database Error: {str(e)}"
        )
    return {

        "message": "Dataset uploaded successfully.",

        "rows_uploaded": len(df)

    }