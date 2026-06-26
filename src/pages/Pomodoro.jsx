import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function Pomodoro() {
  const { addXP } = useApex();

  const WORK_TIME = 25 * 60;

  const [seconds, setSeconds] = useState(WORK_TIME);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          setRunning(false);

          addXP(15);

          toast.success("🍅 Session Complete! +15 XP");

          return WORK_TIME;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);

  }, [running]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const progress =
    ((WORK_TIME - seconds) / WORK_TIME) * 100;

  return (
    <MainLayout>

      <h1 className="text-5xl font-bold mb-10">
        🍅 Pomodoro
      </h1>

      <div className="max-w-xl mx-auto">

        <div className="rounded-[40px] p-12 bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl text-center">

          <div
            className="w-72 h-72 rounded-full mx-auto flex items-center justify-center border-[12px] border-blue-400 relative"
            style={{
              background: `conic-gradient(
                #3b82f6 ${progress}%,
                rgba(255,255,255,.08) ${progress}% 100%
              )`,
            }}
          >

            <div className="w-60 h-60 rounded-full bg-slate-900/90 flex items-center justify-center backdrop-blur-xl">

              <span className="text-6xl font-bold">

                {String(minutes).padStart(2, "0")}:

                {String(secs).padStart(2, "0")}

              </span>

            </div>

          </div>

          <div className="flex justify-center gap-4 mt-10">

            <button
              onClick={() => setRunning(true)}
              className="px-8 py-4 rounded-2xl bg-green-500 hover:scale-105 transition"
            >
              ▶ Start
            </button>

            <button
              onClick={() => setRunning(false)}
              className="px-8 py-4 rounded-2xl bg-yellow-500 hover:scale-105 transition"
            >
              ⏸ Pause
            </button>

            <button
              onClick={() => {
                setRunning(false);
                setSeconds(WORK_TIME);
              }}
              className="px-8 py-4 rounded-2xl bg-red-500 hover:scale-105 transition"
            >
              🔄 Reset
            </button>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}