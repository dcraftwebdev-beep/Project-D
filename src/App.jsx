import { useEffect, useMemo, useState, useCallback } from 'react'
import { supabase, isConfigured } from './lib/supabase'
import { emptyProject } from './lib/constants'
import TopBar from './components/TopBar'
import FilterBar from './components/FilterBar'
import ProjectCard from './components/ProjectCard'
import ProjectModal from './components/ProjectModal'
import ProjectDetail from './components/ProjectDetail'
import EmptyState from './components/EmptyState'
import SetupNotice from './components/SetupNotice'
import Toast from './components/Toast'
import styles from './App.module.css'

export default function App() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [editing, setEditing] = useState(null) // null | emptyProject() | existing project
  const [detailId, setDetailId] = useState(null)
  const [toast, setToast] = useState(null)

  const notify = useCallback((message, tone = 'default') => {
    setToast({ message, tone, id: Date.now() })
  }, [])

  const loadProjects = useCallback(async () => {
    if (!isConfigured) {
      setLoading(false)
      return
    }
    setLoading(true)
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setLoadError(error.message)
    } else {
      setLoadError(null)
      setProjects(data || [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    loadProjects()
  }, [loadProjects])

  const saveProject = useCallback(
    async (form) => {
      const payload = {
        name: form.name.trim(),
        domain: nullable(form.domain),
        status: form.status,
        start_date: nullable(form.start_date),
        complete_date: nullable(form.complete_date),
        domain_provider: nullable(form.domain_provider),
        hosting_provider: nullable(form.hosting_provider),
        dns_managed_at: nullable(form.dns_managed_at),
        notes: nullable(form.notes),
        custom_fields: form.custom_fields || [],
      }

      if (form.id) {
        const { data, error } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', form.id)
          .select()
          .single()
        if (error) return notify(error.message, 'error')
        setProjects((prev) => prev.map((p) => (p.id === data.id ? data : p)))
        notify('Project updated')
      } else {
        const { data, error } = await supabase
          .from('projects')
          .insert(payload)
          .select()
          .single()
        if (error) return notify(error.message, 'error')
        setProjects((prev) => [data, ...prev])
        notify('Project added')
      }
      setEditing(null)
    },
    [notify],
  )

  // Patch a subset of a project (used for inline custom-field + status edits).
  const patchProject = useCallback(
    async (id, partial) => {
      const { data, error } = await supabase
        .from('projects')
        .update(partial)
        .eq('id', id)
        .select()
        .single()
      if (error) return notify(error.message, 'error')
      setProjects((prev) => prev.map((p) => (p.id === id ? data : p)))
      return data
    },
    [notify],
  )

  const deleteProject = useCallback(
    async (id) => {
      const { error } = await supabase.from('projects').delete().eq('id', id)
      if (error) return notify(error.message, 'error')
      setProjects((prev) => prev.filter((p) => p.id !== id))
      setDetailId(null)
      notify('Project removed')
    },
    [notify],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      if (!q) return true
      const hay = [p.name, p.domain, p.hosting_provider, p.domain_provider, p.dns_managed_at]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [projects, query, statusFilter])

  const detailProject = projects.find((p) => p.id === detailId) || null

  if (!isConfigured) {
    return <SetupNotice />
  }

  return (
    <div className={styles.shell}>
      <TopBar count={projects.length} onNew={() => setEditing(emptyProject())} />

      <main className={styles.main}>
        <FilterBar
          query={query}
          onQuery={setQuery}
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
        />

        {loading ? (
          <div className={styles.skeletonGrid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : loadError ? (
          <div className={styles.errorBox}>
            <p className={styles.errorTitle}>Couldn’t load projects</p>
            <p className={styles.errorMsg}>{loadError}</p>
            <button className={styles.retry} onClick={loadProjects}>
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            hasProjects={projects.length > 0}
            onNew={() => setEditing(emptyProject())}
            onClear={() => {
              setQuery('')
              setStatusFilter('all')
            }}
          />
        ) : (
          <div className={styles.grid}>
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={() => setDetailId(p.id)} />
            ))}
          </div>
        )}
      </main>

      {editing && (
        <ProjectModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={saveProject}
        />
      )}

      {detailProject && (
        <ProjectDetail
          project={detailProject}
          onClose={() => setDetailId(null)}
          onEdit={() => setEditing(detailProject)}
          onDelete={deleteProject}
          onPatch={patchProject}
        />
      )}

      {toast && <Toast key={toast.id} message={toast.message} tone={toast.tone} />}
    </div>
  )
}

function nullable(v) {
  if (v === undefined || v === null) return null
  const t = String(v).trim()
  return t === '' ? null : t
  
}
