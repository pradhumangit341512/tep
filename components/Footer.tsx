import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-shell">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="The Egg Press logo"
              width={64}
              height={64}
              className="rounded-full"
            />
            <div>
              <p className="font-display text-2xl font-black text-yolk">
                {site.name}
              </p>
              <p className="text-sm text-shell/60">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-shell/70">
            Egg street food in {site.area}. Omelettes, rolls, bhurji, pizzas,
            burgers and a pure-veg menu.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-yolk">
            Explore
          </p>
          <ul className="space-y-2 text-sm font-semibold">
            {nav.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-yolk" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-yolk">
            Get in touch
          </p>
          <ul className="space-y-2 text-sm font-semibold">
            <li>
              <a className="hover:text-yolk" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
            <li>
              <a
                className="hover:text-yolk"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                className="hover:text-yolk"
                href={site.swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Order on Swiggy
              </a>
            </li>
            <li>
              <a
                className="hover:text-yolk"
                href={site.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Review us on Google
              </a>
            </li>
            {site.instagram && (
              <li>
                <a
                  className="hover:text-yolk"
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="border-t border-shell/10 py-5 text-center text-xs text-shell/40">
        © {new Date().getFullYear()} The Egg Press, {site.area}. Prices may
        change.
      </p>
    </footer>
  );
}
