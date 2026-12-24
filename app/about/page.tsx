import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Pledge } from "@/components/Pledge";
import { Reveal } from "@/components/Reveal";
import { Order } from "@/components/Order";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "The Egg Press is an egg street-food spot in Jagatpura, Jaipur with 70+ egg dishes and a pure-veg menu.",
};

const facts = [
  { big: "70+", small: "egg dishes on the menu" },
  { big: "₹15", small: "for a plain boiled egg" },
  { big: "100%", small: "pure-veg menu alongside" },
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="Eggs, but make it exciting.">
        We’re an egg street-food spot in {`Jagatpura, Jaipur`}.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              The Egg Press started with one idea: the humble egg deserves
              better than just boiled or fried. So we press, roll, scramble,
              stack and bake it into everything you actually want to eat.
            </p>
            <p>
              Omelettes with Moroccan masala or Egg Lasagna layers. Rolls and
              burgers you can eat on the go. Pizzas, bhurji, Maggi and full
              thali meals. And for everyone who doesn’t eat eggs, a complete
              pure-veg menu.
            </p>
            <p>
              Everything is cooked fresh to order, and priced so you can come
              back tomorrow.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute inset-0 translate-x-3 translate-y-4 rounded-full bg-ink" />
            <Image
              src="/logo.png"
              alt="The Egg Press logo"
              width={512}
              height={512}
              className="relative rounded-full border-4 border-ink"
            />
          </div>
        </Reveal>
      </section>

      <section className="bg-ink py-16 text-center text-shell">
        <ul className="mx-auto grid max-w-5xl gap-10 px-5 sm:grid-cols-3">
          {facts.map((f, i) => (
            <li key={f.small}>
              <Reveal delay={i * 0.1}>
                <p className="font-display text-7xl font-black text-yolk">
                  {f.big}
                </p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-shell/70">
                  {f.small}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Pledge />
      <Order />
    </>
  );
}
