/**
 * Typographic stand-in for projects that have no screenshot yet.
 * Pure CSS (no image request), follows the light/dark theme tokens.
 */
export function ProjectTile({ title }: { title: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 grid place-items-center bg-card"
      style={{
        backgroundImage:
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <span className="rounded-md border border-border bg-background px-4 py-2 text-lg font-semibold tracking-tight">
        {title}
      </span>
    </div>
  );
}
