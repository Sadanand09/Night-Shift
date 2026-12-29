import { Avatar } from "./avatar";
import { CREW, type CrewId } from "./crew";
import { StatusPill, type Status } from "./status-pill";

/** A small browser window around whatever the tester sees. */
export function BrowserFrame({
  host,
  path,
  children,
}: {
  host: string;
  path?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-control bg-chrome">
      <div className="flex h-7.5 shrink-0 items-center gap-2 px-2.5">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-layer-hover" />
          ))}
        </span>
        <span className="h-5 min-w-0 flex-1 truncate rounded-tag bg-layer-soft px-2 text-center text-mono leading-5 text-faint">
          <span className="text-paper">{host}</span>
          {path}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 bg-screen">{children}</div>
    </div>
  );
}

/** One tester on the wall: who, its browser, and what it is doing now. */
export function LiveTile({
  who,
  status,
  tag,
  host,
  path,
  now,
  children,
}: {
  who: CrewId;
  status: Status;
  tag?: React.ReactNode;
  host: string;
  path?: string;
  now: string;
  children: React.ReactNode;
}) {
  return (
    <article className="glass flex min-w-0 flex-col gap-2.5 rounded-panel p-2.5">
      <header className="flex flex-wrap items-center gap-2.5">
        <Avatar who={who} needsYou={status === "needs"} />
        <h3 className="mr-auto text-field font-semibold">
          The {CREW[who].name}
        </h3>
        {tag}
        <StatusPill status={status} />
      </header>
      <BrowserFrame host={host} path={path}>
        {children}
      </BrowserFrame>
      <p className="truncate pb-1 text-body text-dim">{now}</p>
    </article>
  );
}
