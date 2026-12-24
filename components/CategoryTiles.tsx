"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/lib/menu";
import { Reveal } from "./Reveal";

export function CategoryTiles() {
  return (
    <section className="bg-shell py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-chilli">
            Browse by craving
          </p>
          <h2 className="mt-3 font-display text-5xl font-black leading-none tracking-tight sm:text-6xl [font-variation-settings:'SOFT'_100]">
            What’s the mood?
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, idx) => {
            const from = Math.min(...c.items.map((i) => i.price));
            return (
              <li key={c.id}>
                <Reveal delay={(idx % 5) * 0.05} y={20}>
                  <motion.div whileHover={{ y: -6, rotate: -1 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href={`/menu#${c.id}`}
                      className={`flex h-full min-h-36 flex-col justify-between rounded-2xl border-4 border-ink p-4 ${
                        c.veg ? "bg-leaf text-white" : "bg-yolk text-ink"
                      }`}
                    >
                      <span className="font-display text-xl font-black leading-tight">
                        {c.title}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                        {c.items.length} dishes · from ₹{from}
                      </span>
                    </Link>
                  </motion.div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
