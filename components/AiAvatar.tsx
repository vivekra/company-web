/** Illustrated AI mentor avatar. Mentors are AI, so they are drawn, never photographed. */
export function AiAvatar({ size = 72, hue = 0 }: { size?: number; hue?: number }) {
  const palettes = [["#5368B5", "#E52535"], ["#3F52A3", "#5368B5"], ["#19264A", "#E52535"], ["#5368B5", "#19264A"], ["#24345F", "#5368B5"], ["#3F52A3", "#E52535"]];
  const [a, b] = palettes[hue % palettes.length];
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" role="img" aria-label="AI mentor avatar">
      <rect width="72" height="72" rx="18" fill="#EEF1FA" />
      <line x1="36" y1="10" x2="36" y2="18" stroke={a} strokeWidth="3" strokeLinecap="round" />
      <circle cx="36" cy="9" r="3.5" fill={b} />
      <rect x="15" y="18" width="42" height="34" rx="12" fill={a} />
      <rect x="21" y="25" width="30" height="18" rx="8" fill="#101A35" />
      <circle cx="29" cy="34" r="3.5" fill="#9fd8ff" />
      <circle cx="43" cy="34" r="3.5" fill="#9fd8ff" />
      <rect x="10" y="29" width="5" height="12" rx="2.5" fill={b} />
      <rect x="57" y="29" width="5" height="12" rx="2.5" fill={b} />
      <path d="M22 62c3-6 8-9 14-9s11 3 14 9" fill={a} />
    </svg>
  );
}
