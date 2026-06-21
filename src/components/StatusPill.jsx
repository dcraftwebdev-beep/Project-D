import { statusMeta } from '../lib/constants'
import styles from './StatusPill.module.css'

export default function StatusPill({ status }) {
  const meta = statusMeta(status)
  return (
    <span className={styles.pill}>
      <span className={styles.dot} style={{ background: meta.color }} aria-hidden="true" />
      {meta.label}
    </span>
  )
}
