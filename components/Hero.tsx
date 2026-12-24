"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FriedEgg, Spark } from "./Egg";
import { site } from "@/lib/site";

const words = ["Crack", "into", "something", "delicious."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const logoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const eggY = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative overflow-hidden bg-yolk pb-24 pt-32 sm:pt-40"
    >
      <motion.div style={{ y: eggY }} className="pointer-events-none absolute left-[6%] top-40 hidden md:block">
        <FriedEgg size={110} className="animate-float [--r:-12deg]" />
      </motion.div>
      <motion.div style={{ y: eggY }} className="pointer-events-none absolute bottom-16 right-[8%] hidden md:block">
        <FriedEgg size={80} className="animate-float [--r:10deg] [animation-delay:-3s]" />
      </motion.div>
      <Spark className="absolute right-[14%] top-36 hidden animate-float md:block" size={46} />
      <Spark className="absolute bottom-28 left-[12%] hidden animate-float [animation-delay:-2s] md:block" size={34} />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-shell px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]"
          >
            <span className="h-2 w-2 rounded-full bg-chilli" />
            {site.area}
          </motion.p>

          <h1 className="font-display text-[clamp(3rem,9vw,7rem)] font-black leading-[0.92] tracking-tight [font-variation-settings:'SOFT'_100]">
            {words.map((w, idx) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.3 + idx * 0.1,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-6 max-w-xl text-lg font-medium leading-relaxed"
          >
            70+ egg dishes, from a ₹15 boiled egg to the loaded Egg Lasagna
            Omelette. Plus a pure-veg menu. Made fresh, wrapped fast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/menu"
              className="rounded-full bg-ink px-7 py-4 text-base font-bold text-yolk shadow-[5px_5px_0_0_rgba(17,17,17,0.25)] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_0_rgba(17,17,17,0.25)]"
            >
              See the menu
            </Link>
            <a
              href={site.swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border-2 border-ink bg-shell px-6 py-3.5 text-base font-bold transition hover:-translate-y-1"
            >
              <Image src="/swiggy.png" alt="" width={26} height={26} className="rounded-md" />
              Order on Swiggy
            </a>
          </motion.div>
        </div>

        <motion.div
          style={{ y: logoY, rotate: logoRotate }}
          initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.4 }}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div className="absolute inset-0 translate-x-3 translate-y-4 rounded-full bg-ink" />
          <Image
            src="/logo.png"
            alt="The Egg Press logo"
            width={512}
            height={512}
            priority
            className="relative rounded-full border-4 border-ink"
          />
        </motion.div>
      </div>
    </section>
  );
}
