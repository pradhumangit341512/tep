"use client";

import { motion } from "framer-motion";
import { FriedEgg, Spark } from "./Egg";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-yolk pb-16 pt-32 sm:pt-40">
      <FriedEgg
        size={110}
        className="absolute -right-6 top-24 animate-float opacity-90 [--r:12deg] sm:right-[8%]"
      />
      <Spark
        size={36}
        className="absolute bottom-10 right-[28%] hidden animate-float [animation-delay:-2s] sm:block"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block rounded-full border-2 border-ink bg-shell px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em]"
        >
          {eyebrow}
        </motion.p>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,8vw,6rem)] font-black leading-[0.95] tracking-tight [font-variation-settings:'SOFT'_100]">
          {title.split(" ").map((w, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-lg font-medium leading-relaxed"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
