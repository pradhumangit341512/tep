"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function CateringTeaser() {
  return (
    <section className="px-5 pb-24">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-ink p-8 text-shell sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-yolk">
              Events &amp; catering
            </p>
            <h2 className="mt-3 max-w-xl font-display text-4xl font-black leading-tight sm:text-5xl">
              Planning a party? Let the eggs do the talking.
            </h2>
            <p className="mt-4 text-shell/70">
              Call {site.phone} or send us the details.
            </p>
          </div>
          <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/catering"
              className="inline-block rounded-full bg-yolk px-8 py-4 text-base font-bold text-ink"
            >
              Plan your event →
            </Link>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
