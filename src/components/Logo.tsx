// CampusFind logo: a magnifying glass on a purple tile.
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="var(--primary)" />
      <circle cx="28" cy="28" r="12" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M37 37l11 11" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="28" cy="28" r="4" fill="var(--primary-soft)" />
    </svg>
  );
}
