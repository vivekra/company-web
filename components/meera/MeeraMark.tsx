import { AI_INITIAL } from "@/lib/assistant";

/** The assistant's badge: the first letter of its name (NEXT_PUBLIC_ASSISTANT_NAME). */
export function MeeraMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
      <rect width="40" height="40" rx="12" fill="#5368B5" />
      <text x="20" y="27.5" textAnchor="middle" fontFamily="Manrope, Segoe UI, sans-serif" fontWeight="800" fontSize="20" fill="#fff">{AI_INITIAL}</text>
      <circle cx="31" cy="9" r="4" fill="#E52535" />
    </svg>
  );
}
