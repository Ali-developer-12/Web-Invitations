// ADM Invitations mark: gold serif ADM monogram on deep navy,
// with a fine envelope line and wax-seal dot — inline SVG, no download.
export default function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" role="presentation">
        <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#0b1226" />
        <rect x="1.5" y="1.5" width="37" height="37" rx="9" stroke="#c9a227" strokeWidth="1.4" />
        <text
          x="20"
          y="21.5"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="0.5"
          fill="#c9a227"
        >
          ADM
        </text>
        <path
          d="M9 27.5 20 33l11-5.5"
          stroke="#c9a227"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <circle cx="20" cy="30.6" r="1.7" fill="#c9a227" />
      </svg>
    </span>
  );
}