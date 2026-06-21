import StatusPill from './StatusPill'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, onOpen }) {
  const extras = project.custom_fields?.length || 0

  return (
    <button className={styles.card} onClick={onOpen}>
      <div className={styles.head}>
        <h2 className={styles.name}>{project.name}</h2>
        <StatusPill status={project.status} />
      </div>

      {project.domain ? (
        <p className={styles.domain}>{project.domain}</p>
      ) : (
        <p className={styles.domainEmpty}>No domain set</p>
      )}

      <dl className={styles.meta}>
        <Row label="Host" value={project.hosting_provider} />
        <Row label="DNS" value={project.dns_managed_at} />
        <Row label="Registrar" value={project.domain_provider} />
      </dl>

      <div className={styles.foot}>
        <span className={styles.date}>{formatRange(project.start_date, project.complete_date)}</span>
        {extras > 0 && (
          <span className={styles.extras}>
            +{extras} field{extras > 1 ? 's' : ''}
          </span>
        )}
      </div>
    </button>
  )
}

function Row({ label, value }) {
  return (
    <div className={styles.row}>
      <dt className={styles.key}>{label}</dt>
      <dd className={value ? styles.val : styles.valEmpty}>{value || '—'}</dd>
    </div>
  )
}

function formatRange(start, end) {
  if (!start && !end) return 'No dates'
  const fmt = (d) =>
    new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
  if (start && end) return `${fmt(start)} → ${fmt(end)}`
  if (start) return `From ${fmt(start)}`
  return `Due ${fmt(end)}`
}
