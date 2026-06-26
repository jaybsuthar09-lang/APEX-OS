import { Link, useLocation } from "react-router-dom";
import { useApex } from "../context/ApexContext";

export default function Sidebar() {
  const location = useLocation();

  const {
    xp,
    streak,
  } = useApex();

  const level = Math.floor(xp / 100) + 1;

  const menu = [
    
    {
      name: "Dashboard",
      icon: "🏠",
      path: "/",
    },
    {
      name: "Goals",
      icon: "🎯",
      path: "/goals",
    },
    {
      name: "Check-In",
      icon: "✅",
      path: "/checkin",
    },
    {
      name: "Analytics",
      icon: "📊",
      path: "/analytics",
    },
    {
  name: "Pomodoro",
  icon: "🍅",
  path: "/pomodoro",
},
    {
      name: "Profile",
      icon: "👤",
      path: "/profile",
    },
    {
      name: "Settings",
      icon: "⚙️",
      path: "/settings",
    },
  ];

  return (
    <aside className="fixed left-5 top-5 bottom-5 w-72 rounded-[36px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl flex flex-col">

      {/* Logo */}
      <div className="p-8 border-b border-white/10">
        <h1 className="text-3xl font-bold">
          🚀 APEX OS
        </h1>

        <p className="text-white/60 mt-2">
          Productivity System
        </p>
      </div>

      {/* User */}
      <div className="px-6 py-6 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold shadow-xl">
          J
        </div>

        <div>
          <h2 className="font-semibold">
            Jay
          </h2>

          <p className="text-sm text-white/60">
            Level {level}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-5 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-white/20 border border-white/20 shadow-lg"
                : "hover:bg-white/10"
            }`}
          >
            <span className="text-xl">
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Bottom */}
      <div className="p-5">
        <div className="rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl p-5">

          <h3 className="font-semibold mb-4">
            Progress
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>⭐ XP</span>
              <span>{xp}</span>
            </div>

            <div className="flex justify-between">
              <span>🔥 Streak</span>
              <span>{streak}</span>
            </div>

            <div className="flex justify-between">
              <span>🚀 Level</span>
              <span>{level}</span>
            </div>
          </div>

          <div className="mt-5">
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 transition-all duration-700"
                style={{
                  width: `${xp % 100}%`,
                }}
              />
            </div>
          </div>

        </div>
      </div>

    </aside>
  );
}