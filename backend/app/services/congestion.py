def predict_congestion(vehicle_count):

    if vehicle_count < 100:
        return "Low", "Low"

    elif vehicle_count < 250:
        return "Medium", "Medium"

    else:
        return "High", "High"


def generate_alert(route_id, vehicle_count):

    congestion, severity = predict_congestion(vehicle_count)

    if congestion == "High":
        message = (
            f"High congestion expected on Route {route_id}. "
            "Avoid travel during peak hours."
        )

    elif congestion == "Medium":
        message = (
            f"Moderate congestion expected on Route {route_id}."
        )

    else:
        message = (
            f"Traffic is smooth on Route {route_id}."
        )

    return {
        "congestion": congestion,
        "severity": severity,
        "message": message
    }