import { useEffect, useState } from "react";
import { FaExclamationTriangle, FaBolt } from "react-icons/fa";
import {
  getAlerts,
  generateAlerts,
  getHighAlerts,
} from "../../services/dashboardService";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [filter]);

  async function load() {
    setLoading(true);
    try {
      if (filter === "high") {
        const res = await getHighAlerts();
        setAlerts(res || []);
      } else {
        const res = await getAlerts();
        setAlerts(res || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function onGenerate() {
    setLoading(true);
    try {
      await generateAlerts();
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Alerts</h1>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-2 rounded ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("high")}
            className={`px-3 py-2 rounded ${filter === "high" ? "bg-red-600 text-white" : "bg-gray-100"}`}
          >
            High
          </button>

          <button
            onClick={onGenerate}
            className="ml-4 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded flex items-center"
          >
            <FaBolt className="mr-2" /> Generate Alerts
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {loading ? (
          <p>Loading...</p>
        ) : alerts.length === 0 ? (
          <p className="text-gray-500">No alerts found.</p>
        ) : (
          <div className="space-y-3">
            {alerts.map((a) => (
              <div key={a.id} className="border rounded p-3 flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-3">
                    <div className="text-xl text-red-500">
                      <FaExclamationTriangle />
                    </div>
                    <div>
                      <div className="font-semibold">{a.message}</div>
                      <div className="text-sm text-gray-500">Route: {a.route_id} · Severity: {a.severity}</div>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-400">{new Date(a.created_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}