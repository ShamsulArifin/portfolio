export default function VisitorCounter({ count }) {
  return (
    <span className="visitor-counter" aria-label={`Visitor number ${count}`}>
      VISITOR NO. <strong>{String(count).padStart(4, '0')}</strong>
    </span>
  )
}
