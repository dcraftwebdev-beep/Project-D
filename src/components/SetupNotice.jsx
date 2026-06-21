import styles from './SetupNotice.module.css'

export default function SetupNotice() {
  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <span className={styles.eyebrow}>Almost there</span>
        <h1 className={styles.title}>Connect Supabase</h1>
        <p className={styles.text}>
          The dashboard needs your Supabase keys before it can store anything. Create a
          <code> .env </code> file in the project root with:
        </p>
        <pre className={styles.code}>
{`VITE_SUPABASE_URL=https://your-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key`}
        </pre>
        <ol className={styles.steps}>
          <li>Run <code>supabase-setup.sql</code> in the Supabase SQL editor.</li>
          <li>Copy the URL + anon key from Project Settings → API.</li>
          <li>Paste them into <code>.env</code>, then restart the dev server.</li>
        </ol>
      </div>
    </div>
  )
}
