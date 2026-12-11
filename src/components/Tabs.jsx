export default function Tabs({ labels, value, onChange, label }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {labels.map((x, i) => (
        <button
          key={x}
          type="button"
          aria-pressed={value === i}
          className={value === i ? 'active' : ''}
          onClick={() => onChange(i)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
