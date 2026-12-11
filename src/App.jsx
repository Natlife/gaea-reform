import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { copy, palette, sources } from './content.js';
import { languages, getInitialLanguage, buildPassportUrl } from './lib/locale.js';
import { Symbol, Wordmark } from './components/Brand.jsx';
import Tabs from './components/Tabs.jsx';

export default function App() {
  const [lang, setLang] = useState(() => getInitialLanguage(location.search));
  const [menu, setMenu] = useState(false),
    [identity, setIdentity] = useState(0),
    [pack, setPack] = useState(0),
    [passportTab, setPassportTab] = useState(0),
    [notice, setNotice] = useState(''),
    [qr, setQr] = useState('');
  const dialog = useRef(null),
    opener = useRef(null),
    timer = useRef(null);
  const t = copy[lang],
    li = languages.indexOf(lang);
  const anchors = ['collection', 'story', 'passport', 'brand'];
  function openPassport(event) {
    opener.current = event?.currentTarget || null;
    setPassportTab(0);
    dialog.current.showModal();
  }
  function closePassport() {
    dialog.current.close();
  }
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `GAEA — Life, Reimagined. | ${lang.toUpperCase()}`;
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
    let active = true;
    const target = buildPassportUrl(location.href, lang);
    QRCode.toDataURL(target, {
      width: 180,
      margin: 1,
      color: { dark: '#29483E', light: '#EDE9DF' },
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
  }, [lang]);
  useEffect(() => {
    if (new URLSearchParams(location.search).get('passport') === 'sample' && !dialog.current.open)
      dialog.current.showModal();
    return () => clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    const bodyLock = () => {
      document.body.style.overflow = dialog.current?.open ? 'hidden' : '';
    };
    const el = dialog.current;
    el.addEventListener('close', bodyLock);
    const observer = new MutationObserver(bodyLock);
    observer.observe(el, { attributes: true, attributeFilter: ['open'] });
    bodyLock();
    return () => {
      observer.disconnect();
      el.removeEventListener('close', bodyLock);
      document.body.style.overflow = '';
    };
  }, []);
  async function copyHex(hex) {
    try {
      await navigator.clipboard.writeText(hex);
      setNotice(`${t.copied}: ${hex}`);
    } catch {
      setNotice(`${t.copyFailed} ${hex}`);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 3500);
  }
  return (
    <>
      <a className="skip-link" href="#main">
        {lang === 'vi' ? 'Đến nội dung' : lang === 'de' ? 'Zum Inhalt' : 'Skip to content'}
      </a>
      <div className="announcement">{t.concept}</div>
      <header className="header">
        <a href="#" aria-label="GAEA home">
          <Wordmark />
        </a>
        <nav id="main-navigation" aria-label="Main" className={menu ? 'nav open' : 'nav'}>
          {t.nav.map((n, i) => (
            <a key={n} href={`#${anchors[i]}`} onClick={() => setMenu(false)}>
              {n}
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
            className="menu-button"
            aria-controls="main-navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? t.close : t.menu}
            <span aria-hidden="true">{menu ? '×' : '☰'}</span>
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>
              {t.hero[0]}
              <br />
              <span>{t.hero[1]}</span>
            </h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-links">
              <a className="button dark" href="#collection">
                {t.explore}
              </a>
              <a className="text-link" href="#story">
                {t.discover}
              </a>
            </div>
            <div className="hero-signature">
              <Symbol />
              <span>
                QUIET
                <br />
                CONSCIOUSNESS
              </span>
            </div>
          </div>
          <figure className="hero-image">
            <img
              src="/images/gaea-hero.png"
              alt={
                lang === 'vi'
                  ? 'Concept túi GAEA xanh rừng, quai canvas trên bục bê tông trong ánh nắng'
                  : lang === 'de'
                    ? 'GAEA Taschenkonzept in Waldgrün mit Canvasgriffen im Sonnenlicht'
                    : 'Forest green GAEA tote concept with canvas handles on a sunlit concrete plinth'
              }
              fetchPriority="high"
              width="1536"
              height="1024"
            />
            <figcaption>{t.heroCaption}</figcaption>
            <span className="image-stamp" aria-hidden="true">
              A NEW
              <br />
              PERSPECTIVE.
            </span>
          </figure>
        </section>
        <div className="belief-rail">
          {t.rail.map((x, i) => (
            <span key={x}>
              {i === 1 ? <Symbol /> : <span className="rail-line" />}
              {x}
            </span>
          ))}
        </div>
        <section id="collection" className="section collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.collectionLabel}</p>
              <h2>{t.collectionTitle}</h2>
            </div>
            <p>{t.collectionIntro}</p>
          </div>
          <div className="collection-grid">
            <figure className="product-image">
              <img
                src="/images/gaea-hero.png"
                alt={t.heroCaption}
                loading="lazy"
                width="1536"
                height="1024"
              />
              <span className="small-label">RE:FORM / 001</span>
            </figure>
            <div className="product-info">
              <p className="eyebrow">{t.productSub}</p>
              <h3>{t.product}</h3>
              <div className="color-description">
                <span className="color-dot" />
                {t.color}
              </div>
              <p>{t.productText}</p>
              <button className="text-link" onClick={openPassport}>
                {t.details}
                <span aria-hidden="true"> +</span>
              </button>
              <p className="fine-print">{t.conceptNote}</p>
            </div>
          </div>
        </section>
        <section id="story" className="story section">
          <div className="story-intro">
            <p className="eyebrow">{t.storyLabel}</p>
            <h2>
              {t.storyTitle[0]}
              <br />
              <span>{t.storyTitle[1]}</span>
            </h2>
            <Symbol className="story-symbol" />
          </div>
          <div className="story-content">
            <p className="large-copy">{t.storyText}</p>
            <p>{t.storyText2}</p>
            <div className="pillars">
              {t.pillars.map(([a, b]) => (
                <div key={a}>
                  <h3>{a}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
            <blockquote>{t.storyQuote}</blockquote>
            <p className="fine-print">{t.storySource}</p>
          </div>
        </section>
        <section id="passport" className="section passport-section">
          <div>
            <p className="eyebrow">{t.passportLabel}</p>
            <h2>{t.passportTitle}</h2>
            <p className="section-description">{t.passportText}</p>
            <button className="button dark" onClick={openPassport}>
              {t.passportCta}
            </button>
            <p className="fine-print">{t.passportDisclaimer}</p>
          </div>
          <button className="passport-card" onClick={openPassport} aria-label={t.passportCta}>
            <div className="passport-card-head">
              <Wordmark />
              <Symbol />
            </div>
            <p className="eyebrow">MATERIAL PASSPORT</p>
            <h3>
              RE:FORM
              <br />
              Tote / 001
            </h3>
            <div className="passport-card-line">
              <span>{t.fields[1]}</span>
              <span>{t.pending}</span>
            </div>
            <div className="passport-card-line">
              <span>{t.fields[3]}</span>
              <span>{t.proposed}</span>
            </div>
            <div className="passport-card-bottom">
              <span>
                Every piece
                <br />
                has a past.
              </span>
              <span className="passport-plus" aria-hidden="true">
                +
              </span>
            </div>
            <span className="fine-print">{t.sample}</span>
          </button>
        </section>
        <section className="packaging">
          <div className="package-stage">
            <Tabs labels={t.packageTabs} value={pack} onChange={setPack} label={t.packagingLabel} />
            <div className={`paper-sleeve ${pack === 1 ? 'back' : ''}`}>
              <div className="sleeve-seam" />
              {pack === 0 ? (
                <>
                  <Symbol />
                  <Wordmark />
                  <p>Life, Reimagined.</p>
                  <span>MADE FOR THE NEXT CHAPTER.</span>
                </>
              ) : (
                <>
                  <Wordmark />
                  <p className="package-message">{t.packageBack}</p>
                  <div className="package-rule" />
                  <p>RE:FORM TOTE / 001</p>
                  <p>{t.sample}</p>
                  <button className="qr-button" onClick={openPassport} aria-label={t.passportCta}>
                    {qr && qr !== 'error' ? (
                      <img src={qr} alt="QR" width="78" height="78" />
                    ) : (
                      <span>Material Passport +</span>
                    )}
                  </button>
                  <p>GAEA MATERIAL PASSPORT</p>
                </>
              )}
            </div>
            <span className="package-caption">RAW CANVAS × EARTH FOREST</span>
          </div>
          <div className="package-copy">
            <p className="eyebrow">{t.packagingLabel}</p>
            <h2>{t.packagingTitle}</h2>
            <p>{t.packagingText}</p>
            <p className="fine-print">{t.packageNote}</p>
          </div>
        </section>
        <section id="brand" className="section brand-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.identityLabel}</p>
              <h2>{t.identityTitle}</h2>
            </div>
            <p>{t.identityIntro}</p>
          </div>
          <Tabs
            labels={t.identityTabs}
            value={identity}
            onChange={setIdentity}
            label={t.identityLabel}
          />
          <div className="identity-panel">
            {identity === 0 ? (
              <div className="signature-panel">
                <div className="signature-display">
                  <Wordmark symbol />
                  <p>Life, Reimagined.</p>
                </div>
                <div>
                  <p>{t.logoMeaning}</p>
                  <a className="text-link" href="/brand/gaea-logo.svg" download>
                    {t.downloadLogo} <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            ) : identity === 1 ? (
              <div className="swatches">
                {palette.map((c) => (
                  <button
                    key={c.hex}
                    className="swatch"
                    style={{
                      '--swatch': c.hex,
                      color: ['#29483E', '#292B29'].includes(c.hex) ? '#EDE9DF' : '#292B29',
                    }}
                    onClick={() => copyHex(c.hex)}
                    aria-label={`${t.copyColor} ${c.name} ${c.hex}`}
                  >
                    <span>{c.role[li]}</span>
                    <div>
                      <strong>{c.name}</strong>
                      <span>
                        {c.hex} <span aria-hidden="true">⧉</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="type-panel">
                <div>
                  <p className="eyebrow">MANROPE / DISPLAY</p>
                  <h3>{t.typeTitle}</h3>
                  <p className="type-alphabet">Aa Bb Cc Đđ Ää Öö Üü ß</p>
                </div>
                <div>
                  <p className="eyebrow">INTER / TEXT & INTERFACE</p>
                  <p>{t.typeBody}</p>
                  <p>Việt Nam. Für morgen. Reimagined.</p>
                </div>
              </div>
            )}
          </div>
          <div className="brand-bottom">
            <div>
              <h3>{t.principlesTitle}</h3>
              <ul>
                {t.principles.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <a className="button outline" href="/brand-book.html" target="_blank" rel="noreferrer">
              {t.downloadBook}
            </a>
          </div>
        </section>
        <section className="section research">
          <div>
            <p className="eyebrow">{t.researchLabel}</p>
            <h2>{t.researchTitle}</h2>
          </div>
          <div>
            <p>{t.researchText}</p>
            <details>
              <summary>
                {t.researchMore}
                <span aria-hidden="true">+</span>
              </summary>
              <div className="sources">
                {sources.map((s) => (
                  <a href={s.url} key={s.url} target="_blank" rel="noreferrer">
                    <span>{s.name}</span>
                    <strong>{s.title}</strong>
                    <small>{s.note[li]}</small>
                  </a>
                ))}
                <a href="/research.html" target="_blank" rel="noreferrer">
                  <span>GAEA / RESEARCH</span>
                  <strong>{t.researchMore}</strong>
                  <small>PDF · Strategy · International references</small>
                </a>
              </div>
            </details>
            <p className="fine-print">{t.researchNote}</p>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <h2>{t.footerTitle}</h2>
          <a href="/brand-book.html" className="button light" target="_blank" rel="noreferrer">
            {t.download}
          </a>
        </div>
        <div className="footer-brand">
          <Wordmark />
          <Symbol />
        </div>
        <div className="footer-bottom">
          <p>{t.footerNote}</p>
          <a href="#">{t.backTop}</a>
          <span>© GAEA CONCEPT 2026</span>
        </div>
      </footer>
      <div className="toast" role="status" aria-live="polite">
        {notice}
      </div>
      <dialog
        ref={dialog}
        className="passport-dialog"
        aria-labelledby="passport-title"
        onClose={() => {
          opener.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) closePassport();
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-header">
            <Wordmark />
            <button autoFocus className="close-button" onClick={closePassport} aria-label={t.close}>
              ×
            </button>
          </div>
          <p className="eyebrow">{t.passportSample}</p>
          <h2 id="passport-title">RE:FORM Tote / 001</h2>
          <p className="sample-badge">{t.sample}</p>
          <Tabs
            labels={t.passportTabs}
            value={passportTab}
            onChange={setPassportTab}
            label={t.passportSample}
          />
          {passportTab === 0 ? (
            <>
              <dl className="passport-fields">
                {t.fields.map((f, i) => (
                  <div key={f}>
                    <dt>{f}</dt>
                    <dd>{i === 0 ? 'RE:FORM Tote / 001' : i === 3 ? t.proposed : t.pending}</dd>
                  </div>
                ))}
              </dl>
              <p>{t.materialNote}</p>
            </>
          ) : (
            <p className="passport-tab-text">{passportTab === 1 ? t.makingNote : t.careNote}</p>
          )}
          <div className="qr-area">
            {qr && qr !== 'error' ? (
              <img src={qr} alt={t.qr} width="110" height="110" />
            ) : (
              <p>{qr === 'error' ? t.qrError : '…'}</p>
            )}
            <div>
              <strong>{t.qr}</strong>
              {['localhost', '127.0.0.1'].includes(location.hostname) && (
                <p className="fine-print">{t.qrLocal}</p>
              )}
            </div>
          </div>
          <p className="fine-print disclaimer">{t.passportDisclaimer}</p>
        </div>
      </dialog>
    </>
  );
}
