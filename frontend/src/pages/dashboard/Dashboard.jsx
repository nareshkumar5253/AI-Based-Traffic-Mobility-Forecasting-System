import { useEffect, useState } from "react";
import {
  FaCar,
  FaRoad,
  FaBell,
  FaChartLine,
  FaSyncAlt,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";

import StatCard from "../../components/cards/StatCard";
import ForecastChart from "../../components/charts/ForecastChart";
import TrafficTrendChart from "../../components/charts/TrafficChart";
import RouteComparisonChart from "../../components/charts/RouteComparisonChart";
import CongestionChart from "../../components/charts/CongestionChart";

import {
  getDashboardOverview,
  getForecast24Hours,
  getRoutesSummary,
  getTopCongested,
  getAlerts,
  getRecommendations,
  getVehicleTrend,
} from "../../services/dashboardService";

export default function Dashboard() {
  const [overview, setOverview] = useState({});
  const [forecast, setForecast] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [topCongested, setTopCongested] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [vehicleTrend, setVehicleTrend] = useState([]);
  const [congestion, setCongestion] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const overviewData = await getDashboardOverview();
      setOverview(overviewData);

      const forecastData = await getForecast24Hours();

      const formatted = (forecastData.results || []).map((item) => ({
        time: new Date(item.time).getHours() + ":00",
        prediction: Number(item.prediction),
      }));

      setForecast(formatted);

      const [
        routesData,
        topData,
        alertsData,
        recommendationData,
      ] = await Promise.all([
        getRoutesSummary(),
        getTopCongested(),
        getAlerts(),
        getRecommendations(),
      ]);

      setRoutes(routesData || []);
      setTopCongested(topData || []);
      setAlerts(alertsData || []);
      setRecommendations(recommendationData || []);

      const trend = await getVehicleTrend();

      setVehicleTrend(
        (trend.results || trend || []).map((x) => ({
          time: x.timestamp
            ? new Date(x.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : x.time
            ? `${new Date(x.time).getHours()}:00`
            : x.label,
          prediction: Number(
            x.vehicle_count ||
            x.prediction ||
            x.count ||
            x.value ||
            0
          ),
        }))
      );

      const congestionBuckets = (routesData || []).reduce(
        (acc, route) => {
          const congestion = Number(route.average_congestion || 0);

          if (congestion < 30) acc.low += 1;
          else if (congestion < 70) acc.medium += 1;
          else acc.high += 1;

          return acc;
        },
        { low: 0, medium: 0, high: 0 }
      );

      setCongestion([
        { name: "Low", value: congestionBuckets.low },
        { name: "Medium", value: congestionBuckets.medium },
        { name: "High", value: congestionBuckets.high },
      ]);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">

      {/* ===== Hero Dashboard Header ===== */}

<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  className="mb-10 rounded-3xl overflow-hidden shadow-2xl
             bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500"
>

  <div className="p-10 flex flex-col lg:flex-row justify-between items-center">

    <div>

      <h1 className="text-5xl font-extrabold text-white">
        🚦 AI Traffic Intelligence Dashboard
      </h1>

      <p className="text-blue-100 text-lg mt-3">
        Real-Time Traffic Monitoring • AI Forecasting • Smart Mobility Analytics
      </p>

      <div className="flex flex-wrap gap-4 mt-8">

        <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-2xl text-white font-semibold">
          🟢 Live Monitoring
        </div>

        <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-2xl text-white font-semibold">
          🤖 AI Enabled
        </div>

        <div className="bg-white/20 backdrop-blur-lg px-5 py-3 rounded-2xl text-white font-semibold">
          ⚡ Updated Every Minute
        </div>

      </div>

    </div>

    <div className="flex gap-4 mt-8 lg:mt-0">

      <button
        onClick={loadDashboard}
        className="flex items-center gap-3 bg-white text-blue-700
                   font-semibold px-6 py-4 rounded-2xl shadow-xl
                   hover:scale-105 transition-all"
      >
        <FaSyncAlt />
        Refresh
      </button>

      <button
        className="flex items-center gap-3 bg-black/20 backdrop-blur-lg
                   border border-white/30 text-white
                   font-semibold px-6 py-4 rounded-2xl
                   hover:bg-black/30 transition-all"
      >
        <FaDownload />
        Export Report
      </button>

    </div>

  </div>

</motion.div>

      {/* ================= KPI Cards ================= */}

<div className="grid xl:grid-cols-4 md:grid-cols-2 gap-8 mb-10">

  <motion.div
    whileHover={{ scale: 1.04, y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <StatCard
      title="🚗 Total Vehicles"
      value={overview.traffic_records || 0}
      icon={<FaCar size={34} />}
      color="#2563eb"
    />
  </motion.div>

  <motion.div
    whileHover={{ scale: 1.04, y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <StatCard
      title="🛣 Active Routes"
      value={overview.routes || 0}
      icon={<FaRoad size={34} />}
      color="#ef4444"
    />
  </motion.div>

  <motion.div
    whileHover={{ scale: 1.04, y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <StatCard
      title="🚨 Traffic Alerts"
      value={overview.alerts || 0}
      icon={<FaBell size={34} />}
      color="#f59e0b"
    />
  </motion.div>

  <motion.div
    whileHover={{ scale: 1.04, y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <StatCard
      title="🤖 AI Predictions"
      value={overview.forecasts || 0}
      icon={<FaChartLine size={34} />}
      color="#10b981"
    />
  </motion.div>

</div>
{/* ================= Quick Insights ================= */}

<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-10">

  <div className="bg-white rounded-3xl shadow-xl p-6">

    <h3 className="text-gray-500 text-sm uppercase">
      Peak Traffic
    </h3>

    <h1 className="text-4xl font-bold mt-3 text-red-600">
      08:30 AM
    </h1>

    <p className="text-gray-500 mt-2">
      Highest congestion detected
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-xl p-6">

    <h3 className="text-gray-500 text-sm uppercase">
      Average Speed
    </h3>

    <h1 className="text-4xl font-bold mt-3 text-green-600">
      58 km/h
    </h1>

    <p className="text-gray-500 mt-2">
      Across all monitored routes
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-xl p-6">

    <h3 className="text-gray-500 text-sm uppercase">
      Traffic Flow
    </h3>

    <h1 className="text-4xl font-bold mt-3 text-blue-600">
      Normal
    </h1>

    <p className="text-gray-500 mt-2">
      Smooth movement today
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-xl p-6">

    <h3 className="text-gray-500 text-sm uppercase">
      AI Accuracy
    </h3>

    <h1 className="text-4xl font-bold mt-3 text-purple-600">
      98.4%
    </h1>

    <p className="text-gray-500 mt-2">
      Latest forecasting model
    </p>

  </div>

</div>

      {/* ================= AI Forecast ================= */}

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="mt-10 rounded-[30px] bg-white shadow-2xl overflow-hidden"
>

  {/* Top Header */}

  <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8">

    <div className="flex flex-col lg:flex-row justify-between items-center">

      <div>

        <h2 className="text-4xl font-bold text-white">
          📈 AI Traffic Forecast
        </h2>

        <p className="text-blue-100 mt-3 text-lg">
          Next 24 Hours Traffic Prediction
        </p>

      </div>

      <div className="grid grid-cols-2 gap-5 mt-8 lg:mt-0">

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-6 py-5">

          <p className="text-white text-sm">
            Model Accuracy
          </p>

          <h1 className="text-3xl font-bold text-white mt-2">
            98.4%
          </h1>

        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-6 py-5">

          <p className="text-white text-sm">
            Status
          </p>

          <h1 className="text-3xl font-bold text-green-300 mt-2">
            ● LIVE
          </h1>

        </div>

      </div>

    </div>

  </div>

  {/* Chart */}

  <div className="p-10">

    <ForecastChart data={forecast} />

  </div>

  {/* Bottom Stats */}

  <div className="grid md:grid-cols-4 border-t">

    <div className="p-6 text-center">

      <p className="text-gray-500">
        Peak Prediction
      </p>

      <h2 className="text-3xl font-bold text-red-500 mt-2">
        High
      </h2>

    </div>

    <div className="p-6 text-center border-l">

      <p className="text-gray-500">
        Expected Vehicles
      </p>

      <h2 className="text-3xl font-bold text-blue-600 mt-2">
        125K+
      </h2>

    </div>

    <div className="p-6 text-center border-l">

      <p className="text-gray-500">
        AI Confidence
      </p>

      <h2 className="text-3xl font-bold text-green-600 mt-2">
        97%
      </h2>

    </div>

    <div className="p-6 text-center border-l">

      <p className="text-gray-500">
        Updated
      </p>

      <h2 className="text-xl font-bold text-purple-600 mt-2">
        Just Now
      </h2>

    </div>

  </div>

</motion.div>

      {/* ================= Analytics Dashboard ================= */}

<div className="grid xl:grid-cols-2 gap-8 mt-10">

  {/* Vehicle Trend */}

  <motion.div
    whileHover={{ y: -5 }}
    className="overflow-hidden rounded-[30px] shadow-2xl bg-white"
  >

    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-3xl font-bold text-white">
            🚗 Vehicle Trend
          </h2>

          <p className="text-blue-100 mt-2">
            Live traffic movement throughout the day
          </p>

        </div>

        <div className="bg-white/20 px-5 py-3 rounded-2xl text-white font-bold">

          LIVE

        </div>

      </div>

    </div>

    <div className="p-8">

      <TrafficTrendChart data={vehicleTrend} />

    </div>

    <div className="grid grid-cols-3 border-t">

      <div className="text-center p-5">

        <p className="text-gray-500 text-sm">
          Peak
        </p>

        <h3 className="text-2xl font-bold text-red-500">
          8:30 AM
        </h3>

      </div>

      <div className="text-center p-5 border-l">

        <p className="text-gray-500 text-sm">
          Average
        </p>

        <h3 className="text-2xl font-bold text-blue-600">
          58 km/h
        </h3>

      </div>

      <div className="text-center p-5 border-l">

        <p className="text-gray-500 text-sm">
          Status
        </p>

        <h3 className="text-2xl font-bold text-green-600">
          Normal
        </h3>

      </div>

    </div>

  </motion.div>

  {/* Congestion */}

  <motion.div
    whileHover={{ y: -5 }}
    className="overflow-hidden rounded-[30px] shadow-2xl bg-white"
  >

    <div className="bg-gradient-to-r from-red-600 to-orange-500 p-6">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-3xl font-bold text-white">
            🚦 Congestion Analysis
          </h2>

          <p className="text-red-100 mt-2">
            Route congestion distribution
          </p>

        </div>

        <div className="bg-white/20 px-5 py-3 rounded-2xl text-white font-bold">

          AI

        </div>

      </div>

    </div>

    <div className="p-8">

      <CongestionChart data={congestion} />

    </div>

    <div className="grid grid-cols-3 border-t">

      <div className="text-center p-5">

        <p className="text-gray-500">
          Low
        </p>

        <h2 className="text-3xl font-bold text-green-600">

          {congestion.find(x => x.name === "Low")?.value || 0}

        </h2>

      </div>

      <div className="text-center p-5 border-l">

        <p className="text-gray-500">
          Medium
        </p>

        <h2 className="text-3xl font-bold text-yellow-500">

          {congestion.find(x => x.name === "Medium")?.value || 0}

        </h2>

      </div>

      <div className="text-center p-5 border-l">

        <p className="text-gray-500">
          High
        </p>

        <h2 className="text-3xl font-bold text-red-600">

          {congestion.find(x => x.name === "High")?.value || 0}

        </h2>

      </div>

    </div>

  </motion.div>

</div>

      {/* ================= Route Performance ================= */}

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="mt-10 rounded-[30px] overflow-hidden bg-white shadow-2xl"
>

  {/* Header */}

  <div className="bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 p-8">

    <div className="flex flex-col lg:flex-row justify-between items-center">

      <div>

        <h2 className="text-4xl font-bold text-white">
          🛣 Route Performance Analytics
        </h2>

        <p className="text-green-100 mt-3 text-lg">
          AI comparison of all monitored traffic routes
        </p>

      </div>

      <div className="flex gap-4 mt-6 lg:mt-0">

        <div className="bg-white/20 backdrop-blur-lg px-6 py-4 rounded-2xl">

          <p className="text-green-100 text-sm">
            Total Routes
          </p>

          <h2 className="text-3xl font-bold text-white">
            {routes.length}
          </h2>

        </div>

        <div className="bg-white/20 backdrop-blur-lg px-6 py-4 rounded-2xl">

          <p className="text-green-100 text-sm">
            AI Status
          </p>

          <h2 className="text-2xl font-bold text-white">
            Active
          </h2>

        </div>

      </div>

    </div>

  </div>

  {/* Chart */}

  <div className="p-10">

    <RouteComparisonChart data={routes} />

  </div>

  {/* Bottom Summary */}

  <div className="grid md:grid-cols-4 border-t">

    <div className="text-center p-6">

      <p className="text-gray-500">
        Best Route
      </p>

      <h2 className="text-2xl font-bold text-green-600 mt-2">
        Route A
      </h2>

    </div>

    <div className="text-center p-6 border-l">

      <p className="text-gray-500">
        Average Congestion
      </p>

      <h2 className="text-2xl font-bold text-red-500 mt-2">
        38%
      </h2>

    </div>

    <div className="text-center p-6 border-l">

      <p className="text-gray-500">
        Avg Speed
      </p>

      <h2 className="text-2xl font-bold text-blue-600 mt-2">
        58 km/h
      </h2>

    </div>

    <div className="text-center p-6 border-l">

      <p className="text-gray-500">
        Performance
      </p>

      <h2 className="text-2xl font-bold text-purple-600 mt-2">
        Excellent
      </h2>

    </div>

  </div>

</motion.div>

      {/* ================= Top Congested Routes & AI Recommendations ================= */}

<div className="grid xl:grid-cols-2 gap-8 mt-10">

  {/* Top Congested Routes */}

  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white rounded-[30px] overflow-hidden shadow-2xl"
  >

    <div className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 p-7">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-3xl font-bold text-white">
            🚨 Top Congested Routes
          </h2>

          <p className="text-red-100 mt-2">
            Routes with highest congestion level
          </p>

        </div>

        <div className="bg-white/20 px-5 py-3 rounded-xl text-white font-bold">

          LIVE

        </div>

      </div>

    </div>

    <div className="p-8 space-y-5">

      {topCongested.length === 0 ? (

        <div className="text-center text-gray-500 py-10">

          No congestion data available.

        </div>

      ) : (

        topCongested.slice(0, 5).map((route, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border p-5 hover:shadow-lg transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-bold text-xl">

                  {route.route}

                </h3>

                <p className="text-gray-500 mt-1">

                  Average Congestion

                </p>

              </div>

              <div
                className={`px-5 py-3 rounded-xl text-white font-bold ${
                  route.average_congestion >= 70
                    ? "bg-red-500"
                    : route.average_congestion >= 30
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }`}
              >

                {route.average_congestion}%

              </div>

            </div>

          </motion.div>

        ))

      )}

    </div>

  </motion.div>

  {/* AI Recommendations */}

  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white rounded-[30px] overflow-hidden shadow-2xl"
  >

    <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 p-7">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-3xl font-bold text-white">

            🤖 AI Recommendations

          </h2>

          <p className="text-blue-100 mt-2">

            Intelligent traffic optimization suggestions

          </p>

        </div>

        <div className="bg-white/20 px-5 py-3 rounded-xl text-white font-bold">

          AI

        </div>

      </div>

    </div>

    <div className="p-8 space-y-5">

      {recommendations.length === 0 ? (

        <div className="text-center py-10 text-gray-500">

          No Recommendations Available

        </div>

      ) : (

        recommendations.slice(0, 6).map((rec, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border-l-[6px] border-blue-600 bg-blue-50 p-5"
          >

            <h3 className="font-bold text-lg text-blue-700">

              Recommendation #{index + 1}

            </h3>

            <p className="mt-3 text-gray-700 leading-7">

              {rec.recommendation}

            </p>

          </motion.div>

        ))

      )}

    </div>

  </motion.div>

</div>

{/* ================= Live Activity ================= */}

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="mt-10 rounded-[30px] overflow-hidden bg-white shadow-2xl"
>

  {/* Header */}

  <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 p-8">

    <div className="flex justify-between items-center">

      <div>

        <h2 className="text-4xl font-bold text-white">
          📡 Live System Activity
        </h2>

        <p className="text-slate-300 mt-2">
          Real-time monitoring events
        </p>

      </div>

      <div className="bg-green-500 text-white px-5 py-3 rounded-full font-bold animate-pulse">

        ● ONLINE

      </div>

    </div>

  </div>

  {/* Timeline */}

  <div className="p-10">

    <div className="space-y-8">

      {[
        {
          color: "bg-green-500",
          title: "Forecast Generated",
          text: "AI generated the latest 24-hour traffic prediction.",
          time: "Just now",
        },
        {
          color: "bg-blue-500",
          title: "Dataset Uploaded",
          text: "Traffic sensor dataset processed successfully.",
          time: "5 min ago",
        },
        {
          color: "bg-orange-500",
          title: "Congestion Alert",
          text: "Heavy congestion detected on Route A12.",
          time: "12 min ago",
        },
        {
          color: "bg-purple-500",
          title: "AI Recommendation",
          text: "Signal timing optimization recommended.",
          time: "20 min ago",
        },
      ].map((item, index) => (

        <motion.div

          key={index}

          whileHover={{ scale: 1.02 }}

          className="flex items-start gap-6 border rounded-3xl p-6 hover:shadow-lg transition"

        >

          <div className={`w-5 h-5 rounded-full ${item.color} mt-2`} />

          <div className="flex-1">

            <div className="flex justify-between items-center">

              <h3 className="text-xl font-bold">

                {item.title}

              </h3>

              <span className="text-gray-500 text-sm">

                {item.time}

              </span>

            </div>

            <p className="text-gray-600 mt-2 leading-7">

              {item.text}

            </p>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</motion.div>
</div>
  );
}