import { useEffect, useMemo, useRef, useState } from 'react'

const ignoreSelector = 'header, footer, main p, main h1, main h2, main h3, main li, main a, main button, main input, main textarea, main summary, main label, .sphere-layer, .skip-link'

export default function GraphPings() {
  const [pings, setPings] = useState([])
  const timers = useRef([])

  useEffect(() => {
    function onClick(event) {
      if (event.button !== 0) return
      if (event.target.closest(ignoreSelector)) return

      const ping = { id: Date.now() + Math.random(), x: event.clientX, y: event.clientY }
      setPings((current) => [...current, ping])
      timers.current.push(
        window.setTimeout(() => {
          setPings((current) => current.filter((item) => item.id !== ping.id))
        }, 2600)
      )
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      timers.current.forEach(window.clearTimeout)
    }
  }, [])

  const segments = useMemo(() => pings.slice(1).map((ping, index) => {
    const from = pings[index]
    const dx = ping.x - from.x
    const dy = ping.y - from.y
    const angle = Math.round(Math.atan2(dy, dx) * 180 / Math.PI)
    return {
      id: ping.id,
      x1: from.x, y1: from.y, x2: ping.x, y2: ping.y,
      mx: (from.x + ping.x) / 2,
      my: (from.y + ping.y) / 2,
      dx: Math.round(dx),
      dy: Math.round(dy),
      angle,
    }
  }), [pings])

  return (
    <div className="graph-pings" aria-hidden="true">
      {segments.length > 0 && (
        <svg className="graph-links" width="100%" height="100%">
          {segments.map((segment) => (
            <line
              key={segment.id}
              x1={segment.x1} y1={segment.y1}
              x2={segment.x2} y2={segment.y2}
              stroke="var(--accent)"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.8"
            />
          ))}
        </svg>
      )}
      {segments.map((segment) => (
        <span
          className="graph-vector"
          key={`v-${segment.id}`}
          style={{ left: segment.mx, top: segment.my }}
        >
          {segment.dx}, {segment.dy} · {segment.angle}°
        </span>
      ))}
      {pings.map((ping) => (
        <div className="graph-ping" key={ping.id} style={{ left: ping.x, top: ping.y }}>
          <span className="graph-ping__coord">X {Math.round(ping.x)} · Y {Math.round(ping.y)}</span>
        </div>
      ))}
    </div>
  )
}
