import styles from './EmptyState.module.css'

export default function EmptyState({ hasProjects, onNew, onClear }) {
  if (hasProjects) {
    return (
      <div className={styles.wrap}>
        <p className={styles.title}>No matches</p>
        <p className={styles.sub}>Nothing here fits that search or filter.</p>
        <button className={styles.btn} onClick={onClear}>
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.mark} aria-hidden="true">
        <svg viewBox="0 0 48 48" width="44" height="44">
          <rect x="6" y="10" width="36" height="28" rx="4" stroke="var(--muted)" strokeWidth="1.6" fill="none" />
          <path d="M6 18h36" stroke="var(--muted)" strokeWidth="1.6" />
          <circle cx="10.5" cy="14" r="1.1" fill="var(--muted)" />
          <circle cx="14" cy="14" r="1.1" fill="var(--muted)" />
          <path d="M24 26v8M20 30h8" stroke="var(--pine-bright)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <p className={styles.title}>No projects yet</p>
      <p className={styles.sub}>
        Start the register — add a project and capture its domain, hosting, DNS and dates in one place.
      </p>
      <button className={styles.btn} onClick={onNew}>
        Add your first project
      </button>
    </div>
  )
}
