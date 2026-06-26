export default function FloatingBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-[150px] left-0 top-0 animate-pulse" />

      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-[150px] right-0 top-20 animate-pulse" />

      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[150px] bottom-0 left-1/3 animate-pulse" />

    </div>
  );
}