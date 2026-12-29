import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import { ReturnIcon } from "./icons";

const BASE =
  "inline-flex shrink-0 items-center justify-center border whitespace-nowrap font-semibold transition duration-150 ease-night pressed:scale-98 focused:focus-ring disabled:pointer-events-none disabled:opacity-35";

const VARIANTS = {
  primary:
    "border-transparent bg-paper text-ink hovered:bg-paper-bright pressed:brightness-85",
  /** Amber means "you're needed": Take over, Approve. Never decoration. */
  amber:
    "border-transparent bg-amber text-ink-amber hovered:bg-amber-bright pressed:brightness-85",
  ghost:
    "border-stroke bg-layer text-paper hovered:bg-layer-hover pressed:bg-layer-pressed",
};

const SIZES = {
  md: "h-control gap-2 rounded-control px-4 text-body",
  sm: "h-control-sm gap-2 rounded-small px-3 text-body",
  pill: "h-control-sm gap-2 rounded-pill px-3 text-body",
  lg: "h-control-lg gap-3 rounded-pill pr-2 pl-5.5 text-title",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

export function Button({
  variant = "ghost",
  size = "md",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(BASE, VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {children}
      {size === "lg" && (
        <span className="grid size-8.5 place-items-center rounded-full bg-ink/10">
          <ReturnIcon className="size-3.5" />
        </span>
      )}
    </button>
  );
}

/** A square button with only an icon, so it always needs a spoken label. */
export function IconButton({
  label,
  type = "button",
  className,
  ...props
}: Omit<ComponentProps<"button">, "aria-label"> & { label: string }) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(
        "grid size-9 shrink-0 place-items-center rounded-control bg-layer-soft text-dim transition duration-150 ease-night",
        "hovered:bg-layer-hover hovered:text-paper pressed:scale-98 pressed:bg-layer-pressed focused:focus-ring disabled:pointer-events-none disabled:opacity-35",
        className,
      )}
      {...props}
    />
  );
}
