'use client'

import { useState, useEffect, useCallback } from 'react'

type InputMode = 'timestamp' | 'date'

interface ParsedResult {
  timestamp: number
  timestampMs: number
  iso8601: string
  utc: string
  local: string
  relative: string
  isValid: boolean
}

function getRelative(ms: number): string {
  const now = Date.now()
  const diff = ms - now
  const abs = Math.abs(diff)
  const past = diff < 0

  if (abs < 60_000) return past ? 'just now' : 'in a moment'
  if (abs < 3_600_000) {
    const m = Math.round(abs / 60_000)
    return past ? `${m} minute${m > 1 ? 's' : ''} ago` : `in ${m} minute${m > 1 ? 's' : ''}`
  }
  if (abs < 86_400_000) {
    const h = Math.round(abs / 3_600_000)
    return past ? `${h} hour${h > 1 ? 's' : ''} ago` : `in ${h} hour${h > 1 ? 's' : ''}`
  }
  if (abs < 30 * 86_400_000) {
    const d = Math.round(abs / 86_400_000)
    return past ? `${d} day${d > 1 ? 's' : ''} ago` : `in ${d} day${d > 1 ? 's' : ''}`
  }
  if (abs < 365 * 86_400_000) {
    const mo = Math.round(abs / (30 * 86_400_000))
    return past ? `${mo} month${mo > 1 ? 's' : ''} ago` : `in ${mo} month${mo > 1 ? 's' : ''}`
  }
  const y = Math.round(abs / (365 * 86_400_000))
  return past ? `${y} year${y > 1 ? 's' : ''} ago` : `in ${y} year${y > 1 ? 's' : ''}`
}

function parseTimestamp(input: string): ParsedResult | null {
  const cleaned = input.trim()
  if (!cleaned) return null

  let ms: number

  // Auto-detect seconds vs milliseconds
  const num = Number(cleaned)
  if (!isNaN(num)) {
    // If > 1e10, it's milliseconds; otherwise seconds
    ms = num > 1e10 ? num : num * 1000
  } else {
    // Try parsing as date string
    const d = new Date(cleaned)
    if (isNaN(d.getTime())) return null
    ms = d.getTime()
  }

  if (isNaN(ms)) return null

  const date = new Date(ms)
  return {
    timestamp: Math.floor(ms / 1000),
    timestampMs: ms,
    iso8601: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short',
    }),
    relative: getRelative(ms),
    isValid: true,
  }
}

function dateToInputValue(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export default function TimestampConverter() {
  const [mode, setMode] = useState<InputMode>('timestamp')
  const [input, setInput] = useState('')
  const [result, setResult] = useState<ParsedResult | null>(null)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now())
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [dateInput, setDateInput] = useState('')

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const handleTimestampInput = useCallback((value: string) => {
    setInput(value)
    if (!value.trim()) {
      setResult(null)
      setError('')
      return
    }
    const parsed = parseTimestamp(value)
    if (parsed) {
      setResult(parsed)
      setError('')
    } else {
      setResult(null)
      setError('Invalid timestamp or date format')
    }
  }, [])

  const handleDateInput = useCallback((value: string) => {
    setDateInput(value)
    if (!value) {
      setResult(null)
      setError('')
      return
    }
    const parsed = parseTimestamp(value)
    if (parsed) {
      setResult(parsed)
      setError('')
    } else {
      setResult(null)
      setError('Invalid date')
    }
  }, [])

  const useNow = () => {
    const ts = Math.floor(Date.now() / 1000).toString()
    setMode('timestamp')
    setInput(ts)
    handleTimestampInput(ts)
  }

  const copyField = (label: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedField(label)
    setTimeout(() => setCopiedField(null), 1500)
  }

  const nowSec = Math.floor(now / 1000)
  const nowMs = now

  const outputFields = result ? [
    { label: 'Unix (seconds)', value: result.timestamp.toString() },
    { label: 'Unix (milliseconds)', value: result.timestampMs.toString() },
    { label: 'ISO 8601', value: result.iso8601 },
    { label: 'UTC', value: result.utc },
    { label: 'Local time', value: result.local },
    { label: 'Relative', value: result.relative },
  ] : []

  return (
    <div className="space-y-5">
      {/* Current time banner */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap gap-4 items-center justify-between">
        <div>
          <p className="text-xs text-[var(--muted)] font-medium mb-1">CURRENT UNIX TIME</p>
          <div className="flex gap-4">
            <div>
              <span className="mono text-xl font-bold text-[var(--accent)]">{nowSec}</span>
              <span className="text-xs text-[var(--muted)] ml-2">seconds</span>
            </div>
            <div>
              <span className="mono text-sm text-[var(--text)]">{nowMs}</span>
              <span className="text-xs text-[var(--muted)] ml-2">ms</span>
            </div>
          </div>
        </div>
        <button
          onClick={useNow}
          className="text-xs px-4 py-2 rounded-lg border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)]/10 transition-colors"
        >
          Use current time
        </button>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1 bg-[var(--card)] rounded-lg p-1 border border-[var(--border)] w-fit">
        {(['timestamp', 'date'] as InputMode[]).map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); setResult(null); setError(''); setInput(''); setDateInput('') }}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              mode === m ? 'bg-[var(--accent)] text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            {m === 'timestamp' ? 'Timestamp → Date' : 'Date → Timestamp'}
          </button>
        ))}
      </div>

      {/* Input */}
      {mode === 'timestamp' ? (
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <div className="px-4 py-2 border-b border-[var(--border)]">
            <p className="text-xs text-[var(--muted)] font-medium">UNIX TIMESTAMP</p>
            <p className="text-xs text-[var(--muted)] mt-0.5">Enter seconds (10 digits) or milliseconds (13 digits)</p>
          </div>
          <input
            type="text"
            value={input}
            onChange={e => handleTimestampInput(e.target.value)}
            placeholder={`e.g. ${nowSec}`}
            className="w-full bg-transparent px-4 py-3 mono text-lg text-[var(--text)] placeholder-[var(--muted)]/50 focus:outline-none"
          />
        </div>
      ) : (
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <div className="px-4 py-2 border-b border-[var(--border)]">
            <p className="text-xs text-[var(--muted)] font-medium">DATE / TIME</p>
            <p className="text-xs text-[var(--muted)] mt-0.5">Pick a date and time to convert to Unix timestamp</p>
          </div>
          <input
            type="datetime-local"
            value={dateInput}
            onChange={e => handleDateInput(e.target.value)}
            className="w-full bg-transparent px-4 py-3 text-[var(--text)] focus:outline-none"
            style={{ colorScheme: 'dark' }}
          />
        </div>
      )}

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      {/* Results */}
      {result && (
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden fade-in">
          <div className="px-4 py-2.5 border-b border-[var(--border)]">
            <p className="text-xs text-[var(--muted)] font-medium">CONVERSION RESULTS</p>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {outputFields.map(({ label, value }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--muted)] mb-0.5">{label}</p>
                  <p className="mono text-sm text-[var(--text)] truncate">{value}</p>
                </div>
                <button
                  onClick={() => copyField(label, value)}
                  className={`text-xs px-2.5 py-1 rounded-md transition-all border shrink-0 ${
                    copiedField === label
                      ? 'bg-[var(--success)]/20 border-[var(--success)] text-[var(--success)]'
                      : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {copiedField === label ? '✓' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!result && !error && (
        <div className="text-center py-8 text-[var(--muted)]">
          <p className="text-sm">Enter a Unix timestamp or pick a date above</p>
        </div>
      )}
    </div>
  )
}
