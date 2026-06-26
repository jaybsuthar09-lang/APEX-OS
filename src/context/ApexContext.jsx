import { createContext, useContext, useEffect, useState } from "react";

const ApexContext = createContext();

export function ApexProvider({ children }) {
  const [xp, setXP] = useState(
    Number(localStorage.getItem("apex-xp")) || 0
  );

  const [streak, setStreak] = useState(
    Number(localStorage.getItem("apex-streak")) || 0
  );

  const [goals, setGoals] = useState(
    JSON.parse(localStorage.getItem("apex-goals")) || []
  );

  useEffect(() => {
    localStorage.setItem("apex-xp", xp);
  }, [xp]);

  useEffect(() => {
    localStorage.setItem("apex-streak", streak);
  }, [streak]);

  useEffect(() => {
    localStorage.setItem(
      "apex-goals",
      JSON.stringify(goals)
    );
  }, [goals]);

  const addXP = (amount) => {
    setXP((prev) => prev + amount);
  };

  const value = {
    xp,
    setXP,

    streak,
    setStreak,

    goals,
    setGoals,

    addXP,
  };

  return (
    <ApexContext.Provider value={value}>
      {children}
    </ApexContext.Provider>
  );
}

export function useApex() {
  return useContext(ApexContext);
}