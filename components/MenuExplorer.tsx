"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { addOns, categories, type Tag } from "@/lib/menu";
import { AddButton } from "./AddButton";
import { Reveal } from "./Reveal";

const tagStyles: Record<Tag, string> = {
  new: "bg-chilli text-white",
  special: "bg-ink text-yolk",
  tandoori: "bg-yolk-deep text-ink",
};
const tagLabels: Record<Tag, string> = {
  new: "New",
  special: "Special",
  tandoori: "Tandoori",
};

export function MenuExplorer() {
  const [active, setActive] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  // Deep links such as /menu#pizza select that category.
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.replace("#", "");
      if (id && categories.some((c) => c.id === id)) setActive(id);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((c) => (active === "all" ? true : c.id === active))
      .filter((c) => (vegOnly ? c.veg : true))
      .map((c) => ({
        ...c,
        items: q
          ? c.items.filter((it) => it.name.toLowerCase().includes(q))
          : c.items,
      }))
      .filter((c) => c.items.length > 0);
  }, [active, query, vegOnly]);

  return (
    <section id="menu" className="relative bg-ink py-16 text-shell sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search the menu</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: pizza, tandoori, roll…"
              className="w-full rounded-full border-2 border-shell/20 bg-shell/5 px-6 py-3.5 text-base outline-none transition placeholder:text-shell/40 focus:border-yolk"
            />
          </label>
          <button
            type="button"
            role="switch"
            aria-checked={vegOnly}
            onClick={() => setVegOnly((v) => !v)}
            className={`flex items-center gap-3 rounded-full border-2 px-5 py-3 text-sm font-bold transition ${
              vegOnly
                ? "border-leaf bg-leaf text-white"
                : "border-shell/20 text-shell hover:border-shell/50"
            }`}
          >
            <span className="grid h-5 w-5 place-items-center rounded-sm border-2 border-current">
              <span className="h-2 w-2 rounded-full bg-current" />
            </span>
            Pure veg only
          </button>
        </div>

        <div
          className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none]"
          role="tablist"
          aria-label="Menu categories"
        >
          <LayoutGroup id="cats">
            {[{ id: "all", title: "All" }, ...categories].map((c) => {
              const on = active === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(c.id)}
                  className="relative shrink-0 rounded-full px-4 py-2 text-sm font-bold"
                >
                  {on && (
                    <motion.span
                      layoutId="pill"
                      className="absolute inset-0 rounded-full bg-yolk"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${on ? "text-ink" : "text-shell/80"}`}>
                    {c.title}
                  </span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((c) => (
              <motion.section
                key={c.id}
                id={c.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`rounded-3xl border-2 p-6 ${
                  c.veg
                    ? "border-leaf/70 bg-leaf/10"
                    : "border-shell/10 bg-shell/[0.04]"
                }`}
              >
                <header className="mb-1 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl font-black text-yolk">
                    {c.title}
                  </h2>
                  {c.veg && (
                    <span className="rounded-full bg-leaf px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Pure veg
                    </span>
                  )}
                </header>
                <p className="mb-3 text-sm text-shell/60">{c.blurb}</p>
                <ul className="divide-y divide-shell/10">
                  {c.items.map((it) => (
                    <li
                      key={it.name}
                      className="flex items-center gap-3 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-semibold">{it.name}</span>
                        {it.tag && (
                          <span
                            className={`ml-2 inline-block rounded px-1.5 py-0.5 align-middle text-[10px] font-extrabold uppercase tracking-wider ${tagStyles[it.tag]}`}
                          >
                            {tagLabels[it.tag]}
                          </span>
                        )}
                      </div>
                      <span className="font-display text-xl font-black text-yolk">
                        ₹{it.price}
                      </span>
                      <AddButton name={it.name} price={it.price} />
                    </li>
                  ))}
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-shell/60">
            Nothing matches that. Try another word.
          </p>
        )}

        <Reveal className="mt-10">
          <div className="rounded-3xl bg-yolk p-6 text-ink">
            <h2 className="font-display text-2xl font-black">Add-ons</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {addOns.map((a) => (
                <li
                  key={a.name}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-shell/70 px-4 py-3"
                >
                  <span className="font-semibold">
                    {a.name}{" "}
                    <span className="font-display font-black">₹{a.price}</span>
                  </span>
                  <AddButton name={a.name} price={a.price} tone="light" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
