export default function GrainOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.06] mix-blend-overlay">
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />
    </div>
  );
}
