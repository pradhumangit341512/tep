"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Order() {
  return (
    <section id="order" className="px-5 pb-24">
      <Reveal>
        <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border-4 border-ink bg-yolk p-8 sm:p-14">
          <div className="relative grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h2 className="font-display text-5xl font-black leading-none tracking-tight sm:text-6xl [font-variation-settings:'SOFT'_100]">
                Hungry? We’re
                <br />
                one tap away.
              </h2>
              <p className="mt-5 max-w-lg text-lg font-medium">
                Available on Swiggy. Or call us for events and catering.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  href={site.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full bg-ink py-3 pl-3 pr-7 text-base font-bold text-shell"
                >
                  <Image
                    src="/swiggy.png"
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-xl"
                  />
                  Order on Swiggy
                </motion.a>
                <motion.a
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  href={site.phoneHref}
                  className="flex items-center rounded-full border-2 border-ink bg-shell px-7 py-4 text-base font-bold"
                >
                  Call {site.phone}
                </motion.a>
              </div>
            </div>

            <motion.a
              href={site.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ rotate: -2, scale: 1.03 }}
              className="mx-auto block w-full max-w-[260px] rounded-3xl border-4 border-ink bg-shell p-6 text-center shadow-[8px_8px_0_0_var(--color-ink)]"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em]">
                Loved it?
              </p>
              <p className="mt-2 font-display text-3xl font-black leading-tight">
                Review us on <span className="text-chilli">Google</span>
              </p>
              <p className="mt-3 text-sm font-semibold underline underline-offset-4">
                Leave a review →
              </p>
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
