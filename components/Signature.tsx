"use client";

import { motion } from "framer-motion";
import { signatures } from "@/lib/menu";
import { AddButton } from "./AddButton";
import { FriedEgg } from "./Egg";
import { Reveal } from "./Reveal";

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1"];
const fills = ["bg-yolk", "bg-shell", "bg-yolk", "bg-shell", "bg-yolk"];

export function Signature() {
  return (
    <section id="signature" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-chilli">
          House favourites
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-5xl font-black leading-none tracking-tight sm:text-6xl [font-variation-settings:'SOFT'_100]">
          Start with these.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {signatures.map((s, idx) => (
          <Reveal key={s.name} delay={idx * 0.08}>
            <motion.article
              whileHover={{ y: -8, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className={`${fills[idx]} ${tilts[idx]} relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-3xl border-4 border-ink p-6 shadow-[8px_8px_0_0_var(--color-ink)]`}
            >
              <FriedEgg
                size={90}
                className="absolute -right-5 -top-5 opacity-90"
              />
              <div className="pr-16">
                <h3 className="font-display text-2xl font-black leading-tight">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed">
                  {s.line}
                </p>
              </div>
              <div className="mt-6 flex items-end justify-between">
                <p className="font-display text-4xl font-black">₹{s.price}</p>
                <AddButton name={s.name} price={s.price} tone="light" />
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
