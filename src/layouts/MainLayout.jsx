import Sidebar from "../components/Sidebar";
import FloatingBackground from "../components/FloatingBackground";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen relative text-white">

      <FloatingBackground />

      <Sidebar />

      <main className="ml-[320px] p-10 relative z-10">
        {children}
      </main>

    </div>
  );
}