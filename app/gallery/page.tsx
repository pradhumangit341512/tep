import type { Metadata } from "next";
import Image from "next/image";
import { FriedEgg } from "@/components/Egg";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of the food at The Egg Press, Jagatpura, Jaipur.",
};

export default function Gallery() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Eat with your eyes first." />
      <section className="mx-auto max-w-6xl px-5 py-24">
        {photos.length > 0 ? (
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((p, i) => (
              <li key={p.src} className="mb-4 break-inside-avoid">
                <Reveal delay={(i % 3) * 0.08}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={800}
                    height={800}
                    className="h-auto w-full rounded-3xl border-4 border-ink"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-3xl border-4 border-dashed border-ink/30 bg-shell p-10 text-center">
              <FriedEgg size={110} className="animate-float" />
              <h2 className="font-display text-3xl font-black">
                Fresh photos coming soon.
              </h2>
              <p className="text-ink/70">
                Meanwhile, see what our customers have shared on Google.
              </p>
              <a
                href={site.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-7 py-3 font-bold text-yolk"
              >
                See photos on Google
              </a>
            </div>
          </Reveal>
        )}
      </section>
    </>
  );
}
