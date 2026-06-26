import { useState } from "react";
import toast from "react-hot-toast";
import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function Settings() {
  const {
    setGoals,
    setXP,
    setStreak,
  } = useApex();

  const [theme, setTheme] = useState(
    localStorage.getItem("apex-theme") || "Dark"
  );

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("apex-theme", newTheme);
    toast.success(`${newTheme} theme selected`);
  };

  const exportData = () => {
    const data = JSON.stringify(localStorage, null, 2);

    const blob = new Blob([data], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "apex-os-backup.json";
    link.click();

    URL.revokeObjectURL(url);

    toast.success("Backup exported!");
  };

  const resetGoals = () => {
    if (!window.confirm("Delete all goals?")) return;

    localStorage.removeItem("apex-goals");
    setGoals([]);

    toast.success("Goals deleted.");
  };

  const resetXP = () => {
    if (!window.confirm("Reset XP?")) return;

    localStorage.removeItem("apex-xp");
    setXP(0);

    toast.success("XP reset.");
  };

  const resetStreak = () => {
    if (!window.confirm("Reset streak?")) return;

    localStorage.removeItem("apex-streak");
    setStreak(0);

    toast.success("Streak reset.");
  };

  const resetEverything = () => {
    if (!window.confirm("Delete ALL APEX OS data?")) return;

    localStorage.clear();

    setGoals([]);
    setXP(0);
    setStreak(0);

    toast.success("All data deleted.");

    window.location.reload();
  };

  return (
    <MainLayout>

      <h1 className="text-5xl font-bold tracking-tight mb-8">
        ⚙️ Settings
      </h1>

      {/* Appearance */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8">

        <h2 className="text-2xl font-bold mb-6">
          🎨 Appearance
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

          {["Dark", "Light", "Blue", "Purple", "Green"].map((item) => (
            <button
              key={item}
              onClick={() => changeTheme(item)}
              className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 hover:bg-white/20 hover:-translate-y-1 transition-all"
            >
              {item}
            </button>
          ))}

        </div>

        <p className="mt-6 text-white/60">
          Current Theme:
          <span className="ml-2 font-semibold text-white">
            {theme}
          </span>
        </p>

      </div>

      {/* Backup */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8">

        <h2 className="text-2xl font-bold mb-6">
          💾 Backup
        </h2>

        <button
          onClick={exportData}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold shadow-xl hover:scale-105 transition-all"
        >
          Export Data
        </button>

      </div>

      {/* Reset */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl mb-8">

        <h2 className="text-2xl font-bold mb-6">
          🗑 Reset Data
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <button
            onClick={resetGoals}
            className="rounded-2xl bg-blue-500/30 p-4"
          >
            Reset Goals
          </button>

          <button
            onClick={resetXP}
            className="rounded-2xl bg-yellow-500/30 p-4"
          >
            Reset XP
          </button>

          <button
            onClick={resetStreak}
            className="rounded-2xl bg-orange-500/30 p-4"
          >
            Reset Streak
          </button>

          <button
            onClick={resetEverything}
            className="rounded-2xl bg-red-500/30 p-4"
          >
            Reset Everything
          </button>

        </div>

      </div>

      {/* About */}

      <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">
          🚀 About APEX OS
        </h2>

        <div className="space-y-2 text-white/70">

          <p>
            <strong className="text-white">Version:</strong> 1.0
          </p>

          <p>
            <strong className="text-white">Framework:</strong> React + Vite
          </p>

          <p>
            <strong className="text-white">UI:</strong> Tailwind CSS + Apple Glassmorphism
          </p>

          <p>
            <strong className="text-white">Developer:</strong> Jay
          </p>

        </div>

      </div>

    </MainLayout>
  );
}