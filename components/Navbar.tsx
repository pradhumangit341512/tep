"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { nav, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const { count, setOpen } = useCart();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 24));

  useEffect(() => setMenu(false), [pathname]);

  const dark = solid || menu;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? "bg-ink/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
      >
        <Link href="/" className="flex items-center gap-3" aria-label="The Egg Press home">
          <Image
            src="/logo.png"
            alt=""
            width={48}
            height={48}
            className="rounded-full ring-2 ring-ink"
            priority
          />
          <span
            className={`hidden font-display text-xl font-black sm:block ${
              dark ? "text-yolk" : "text-ink"
            }`}
          >
            {site.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => {
            const on = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-bold transition hover:bg-yolk hover:text-ink ${
                    dark ? "text-shell" : "text-ink"
                  } ${on ? "underline decoration-2 underline-offset-8" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Open your order, ${count} items`}
            className="relative flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-yolk shadow-[3px_3px_0_0_var(--color-yolk-deep)] transition hover:-translate-y-0.5"
          >
            Order
            <AnimatePresence mode="popLayout">
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  className="grid h-5 min-w-5 place-items-center rounded-full bg-yolk px-1 text-xs font-extrabold text-ink"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-full border-2 lg:hidden ${
              dark ? "border-shell text-shell" : "border-ink text-ink"
            }`}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  menu ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${
                  menu ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  menu ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-ink lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 pb-6">
              {nav.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={l.href}
                    className={`block border-b border-shell/10 py-3.5 font-display text-3xl font-black ${
                      pathname === l.href ? "text-yolk" : "text-shell"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
