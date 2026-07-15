def optimize_route(vehicle_count, average_speed, congestion):

    if congestion >= 80:

        return {
            "recommendation": "Redirect traffic through alternative route.",
            "delay": 30,
            "saved": 20
        }

    elif congestion >= 60:

        return {
            "recommendation": "Travel after peak hours.",
            "delay": 15,
            "saved": 10
        }

    elif average_speed < 30:

        return {
            "recommendation": "Use nearby bypass road.",
            "delay": 12,
            "saved": 8
        }

    else:

        return {
            "recommendation": "Current route is optimal.",
            "delay": 0,
            "saved": 0
        }