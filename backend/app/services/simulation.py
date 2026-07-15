def simulate(route, congestion, scenario):

    congestion = float(congestion)

    if scenario == "road_closure":

        congestion += 35
        delay = 30
        travel = 40
        recommendation = "Redirect traffic through nearby alternate routes."

    elif scenario == "rain":

        congestion += 20
        delay = 15
        travel = 18
        recommendation = "Reduce speed and avoid flooded roads."

    elif scenario == "festival":

        congestion += 30
        delay = 25
        travel = 28
        recommendation = "Travel before peak festival hours."

    elif scenario == "heavy_load":

        congestion += 25
        delay = 20
        travel = 22
        recommendation = "Balance vehicle load across nearby routes."

    else:

        delay = 0
        travel = 0
        recommendation = "No impact."

    congestion = min(congestion, 100)

    return {

        "route": route,

        "congestion": round(congestion, 2),

        "delay": delay,

        "travel": travel,

        "recommendation": recommendation

    }