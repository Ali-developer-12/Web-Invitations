// Web Invitations mark: an elegant envelope with a gold wax-seal
// ornament — a generic invitation symbol, inline SVG, no download.
export default function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" role="presentation">
        <rect x="2.5" y="6" width="27" height="20" rx="3.5" fill="#0b1226" />
        <path
          d="M4 8.5 16 18l12-9.5"
          stroke="#c9a227"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="19.5" r="3.4" fill="#c9a227" />
        <path
          d="M16 17.4l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2z"
          fill="#0b1226"
        />
      </svg>
    </span>
  );
}
