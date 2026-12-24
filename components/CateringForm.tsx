"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";

const field =
  "w-full rounded-xl border-2 border-ink/20 bg-shell px-4 py-3 outline-none transition focus:border-ink";

export function CateringForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "",
    details: "",
  });
  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const valid = form.name.trim() !== "" && form.phone.trim() !== "";

  const message = [
    "Hi The Egg Press! I'd like to enquire about catering:",
    "",
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    form.date && `Event date: ${form.date}`,
    form.guests && `Guests: ${form.guests}`,
    form.details.trim() && `Details: ${form.details.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return;
        window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
      }}
      className="grid gap-4 rounded-3xl border-4 border-ink bg-cream p-6 shadow-[8px_8px_0_0_var(--color-ink)] sm:grid-cols-2 sm:p-8"
    >
      <label className="block text-sm font-bold">
        Your name *
        <input required className={`${field} mt-1.5`} value={form.name} onChange={set("name")} autoComplete="name" />
      </label>
      <label className="block text-sm font-bold">
        Phone *
        <input required type="tel" className={`${field} mt-1.5`} value={form.phone} onChange={set("phone")} autoComplete="tel" />
      </label>
      <label className="block text-sm font-bold">
        Event date
        <input type="date" className={`${field} mt-1.5`} value={form.date} onChange={set("date")} />
      </label>
      <label className="block text-sm font-bold">
        Number of guests
        <input type="number" min={1} inputMode="numeric" className={`${field} mt-1.5`} value={form.guests} onChange={set("guests")} />
      </label>
      <label className="block text-sm font-bold sm:col-span-2">
        Tell us about it
        <textarea rows={4} className={`${field} mt-1.5 resize-none`} value={form.details} onChange={set("details")} placeholder="Occasion, location, dishes you have in mind…" />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={!valid}
          className="w-full rounded-full bg-leaf py-4 text-base font-bold text-white transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send enquiry on WhatsApp
        </button>
        <p className="mt-2 text-center text-xs text-ink/60">
          This opens WhatsApp with your details filled in. Nothing is sent
          until you press send there.
        </p>
      </div>
    </form>
  );
}
