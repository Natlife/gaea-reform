export default function MotionTitle({ as: Tag = 'h2', children }) {
  const lines = Array.isArray(children) ? children : children.split('\n');
  return (
    <Tag className="kinetic-heading" aria-label={lines.join(' ')}>
      {lines.map((line, index) => (
        <span className="kinetic-line" key={line} aria-hidden="true">
          <span style={{ '--line-delay': `${index * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
