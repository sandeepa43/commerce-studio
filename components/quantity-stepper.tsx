import { Minus, Plus } from "lucide-react";

type QuantityStepperProps = {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
};

export const QuantityStepper = ({ value, min = 1, max, onChange, label }: QuantityStepperProps) => {
  const handleDecrease = () => onChange(Math.max(min, value - 1));
  const handleIncrease = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center rounded-full border border-ink/15" role="group" aria-label={label}>
      <button
        type="button"
        onClick={handleDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="px-3 py-2 disabled:opacity-30"
      >
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span className="min-w-6 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={handleIncrease}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="px-3 py-2 disabled:opacity-30"
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
};
