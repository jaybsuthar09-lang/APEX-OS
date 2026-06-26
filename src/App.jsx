import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Goals from "./pages/Goals";
import CheckIn from "./pages/CheckIn";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Pomodoro from "./pages/Pomodoro";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/goals" element={<Goals />} />
      <Route path="/checkin" element={<CheckIn />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/pomodoro" element={<Pomodoro />} />
    </Routes>
  );
}