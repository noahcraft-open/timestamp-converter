import TimestampConverter from './components/TimestampConverter'

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <header style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)' }} className="py-4 px-6">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xl" style={{ background: 'var(--accent)' }}>
            ⏱
          </div>
          <div>
            <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>Timestamp Converter</h2>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>Unix Epoch · ISO 8601 · Seconds · Milliseconds</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text)' }}>
            Unix Timestamp Converter
          </h1>
          <p className="text-base" style={{ color: 'var(--muted)' }}>
            Convert Unix timestamps to dates and back. Supports seconds, milliseconds, ISO 8601, and relative time.
            <br />
            <span className="text-sm">Runs entirely in your browser — no data sent to servers.</span>
          </p>
        </div>

        <TimestampConverter />

        {/* SEO Content */}
        <section className="mt-16 space-y-8 border-t pt-10" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <div>
            <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text)' }}>What Is a Unix Timestamp?</h2>
            <p className="text-sm leading-relaxed mb-3">
              A Unix timestamp (also called Unix time, POSIX time, or epoch time) is the number of seconds that have elapsed since January 1, 1970, 00:00:00 UTC — the Unix epoch. It is the most widely used time representation in programming because it is timezone-independent and easily computed.
            </p>
            <p className="text-sm leading-relaxed">
              As of 2026, the current Unix timestamp is approximately <strong style={{ color: 'var(--text)' }}>1,744,000,000</strong> (ten digits). Millisecond-precision timestamps (used in JavaScript with <code className="mono text-xs px-1 py-0.5 rounded" style={{ background: 'var(--card)', color: 'var(--accent)' }}>Date.now()</code>) are thirteen digits.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3" style={{ color: 'var(--text)' }}>Getting the Current Timestamp in Code</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { lang: 'JavaScript', code: `// Milliseconds (13 digits)\nDate.now()\n// → 1744123456789\n\n// Seconds (10 digits)\nMath.floor(Date.now() / 1000)\n// → 1744123456` },
                { lang: 'Python', code: `import time\n\n# Seconds (float)\ntime.time()\n# → 1744123456.789\n\n# Seconds (int)\nint(time.time())` },
                { lang: 'Go', code: `import "time"\n\n// Seconds\ntime.Now().Unix()\n\n// Milliseconds\ntime.Now().UnixMilli()` },
                { lang: 'SQL (PostgreSQL)', code: `-- Current timestamp\nSELECT EXTRACT(EPOCH FROM NOW())::INT;\n\n-- Convert to timestamp\nSELECT TO_TIMESTAMP(1744123456);` },
              ].map(({ lang, code }) => (
                <div key={lang} className="rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
                  <div className="px-3 py-1.5 text-xs font-medium" style={{ background: 'var(--border)', color: 'var(--muted)' }}>{lang}</div>
                  <pre className="px-3 py-2.5 text-xs overflow-x-auto mono" style={{ color: 'var(--text)', background: 'var(--card)' }}>{code}</pre>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3" style={{ color: 'var(--text)' }}>The Year 2038 Problem</h3>
            <p className="text-sm leading-relaxed mb-3">
              Systems that store Unix timestamps as 32-bit signed integers will overflow on January 19, 2038 at 03:14:07 UTC — the maximum value for a 32-bit signed integer. After this point, the timestamp wraps around to negative values representing a date in 1901.
            </p>
            <p className="text-sm leading-relaxed">
              Modern systems use 64-bit integers, which can represent times for approximately 292 billion years. If you&apos;re working with legacy systems, ensure your timestamp storage uses <code className="mono text-xs px-1 py-0.5 rounded" style={{ background: 'var(--card)', color: 'var(--accent)' }}>BIGINT</code> (not <code className="mono text-xs px-1 py-0.5 rounded" style={{ background: 'var(--card)', color: 'var(--accent)' }}>INT</code>) for timestamp columns.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3" style={{ color: 'var(--text)' }}>Seconds vs Milliseconds</h3>
            <p className="text-sm leading-relaxed mb-2">
              A common source of bugs: mixing up second and millisecond timestamps.
            </p>
            <ul className="text-sm space-y-1.5 leading-relaxed">
              <li><span style={{ color: 'var(--accent)' }} className="font-medium mono">10 digits</span> — Unix seconds (e.g., <code className="mono text-xs" style={{ color: 'var(--text)' }}>1744123456</code>)</li>
              <li><span style={{ color: 'var(--accent)' }} className="font-medium mono">13 digits</span> — Unix milliseconds, used in JavaScript (e.g., <code className="mono text-xs" style={{ color: 'var(--text)' }}>1744123456789</code>)</li>
              <li><span style={{ color: 'var(--accent)' }} className="font-medium mono">16 digits</span> — Microseconds (PostgreSQL, some logging systems)</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              This converter automatically detects whether your input is seconds or milliseconds based on the number of digits.
            </p>
          </div>

          <div className="text-xs text-center pb-4" style={{ color: 'var(--muted)', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            Free Unix Timestamp Converter · All conversions run in your browser
            <br />
            <span className="opacity-50">Built by Noah AI Labs · Part of the free developer tools suite</span>
          </div>
        </section>
      </main>
    </div>
  )
}
