import { useEffect, useRef } from 'react'

// Each sphere rides one of the background rings. It can be dragged along that
// ring only, greets the visitor in empty space, and picks up the color of the
// section it is passing through.
const spheres = [
  { orbit: 0, phase: 0.0, size: 14, tone: 'fg', factor: 1 },
  { orbit: 0, phase: 2.1, size: 9, tone: 'wine', factor: 1.04 },
  { orbit: 0, phase: 4.2, size: 7, tone: 'fg', factor: 0.97 },
  { orbit: 1, phase: 0.6, size: 12, tone: 'wine', factor: 1 },
  { orbit: 1, phase: 2.7, size: 8, tone: 'fg', factor: 1.03 },
  { orbit: 1, phase: 4.8, size: 10, tone: 'wine', factor: 0.98 },
  { orbit: 2, phase: 1.1, size: 9, tone: 'wine', factor: 1 },
  { orbit: 2, phase: 3.9, size: 7, tone: 'fg', factor: 1.06 },
  { orbit: 2, phase: 5.4, size: 6, tone: 'wine', factor: 0.95 },
]

const contentSelector = 'main p, main h1, main h2, main h3, main li, main a, main button, main input, main textarea, main summary, main label, header *, footer *'

function ordinal(n) {
  const suffixes = ['th', 'st', 'nd', 'rd']
  const value = n % 100
  return n + (suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0])
}

function underAt(x, y) {
  return document.elementsFromPoint(x, y).find(
    (node) => !node.closest('.sphere-layer') && !node.closest('.cursor-dot, .cursor-ring')
  )
}

function backgroundAt(node) {
  let element = node
  while (element) {
    const background = getComputedStyle(element).backgroundColor
    if (background && background !== 'transparent' && background !== 'rgba(0, 0, 0, 0)') {
      return background
    }
    element = element.parentElement
  }
  return 'rgb(11, 11, 11)'
}

function luminance(color) {
  const values = color.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [11, 11, 11]
  const [r, g, b] = values.map((value) => {
    const v = value / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export default function InteractiveSpheres({ count }) {
  const nodes = useRef([])
  const state = useRef(spheres.map((s) => ({ ...s, angle: s.phase, x: 0, y: 0, dragging: false })))
  const orbits = useRef([])
  const hovered = useRef(null)

  function updateContext(index, x, y) {
    const el = nodes.current[index]
    if (!el) return
    const under = underAt(x, y)
    el.classList.toggle('over-content', Boolean(under && under.closest(contentSelector)))

    // Pick a palette color that contrasts with the background, and give the
    // footer its own treatment so crossing it reads as a visible color shift.
    const light = luminance(backgroundAt(under || document.body)) > 0.35
    const isFooter = Boolean(under && under.closest('footer'))
    el.style.setProperty(
      '--sphere-color',
      isFooter ? (light ? '#0b0b0b' : '#5b0f18') : (light ? '#5b0f18' : '#f8f1e7')
    )
    el.style.setProperty(
      '--sphere-outline',
      isFooter ? (light ? '#5b0f18' : '#f8f1e7') : (light ? '#f8f1e7' : '#0b0b0b')
    )
  }

  useEffect(() => {
    function measure() {
      const rings = [...document.querySelectorAll('.bg-ring')]
      const speeds = [2 * Math.PI / 90000, 2 * Math.PI / 70000, 2 * Math.PI / 38000]
      const directions = [1, -1, 1]
      orbits.current = rings.map((ring, index) => ({
        cx: ring.offsetLeft + ring.offsetWidth / 2,
        cy: ring.offsetTop + ring.offsetHeight / 2,
        r: ring.offsetWidth / 2,
        speed: speeds[index],
        dir: directions[index],
      }))
    }
    measure()
    window.addEventListener('resize', measure)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let previous = performance.now()
    let lastContext = 0

    function tick(now) {
      const delta = Math.min(now - previous, 50)
      previous = now
      state.current.forEach((s, index) => {
        const orbit = orbits.current[s.orbit]
        const el = nodes.current[index]
        if (!orbit || !el) return
        if (!s.dragging && !reduced) s.angle += orbit.dir * orbit.speed * delta * s.factor
        s.x = orbit.cx + Math.cos(s.angle) * orbit.r
        s.y = orbit.cy + Math.sin(s.angle) * orbit.r
        el.style.transform = `translate3d(${s.x - s.size / 2}px, ${s.y - s.size / 2}px, 0)`
      })

      if (now - lastContext > 110) {
        lastContext = now
        state.current.forEach((s, index) => updateContext(index, s.x, s.y))
      }
      frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
    }
  }, [])

  function onPointerEnter(event, index) {
    hovered.current = index
    updateContext(index, event.clientX, event.clientY)
  }

  function onPointerMove(event, index) {
    const s = state.current[index]
    if (s.dragging) {
      const orbit = orbits.current[s.orbit]
      s.angle = Math.atan2(event.clientY - orbit.cy, event.clientX - orbit.cx)
    }
    updateContext(index, s.x, s.y)
  }

  function onPointerDown(event, index) {
    state.current[index].dragging = true
    event.currentTarget.classList.add('is-dragging')
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* synthetic pointer */ }
  }

  function onPointerUp(event, index) {
    state.current[index].dragging = false
    event.currentTarget.classList.remove('is-dragging')
    try { event.currentTarget.releasePointerCapture(event.pointerId) } catch { /* synthetic pointer */ }
  }

  function onPointerLeave(index) {
    if (state.current[index].dragging) return
    hovered.current = null
    const el = nodes.current[index]
    if (el) el.classList.remove('over-content')
  }

  return (
    <div className="sphere-layer" aria-hidden="true">
      {spheres.map((s, index) => (
        <div
          key={index}
          ref={(el) => { nodes.current[index] = el }}
          className={`orbit-sphere tone-${s.tone}`}
          style={{ width: s.size, height: s.size }}
          onPointerEnter={(event) => onPointerEnter(event, index)}
          onPointerMove={(event) => onPointerMove(event, index)}
          onPointerDown={(event) => onPointerDown(event, index)}
          onPointerUp={(event) => onPointerUp(event, index)}
          onPointerCancel={(event) => onPointerUp(event, index)}
          onPointerLeave={() => onPointerLeave(index)}
        >
          <span className="sphere-tooltip">Hello {ordinal(count)} visitor</span>
        </div>
      ))}
    </div>
  )
}
