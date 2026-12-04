// Gold line drawings used inside photo placeholders until real photos arrive.

export type LineArtKind = "chandelier" | "monogram";

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

export default function LineArt({ kind, monogram }: { kind: LineArtKind; monogram?: string }) {
  if (kind === "monogram") {
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r="44" {...common} opacity="0.7" />
        <circle cx="60" cy="60" r="39" {...common} strokeDasharray="0.6 3.2" opacity="0.6" />
        <text x="60" y="68" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="24" letterSpacing="2" fill="currentColor">
          {monogram}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 140" aria-hidden="true" focusable="false">
      <g {...common}>
        <path d="M60 0 V26" />
        <circle cx="60" cy="31" r="5" />
        <path d="M60 36 V50" />
        <path d="M22 60 Q60 86 98 60" />
        <path d="M34 54 Q60 70 86 54" />
        <path d="M22 60 V48 M98 60 V48 M41 70 V52 M79 70 V52 M60 76 V50" />
        <path d="M22 44 q-3 -5 0 -9 q3 4 0 9Z M98 44 q-3 -5 0 -9 q3 4 0 9Z M41 48 q-3 -5 0 -9 q3 4 0 9Z M79 48 q-3 -5 0 -9 q3 4 0 9Z M60 46 q-3 -5 0 -9 q3 4 0 9Z" />
        <path d="M60 76 Q54 88 60 98 Q66 88 60 76Z" />
        <path d="M30 66 l-2 10 l2 4 l2 -4Z M90 66 l-2 10 l2 4 l2 -4Z M46 74 l-2 9 l2 4 l2 -4Z M74 74 l-2 9 l2 4 l2 -4Z" />
        <path d="M14 128 H106" opacity="0.5" />
        <path d="M26 134 H94" opacity="0.35" />
      </g>
    </svg>
  );
}
