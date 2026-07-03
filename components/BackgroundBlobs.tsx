export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/40 mix-blend-screen blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-cyan-500/30 mix-blend-screen blur-3xl animate-blob"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-purple-600/30 mix-blend-screen blur-3xl animate-blob"
        style={{ animationDelay: "4s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0b0a1f_90%)]" />
    </div>
  );
}
