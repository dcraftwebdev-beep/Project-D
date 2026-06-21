import { useEffect, useRef, useState } from 'react'
import { STATUSES } from '../lib/constants'
import styles from './ProjectModal.module.css'

export default function ProjectModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    ...initial,
    custom_fields: (initial.custom_fields || []).map((f) => ({ ...f })),
  }))
  const [saving, setSaving] = useState(false)
  const nameRef = useRef(null)
  const isEdit = Boolean(initial.id)

  useEffect(() => {
    nameRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const setCustom = (i, key, value) =>
    setForm((f) => {
      const next = f.custom_fields.slice()
      next[i] = { ...next[i], [key]: value }
      return { ...f, custom_fields: next }
    })

  const addCustom = () =>
    setForm((f) => ({ ...f, custom_fields: [...f.custom_fields, { label: '', value: '' }] }))

  const removeCustom = (i) =>
    setForm((f) => ({ ...f, custom_fields: f.custom_fields.filter((_, idx) => idx !== i) }))

  const canSave = form.name.trim().length > 0 && !saving

  const handleSave = async () => {
    if (!canSave) return
    setSaving(true)
    const cleaned = {
      ...form,
      custom_fields: form.custom_fields
        .map((f) => ({ label: f.label.trim(), value: (f.value || '').trim() }))
        .filter((f) => f.label || f.value),
    }
    await onSave(cleaned)
    setSaving(false)
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={isEdit ? 'Edit project' : 'New project'}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>{isEdit ? 'Editing' : 'New entry'}</span>
            <h2 className={styles.title}>{isEdit ? 'Edit project' : 'Add a project'}</h2>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className={styles.body}>
          <Field label="Project name" required>
            <input
              ref={nameRef}
              className={styles.input}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. Thiral Builders"
            />
          </Field>

          <Field label="Status">
            <div className={styles.statusRow}>
              {STATUSES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  className={`${styles.statusBtn} ${form.status === s.value ? styles.statusOn : ''}`}
                  onClick={() => set('status', s.value)}
                >
                  <span className={styles.sDot} style={{ background: s.color }} />
                  {s.label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Domain">
            <input
              className={`${styles.input} ${styles.mono}`}
              value={form.domain}
              onChange={(e) => set('domain', e.target.value)}
              placeholder="example.com"
            />
          </Field>

          <div className={styles.twoCol}>
            <Field label="Domain provider">
              <input
                className={`${styles.input} ${styles.mono}`}
                value={form.domain_provider}
                onChange={(e) => set('domain_provider', e.target.value)}
                placeholder="GoDaddy, Namecheap…"
              />
            </Field>
            <Field label="Hosting provider">
              <input
                className={`${styles.input} ${styles.mono}`}
                value={form.hosting_provider}
                onChange={(e) => set('hosting_provider', e.target.value)}
                placeholder="Vercel, Hostinger…"
              />
            </Field>
          </div>

          <div className={styles.twoCol}>
            <Field label="DNS managed at">
              <input
                className={`${styles.input} ${styles.mono}`}
                value={form.dns_managed_at}
                onChange={(e) => set('dns_managed_at', e.target.value)}
                placeholder="Cloudflare, Vercel…"
              />
            </Field>
            <div className={styles.twoCol}>
              <Field label="Start date">
                <input
                  type="date"
                  className={styles.input}
                  value={form.start_date || ''}
                  onChange={(e) => set('start_date', e.target.value)}
                />
              </Field>
              <Field label="Completion">
                <input
                  type="date"
                  className={styles.input}
                  value={form.complete_date || ''}
                  onChange={(e) => set('complete_date', e.target.value)}
                />
              </Field>
            </div>
          </div>

          <Field label="Notes">
            <textarea
              className={styles.textarea}
              value={form.notes || ''}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Credentials location, client contacts, gotchas…"
              rows={3}
            />
          </Field>

          <div className={styles.customSection}>
            <div className={styles.customHead}>
              <span className={styles.label}>Custom fields</span>
              <button type="button" className={styles.addField} onClick={addCustom}>
                + Add field
              </button>
            </div>

            {form.custom_fields.length === 0 ? (
              <p className={styles.customHint}>
                Add anything else worth tracking — repo URL, SSL renewal, client login, CMS…
              </p>
            ) : (
              <div className={styles.customList}>
                {form.custom_fields.map((cf, i) => (
                  <div key={i} className={styles.customRow}>
                    <input
                      className={`${styles.input} ${styles.customLabel}`}
                      value={cf.label}
                      onChange={(e) => setCustom(i, 'label', e.target.value)}
                      placeholder="Field name"
                    />
                    <input
                      className={`${styles.input} ${styles.mono}`}
                      value={cf.value}
                      onChange={(e) => setCustom(i, 'value', e.target.value)}
                      placeholder="Value"
                    />
                    <button
                      type="button"
                      className={styles.removeField}
                      onClick={() => removeCustom(i)}
                      aria-label="Remove field"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <footer className={styles.footer}>
          <button className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.save} onClick={handleSave} disabled={!canSave}>
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add project'}
          </button>
        </footer>
      </div>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        {required && <span className={styles.req}>*</span>}
      </span>
      {children}
    </label>
  )
}
