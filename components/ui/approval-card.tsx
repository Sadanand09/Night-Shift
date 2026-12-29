import { Button } from "./button";
import { StatusPill } from "./status-pill";

/** Asks for a yes or no. It only shows the question: the guard lives in code. */
export function ApprovalCard({
  amount,
  note,
  disabled,
  onApprove,
  onDeny,
  children,
}: {
  amount: string;
  note?: string;
  /** While the answer is being sent. */
  disabled?: boolean;
  onApprove?: () => void;
  onDeny?: () => void;
  children: React.ReactNode;
}) {
  return (
    <article className="glass-strong flex flex-col items-center rounded-panel p-4 text-center">
      <StatusPill status="needs">Approval needed</StatusPill>
      <p className="mt-2.5 font-serif text-money font-light">{amount}</p>
      <p className="mt-1 text-label text-balance text-dim">{children}</p>
      <div className="mt-3.5 flex w-full gap-2">
        <Button size="sm" className="flex-2" disabled={disabled} onClick={onDeny}>
          Deny
        </Button>
        <Button
          size="sm"
          variant="amber"
          className="flex-3"
          disabled={disabled}
          onClick={onApprove}
        >
          Approve
        </Button>
      </div>
      {note && <p className="mt-3 text-mono text-faint">{note}</p>}
    </article>
  );
}
