import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# -----------------------------
# Configuration
# -----------------------------
NUM_RECORDS = 10000          # Change to 50000 if needed
NUM_ROUTES = 20              # Number of different routes

start_date = datetime(2025, 1, 1)

weather_types = [
    "Clear",
    "Cloudy",
    "Rain",
    "Fog"
]

rows = []

for i in range(NUM_RECORDS):

    timestamp = start_date + timedelta(hours=i)

    hour = timestamp.hour

    # Morning & Evening Rush Hours
    if 7 <= hour <= 10:
        vehicle_count = random.randint(250, 420)

    elif 17 <= hour <= 20:
        vehicle_count = random.randint(280, 450)

    else:
        vehicle_count = random.randint(50, 220)

    speed = max(
        15,
        80 - vehicle_count // 8
    )

    congestion = min(
        100,
        int(vehicle_count / 4)
    )

    rows.append({

        "timestamp": timestamp,

        "route_id": f"R{random.randint(1, NUM_ROUTES)}",

        "vehicle_count": vehicle_count,

        "average_speed": speed,

        "average_congestion": congestion,

        "weather": random.choice(weather_types)

    })

df = pd.DataFrame(rows)

df.to_csv(
    "traffic_dataset_10000.csv",
    index=False
)

print("Dataset Generated Successfully")
print(df.head())
print(f"Rows : {len(df)}")