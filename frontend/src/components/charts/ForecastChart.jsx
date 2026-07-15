import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ForecastChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="forecast" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#2563eb" stopOpacity={0.1} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="time" />

        <YAxis />

        <Tooltip />

        <Area
          dataKey="prediction"
          stroke="#2563eb"
          fill="url(#forecast)"
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}