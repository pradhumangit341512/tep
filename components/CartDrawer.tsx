"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { site, whatsappUrl } from "@/lib/site";

export function CartDrawer() {
  const { lines, total, open, setOpen, add, dec, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  const message = [
    `Hi ${site.name}! I'd like to place an order:`,
    "",
    ...lines.map((l) => `• ${l.qty} × ${l.name}: ₹${l.qty * l.price}`),
    "",
    `Total: ₹${total}`,
    name.trim() ? `Name: ${name.trim()}` : "",
    note.trim() ? `Note: ${note.trim()}` : "",
  ]
    .filter((x, i, arr) => x !== "" || (i > 0 && arr[i - 1] !== ""))
    .join("\n");

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <header className="flex items-center justify-between border-b-4 border-ink bg-yolk px-5 py-4">
              <h2 className="font-display text-2xl font-black">Your order</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close order panel"
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-shell text-xl font-bold"
              >
                ×
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="font-display text-3xl font-black">
                  Nothing here yet.
                </p>
                <p className="text-ink/70">
                  Add something tasty from the menu and send it to us on
                  WhatsApp.
                </p>
                <Link
                  href="/menu"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-ink px-6 py-3 font-bold text-yolk"
                >
                  Browse the menu
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
                  {lines.map((l) => (
                    <li key={l.name} className="flex items-center gap-3 py-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-bold leading-snug">{l.name}</p>
                        <p className="text-sm text-ink/60">₹{l.price} each</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-shell text-sm font-extrabold">
                        <button
                          type="button"
                          onClick={() => dec(l.name)}
                          aria-label={`Remove one ${l.name}`}
                          className="grid h-8 w-8 place-items-center"
                        >
                          −
                        </button>
                        <span className="min-w-5 text-center tabular-nums">
                          {l.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => add(l.name, l.price)}
                          aria-label={`Add one more ${l.name}`}
                          className="grid h-8 w-8 place-items-center"
                        >
                          +
                        </button>
                      </div>
                      <p className="w-16 text-right font-display text-lg font-black tabular-nums">
                        ₹{l.qty * l.price}
                      </p>
                      <button
                        type="button"
                        onClick={() => remove(l.name)}
                        aria-label={`Delete ${l.name}`}
                        className="text-ink/40 hover:text-chilli"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 border-t-4 border-ink bg-shell px-5 py-4">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
                  />
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Notes: spice level, less oil, pickup time…"
                    aria-label="Order notes"
                    rows={2}
                    className="w-full resize-none rounded-xl border-2 border-ink/20 bg-cream px-4 py-2.5 outline-none focus:border-ink"
                  />
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-display text-3xl font-black">
                      ₹{total}
                    </span>
                  </div>
                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-full bg-leaf py-3.5 text-center text-base font-bold text-white transition hover:brightness-110"
                  >
                    Send order on WhatsApp
                  </a>
                  <p className="text-center text-xs text-ink/60">
                    Opens WhatsApp with your order filled in. We’ll confirm it
                    with you there.
                  </p>
                  <button
                    type="button"
                    onClick={clear}
                    className="mx-auto block text-xs font-semibold text-ink/50 underline underline-offset-4 hover:text-chilli"
                  >
                    Clear order
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
