export type CrewId = "regular" | "skeptic" | "accountant" | "commuter" | "lead";

/** How each crew member looks. The color is the same everywhere in the app. */
export const CREW: Record<
  CrewId,
  { name: string; mark: string; text: string; dot: string }
> = {
  regular: { name: "Regular", mark: "1", text: "text-regular", dot: "bg-regular" },
  skeptic: { name: "Skeptic", mark: "2", text: "text-skeptic", dot: "bg-skeptic" },
  accountant: {
    name: "Accountant",
    mark: "3",
    text: "text-accountant",
    dot: "bg-accountant",
  },
  commuter: {
    name: "Commuter",
    mark: "4",
    text: "text-commuter",
    dot: "bg-commuter",
  },
  lead: { name: "Lead", mark: "L", text: "text-lead", dot: "bg-lead" },
};
