export default function BackgroundEffects() {
  return (
    <div
      className="fixed -z-50 inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle Top Engineering Spotlight matching tailored navy & warm ambient light */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-gradient-to-b from-blue-700/12 via-sky-500/6 to-transparent dark:from-blue-600/16 dark:via-sky-500/6 blur-3xl animate-pulse-slow" />

      {/* Architectural Precision Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,black_30%,transparent_100%)]" />
    </div>
  );
}
