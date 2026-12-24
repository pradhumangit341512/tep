import Link from "next/link";
import { FriedEgg } from "@/components/Egg";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-yolk px-5 pt-24 text-center">
      <div className="flex flex-col items-center gap-6">
        <FriedEgg size={140} className="animate-float" />
        <h1 className="font-display text-6xl font-black">404</h1>
        <p className="max-w-sm text-lg font-medium">
          This page cracked. Let’s get you back to the good stuff.
        </p>
        <Link
          href="/menu"
          className="rounded-full bg-ink px-8 py-4 font-bold text-yolk"
        >
          See the menu
        </Link>
      </div>
    </section>
  );
}
