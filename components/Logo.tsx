type Props = {
  compact?: boolean;
  className?: string;
};

/** Brand mark — a four-panel diamond with a flame, echoing the ATE logo. */
export default function Logo({ compact = false, className = "" }: Props) {
  return (
    <a href="#top" className={`group flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="32"
          y="2.5"
          width="41.7"
          height="41.7"
          rx="4"
          transform="rotate(45 32 2.5)"
          fill="#16171b"
          stroke="#c9a24b"
          strokeWidth="2"
        />
        <path d="M32 8 L56 32 L32 56 L8 32 Z" stroke="#c9a24b" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M32 8 L32 56 M8 32 L56 32" stroke="#c9a24b" strokeOpacity="0.35" strokeWidth="1" />
        <text x="22" y="29" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" fill="#dcbb6a" textAnchor="middle">A</text>
        <text x="32" y="24" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" fill="#dcbb6a" textAnchor="middle">T</text>
        <text x="43" y="29" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" fill="#dcbb6a" textAnchor="middle">E</text>
        <path
          d="M32 47c-3-1.6-4.2-4-3.3-6.6.5-1.5 1.7-2.3 1.6-4 .9 1 1 2.2.7 3.3 1-.6 1.4-1.9 1.2-3.4 1.8 1.5 2.7 3.4 2.5 5.4-.2 2.2-1.6 3.9-2.7 5.3Z"
          fill="#c9a24b"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-extrabold tracking-tightest text-bone">
            ATE
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-bone/55">
            Fire Protection
          </span>
        </span>
      )}
    </a>
  );
}
