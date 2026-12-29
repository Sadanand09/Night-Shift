/** The code waiting in the test inbox, for the user to type in Take over. */
export function CodeBox({
  label,
  code,
  action,
}: {
  label: string;
  code: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-control border border-amber/30 bg-amber/12 px-3.5 py-3">
      <div>
        <p className="text-mono text-dim">{label}</p>
        <p className="mt-1 font-mono text-code font-bold tracking-label text-amber">
          {code}
        </p>
      </div>
      {action}
    </div>
  );
}
