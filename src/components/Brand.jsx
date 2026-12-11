export function Symbol({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d="M69 16C39-1 8 24 18 53c8 23 34 24 48 8 11-13 4-33-12-34M31 84c30 17 61-8 51-37-8-23-34-24-48-8-11 13-4 33 12 34"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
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
