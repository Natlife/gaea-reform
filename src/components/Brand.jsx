export function Symbol({ className = '' }) {
  return (
    <svg
      className={`brand-symbol ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M79 27A35 35 0 1 0 81 69V51H53"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="square"
      />
      <path
        d="M69 35a23 23 0 1 0 0 34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <path d="m77 11 12 12M82 6l12 12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function Wordmark({ symbol = false }) {
  return (
    <span className="brand-lockup">
      {symbol && <Symbol />}
      <svg className="wordmark" viewBox="-3 -3 330 82" fill="none" role="img" aria-label="GAEA">
        <g stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round">
          <path d="M52 13C44 2 20-1 8 14-5 30-1 58 14 67c12 8 28 5 39-2V40H31" />
          <path d="M93 72l26-70 27 70m-43-24h33" />
          <path d="M229 3h-45v69h45m-45-36h37" />
          <path d="M267 72l26-70 27 70m-43-24h33" />
        </g>
      </svg>
    </span>
  );
}
