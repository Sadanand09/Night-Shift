import { cx } from "@/lib/cx";

const STATUSES = {
  queued: { label: "Queued", look: "bg-layer text-dim" },
  working: { label: "Working", look: "bg-layer text-paper" },
  needs: { label: "Needs you", look: "bg-amber text-ink-amber" },
  paused: { label: "Paused", look: "bg-amber/16 text-amber" },
  done: { label: "Done", look: "bg-green/16 text-green" },
};

export type Status = keyof typeof STATUSES;

/** `children` replaces the words, for example "Approval needed". */
export function StatusPill({
  status,
  children,
}: {
  status: Status;
  children?: React.ReactNode;
}) {
  const { label, look } = STATUSES[status];
  return (
    <span
      className={cx(
        "inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill px-2.5 text-pill font-semibold",
        look,
      )}
    >
      {status === "working" && (
        <span className="size-1.5 animate-pulse rounded-full bg-green" />
      )}
      {children ?? label}
    </span>
  );
}
