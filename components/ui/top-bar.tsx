import Link from "next/link";
import { cx } from "@/lib/cx";
import { MoonIcon } from "./icons";

export type NavLink = { label: string; href: string; current?: boolean };

/** The bar on top of every page. `status` and `user` sit on the right. */
export function TopBar({
  links,
  status,
  user,
}: {
  links: NavLink[];
  status?: React.ReactNode;
  user?: string;
}) {
  return (
    <header className="glass flex flex-wrap items-center gap-x-5 gap-y-2 rounded-panel p-2.5 sm:rounded-pill sm:px-3 sm:py-2">
      <Link
        href="/"
        className="inline-flex h-control items-center gap-2 rounded-pill bg-layer-soft px-3.5 text-field font-semibold"
      >
        <MoonIcon className="size-3.5 text-amber" />
        Night Shift
      </Link>
      <nav
        aria-label="Main"
        className="order-last flex w-full gap-1 sm:order-none sm:w-auto"
      >
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-current={link.current ? "page" : undefined}
            className={cx(
              "flex h-9 flex-1 items-center justify-center rounded-control px-3.5 text-body font-medium transition duration-150 ease-night",
              link.current
                ? "bg-layer text-paper"
                : "text-dim hovered:bg-layer-soft hovered:text-paper pressed:bg-layer",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-3.5">
        {status && <div className="hidden lg:block">{status}</div>}
        {user && (
          <span
            aria-hidden
            className="grid size-control place-items-center rounded-full border border-stroke bg-night text-label font-semibold"
          >
            {user}
          </span>
        )}
      </div>
      {status && <div className="order-last w-full lg:hidden">{status}</div>}
    </header>
  );
}

/** The running shift at a glance: what, how long, how many bugs. */
export function RunPill({
  label,
  time,
  bugs,
}: {
  label: string;
  time: string;
  bugs: number;
}) {
  return (
    <div className="inline-flex h-10 items-center gap-3 rounded-pill border border-stroke bg-layer-soft px-4 text-body text-dim">
      <span className="size-2 rounded-full bg-green text-green dot-halo" />
      <span className="font-semibold text-paper">{label}</span>
      <span className="h-4 w-px bg-stroke" />
      <span className="tabular-nums">{time}</span>
      <span className="h-4 w-px bg-stroke" />
      <span>
        <b className="font-semibold text-red">{bugs}</b>{" "}
        {bugs === 1 ? "bug" : "bugs"}
      </span>
    </div>
  );
}
