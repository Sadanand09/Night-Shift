import { cx } from "@/lib/cx";

const VIEWS = {
  live: { look: "bg-red/16 text-red-soft", dot: "bg-red animate-pulse" },
  replay: { look: "bg-replay/16 text-replay-soft", dot: "bg-replay" },
  ended: { look: "bg-layer-soft text-dim", dot: "bg-faint" },
};

/** What a screen is showing: live, a replay (often its step), or ended. */
export function ViewTag({
  view,
  children,
}: {
  view: keyof typeof VIEWS;
  children?: React.ReactNode;
}) {
  const { look, dot } = VIEWS[view];
  return (
    <span
      className={cx(
        "inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill px-2.5 text-tag font-bold tracking-tag uppercase",
        look,
      )}
    >
      <span className={cx("size-1.5 rounded-full", dot)} />
      {children ?? view}
    </span>
  );
}

const SMALL =
  "inline-flex shrink-0 items-center rounded-tag px-1.75 py-1.25 text-tag font-bold tracking-tag uppercase";

const SEVERITIES = {
  high: "bg-red/18 text-red-soft",
  medium: "bg-amber/18 text-amber",
  low: "bg-layer text-dim",
};

export type Severity = keyof typeof SEVERITIES;

export function SeverityTag({ severity }: { severity: Severity }) {
  return <span className={cx(SMALL, SEVERITIES[severity])}>{severity}</span>;
}

export function CachedTag() {
  return <span className={cx(SMALL, "bg-replay/16 text-replay-soft")}>Cached</span>;
}
