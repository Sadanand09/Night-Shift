import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads a color from globals.css, so the labels on the design system page
 * always show the real value and nothing is written twice.
 */
export function readColors() {
  const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
  const colors = new Map(
    [...css.matchAll(/--color-([\w-]+):\s*(#\w+);/g)].map(([, name, hex]) => [
      name,
      hex.toUpperCase(),
    ]),
  );
  return (name: string) => {
    const hex = colors.get(name);
    if (!hex) throw new Error(`No color token called "${name}" in globals.css`);
    return hex;
  };
}
