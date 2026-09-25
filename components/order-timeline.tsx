import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/cn";

const steps: { id: OrderStatus; label: string; copy: string }[] = [
  { id: "paid", label: "Paid", copy: "Payment received." },
  { id: "packed", label: "Packed", copy: "The studio is packing your order." },
  { id: "shipped", label: "Shipped", copy: "Handed to the carrier." },
  { id: "delivered", label: "Delivered", copy: "Signed for at the address you gave us." },
];

const rank: Record<OrderStatus, number> = {
  paid: 0,
  packed: 1,
  shipped: 2,
  delivered: 3,
};

export const OrderTimeline = ({ status }: { status: OrderStatus }) => {
  const current = rank[status];

  return (
    <ol className="grid gap-4">
      {steps.map((step, index) => {
        const done = index <= current;
        return (
          <li key={step.id} className="grid grid-cols-[1.25rem_1fr] gap-4">
            <span
              className={cn(
                "mt-1 size-3 rounded-full border",
                done ? "border-forest bg-forest" : "border-ink/30 bg-paper",
              )}
              aria-hidden
            />
            <div>
              <p className={cn("text-sm", done ? "text-ink" : "text-muted")}>
                {step.label}
                {index === current && <span className="sr-only">, current step</span>}
              </p>
              <p className="text-sm text-muted">{step.copy}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
