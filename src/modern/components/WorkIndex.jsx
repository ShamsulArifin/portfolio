import { useEffect, useMemo, useState } from 'react'
import { categories, projects } from '../data/projects.js'

function WorkRow({ project, number, open, onToggle }) {
  const panelId = `work-panel-${project.id}`

  return (
    <div className={`work-row${open ? ' is-open' : ''}`} id={`work-row-${project.id}`}>
      <button
        className="work-row__trigger"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="work-row__num">{String(number).padStart(2, '0')}</span>
        <span className="work-row__title">{project.title}</span>
        <span className="work-row__cat">{project.category}</span>
        <span className="work-row__sign" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      <div className="work-row__panel" id={panelId} hidden={!open}>
        <div className="work-row__media">
          <img
            src={project.image}
            alt={project.alt}
            width={project.w}
            height={project.h}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="work-row__detail">
          <p className="work-row__summary">{project.summary}</p>
          <div className="work-row__tags">
            <span>{project.category.toUpperCase()}</span>
            <span>UNREAL ENGINE</span>
          </div>
          <a
            className="external-link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function WorkIndex() {
  const [active, setActive] = useState('all')
  const [openId, setOpenId] = useState(null)

  const counts = useMemo(() => {
    const result = { all: projects.length }
    projects.forEach((p) => { result[p.category] = (result[p.category] || 0) + 1 })
    return result
  }, [])

  const visible = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash
      if (!hash.startsWith('#work-row-')) return
      const id = hash.slice('#work-row-'.length)
      if (!projects.some((p) => p.id === id)) return
      setActive('all')
      setOpenId(id)
      window.setTimeout(() => {
        document.getElementById(`work-row-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="section__num">01</span>
          <h2 id="work-title">SELECTED WORK</h2>
          <span className="section__meta">{String(projects.length).padStart(2, '0')} ENTRIES</span>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category" data-reveal>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter${active === cat.id ? ' is-active' : ''}`}
              aria-pressed={active === cat.id}
              onClick={() => { setActive(cat.id); setOpenId(null) }}
            >
              {cat.label} <span>{String(counts[cat.id] || 0).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div className="ledger">
          <div className="ledger__head" aria-hidden="true">
            <span>NO.</span>
            <span>PROJECT</span>
            <span>TYPE</span>
            <span />
          </div>
          {visible.map((p) => (
            <WorkRow
              key={p.id}
              project={p}
              number={projects.indexOf(p) + 1}
              open={openId === p.id}
              onToggle={() => setOpenId((current) => (current === p.id ? null : p.id))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
