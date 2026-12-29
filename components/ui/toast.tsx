/** One line that needs attention, with a button to act on it. */
export function Toast({
  action,
  children,
}: {
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className="glass-strong inline-flex min-h-10.5 max-w-full items-center gap-2.5 rounded-pill py-1 pr-1.25 pl-4 text-body font-medium"
    >
      <span className="size-2 shrink-0 rounded-full bg-amber" />
      <span className="min-w-0">{children}</span>
      {action}
    </div>
  );
}
