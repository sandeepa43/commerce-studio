import { Star } from "lucide-react";

export const Rating = ({ value, count }: { value: number; count?: number }) => (
  <p className="flex items-center gap-1.5 text-sm">
    <Star className="size-3.5 fill-clay text-clay" aria-hidden />
    <span className="tabular-nums">{value.toFixed(1)}</span>
    {count !== undefined && <span className="text-muted">({count})</span>}
    <span className="sr-only"> out of 5</span>
  </p>
);
