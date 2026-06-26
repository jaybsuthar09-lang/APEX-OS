import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function Profile() {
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

  const getRank = () => {
    if (xp >= 1000) return "👑 Master";
    if (xp >= 500) return "💎 Elite";
    if (xp >= 250) return "🚀 Focused";
    if (xp >= 100) return "⭐ Disciplined";
    return "🌱 Beginner";
  };

  return (
    <MainLayout>

      <h1 className="text-5xl font-bold tracking-tight mb-8">
        👤 Profile
      </h1>

      {/* Profile Card */}

      <div className="p-8 rounded-[36px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8">

        <div className="flex items-center gap-8">

          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-6xl font-bold shadow-2xl">
            J
          </div>

          <div>

            <h2 className="text-4xl font-bold">
              Jay
            </h2>

            <p className="text-white/70 mt-2">
              APEX OS User
            </p>

            <p className="text-white/40 mt-2">
              Building better habits every day.
            </p>

          </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            ⭐ XP
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {xp}
          </h2>

        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            🚀 Level
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {level}
          </h2>

        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            🔥 Streak
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {streak}
          </h2>

        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            🏅 Rank
          </p>

          <h2 className="text-2xl font-bold mt-3">
            {getRank()}
          </h2>

        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            🎯 Goals Completed
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {completedGoals}
          </h2>

        </div>

        <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <p className="text-white/60 uppercase tracking-wider text-sm">
            📈 Completion
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {completionRate}%
          </h2>

          <div className="w-full h-4 rounded-full bg-white/10 overflow-hidden mt-5">

            <div
              className="h-4 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 transition-all duration-700"
              style={{
                width: `${completionRate}%`,
              }}
            />

          </div>

        </div>

      </div>

    </MainLayout>
  );
}