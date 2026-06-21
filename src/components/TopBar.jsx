import styles from './TopBar.module.css'

export default function TopBar({ count, onNew }) {
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="var(--ink)" />
              <path
                d="M16 6c2.5 3 1 5.5-.5 7.5C13.5 16 12 18 13 21c-3-1.5-4-5-2-8 .6 2 1.6 2.5 2.4 2.7C12 12 14 8.5 16 6Z"
                fill="var(--pine-bright)"
              />
              <path
                d="M18 13c1.8 1.6 2.2 3.8 1 5.8-.8 1.4-.6 2.7.2 4-2.4-.8-3.6-3.4-2.5-6 .4 1.2 1 1.4 1.5 1.4-.8-1.6 0-3.6-.2-5.2Z"
                fill="var(--amber)"
              />
            </svg>
          </span>
          <div className={styles.titles}>
            <span className={styles.org}>Project D</span>
            <span className={styles.sub}>
              Project register{count ? ` · ${count}` : ''}
            </span>
          </div>
        </div>

        <button className={styles.newBtn} onClick={onNew}>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          New project
        </button>
      </div>
    </header>
  )
}
