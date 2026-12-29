import { cx } from "@/lib/cx";
import { CREW, type CrewId } from "./crew";
import { SeverityTag, type Severity } from "./tags";

export function BugCard({
  severity,
  who,
  title,
  expected,
  got,
  screenshot,
  actions,
}: {
  severity: Severity;
  who: CrewId;
  title: string;
  expected: string;
  got: string;
  screenshot?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <article className="glass-strong flex flex-col gap-4 rounded-panel p-3 sm:flex-row">
      {screenshot && (
        <div className="h-36 shrink-0 overflow-hidden rounded-control bg-screen sm:h-23 sm:w-30">
          {screenshot}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2.5 text-body text-dim">
          <SeverityTag severity={severity} />
          <span className="flex items-center gap-1.5">
            <span className={cx("size-1.75 rounded-full", CREW[who].dot)} />
            The {CREW[who].name}
          </span>
        </p>
        <h3 className="mt-2 text-title font-semibold">{title}</h3>
        <dl className="mt-1.5 grid grid-cols-detail gap-x-2.5 gap-y-0.5 text-label">
          <dt className="text-faint">Expected</dt>
          <dd className="text-dim">{expected}</dd>
          <dt className="text-faint">Got</dt>
          <dd className="text-dim">{got}</dd>
        </dl>
        {actions && <div className="mt-2.5 flex flex-wrap gap-2">{actions}</div>}
      </div>
    </article>
  );
}
