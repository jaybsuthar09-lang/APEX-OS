import { useState } from "react";
import toast from "react-hot-toast";
import MainLayout from "../layouts/MainLayout";
import { useApex } from "../context/ApexContext";

export default function Goals() {
  const {
  goals,
  setGoals,
  addXP,
} = useApex();
  const [goalInput, setGoalInput] = useState("");
  
  const addGoal = () => {
    if (!goalInput.trim()) {
  toast.error("Please enter a goal.");
  return;
}

    const newGoal = {
      id: Date.now(),
      text: goalInput,
      completed: false,
      xpAwarded: false,
    };

    setGoals([...goals, newGoal]);
    setGoalInput("");
    toast.success("Goal added!");
  };

 const toggleGoal = (id) => {
  const updatedGoals = goals.map((goal) => {
    if (goal.id !== id) {
      return goal;
    }

    // Award XP only the first time the goal is completed
    if (!goal.completed && !goal.xpAwarded) {
      addXP(10);

      toast.success("Goal completed! +10 XP");

      return {
        ...goal,
        completed: true,
        xpAwarded: true,
      };
    }

    // After XP has been awarded once, just toggle completion
    return {
      ...goal,
      completed: !goal.completed,
    };
  });

  setGoals(updatedGoals);
};

  const deleteGoal = (id) => {
    setGoals(
  goals.filter((goal) => goal.id !== id)
);

toast.success("Goal deleted!");
  };

  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length;

  return (
  <MainLayout>

  <h1 className="text-5xl font-bold tracking-tight mb-8">
    🎯 Goals
  </h1>

  {/* Add Goal Card */}

  <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-1 mb-8">

    <div className="flex gap-4">

      <input
        type="text"
        value={goalInput}
        onChange={(e) => setGoalInput(e.target.value)}
        placeholder="What do you want to achieve today?"
        className="flex-1 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 outline-none text-white placeholder:text-white/50 focus:border-blue-400 transition"
      />

      <button
        onClick={addGoal}
        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-xl hover:scale-105 hover:shadow-blue-500/30 transition-all duration-300"
      >
        ➕ Add Goal
      </button>

    </div>

  </div>

  {/* Progress Card */}

  <div className="p-8 rounded-[32px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl transition-all duration-300 hover:-translate-y-1 mb-8">

    <div className="flex items-center justify-between">

      <div>
        <h2 className="text-2xl font-semibold">
          📈 Progress
        </h2>

        <p className="text-white/70 mt-2">
          {completedGoals} of {goals.length} goals completed
        </p>
      </div>

      <div className="text-5xl font-bold text-green-400">
        {goals.length > 0
          ? Math.round((completedGoals / goals.length) * 100)
          : 0}%
      </div>

    </div>

    <div className="mt-6 w-full h-4 rounded-full bg-white/10 overflow-hidden">

      <div
  className="h-4 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 transition-all duration-700"
  style={{
    width: `${
      goals.length > 0
        ? (completedGoals / goals.length) * 100
        : 0
    }%`,
  }}
/>

</div>

</div>

{/* Goals List */}

<div className="space-y-4">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl hover:bg-white/15 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={goal.completed}
                  onChange={() => toggleGoal(goal.id)}
                />

                <span
                  className={
                    goal.completed
                      ? "line-through text-white/50"
                      : ""
                  }
                >
                  {goal.text}
                </span>
              </div>

              <button
                onClick={() => deleteGoal(goal.id)}
                className="text-red-400 hover:text-red-300"
              >
                Delete
              </button>
            </div>
          ))}

          {goals.length === 0 && (
            <div className="text-white/50 text-center py-8">
              No goals yet. Add your first goal!
            </div>
          )}
                </div>

  </MainLayout>
  );
}