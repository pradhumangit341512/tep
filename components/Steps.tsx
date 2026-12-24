"use client";

import { Reveal } from "./Reveal";

const steps = [
  { n: "1", title: "Pick your eggs", text: "Browse the menu and tap Add on whatever you like." },
  { n: "2", title: "Send it to us", text: "Your order opens in WhatsApp, ready to send. Or order on Swiggy." },
  { n: "3", title: "Dig in", text: "We confirm with you, cook it fresh and hand it over hot." },
];

export function Steps() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <h2 className="font-display text-5xl font-black leading-none tracking-tight sm:text-6xl [font-variation-settings:'SOFT'_100]">
          Three steps to <span className="text-chilli">yum.</span>
        </h2>
      </Reveal>
      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.n}>
            <Reveal delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border-4 border-ink bg-shell p-7">
                <span
                  aria-hidden="true"
                  className="absolute -top-6 left-6 grid h-12 w-12 place-items-center rounded-full border-4 border-ink bg-yolk font-display text-2xl font-black"
                >
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-2xl font-black">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
