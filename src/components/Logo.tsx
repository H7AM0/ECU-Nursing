/* ECU identity: red Chinese-roof emblem + gold bar (university colours
   #be1115 / #d89f5f) with a nursing cross. Inline SVG = no extra request. */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ECU Nursing logo" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#0b1120" />
      <path d="M8 22 Q32 8 56 22 L50 22 Q32 13 14 22 Z" fill="#be1115" />
      <rect x="16" y="24" width="32" height="4" rx="2" fill="#d89f5f" />
      <text x="32" y="47" fontFamily="Arial,sans-serif" fontSize="16" fontWeight="800" fill="#ffffff" textAnchor="middle">ECU</text>
      <rect x="29" y="50" width="6" height="10" rx="1" fill="#38bdf8" />
      <rect x="27" y="52" width="10" height="6" rx="1" fill="#38bdf8" />
    </svg>
  );
}
