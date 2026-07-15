import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts";

export default function CongestionChart({ data }) {
  const chartData = data.map((item, index) => ({
    ...item,
    fill:
      index === 0
        ? "#22c55e"
        : index === 1
        ? "#f59e0b"
        : "#ef4444",
  }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RadialBarChart
        innerRadius="20%"
        outerRadius="90%"
        data={chartData}
      >
        <RadialBar
          dataKey="value"
          background
          label
        />

        <Legend />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}