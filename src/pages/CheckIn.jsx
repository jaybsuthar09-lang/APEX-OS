import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function CheckIn() {
  const {
    streak,
    setStreak,
    addXP,
  } = useApex();

  const [mood, setMood] = useState("");
  const [energy, setEnergy] = useState(5);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("apex-checkin");

    if (saved) {
      const data = JSON.parse(saved);

      setMood(data.mood || "");
      setEnergy(data.energy || 5);
      setNotes(data.notes || "");
    }
  }, []);

  const updateStreak = () => {
    const today = new Date().toDateString();

    const lastCheckin =
      localStorage.getItem("apex-last-checkin");

    if (lastCheckin !== today) {
      setStreak(streak + 1);

      localStorage.setItem(
        "apex-last-checkin",
        today
      );
    }
  };

  const giveDailyXP = () => {
    const today = new Date().toDateString();

    const lastXPDate =
      localStorage.getItem("apex-last-xp-date");

    if (lastXPDate !== today) {
      addXP(5);

      localStorage.setItem(
        "apex-last-xp-date",
        today
      );
    }
  };

  const saveCheckIn = () => {
    localStorage.setItem(
      "apex-checkin",
      JSON.stringify({
        mood,
        energy,
        notes,
      })
    );

    updateStreak();
    giveDailyXP();

    const history =
      JSON.parse(
        localStorage.getItem("apex-history")
      ) || [];

    history.push({
      date: new Date().toLocaleDateString(),
      mood,
      energy,
    });

    localStorage.setItem(
      "apex-history",
      JSON.stringify(history)
    );

    toast.success("Daily Check-In Saved!");
  };

  return (
    <MainLayout>

      <h1 className="text-5xl font-bold mb-8">
        Daily Check-In
      </h1>

      <div className="space-y-6 max-w-xl">

        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 outline-none text-white"
        >
          <option value="">Select Mood</option>
          <option>😊 Great</option>
          <option>🙂 Good</option>
          <option>😐 Okay</option>
          <option>😔 Bad</option>
        </select>

        <div>

          <p className="mb-2">
            Energy Level: {energy}
          </p>

          <input
            type="range"
            min="1"
            max="10"
            value={energy}
            onChange={(e) =>
              setEnergy(Number(e.target.value))
            }
            className="w-full"
          />

        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows="5"
          placeholder="Today's notes..."
          className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 outline-none"
        />

        <button
          onClick={saveCheckIn}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-all"
        >
          Save Check-In
        </button>

      </div>

    </MainLayout>
  );
}