// Project lifecycle statuses, each with a label + dot colour.
export const STATUSES = [
  { value: 'planning', label: 'Planning', color: 'var(--slate)' },
  { value: 'in_progress', label: 'In progress', color: 'var(--amber)' },
  { value: 'live', label: 'Live', color: 'var(--pine-bright)' },
  { value: 'completed', label: 'Completed', color: 'var(--ink-soft)' },
  { value: 'on_hold', label: 'On hold', color: 'var(--danger)' },
]

export function statusMeta(value) {
  return STATUSES.find((s) => s.value === value) || STATUSES[0]
}

// The fixed operational fields every project carries.
// `mono: true` renders the value in the config-ledger monospace style.
export const STANDARD_FIELDS = [
  { key: 'domain', label: 'Domain', mono: true, placeholder: 'example.com' },
  { key: 'start_date', label: 'Start date', type: 'date' },
  { key: 'complete_date', label: 'Completion date', type: 'date' },
  { key: 'domain_provider', label: 'Domain provider', mono: true, placeholder: 'GoDaddy, Namecheap…' },
  { key: 'hosting_provider', label: 'Hosting provider', mono: true, placeholder: 'Vercel, Hostinger…' },
  { key: 'dns_managed_at', label: 'DNS managed at', mono: true, placeholder: 'Cloudflare, Vercel…' },
]

export function emptyProject() {
  return {
    name: '',
    domain: '',
    status: 'planning',
    start_date: '',
    complete_date: '',
    domain_provider: '',
    hosting_provider: '',
    dns_managed_at: '',
    notes: '',
    custom_fields: [],
  }
}
