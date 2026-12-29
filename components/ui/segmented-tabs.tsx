"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";

export type TabItem = {
  id: string;
  label: string;
  count?: number;
  /** Shows the count in red, for bugs. */
  alert?: boolean;
  disabled?: boolean;
  panel?: ReactNode;
};

export function SegmentedTabs({
  label,
  items,
  defaultTab,
  onChange,
}: {
  /** Says what the tabs switch, for screen readers. */
  label: string;
  items: TabItem[];
  defaultTab?: string;
  onChange?: (id: string) => void;
}) {
  const [selected, setSelected] = useState(defaultTab ?? items[0]?.id);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const baseId = useId();
  const current = items.find((item) => item.id === selected);

  function select(id: string) {
    setSelected(id);
    onChange?.(id);
  }

  function onKeyDown(event: KeyboardEvent) {
    const open = items.filter((item) => !item.disabled);
    const at = open.findIndex((item) => item.id === selected);
    const next = {
      ArrowRight: open[(at + 1) % open.length],
      ArrowLeft: open.at(at - 1),
      Home: open[0],
      End: open.at(-1),
    }[event.key];
    if (!next) return;
    event.preventDefault();
    select(next.id);
    buttons.current.get(next.id)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-0.5 rounded-control bg-well p-0.75"
      >
        {items.map((item) => {
          const on = item.id === selected;
          return (
            <button
              key={item.id}
              ref={(node) => {
                if (node) buttons.current.set(item.id, node);
                else buttons.current.delete(item.id);
              }}
              id={`${baseId}-${item.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={on && item.panel ? `${baseId}-panel` : undefined}
              tabIndex={on ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              className={cx(
                "flex h-7.5 flex-1 items-center justify-center gap-1.5 rounded-small text-body font-semibold transition duration-150 ease-night focused:focus-ring disabled:pointer-events-none disabled:opacity-35",
                on
                  ? "bg-layer text-paper shadow-selected"
                  : "text-dim hovered:bg-layer-soft hovered:text-paper pressed:bg-layer",
              )}
            >
              {item.label}
              {item.count !== undefined && (
                <span
                  className={cx(
                    "tabular-nums",
                    item.alert ? "font-bold text-red" : "font-medium text-faint",
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {current?.panel && (
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-${current.id}`}
          className="pt-3"
        >
          {current.panel}
        </div>
      )}
    </div>
  );
}
