import { useEffect, useState } from 'react';
import { fanpage } from '../content.js';
import { createProjectBrief } from '../lib/projectBrief.js';
import { useDialog } from '../lib/useDialog.js';
import { Wordmark } from './Brand.jsx';

export default function BriefDialog({ open, onClose, t, initialProject, notify }) {
  const dialog = useDialog(open);
  const [project, setProject] = useState(initialProject),
    [quantity, setQuantity] = useState(''),
    [timing, setTiming] = useState(''),
    [material, setMaterial] = useState(''),
    [error, setError] = useState('');
  useEffect(() => {
    if (open) {
      setProject(initialProject);
      setError('');
    }
  }, [open, initialProject]);
  async function submit(e) {
    e.preventDefault();
    let text;
    try {
      text = createProjectBrief({ project, quantity, timing, material }, t);
    } catch {
      setError(t.briefError);
      return;
    }
    setError('');
    if (e.nativeEvent.submitter?.value === 'copy') {
      try {
        await navigator.clipboard.writeText(text);
        notify(t.copied);
      } catch {
        notify(t.briefDownload);
      }
    } else {
      const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'gaea-project-brief.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="brief-dialog"
      aria-labelledby="brief-title"
      onClose={() => {
        if (!dialog.current?.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <Wordmark />
          <button autoFocus onClick={onClose} className="close-button" aria-label={t.close}>
            ×
          </button>
        </div>
        <p className="eyebrow">{project === 2 ? 'GAEA / WORKSHOPS' : 'GAEA COLLECTIVE'}</p>
        <h2 id="brief-title">{t.briefTitle}</h2>
        <p>{t.briefIntro}</p>
        <form onSubmit={submit}>
          <label htmlFor="brief-project">{t.briefProject}</label>
          <select
            id="brief-project"
            value={project}
            onChange={(e) => setProject(Number(e.target.value))}
          >
            {t.briefOptions.map((label, i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
          <label htmlFor="brief-quantity">{t.briefQuantity}</label>
          <input
            id="brief-quantity"
            type="number"
            min="1"
            max="100000"
            step="1"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <label htmlFor="brief-timing">{t.briefTiming}</label>
          <input
            id="brief-timing"
            maxLength="120"
            placeholder={t.briefTimingHint}
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
          />
          <label htmlFor="brief-material">{t.briefMaterial}</label>
          <textarea
            id="brief-material"
            rows="3"
            maxLength="1500"
            placeholder={t.briefMaterialHint}
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="button-row">
            <button className="button button-dark" type="submit" value="download">
              {t.briefDownload}
            </button>
            <button className="button button-outline" type="submit" value="copy">
              {t.briefCopy}
            </button>
          </div>
        </form>
        <p className="fine-print">{t.briefHint}</p>
        <a className="text-link" href={fanpage} target="_blank" rel="noreferrer">
          {t.briefContact}
        </a>
      </div>
    </dialog>
  );
}
