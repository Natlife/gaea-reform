import { useId, useState } from 'react';
import { lineNames } from '../content.js';
import Tabs from './Tabs.jsx';
import MotionTitle from './MotionTitle.jsx';

function Artwork() {
  return (
    <g>
      <rect width="600" height="380" fill="#2CACBF" />
      <path d="M-30 310L450-40h180L150 380H-30Z" fill="#CFE5D9" />
      <circle cx="490" cy="270" r="110" fill="#EEA477" />
      <text
        x="40"
        y="175"
        fill="#123234"
        fontFamily="Manrope Variable,sans-serif"
        fontWeight="700"
        fontSize="160"
        letterSpacing="-12"
      >
        NEXT
      </text>
      <path d="M0 310H600M170 0v380" stroke="#F7F6F2" strokeWidth="3" />
      <text
        x="260"
        y="340"
        fill="#123234"
        fontFamily="Inter Variable,sans-serif"
        fontSize="20"
        letterSpacing="10"
      >
        A NEW CHAPTER
      </text>
    </g>
  );
}

export default function MaterialStudio({ t, line, onLineChange }) {
  const [position, setPosition] = useState(35);
  const id = useId().replaceAll(':', '');
  const x = 20 + position * 3.2;
  const shapes = [
    'M80 105H320L305 310H95Z',
    'M68 130Q68 110 88 110H312Q332 110 332 130V285H68Z',
    'M90 155H310L325 285Q200 315 75 285Z',
  ];
  return (
    <section id="studio" className="studio section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.studioLabel}</p>
          <MotionTitle>{t.studioTitle}</MotionTitle>
        </div>
        <p>{t.studioIntro}</p>
      </div>
      <Tabs labels={lineNames} value={line} onChange={onLineChange} label={t.collectionLabel} />
      <div className="studio-grid">
        <div className="material-source">
          <div className="studio-caption">
            <span>{t.studioMaterial}</span>
            <span>{t.studioSample}</span>
          </div>
          <svg viewBox="0 0 600 380" role="img" aria-label={t.studioMaterial}>
            <Artwork />
            <rect
              x={x}
              y="60"
              width="240"
              height="250"
              fill="#F7F6F214"
              stroke="#123234"
              strokeWidth="3"
              strokeDasharray="8 6"
            />
            <g fill="#123234">
              {[
                [x, 60],
                [x + 240, 60],
                [x, 310],
                [x + 240, 310],
              ].map(([cx, cy]) => (
                <rect key={`${cx}-${cy}`} x={cx - 5} y={cy - 5} width="10" height="10" />
              ))}
            </g>
          </svg>
          <label className="range-label" htmlFor={`${id}-range`}>
            {t.studioRange}
            <span aria-hidden="true">{position}%</span>
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
          />
        </div>
        <div className="material-result">
          <div className="studio-caption">
            <span>{t.studioNext}</span>
            <span>{lineNames[line]}</span>
          </div>
          <svg
            viewBox="0 0 400 380"
            role="img"
            aria-label={`${lineNames[line]} · ${t.studioSample}`}
          >
            <defs>
              <clipPath id={`${id}-cut`}>
                <path d={shapes[line]} />
              </clipPath>
            </defs>
            <ellipse cx="200" cy="330" rx="128" ry="10" fill="#12323412" />
            <g clipPath={`url(#${id}-cut)`}>
              <g transform={`translate(${80 - x} 45)`}>
                <Artwork />
              </g>
              <path d={shapes[line]} fill="none" stroke="#123234" strokeWidth="3" />
              <path
                d="M85 119H315M100 295H300"
                stroke="#123234"
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
            </g>
            {line === 0 ? (
              <path
                d="M133 120V70c0-75 134-75 134 0v50"
                fill="none"
                stroke="#123234"
                strokeWidth="16"
              />
            ) : line === 1 ? (
              <path d="M70 132H330M317 124v12" fill="none" stroke="#123234" strokeWidth="4" />
            ) : (
              <path d="M89 160H310M311 160l17 12" stroke="#123234" strokeWidth="5" />
            )}
            <rect x="170" y="235" width="60" height="26" fill="#F7F6F2" />
            <text
              x="200"
              y="253"
              textAnchor="middle"
              fontFamily="Inter Variable,sans-serif"
              fontSize="12"
              letterSpacing="3"
              fill="#123234"
            >
              GAEA
            </text>
          </svg>
          <p className="result-caption">{t.lines[line].purpose}</p>
        </div>
      </div>
      <p className="fine-print studio-note">{t.studioNote}</p>
    </section>
  );
}
