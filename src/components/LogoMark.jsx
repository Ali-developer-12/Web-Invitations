// Bytellia mark: two overlapping windows with a forward play arrow,
// matching the company logo. Inline SVG — no image download.
export default function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" role="presentation">
        <rect x="3" y="5" width="19" height="19" rx="5.5" fill="rgba(255,255,255,0.34)" />
        <rect x="10" y="9" width="19" height="19" rx="5.5" fill="rgba(255,255,255,0.92)" />
        <path d="M17.2 14.6v7.8c0 .9 1 1.5 1.8 1l6.2-3.9c.8-.5.8-1.6 0-2.1l-6.2-3.9c-.8-.5-1.8.1-1.8 1.1Z" fill="#0b1226" />
      </svg>
    </span>
  );
}
