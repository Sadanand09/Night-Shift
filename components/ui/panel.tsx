import { cx } from "@/lib/cx";

/** A frosted glass panel, with an optional small title row. */
export function Panel({
  title,
  note,
  className,
  children,
}: {
  title?: string;
  note?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cx("glass min-w-0 rounded-panel p-5", className)}>
      {title && (
        <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <PanelTitle>{title}</PanelTitle>
          {note && (
            <span className="font-mono text-mono font-bold tracking-label text-faint uppercase">
              {note}
            </span>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

export function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-mono font-bold tracking-label text-faint uppercase">
      {children}
    </h2>
  );
}
