import { useEffect, useState } from "react";
import CongestionChart from "../../components/charts/CongestionChart";
import TrafficTrendChart from "../../components/charts/TrafficChart";

import {
  getTopCongested,
  getRoutesSummary,
  getVehicleTrend,
} from "../../services/dashboardService";

export default function Congestion() {
  const [top, setTop] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [topData, routesData, trendData] = await Promise.all([
        getTopCongested(),
        getRoutesSummary(),
        getVehicleTrend(),
      ]);

      setTop(topData || []);
      setRoutes(routesData || []);

      const formattedTrend = (trendData || []).map((r) => ({
        time: new Date(r.timestamp).toLocaleString(),
        vehicle_count: r.vehicle_count,
      }));

      setTrend(formattedTrend);
    } catch (err) {
      console.error("Load congestion", err);
    }
  }

  // build buckets for congestion chart
  const buckets = () => {
    const low = (routes || []).filter((r) => r.average_congestion < 30).length;
    const medium = (routes || []).filter((r) => r.average_congestion >= 30 && r.average_congestion < 70).length;
    const high = (routes || []).filter((r) => r.average_congestion >= 70).length;

    return [
      { name: "Low", value: low },
      { name: "Medium", value: medium },
      { name: "High", value: high },
    ];
  };

  const summary = buckets();

  return (
    <div className="space-y-8 p-8">
      <div className="flex items-center justify-between gap-4 rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-xl">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-500">Congestion analytics</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            Congestion <span className="text-indigo-600">Overview</span>
          </h1>
        </div>
        <div className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">{routes.length} routes</div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-xl border border-slate-200/80">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Congestion distribution</h2>
            <div className="grid gap-4 sm:grid-cols-3 mb-6">
              {summary.map((item) => (
                <div key={item.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.name}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-5">
              <CongestionChart data={summary} />
            </div>
          </div>

          <div className="rounded-[32px] bg-white p-6 shadow-xl border border-slate-200/80 overflow-x-auto">
            <div className="flex items-center justify-between mb-5 gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Route congestion overview</h2>
                <p className="text-sm text-slate-500">Top routes ranked by current average congestion.</p>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                {routes.length} routes
              </div>
            </div>
            {routes.length === 0 ? (
              <p className="text-slate-500">No route data available.</p>
            ) : (
              <table className="w-full min-w-[560px] table-auto text-left">
                <thead>
                  <tr className="bg-slate-100 text-slate-600">
                    <th className="p-3">Route</th>
                    <th className="p-3 text-center">Avg congestion</th>
                    <th className="p-3 text-center">Avg vehicles</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((r) => (
                    <tr key={r.route ?? r.id ?? r.name} className="border-b last:border-0 hover:bg-slate-50">
                      <td className="p-3 font-medium text-slate-900">{r.route ?? r.name}</td>
                      <td className="p-3 text-center text-slate-700">{r.average_congestion ?? "-"}</td>
                      <td className="p-3 text-center text-slate-700">{r.average_vehicle_count ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-xl border border-slate-200/80">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Top congested routes</h2>
            {top.length === 0 ? (
              <p className="text-slate-500">No data.</p>
            ) : (
              <ul className="space-y-3">
                {top.map((t, i) => (
                  <li key={i} className="rounded-3xl border border-slate-200 p-4 bg-slate-50 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{t.route}</p>
                        <p className="text-sm text-slate-500">Average congestion</p>
                      </div>
                      <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">{t.average_congestion ?? "-"}%</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-[32px] bg-white p-6 shadow-xl border border-slate-200/80">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Traffic trend</h2>
                <p className="text-sm text-slate-500">Recent vehicle volume changes.</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{trend.length} records</span>
            </div>
            <TrafficTrendChart data={trend.map((t) => ({ time: t.time, prediction: t.vehicle_count }))} />
          </div>
        </div>
      </div>
    </div>
  );
}