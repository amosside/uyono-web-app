const SKIN = "#8d5524";

export default function AvatarFigure({
  signing,
  className = "",
}: {
  signing: boolean;
  className?: string;
}) {
  const handClass = (anim: string) =>
    `[transform-box:fill-box] origin-center ${
      signing ? `animate-[${anim}_1.1s_ease-in-out_infinite] motion-reduce:animate-none` : ""
    }`;

  return (
    <svg
      viewBox="0 0 320 340"
      className={className}
      role="img"
      aria-label="Uyono avatar"
    >
      <ellipse cx="160" cy="335" rx="135" ry="95" fill="#7c3aed" />
      <rect x="138" y="190" width="44" height="46" rx="16" fill={SKIN} />
      <circle cx="160" cy="140" r="62" fill={SKIN} />
      <path d="M98 135a62 62 0 0 1 124 0q-28-34-62-34t-62 34z" fill="#1f1147" />
      <circle cx="138" cy="148" r="6" fill="#1e1b4b" />
      <circle cx="182" cy="148" r="6" fill="#1e1b4b" />
      <path d="M140 172q20 18 40 0" stroke="#1e1b4b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g className={handClass("sign-left")}>
        <circle cx="78" cy="268" r="30" fill={SKIN} />
      </g>
      <g className={handClass("sign-right")}>
        <circle cx="242" cy="268" r="30" fill={SKIN} />
      </g>
    </svg>
  );
}