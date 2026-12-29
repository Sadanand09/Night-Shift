import { cx } from "@/lib/cx";
import { CREW, type CrewId } from "./crew";

export function Avatar({ who, needsYou }: { who: CrewId; needsYou?: boolean }) {
  const { mark, text } = CREW[who];
  return (
    <span
      aria-hidden
      className={cx(
        "grid size-7.5 shrink-0 place-items-center rounded-full bg-current/28",
        text,
        needsYou ? "crew-ring-needs" : "crew-ring",
      )}
    >
      <span className="text-mono font-bold text-paper">{mark}</span>
    </span>
  );
}

/** Avatar, name and one line under it. `needsYou` turns the line amber. */
export function CrewChip({
  who,
  detail,
  needsYou,
}: {
  who: CrewId;
  detail?: string;
  needsYou?: boolean;
}) {
  const line = needsYou ? "Needs you" : detail;
  return (
    <span className="inline-flex items-center gap-2.5 rounded-chip bg-layer-soft py-2 pr-3.5 pl-2">
      <Avatar who={who} needsYou={needsYou} />
      <span className="flex flex-col">
        <span className="text-body leading-tight font-semibold">
          {CREW[who].name}
        </span>
        {line && (
          <span
            className={cx(
              "text-label leading-tight",
              needsYou ? "font-semibold text-amber" : "text-dim",
            )}
          >
            {line}
          </span>
        )}
      </span>
    </span>
  );
}
