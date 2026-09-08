export const solidButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm text-paper transition duration-200 hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-40";

export const ghostButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-transparent px-6 py-3 text-sm text-ink transition duration-200 hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40";

export const fieldClass =
  "w-full rounded-2xl border border-ink/15 bg-paper-raised px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-forest";

export const eyebrowClass = "text-[0.68rem] uppercase tracking-[0.22em] text-muted";

export const chipClass = (active: boolean) =>
  [
    "rounded-full border px-3 py-1.5 text-sm transition",
    active
      ? "border-forest bg-forest text-paper"
      : "border-ink/15 bg-paper-raised text-ink hover:border-ink/30",
  ].join(" ");
