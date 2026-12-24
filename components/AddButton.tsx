"use client";

import { useCart } from "@/lib/cart";

export function AddButton({
  name,
  price,
  tone = "dark",
}: {
  name: string;
  price: number;
  tone?: "dark" | "light";
}) {
  const { lines, add, dec } = useCart();
  const qty = lines.find((l) => l.name === name)?.qty ?? 0;

  const base =
    tone === "dark"
      ? "bg-yolk text-ink hover:bg-shell"
      : "bg-ink text-yolk hover:bg-ink/80";

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(name, price)}
        aria-label={`Add ${name} to your order`}
        className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider transition active:scale-95 ${base}`}
      >
        Add
      </button>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center gap-1 rounded-full text-xs font-extrabold ${base}`}
    >
      <button
        type="button"
        onClick={() => dec(name)}
        aria-label={`Remove one ${name}`}
        className="grid h-7 w-7 place-items-center rounded-full text-base leading-none"
      >
        −
      </button>
      <span className="min-w-4 text-center tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => add(name, price)}
        aria-label={`Add one more ${name}`}
        className="grid h-7 w-7 place-items-center rounded-full text-base leading-none"
      >
        +
      </button>
    </div>
  );
}
