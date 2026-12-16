import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { copy, palette, sources, media, lineNames, fanpage } from './content.js';
import {
  languages,
  lineIds,
  getInitialLanguage,
  getInitialProductLine,
  buildPassportUrl,
} from './lib/locale.js';
import { useDialog } from './lib/useDialog.js';
import { useScrollMotion } from './lib/useScrollMotion.js';
import { Symbol, Wordmark } from './components/Brand.jsx';
import Tabs from './components/Tabs.jsx';
import MaterialStudio from './components/MaterialStudio.jsx';
import BriefDialog from './components/BriefDialog.jsx';
import MotionTitle from './components/MotionTitle.jsx';

function Photo({ item, alt, className = '', eager = false }) {
  return (
    <figure className={`photo ${className}`}>
      <img
        src={item.src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        width="1600"
        height="1000"
      />
      <figcaption>
        <a href={item.url} target="_blank" rel="noreferrer">
          © {item.credit}
        </a>
      </figcaption>
    </figure>
  );
}

export default function App() {
  const motion = useScrollMotion();
  const [lang, setLang] = useState(() => getInitialLanguage(location.search));
  const [menu, setMenu] = useState(false),
    [line, setLine] = useState(() => getInitialProductLine(location.search)),
    [brandTab, setBrandTab] = useState(0),
    [notice, setNotice] = useState(''),
    [qr, setQr] = useState('');
  const [passportOpen, setPassportOpen] = useState(
    () => new URLSearchParams(location.search).get('passport') === 'sample',
  );
  const [briefOpen, setBriefOpen] = useState(false),
    [briefProject, setBriefProject] = useState(0);
  const dialog = useDialog(passportOpen),
    timer = useRef(null),
    t = copy[lang];
  const anchors = ['collections', 'collective', 'workshops', 'story', 'brand'];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `GAEA — Life, Reimagined. | ${lang.toUpperCase()}`;
    document.querySelector('meta[name="description"]').content = t.heroIntro;
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    url.searchParams.set('line', lineIds[line]);
    history.replaceState(null, '', url);
    let active = true;
    setQr('');
    QRCode.toDataURL(buildPassportUrl(location.href, lang, lineIds[line]), {
      width: 180,
      margin: 2,
      color: { dark: '#123234', light: '#F7F6F2' },
    })
      .then((data) => {
        if (active) setQr(data);
      })
      .catch(() => {
        if (active) setQr('error');
      });
    return () => {
      active = false;
    };
  }, [lang, line, t.heroIntro]);
  useEffect(() => () => clearTimeout(timer.current), []);
  function notify(message) {
    setNotice(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 3500);
  }
  function openBrief(project = 0) {
    setPassportOpen(false);
    setBriefProject(project);
    setBriefOpen(true);
  }
  async function copyHex(hex) {
    try {
      await navigator.clipboard.writeText(hex);
      notify(`${t.copied}: ${hex}`);
    } catch {
      notify(`${t.copyFailed}: ${hex}`);
    }
  }
  function exploreLine(index) {
    setLine(index);
    document.getElementById(index === 2 ? 'collective' : 'studio').scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <div className="announcement">{t.announcement}</div>
      <header className="site-header">
        <a href="#" className="header-brand" aria-label="GAEA">
          <Wordmark symbol />
        </a>
        <nav
          id="main-navigation"
          aria-label={t.menu}
          className={menu ? 'main-nav is-open' : 'main-nav'}
        >
          {t.nav.map((label, i) => (
            <a key={label} href={`#${anchors[i]}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="languages" role="group" aria-label="Language">
            {languages.map((l) => (
              <button
                key={l}
                lang={l}
                aria-label={{ en: 'English', vi: 'Tiếng Việt', de: 'Deutsch' }[l]}
                aria-pressed={lang === l}
                onClick={() => {
                  setLang(l);
                  setMenu(false);
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="menu-toggle"
            aria-expanded={menu}
            aria-controls="main-navigation"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? t.close : t.menu}
          >
            <span aria-hidden="true">{menu ? '×' : '☰'}</span>
          </button>
        </div>
      </header>
      {motion.enabled !== null && (
        <button
          className="motion-toggle"
          type="button"
          aria-pressed={motion.enabled}
          onClick={motion.toggle}
        >
          <span aria-hidden="true">{motion.enabled ? 'Ⅱ' : '▷'}</span>
          {motion.enabled ? t.motionReduce : t.motionEnable}
        </button>
      )}
      <main id="main" ref={motion.root}>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t.heroLabel}</p>
            <MotionTitle as="h1">{t.hero}</MotionTitle>
            <p className="hero-intro">{t.heroIntro}</p>
            <div className="button-row">
              <a href="#collections" className="button button-dark">
                {t.heroPrimary}
              </a>
              <button className="text-link" onClick={() => openBrief()}>
                {t.heroSecondary}
              </button>
            </div>
            <div className="hero-bottom">
              <MotionTitle as="span">{t.masterSlogan}</MotionTitle>
              <Symbol />
            </div>
          </div>
          <div className="hero-visual" data-parallax>
            <Photo item={media.tote} alt={t.heroCaption} eager />
            <div className="hero-note">
              <span className="eyebrow">
                FROM VIETNAM,
                <br />
                WITH POSSIBILITY.
              </span>
              <Symbol />
            </div>
            <div className="hero-line-label">
              <span>GAEA EVERYDAY</span>
              <span>{t.heroCaption}</span>
            </div>
          </div>
        </section>
        <div className="purpose-strip">
          {t.belief.map((x) => (
            <span key={x}>
              <span className="stitch" aria-hidden="true" />
              {x}
            </span>
          ))}
        </div>
        <section id="collections" className="section collections">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.collectionLabel}</p>
              <MotionTitle>{t.collectionTitle}</MotionTitle>
            </div>
            <p>{t.collectionIntro}</p>
          </div>
          <div className="collection-grid">
            {t.lines.map((item, i) => (
              <article className={`collection-card collection-${i}`} key={lineNames[i]}>
                <div className="collection-picture">
                  {i < 2 ? (
                    <Photo item={i === 0 ? media.tote : media.laptop} alt={item.description} />
                  ) : (
                    <div className="collective-art">
                      <Symbol />
                      <p>
                        YOUR STORY.
                        <br />
                        OUR CRAFT.
                        <br />
                        <span>WHAT’S NEXT?</span>
                      </p>
                      <span className="mini-wordmark">GAEA COLLECTIVE</span>
                    </div>
                  )}
                </div>
                <div className="collection-details">
                  <p className="eyebrow">{lineNames[i]}</p>
                  <h3>{item.purpose}</h3>
                  <p>{item.description}</p>
                  <span className="collection-items">{item.items}</span>
                  <button className="text-link" onClick={() => exploreLine(i)}>
                    {t.lineCta}
                    <span aria-hidden="true"> +</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print collection-note">{t.lineNote}</p>
        </section>
        <MaterialStudio t={t} line={line} onLineChange={setLine} />
        <section id="collective" className="section corporate">
          <div className="corporate-intro">
            <p className="eyebrow">{t.corporateLabel}</p>
            <MotionTitle>{t.corporateTitle}</MotionTitle>
            <p>{t.corporateIntro}</p>
            <div className="button-row">
              <button className="button button-turquoise" onClick={() => openBrief()}>
                {t.corporateCta}
              </button>
              <a className="text-link" href={fanpage} target="_blank" rel="noreferrer">
                {t.corporateSecondary}
              </a>
            </div>
            <p className="fine-print">{t.corporateNote}</p>
          </div>
          <div className="corporate-process">
            {t.corporateSteps.map(([title, description]) => (
              <div key={title}>
                <span className="process-knot" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
            <div className="process-signature">
              <Wordmark />
              <span>COLLECTIVE</span>
            </div>
          </div>
        </section>
        <section id="workshops" className="workshops" data-parallax>
          <Photo item={media.workshop} alt={t.workshopText} />
          <div className="workshop-copy">
            <p className="eyebrow">{t.workshopLabel}</p>
            <MotionTitle>{t.workshopTitle}</MotionTitle>
            <p>{t.workshopText}</p>
            <ul className="workshop-tags">
              {t.workshopTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <button className="button button-dark" onClick={() => openBrief(2)}>
              {t.workshopCta}
            </button>
            <p className="fine-print">{t.workshopNote}</p>
          </div>
        </section>
        <section id="story" className="section story">
          <div>
            <p className="eyebrow">{t.storyLabel}</p>
            <MotionTitle>{t.storyTitle}</MotionTitle>
            <div className="story-images">
              {[media.tote, media.studio, media.visitors].map((item, index) => (
                <div
                  className="story-image"
                  key={item.src}
                  data-story-image
                  data-active={String(index === 0)}
                  inert={index !== 0}
                >
                  <Photo
                    item={item}
                    alt={[t.heroCaption, t.workshopText, t.uniformCaptions[0]][index]}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="story-copy">
            {[
              [t.storyText, ...t.storyParagraphs.slice(0, 3)],
              t.storyParagraphs.slice(3, 6),
              t.storyParagraphs.slice(6),
            ].map((paragraphs, index) => (
              <div className="story-step" data-story-step key={index}>
                {paragraphs.map((paragraph, i) => (
                  <p className={index === 0 && i === 0 ? 'lead' : undefined} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section id="passport" className="section passport-section">
          <div>
            <p className="eyebrow">{t.passportLabel}</p>
            <MotionTitle>{t.passportTitle}</MotionTitle>
            <p>{t.passportText}</p>
            <button className="text-link" onClick={() => setPassportOpen(true)}>
              {t.passportCta}
              <span aria-hidden="true"> +</span>
            </button>
          </div>
          <button
            className="story-card"
            onClick={() => setPassportOpen(true)}
            aria-label={t.passportCta}
          >
            <div className="story-card-header">
              <Wordmark />
              <Symbol />
            </div>
            <p className="eyebrow">MATERIAL STORY CARD</p>
            <h3>
              GAEA
              <br />
              Everyday
            </h3>
            <span className="story-card-seam" />
            <div className="story-card-fields">
              <span>{t.passportFields[1]}</span>
              <span>{t.pending}</span>
            </div>
            <div className="story-card-fields">
              <span>{t.passportFields[3]}</span>
              <span>{t.pending}</span>
            </div>
            <div className="story-card-bottom">
              <span>
                Every piece
                <br />
                has a before.
              </span>
              <span aria-hidden="true">+</span>
            </div>
            <span className="fine-print">{t.passportSample}</span>
          </button>
        </section>
        <section id="brand" className="section brand-world">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.brandLabel}</p>
              <MotionTitle>{t.brandTitle}</MotionTitle>
            </div>
            <p>{t.brandText}</p>
          </div>
          <Tabs labels={t.brandTabs} value={brandTab} onChange={setBrandTab} label={t.brandLabel} />
          {brandTab === 0 ? (
            <div className="signature-panel">
              <div className="signature-art">
                <Wordmark symbol />
                <p>{t.masterSlogan}</p>
                <div className="brand-family">
                  {lineNames.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
              </div>
              <div>
                <p>{t.brandLogoText}</p>
                <a className="text-link" href="/brand/gaea-logo.svg" download>
                  {t.brandLogoCta}
                </a>
              </div>
            </div>
          ) : brandTab === 1 ? (
            <div className="palette">
              {palette.map((color) => (
                <button
                  key={color.hex}
                  style={{
                    background: color.hex,
                    color: color.hex === '#123234' ? '#F7F6F2' : '#123234',
                  }}
                  onClick={() => copyHex(color.hex)}
                  aria-label={`${t.colorLabel} ${color.name} ${color.hex}`}
                >
                  <span>{color.name}</span>
                  <strong>{color.hex}</strong>
                  <span className="copy-mark" aria-hidden="true">
                    ⧉
                  </span>
                </button>
              ))}
            </div>
          ) : brandTab === 2 ? (
            <div className="packaging-panel">
              <div className="packaging-mockup">
                <div className="sleeve">
                  <Symbol />
                  <Wordmark />
                  <p>{t.masterSlogan}</p>
                  <span>EVERYDAY</span>
                </div>
                <div className="hangtag">
                  <Symbol />
                  <span>
                    EVERY PIECE
                    <br />
                    HAS A BEFORE.
                  </span>
                  {qr && qr !== 'error' && (
                    <button onClick={() => setPassportOpen(true)} aria-label={t.passportCta}>
                      <img src={qr} alt={t.qr} width="80" height="80" />
                    </button>
                  )}
                </div>
              </div>
              <div>
                <p>{t.packagingText}</p>
                <p className="fine-print">{t.packagingNote}</p>
              </div>
            </div>
          ) : null}
          <div className="brand-application" id="uniform" hidden={brandTab !== 3}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.uniformLabel}</p>
                <h3>{t.uniformTitle}</h3>
              </div>
              <p>{t.uniformText}</p>
            </div>
            <div className="uniform-gallery">
              {[media.visitors, media.uniform].map((item, index) => (
                <div key={item.src}>
                  <Photo item={item} alt={t.uniformCaptions[index]} />
                  <p className="application-caption">{t.uniformCaptions[index]}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="brand-application" id="merchandise" hidden={brandTab !== 4}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.merchLabel}</p>
                <h3>{t.merchTitle}</h3>
              </div>
              <p>{t.merchText}</p>
            </div>
            <div className="merch-gallery">
              {[media.wallet, media.merchandise, media.accessories].map((item, index) => (
                <div key={item.src}>
                  <Photo item={item} alt={t.merchCaptions[index]} />
                  <p className="application-caption">{t.merchCaptions[index]}</p>
                </div>
              ))}
            </div>
          </div>
          <a
            className="brand-book-link text-link"
            href="/brand-book.html"
            target="_blank"
            rel="noreferrer"
          >
            {t.brandBookCta}
          </a>
        </section>
        <section className="section research">
          <div>
            <p className="eyebrow">{t.researchLabel}</p>
            <MotionTitle>{t.researchTitle}</MotionTitle>
          </div>
          <div>
            <p>{t.researchText}</p>
            <details>
              <summary>
                {t.researchCta}
                <span aria-hidden="true">+</span>
              </summary>
              {sources.map((source) => (
                <a
                  className="source-link"
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{source.name}</span>
                  <strong>{source.title}</strong>
                </a>
              ))}
              <a className="source-link" href="/research.html" target="_blank" rel="noreferrer">
                <span>GAEA / UPCYCLING FROM WASTE</span>
                <strong>{t.researchCta}</strong>
              </a>
            </details>
            <p className="fine-print">{t.researchNote}</p>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <p className="eyebrow">CARRY THE STORY FORWARD.</p>
            <MotionTitle>{t.contactTitle}</MotionTitle>
            <p>{t.contactText}</p>
          </div>
          <a className="button button-dark" href={fanpage} target="_blank" rel="noreferrer">
            {t.contactCta}
          </a>
        </div>
        <div className="footer-signature">
          <Wordmark />
          <Symbol />
        </div>
        <div className="footer-bottom">
          <p>{t.footerNote}</p>
          <a href="/research.html" target="_blank" rel="noreferrer">
            {t.researchCta}
          </a>
          <a href="#">{t.backTop}</a>
          <span>© GAEA 2026</span>
        </div>
      </footer>
      <div className="toast" role="status" aria-live="polite">
        {notice}
      </div>
      <BriefDialog
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        t={t}
        initialProject={briefProject}
        notify={notify}
      />
      <dialog
        ref={dialog}
        className="passport-dialog"
        aria-labelledby="passport-title"
        onClose={() => {
          if (!dialog.current?.open) setPassportOpen(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPassportOpen(false);
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-header">
            <Wordmark />
            <button
              autoFocus
              className="close-button"
              aria-label={t.close}
              onClick={() => setPassportOpen(false)}
            >
              ×
            </button>
          </div>
          <p className="eyebrow">{t.passportTitleShort}</p>
          <h2 id="passport-title">{lineNames[line]}</h2>
          <p className="fine-print">{t.passportSample}</p>
          <dl className="passport-fields">
            {t.passportFields.map((label, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{i === 0 ? lineNames[line] : t.pending}</dd>
              </div>
            ))}
          </dl>
          <div className="qr-area">
            {qr && qr !== 'error' && <img src={qr} alt={t.qr} width="105" height="105" />}
            <div>
              <strong>{t.qr}</strong>
              {['localhost', '127.0.0.1'].includes(location.hostname) && (
                <p className="fine-print">{t.qrLocal}</p>
              )}
            </div>
          </div>
          <p className="fine-print passport-note">{t.passportNote}</p>
        </div>
      </dialog>
    </>
  );
}
