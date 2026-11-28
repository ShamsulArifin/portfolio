import { useEffect, useMemo, useState } from 'react'
import { categories, projects } from '../data/projects.js'
import { caseStudies } from '../data/caseStudies.js'
import { pictureSources, imageSizes } from '../data/images.js'

function WorkRow({ project, number, open, onToggle, copied, onCopy }) {
  const panelId = `work-panel-${project.id}`
  const sources = pictureSources(project.image)
  const study = caseStudies[project.id]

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
          <picture>
            <source type="image/avif" srcSet={sources.avif} sizes={imageSizes} />
            <source type="image/webp" srcSet={sources.webp} sizes={imageSizes} />
            <img
              src={project.image}
              alt={project.alt}
              width={project.w}
              height={project.h}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div className="work-row__detail">
          <p className="work-row__summary">{project.summary}</p>

          {study && (
            <div className="case-study">
              <div className="case-study__meta">
                <span>ROLE / {study.role}</span>
                <span>{study.stack.join(' · ')}</span>
              </div>
              <ul>
                {study.details.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          )}

          <div className="work-row__tags">
            <span>{project.category.toUpperCase()}</span>
            <span>UNREAL ENGINE</span>
          </div>

          <div className="work-row__actions">
            <a className="external-link" href={project.link} target="_blank" rel="noopener noreferrer">
              {project.linkLabel} <span aria-hidden="true">↗</span>
            </a>
            <button className="text-button" type="button" onClick={() => onCopy(project.id)}>
              {copied ? 'LINK COPIED ✓' : 'COPY LINK'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function WorkIndex() {
  const [active, setActive] = useState('all')
  const [openId, setOpenId] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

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
      if (hash.startsWith('#work-row-')) {
        const id = hash.slice('#work-row-'.length)
        if (projects.some((p) => p.id === id)) {
          setActive('all')
          setOpenId(id)
          window.setTimeout(() => {
            document.getElementById(`work-row-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 60)
        }
        return
      }
      const match = hash.match(/^#work\?filter=(.+)$/)
      if (match && categories.some((cat) => cat.id === match[1])) setActive(match[1])
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  function changeFilter(id) {
    setActive(id)
    setOpenId(null)
    const hash = id === 'all' ? '#work' : `#work?filter=${id}`
    window.history.replaceState(null, '', window.location.pathname + window.location.search + hash)
  }

  async function copyLink(id) {
    const url = `${window.location.origin}${window.location.pathname}#work-row-${id}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(null), 1800)
    } catch {
      setCopiedId(null)
    }
  }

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
              onClick={() => changeFilter(cat.id)}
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
              copied={copiedId === p.id}
              onCopy={copyLink}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
