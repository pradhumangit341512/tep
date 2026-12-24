// Flat illustrated fried egg, used as a decorative graphic.
export function FriedEgg({
  className,
  size = 120,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 6c14 0 22 10 34 12 14 3 24 14 22 30-2 14-10 18-8 32 2 14-10 30-30 32-16 2-22-8-36-8-18 0-34-12-34-32 0-14 8-18 6-32C12 24 30 14 44 12 50 11 54 6 60 6Z"
        fill="#fffdf6"
        stroke="#111"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="62" r="24" fill="#fcd02c" stroke="#111" strokeWidth="4" />
      <path
        d="M50 54c3-5 9-7 14-5"
        stroke="#fffdf6"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Spark({
  className,
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 2v10M20 28v10M2 20h10M28 20h10M7 7l7 7M26 26l7 7M33 7l-7 7M14 26l-7 7"
        stroke="#111"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
