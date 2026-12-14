export function Symbol({ className = '' }) {
  return (
    <svg
      className={`brand-symbol ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      data-brand-symbol="sewing-machine"
    >
      <path
        d="M13 27H58V22H69V27H73C80 27 84 32 85 39L90 69C92 81 85 88 73 88H23C17 88 13 85 11 79L9 73H48C61 73 70 65 67 55C65 46 58 43 50 45C44 46 40 50 38 56H18C14 56 12 53 11 49L7 36C6 31 8 27 13 27ZM31 39a4 4 0 1 0-8 0a4 4 0 1 0 8 0Z"
        fill="currentColor"
        fillRule="evenodd"
      />
      <path d="M92 34h5v22h-5zM61 14h3v8h-3zM22 57h2v11h-2zM18 68h12v2H18z" fill="currentColor" />
      <g className="machine-globe" stroke="currentColor" strokeWidth="1.4">
        <circle cx="52" cy="59" r="10" />
        <path
          d="m45 52 5-2 4 3 4-1 3 5-4 2-2 5-3 3-2-4 1-4-5-2Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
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
