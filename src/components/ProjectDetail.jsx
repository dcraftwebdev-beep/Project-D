import { useEffect, useState } from 'react'
import { STANDARD_FIELDS, STATUSES, statusMeta } from '../lib/constants'
import styles from './ProjectDetail.module.css'

export default function ProjectDetail({ project, onClose, onEdit, onDelete, onPatch }) {
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState({ label: '', value: '' })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const meta = statusMeta(project.status)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const custom = project.custom_fields || []

  const commitAdd = async () => {
    const label = draft.label.trim()
    const value = draft.value.trim()
    if (!label && !value) {
      setAdding(false)
      return
    }
    await onPatch(project.id, { custom_fields: [...custom, { label, value }] })
    setDraft({ label: '', value: '' })
    setAdding(false)
  }

  const removeCustom = async (i) => {
    await onPatch(project.id, { custom_fields: custom.filter((_, idx) => idx !== i) })
  }

  const changeStatus = async (value) => {
    setStatusOpen(false)
    if (value !== project.status) await onPatch(project.id, { status: value })
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <button className={styles.close} onClick={onClose} aria-label="Close panel">
            <svg viewBox="0 0 16 16" width="15" height="15">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          <div className={styles.statusWrap}>
            <button
              className={styles.statusTrigger}
              onClick={() => setStatusOpen((o) => !o)}
            >
              <span className={styles.sDot} style={{ background: meta.color }} />
              {meta.label}
              <svg viewBox="0 0 10 6" width="9" height="6" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" />
              </svg>
            </button>
            {statusOpen && (
              <div className={styles.statusMenu}>
                {STATUSES.map((s) => (
                  <button
                    key={s.value}
                    className={styles.statusOption}
                    onClick={() => changeStatus(s.value)}
                  >
                    <span className={styles.sDot} style={{ background: s.color }} />
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className={styles.scroll}>
          <h1 className={styles.name}>{project.name}</h1>
          {project.domain ? (
            <a
              className={styles.domain}
              href={toUrl(project.domain)}
              target="_blank"
              rel="noreferrer"
            >
              {project.domain} ↗
            </a>
          ) : (
            <p className={styles.domainEmpty}>No domain set</p>
          )}

          {/* config ledger */}
          <section className={styles.ledger}>
            {STANDARD_FIELDS.map((f) => (
              <LedgerRow
                key={f.key}
                label={f.label}
                value={display(project[f.key], f.type)}
                mono={f.mono || f.type === 'date'}
              />
            ))}
          </section>

          {project.notes && (
            <section className={styles.notes}>
              <span className={styles.sectionLabel}>Notes</span>
              <p>{project.notes}</p>
            </section>
          )}

          {/* custom fields */}
          <section className={styles.customSection}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Custom fields</span>
              {!adding && (
                <button className={styles.addBtn} onClick={() => setAdding(true)}>
                  + Add field
                </button>
              )}
            </div>

            <div className={styles.ledger}>
              {custom.map((cf, i) => (
                <div key={i} className={styles.customRow}>
                  <LedgerRow label={cf.label || '—'} value={cf.value || '—'} mono />
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeCustom(i)}
                    aria-label={`Remove ${cf.label}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {adding && (
              <div className={styles.addRow}>
                <input
                  className={styles.addInput}
                  placeholder="Field name (e.g. Repo URL)"
                  value={draft.label}
                  autoFocus
                  onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))}
                />
                <input
                  className={`${styles.addInput} ${styles.addMono}`}
                  placeholder="Value"
                  value={draft.value}
                  onChange={(e) => setDraft((d) => ({ ...d, value: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && commitAdd()}
                />
                <div className={styles.addActions}>
                  <button className={styles.saveField} onClick={commitAdd}>
                    Save
                  </button>
                  <button
                    className={styles.cancelField}
                    onClick={() => {
                      setAdding(false)
                      setDraft({ label: '', value: '' })
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {custom.length === 0 && !adding && (
              <p className={styles.emptyHint}>Nothing extra tracked yet.</p>
            )}
          </section>

          <p className={styles.timestamp}>
            Added {formatFull(project.created_at)}
            {project.updated_at && project.updated_at !== project.created_at
              ? ` · updated ${formatFull(project.updated_at)}`
              : ''}
          </p>
        </div>

        <footer className={styles.footer}>
          {confirmDelete ? (
            <div className={styles.confirm}>
              <span>Delete this project?</span>
              <div className={styles.confirmBtns}>
                <button className={styles.confirmNo} onClick={() => setConfirmDelete(false)}>
                  Keep
                </button>
                <button className={styles.confirmYes} onClick={() => onDelete(project.id)}>
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <>
              <button className={styles.deleteBtn} onClick={() => setConfirmDelete(true)}>
                Delete
              </button>
              <button className={styles.editBtn} onClick={onEdit}>
                Edit project
              </button>
            </>
          )}
        </footer>
      </aside>
    </div>
  )
}

function LedgerRow({ label, value, mono }) {
  return (
    <div className={styles.row}>
      <span className={styles.key}>{label}</span>
      <span className={`${styles.value} ${mono ? styles.valueMono : ''} ${value === '—' ? styles.valueEmpty : ''}`}>
        {value}
      </span>
    </div>
  )
}

function display(value, type) {
  if (!value) return '—'
  if (type === 'date') {
    return new Date(value).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }
  return value
}

function formatFull(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function toUrl(domain) {
  if (/^https?:\/\//i.test(domain)) return domain
  return `https://${domain}`
}
