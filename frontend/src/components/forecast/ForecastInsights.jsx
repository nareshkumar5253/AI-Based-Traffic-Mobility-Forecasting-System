import { useEffect, useState } from "react";
import {
  getBestModel,
  getForecastAccuracy,
  getForecastComparison,
} from "../../services/forecastService";

export default function ForecastInsights() {
  const [best, setBest] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [comparison, setComparison] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [b, a, c] = await Promise.all([
          getBestModel(),
          getForecastAccuracy(),
          getForecastComparison(),
        ]);

        setBest(b.recommended_model ?? b.recommended_model);
        setAccuracy(a ?? {});
        setComparison(c.models || []);
      } catch (err) {
        console.error("Insights load", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <div className="p-6">Loading insights...</div>;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Forecast Insights</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 border rounded">
          <p className="text-sm text-gray-500">Recommended Model</p>
          <p className="text-xl font-semibold mt-2">{best ?? "-"}</p>
        </div>

        <div className="p-4 border rounded">
          <p className="text-sm text-gray-500">MAE</p>
          <p className="text-xl font-semibold mt-2">{accuracy.MAE ?? "-"}</p>
        </div>

        <div className="p-4 border rounded">
          <p className="text-sm text-gray-500">RMSE</p>
          <p className="text-xl font-semibold mt-2">{accuracy.RMSE ?? "-"}</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Model Comparison</h3>

        {comparison.length === 0 ? (
          <p className="text-gray-500">No comparison data available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-2 text-left">Model</th>
                  <th className="p-2">MAE</th>
                  <th className="p-2">RMSE</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.model} className="border-b hover:bg-gray-50">
                    <td className="p-2">{row.model}</td>
                    <td className="p-2 text-center">{row.MAE}</td>
                    <td className="p-2 text-center">{row.RMSE}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}