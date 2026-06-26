import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ProductivityChart() {
  const data = [
    { day: "Mon", score: 60 },
    { day: "Tue", score: 75 },
    { day: "Wed", score: 90 },
    { day: "Thu", score: 70 },
    { day: "Fri", score: 85 },
  ];

  return (
    <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/15">

      <h2 className="text-2xl font-bold mb-4">
        Productivity Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}