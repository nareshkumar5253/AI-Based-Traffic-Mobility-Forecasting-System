import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function RouteComparisonChart({ data }) {
  const chartData = data.map((item) => ({
    route: item.route,
    congestion: item.average_congestion,
  }));

  return (
    <ResponsiveContainer width="100%" height={420}>
      <BarChart
        layout="vertical"
        data={chartData}
      >
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis type="number" />

        <YAxis
          dataKey="route"
          type="category"
          width={100}
        />

        <Tooltip />

        <Bar
          dataKey="congestion"
          fill="#10b981"
          radius={[0,8,8,0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}