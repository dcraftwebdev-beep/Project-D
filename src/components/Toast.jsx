import { useEffect, useState } from 'react'
import styles from './Toast.module.css'

export default function Toast({ message, tone = 'default' }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2600)
    return () => clearTimeout(t1)
  }, [])

  return (
    <div
      className={`${styles.toast} ${tone === 'error' ? styles.error : ''} ${
        leaving ? styles.leaving : ''
      }`}
      role="status"
    >
      <span className={styles.dot} />
      {message}
    </div>
  )
}
