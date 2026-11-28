import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="section__num">02</span>
          <h2 id="experience-title">EXPERIENCE</h2>
          <span className="section__meta">{String(experience.length).padStart(2, '0')} ROLES</span>
        </div>

        <div className="ledger experience__ledger">
          {experience.map((job) => (
            <div className={`experience-row${job.current ? ' is-current' : ''}`} key={job.role + job.date} data-reveal>
              <span className="experience-row__date">
                {job.current && <span className="status__dot" aria-hidden="true" />}
                {job.date}
              </span>
              <span className="experience-row__role">{job.role}</span>
              <span className="experience-row__org">
                {job.org} <span className="experience-row__place">/ {job.place}</span>
                {job.highlights && (
                  <ul className="experience-row__highlights">
                    {job.highlights.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
