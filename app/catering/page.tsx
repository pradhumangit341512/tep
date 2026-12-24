import type { Metadata } from "next";
import { CateringForm } from "@/components/CateringForm";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events & catering",
  description:
    "Book The Egg Press for your event in Jaipur. Tell us the date and guest count and we’ll get back to you.",
};

const points = [
  "Pick from the full Egg Press menu, including the pure-veg dishes",
  "Tell us your date, guest count and budget",
  "We reply on WhatsApp or phone to confirm the details",
];

export default function Catering() {
  return (
    <>
      <PageHeader eyebrow="Events & catering" title="Bring the eggs to your party.">
        Birthdays, get-togethers, office lunches. Send us the details, or call{" "}
        <a className="font-bold underline underline-offset-4" href={site.phoneHref}>
          {site.phone}
        </a>
        .
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-black leading-tight">
            How it works
          </h2>
          <ul className="mt-6 space-y-4">
            {points.map((p, i) => (
              <li key={p} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-yolk font-display font-black">
                  {i + 1}
                </span>
                <span className="pt-1 text-lg leading-snug">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <CateringForm />
        </Reveal>
      </section>
    </>
  );
}
