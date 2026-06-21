# Firebrand · Projects

A clean internal dashboard to track every project's operational details in one place — domain, registrar, hosting, where DNS is managed, start/completion dates — plus per-project custom fields for anything else worth recording (repo URL, SSL renewal, client logins, CMS, etc).

Built with **Vite + React + CSS Modules** and a **Supabase** backend.

## Features

- Add, edit and delete projects
- Standard operational fields: name, domain, status, start/completion dates, domain provider, hosting provider, DNS managed at, notes
- **Per-project custom fields** — add any extra key/value field inline from a project's detail panel, or in the editor
- Search by name / domain / host, filter by status
- Slide-over detail view with a config-ledger layout and inline status switching
- Responsive down to mobile, keyboard accessible, reduced-motion respected

## Setup

### 1. Install

```bash
npm install
```

### 2. Create the database

In your Supabase project: **SQL Editor → New query**, paste the contents of
[`supabase-setup.sql`](./supabase-setup.sql) and run it. This creates the
`projects` table, an auto-`updated_at` trigger, and an open RLS policy.

### 3. Add your keys

Copy `.env.example` to `.env` and fill in your values
(Supabase → **Project Settings → API**):

```
VITE_SUPABASE_URL=https://your-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Run

```bash
npm run dev
```

If `.env` is missing the app shows a setup screen instead of crashing.

## Deploy (Vercel)

Push to GitHub and import the repo into Vercel. Add the two `VITE_…`
environment variables in **Project → Settings → Environment Variables**.
`vercel.json` already handles SPA routing.

## ⚠️ Security note

The included RLS policy grants **full read/write to the public anon key** so the
tool works out of the box on a private/internal deployment. Before exposing it
publicly, swap that policy for Supabase Auth and scope it to authenticated
users — otherwise anyone with the anon key (which ships to the browser) can
read and edit your records. The relevant policy is marked in
`supabase-setup.sql`.

## Project structure

```
src/
  lib/
    supabase.js      Supabase client (+ isConfigured guard)
    constants.js     statuses, standard fields, empty project
  components/
    TopBar           brand + new project button
    FilterBar        search + status chips
    ProjectCard      grid card (config ledger)
    ProjectModal     add / edit form incl. custom fields
    ProjectDetail    slide-over, inline custom fields, status, delete
    StatusPill / EmptyState / SetupNotice / Toast
  App.jsx            state + all Supabase CRUD
  index.css          design tokens + resets
```

## Data model

`custom_fields` is a `jsonb` array of `{ label, value }` objects, so adding a
new field to one project never touches the schema.
