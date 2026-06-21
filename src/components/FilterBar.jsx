import { STATUSES } from '../lib/constants'
import styles from './FilterBar.module.css'

export default function FilterBar({ query, onQuery, statusFilter, onStatusFilter }) {
  const chips = [{ value: 'all', label: 'All' }, ...STATUSES]

  return (
    <div className={styles.bar}>
      <div className={styles.search}>
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Search name, domain, host…"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          aria-label="Search projects"
        />
        {query && (
          <button className={styles.clear} onClick={() => onQuery('')} aria-label="Clear search">
            ×
          </button>
        )}
      </div>

      <div className={styles.chips}>
        {chips.map((c) => (
          <button
            key={c.value}
            className={`${styles.chip} ${statusFilter === c.value ? styles.chipOn : ''}`}
            onClick={() => onStatusFilter(c.value)}
          >
            {c.color && (
              <span className={styles.dot} style={{ background: c.color }} aria-hidden="true" />
            )}
            {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}
