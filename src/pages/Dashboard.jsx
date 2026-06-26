import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function Dashboard() {
  
const {
  xp,
  streak,
  goals,
} = useApex();
  const level =
    Math.floor(xp / 100) + 1;

  const completedGoals =
    goals.filter((goal) => goal.completed).length;

  const progress =
    xp % 100;

  const quotes = [
    "Discipline beats motivation.",
    "Small wins create big success.",
    "Stay focused. Stay consistent.",
    "Progress over perfection.",
    "Success starts with today's actions.",
    "Your future is built today.",
    "Never miss twice.",
    "Keep moving forward.",
  ];

  const quote =
    quotes[new Date().getDate() % quotes.length];

  const hour = new Date().getHours();

  let greeting = "Hello";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";
  else if (hour < 21) greeting = "Good Evening";
  else greeting = "Good Night";

  const todaysGoals =
    goals.filter((goal) => !goal.completed).slice(0, 5);

  return (
   <MainLayout>

        {/* Hero */}

        <div className="rounded-[36px] p-10 bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8 relative overflow-hidden">
part 1
  <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
  <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl" />

          <h1 className="text-5xl font-bold">
            {greeting}, Jay 👋
          </h1>

          <p className="mt-3 text-lg opacity-90">
            Welcome back to APEX OS
          </p>

          <div className="mt-8">

            <div className="flex justify-between mb-2">
              <span>
                Level {level}
              </span>

              <span>
                {progress}/100 XP
              </span>
            </div>

            <div className="w-full h-4 rounded-full bg-white/20">

              <div
                className="h-4 rounded-full bg-white"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

  <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/20">
    <p className="text-white/60 text-sm uppercase tracking-wider">
      ⭐ XP
    </p>

    <h2 className="text-4xl font-bold mt-3">
      {xp}
    </h2>
  </div>

  <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-orange-500/20">
    <p className="text-white/60 text-sm uppercase tracking-wider">
      🔥 Streak
    </p>

    <h2 className="text-4xl font-bold mt-3">
      {streak}
    </h2>
  </div>

  <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-500/20">
    <p className="text-white/60 text-sm uppercase tracking-wider">
      🚀 Level
    </p>

    <h2 className="text-4xl font-bold mt-3">
      {level}
    </h2>
  </div>

  <div className="p-6 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-green-500/20">
    <p className="text-white/60 text-sm uppercase tracking-wider">
      🎯 Goals
    </p>

    <h2 className="text-4xl font-bold mt-3">
      {completedGoals}/{goals.length}
    </h2>
  </div>

</div>

        {/* Quote */}

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 mb-8">

          <h2 className="text-2xl font-bold mb-4">
            💬 Quote of the Day
          </h2>

          <p className="text-xl italic text-white/80">
            "{quote}"
          </p>

        </div>

        {/* Quick Actions */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <Link
            to="/goals"
            className="p-6 rounded-3xl bg-blue-600 hover:bg-blue-700 transition text-center font-semibold"
          >
            ➕ Goals
          </Link>

          <Link
            to="/checkin"
            className="p-6 rounded-3xl bg-green-600 hover:bg-green-700 transition text-center font-semibold"
          >
            ✅ Check-In
          </Link>

          <Link
            to="/analytics"
            className="p-6 rounded-3xl bg-purple-600 hover:bg-purple-700 transition text-center font-semibold"
          >
            📊 Analytics
          </Link>

          <Link
            to="/profile"
            className="p-6 rounded-3xl bg-orange-600 hover:bg-orange-700 transition text-center font-semibold"
          >
            👤 Profile
          </Link>

        </div>

        {/* Today's Goals */}

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">

          <h2 className="text-2xl font-bold mb-6">
            📅 Today's Goals
          </h2>

          {todaysGoals.length === 0 ? (
            <p className="text-white/60">
              🎉 No pending goals. Great work!
            </p>
          ) : (
            <div className="space-y-4">

              {todaysGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5"
                >
                  ☐ {goal.text}
                </div>
              ))}

            </div>
          )}

        </div>

          </MainLayout>
  );
}