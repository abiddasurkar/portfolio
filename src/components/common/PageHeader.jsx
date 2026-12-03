export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="text-center mb-10">
      {eyebrow && (
        <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
          {eyebrow}
        </p>
      )}
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
          {description}
        </p>
      )}
    </div>
  );
}
