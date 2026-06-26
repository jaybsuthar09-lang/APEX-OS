import MainLayout from "../layouts/MainLayout";
import ProductivityChart from "../components/ProductivityChart";
import { useApex } from "../context/ApexContext";

export default function Analytics() {
  const {
    xp,
    streak,
    goals,
  } = useApex();

  const level = Math.floor(xp / 100) + 1;

  const completedGoals =
    goals.filter((goal) => goal.completed).length;

  const completionRate =
    goals.length > 0
      ? Math.round(
          (completedGoals / goals.length) * 100
        )
      : 0;

  return (
    <MainLayout>

      <h1 className="text-5xl font-bold tracking-tight mb-8">
        📊 Analytics
      </h1>

      {/* Top Cards */}

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h2 className="text-white/60 text-sm uppercase tracking-wider">
            XP
          </h2>

          <p className="text-4xl font-bold mt-3">
            ⭐ {xp}
          </p>
        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h2 className="text-white/60 text-sm uppercase tracking-wider">
            Streak
          </h2>

          <p className="text-4xl font-bold mt-3">
            🔥 {streak}
          </p>
        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h2 className="text-white/60 text-sm uppercase tracking-wider">
            Level
          </h2>

          <p className="text-4xl font-bold mt-3">
            🚀 {level}
          </p>
        </div>

      </div>

      {/* Completion */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8">

        <h2 className="text-2xl font-bold mb-4">
          🎯 Completion Rate
        </h2>

        <p className="text-5xl font-bold mb-6">
          {completionRate}%
        </p>

        <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">

          <div
            className="h-4 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 transition-all duration-700"
            style={{
              width: `${completionRate}%`,
            }}
          />

        </div>

      </div>

      {/* Chart */}

      <div className="mb-8">
        <ProductivityChart />
      </div>

      {/* Achievements */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">
          🏆 Achievements
        </h2>

        <div className="flex flex-wrap gap-4">

          {xp >= 10 && (
            <div className="px-5 py-3 rounded-full bg-yellow-500/20 border border-yellow-400/30 backdrop-blur-xl">
              🏆 First Goal
            </div>
          )}

          {streak >= 7 && (
            <div className="px-5 py-3 rounded-full bg-orange-500/20 border border-orange-400/30 backdrop-blur-xl">
              🔥 7 Day Streak
            </div>
          )}

          {xp >= 100 && (
            <div className="px-5 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-xl">
              ⭐ Level 2
            </div>
          )}

          {xp >= 500 && (
            <div className="px-5 py-3 rounded-full bg-purple-500/20 border border-purple-400/30 backdrop-blur-xl">
              🚀 Productivity Elite
            </div>
          )}

        </div>

      </div>

    </MainLayout>
  );
}