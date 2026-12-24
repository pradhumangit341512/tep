const phrases = [
  "Fresh",
  "Fast",
  "Egg-cellent",
  "100% Egg-cellent",
  "Hygienically prepared",
  "Made with love",
  "Cracking hunger, one egg at a time",
];

export function Marquee() {
  const row = [...phrases, ...phrases];
  return (
    <div
      className="overflow-hidden border-y-4 border-ink bg-ink py-4 text-yolk"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-black uppercase tracking-wide">
        {row.map((p, idx) => (
          <span key={idx} className="flex items-center gap-10">
            {p}
            <span className="inline-block h-3 w-3 rounded-full bg-yolk" />
          </span>
        ))}
      </div>
    </div>
  );
}
