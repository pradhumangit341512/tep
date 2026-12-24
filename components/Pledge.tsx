"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const points = [
  {
    title: "100% egg-cellent",
    text: "Eggs are the star of every plate, from a ₹15 boiled egg to the Lasagna Omelette.",
  },
  {
    title: "Hygienically prepared",
    text: "Cooked fresh to order.",
  },
  {
    title: "Made with love",
    text: "Tandoori, Makhani, Exotica and more, all on the menu.",
  },
];

export function Pledge() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-6 md:grid-cols-3">
        {points.map((p, idx) => (
          <Reveal key={p.title} delay={idx * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              className="h-full rounded-3xl border-4 border-ink bg-shell p-7"
            >
              <span className="font-display text-6xl font-black text-yolk-deep [-webkit-text-stroke:2px_#111]">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-black">
                {p.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
