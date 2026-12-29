import { useId, type ComponentProps } from "react";
import { cx } from "@/lib/cx";
import { CheckIcon } from "./icons";

const BOX = cx(
  "w-full rounded-control border border-stroke-soft bg-well px-3.5 text-field-phone text-paper transition duration-150 ease-night placeholder:text-faint sm:text-field",
  "hovered:border-stroke focused:border-stroke-strong focused:shadow-field-focus focused:outline-none",
  "disabled:pointer-events-none disabled:opacity-35 aria-invalid:border-red",
);

type FieldProps = { label: string; error?: string };

/** The label above and the error below, wired to the control for screen readers. */
function FieldShell({
  id,
  label,
  error,
  children,
}: FieldProps & { id: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-faint">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-label text-red-soft">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  label,
  error,
  className,
  ...props
}: FieldProps & Omit<ComponentProps<"input">, "id">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(BOX, "h-field", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function TextArea({
  label,
  error,
  className,
  rows = 3,
  ...props
}: FieldProps & Omit<ComponentProps<"textarea">, "id">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(BOX, "block resize-none py-3", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Checkbox({
  label,
  ...props
}: Omit<ComponentProps<"input">, "type" | "className"> & { label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-body has-disabled:pointer-events-none has-disabled:opacity-35">
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input
          type="checkbox"
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-tag border border-stroke-strong/60 transition duration-150 ease-night checked:border-paper checked:bg-paper hovered:border-paper not-checked:pressed:bg-layer-pressed pressed:scale-98 focused:focus-ring"
          {...props}
        />
        <CheckIcon className="pointer-events-none relative size-3 text-ink opacity-0 peer-checked:opacity-100" />
      </span>
      {label}
    </label>
  );
}
