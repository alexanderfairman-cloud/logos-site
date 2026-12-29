'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './book.module.css'

// The open hours, and the bookings, are kept in HQ (Logos, Calendar, Booking). Until the page is put on the website there,
// or whenever a calendar it depends on cannot be read, it answers "not live" and the visitor sees the email way instead.
const HQ = process.env.NEXT_PUBLIC_HQ_BOOKING ?? 'https://hq-eta.vercel.app/api/book'

type Call = { name: string; email: string; startsAt: string; endsAt: string; joinUrl: string | null }
type Page = { minutes: number; questions: string[] }
type Answer = { live?: boolean; minutes?: number; questions?: string[]; hours?: string[]; token?: string; call?: Call; cancelled?: boolean; error?: string }

const DAY = 86400000
async function ask(body?: Record<string, unknown>): Promise<Answer> {
  try {
    const res = await fetch(HQ, { ...(body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(body ? 30000 : 12000) })
    return await res.json()
  } catch {
    return { error: 'We could not reach our calendar. Please check your connection and try again.' }
  }
}

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} /></svg>
)

export default function BookHour({ heading, children, assessmentUrl }: { heading: string; children: React.ReactNode; assessmentUrl: string | null }) {
  const [page, setPage] = useState<Page | null>(null)
  const [state, setState] = useState<'loading' | 'closed' | 'choose' | 'details' | 'booked'>('loading')
  const [hours, setHours] = useState<string[]>([])
  const [zone, setZone] = useState('UTC')
  const [week, setWeek] = useState(0)
  const [day, setDay] = useState<string | null>(null)
  const [start, setStart] = useState<string | null>(null)
  const [call, setCall] = useState<Call | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', email: '', website: '' })
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [sure, setSure] = useState(false)
  const [said, setSaid] = useState<{ good?: boolean; text: string } | null>(null)
  const box = useRef<HTMLDivElement>(null)

  const open = useCallback(async () => {
    const r = await ask()
    if (!r.live || !r.hours?.length) { setState('closed'); return }
    setPage({ minutes: r.minutes!, questions: r.questions! })
    setHours(r.hours); setWeek(0); setDay(null); setState('choose')
  }, [])

  useEffect(() => {
    const go = async () => {
      setZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
      // The link in the invitation: the visitor's own call, to change or cancel.
      const t = /^#call=([\w-]{20,60})$/.exec(window.location.hash)?.[1]
      if (t) {
        const r = await ask({ do: 'see', token: t })
        box.current?.scrollIntoView({ block: 'center' })
        if (r.call) { setToken(t); setCall(r.call); setState('booked'); return }
        setSaid({ text: r.error ?? '' })
      }
      await open()
    }
    void go()
  }, [open])

  // Each step starts where the last one was, so a keyboard or a screen reader is not left behind.
  const step = (s: typeof state) => { setState(s); setSure(false); requestAnimationFrame(() => { const b = box.current; if (!b) return; b.focus({ preventScroll: true }); if (b.getBoundingClientRect().top < 0) b.scrollIntoView({ block: 'start', behavior: 'smooth' }) }) }

  const fmt = useCallback((iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: zone, ...o }).format(new Date(iso)), [zone])
  const time = (iso: string) => fmt(iso, { hour: 'numeric', minute: '2-digit' })
  const date = (iso: string) => `${fmt(iso, { weekday: 'long' })} ${fmt(iso, { day: 'numeric' })} ${fmt(iso, { month: 'long' })}`
  const city = zone.split('/').pop()!.replace(/_/g, ' ')
  const when = (from: string, to: string) => `${time(from)} to ${time(to)} in ${city}`

  // The open hours by the visitor's own days, seven days at a time.
  const byDay = useMemo(() => {
    const key = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
    const m = new Map<string, string[]>()
    for (const h of hours) { const k = key.format(new Date(h)); m.set(k, [...(m.get(k) ?? []), h]) }
    return m
  }, [hours, zone])
  const keys = [...byDay.keys()]
  const utc = (k: string) => Date.parse(`${k}T00:00:00Z`)
  // The first week starts on the first day with an open hour, so nobody opens on empty columns.
  const first = keys.length ? utc(keys[0]) : 0
  const weekOf = (k: string) => Math.floor((utc(k) - first) / (7 * DAY))
  const weeks = keys.length ? weekOf(keys[keys.length - 1]) + 1 : 0
  const at = Math.min(week, Math.max(0, weeks - 1))
  const weekend = keys.some((k) => [0, 6].includes(new Date(utc(k)).getUTCDay()))
  const days = Array.from({ length: 7 }, (_, i) => new Date(first + (at * 7 + i) * DAY)).filter((d) => weekend || ![0, 6].includes(d.getUTCDay())).map((d) => d.toISOString().slice(0, 10))
  const part = (k: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }).format(new Date(utc(k)))
  const [a, z] = [days[0], days[days.length - 1]]
  const span = a && `${part(a, { day: 'numeric' })}${a.slice(0, 7) === z.slice(0, 7) ? '' : ` ${part(a, { month: 'long' })}`} to ${part(z, { day: 'numeric' })} ${part(z, { month: 'long' })}`
  const free = days.filter((k) => byDay.has(k))
  const shown = day && days.includes(day) ? day : free[0]
  const next = keys.find((k) => k > z)
  const turn = (n: number) => { setWeek(at + n); setDay(null) }

  const pick = (h: string) => { setStart(h); setSaid(null); step('details') }
  const stale = async (text: string) => { const r = token ? await ask({ do: 'hours', token }) : await ask(); if (r.hours) setHours(r.hours); setSaid({ text }); step('choose') }
  const book = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true); setSaid(null)
    const r = await ask({ do: 'book', start, zone, answers, ...form })
    if (r.call) { setCall(r.call); setToken(r.token!); step('booked') }
    else if (/just booked/.test(r.error ?? '')) await stale(r.error!)
    else setSaid({ text: r.error ?? 'Please try again.' })
    setBusy(false)
  }
  const change = async () => {
    setBusy(true); setSaid(null)
    const r = await ask({ do: 'hours', token })
    setBusy(false)
    if (r.hours?.length) { setHours(r.hours); setWeek(0); setDay(null); step('choose') } else setSaid({ text: r.error ?? 'There are no other open hours just now.' })
  }
  const move = async () => {
    setBusy(true); setSaid(null)
    const r = await ask({ do: 'move', token, start })
    if (r.call) { setCall(r.call); setSaid({ good: true, text: 'Your call is moved and a new invitation is on its way.' }); step('booked') }
    else if (/just booked/.test(r.error ?? '')) await stale(r.error!)
    else setSaid({ text: r.error ?? 'Please try again.' })
    setBusy(false)
  }
  const cancel = async () => {
    setBusy(true); setSaid(null)
    const r = await ask({ do: 'cancel', token })
    setBusy(false)
    if (!r.cancelled) { setSaid({ text: r.error ?? 'Please try again.' }); return }
    setCall(null); setToken(null); setState('loading')
    if (window.location.hash.startsWith('#call=')) window.history.replaceState(null, '', window.location.pathname)
    await open()
    setSaid({ good: true, text: 'Your call is cancelled. You can choose another hour here whenever you like.' })
  }

  const note = said && <p className={`${styles.said} ${said.good ? styles.good : ''}`} role="status">{said.text}</p>
  const title = <h3 className="display-md">{heading}</h3>
  if (state === 'closed') return <>{title}{note}{children}</>
  if (state === 'loading') return <>{title}<div ref={box} className={`${styles.box} ${styles.ghost}`} aria-busy="true" aria-label="Loading the open hours"><noscript>{children}</noscript></div></>

  const slot = (h: string) => <button key={h} type="button" className={styles.slot} aria-label={`${date(h)} at ${time(h)}`} onClick={() => pick(h)}>{time(h)}</button>
  const end = start && page ? new Date(Date.parse(start) + (call ? Date.parse(call.endsAt) - Date.parse(call.startsAt) : page.minutes * 60000)).toISOString()
    : start && call ? new Date(Date.parse(start) + Date.parse(call.endsAt) - Date.parse(call.startsAt)).toISOString() : null

  return (
    <>
    {state !== 'booked' && title}
    <div ref={box} tabIndex={-1} className={`${styles.box} ${state === 'choose' ? '' : styles.narrow}`}>
      {note}
      {state === 'choose' && (
        <>
          <div className={styles.bar}>
            <div className={styles.nav}>
              <button type="button" className={styles.round} aria-label="Week before" disabled={at === 0} onClick={() => turn(-1)}><Arrow back /></button>
              <span className={styles.week} aria-live="polite">{span}</span>
              <button type="button" className={styles.round} aria-label="Week after" disabled={at >= weeks - 1} onClick={() => turn(1)}><Arrow /></button>
            </div>
            <label className={styles.zone}>
              <span className={styles.aloud}>Your time zone</span>
              <select value={zone} onChange={(e) => { setZone(e.target.value); setDay(null) }}>
                {[...new Set([zone, ...Intl.supportedValuesOf('timeZone')])].map((t) => <option key={t} value={t}>{t.split('/').pop()!.replace(/_/g, ' ')} time</option>)}
              </select>
            </label>
          </div>
          {free.length === 0 ? (
            <div className={styles.none}>
              <p className={styles.strong}>We have no open hours this week</p>
              {next && <button type="button" className={styles.soft} onClick={() => { setWeek(weekOf(next)); setDay(null) }}>Go to {part(next, { day: 'numeric' })} {part(next, { month: 'long' })}</button>}
            </div>
          ) : (
            <>
              <div className={styles.strip} role="group" aria-label="Day">
                {days.map((k) => <button key={k} type="button" className={k === shown ? styles.on : ''} aria-pressed={k === shown} disabled={!byDay.has(k)} onClick={() => setDay(k)}>{part(k, { weekday: 'short' })}<b>{Number(k.slice(8))}</b></button>)}
              </div>
              <div className={styles.days} style={{ ['--n' as string]: days.length }}>
                {days.map((k) => (
                  <div key={k} className={`${styles.day} ${k === shown ? styles.shown : ''}`}>
                    <div className={styles.head}>{part(k, { weekday: 'short' })}<b>{Number(k.slice(8))}</b></div>
                    {(byDay.get(k) ?? []).map(slot)}
                  </div>
                ))}
              </div>
            </>
          )}
          {call && <div className={styles.row}><button type="button" className={styles.soft} onClick={() => step('booked')}>Keep My Time</button></div>}
        </>
      )}

      {state === 'details' && start && end && (
        <>
          <div className={styles.chosen}>
            <div><p className={styles.strong}>{date(start)}</p><p>{when(start, end)}</p></div>
            <button type="button" className={styles.soft} onClick={() => step('choose')}>Change Time</button>
          </div>
          {call ? <div className={styles.row}><button type="button" className={styles.main} disabled={busy} onClick={() => void move()}>{busy ? 'Moving your call…' : 'Move My Call'}</button></div> : (
            <form className={styles.form} onSubmit={(e) => void book(e)}>
              <div className={styles.two}>
                <label>Your name<input required maxLength={120} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Your email<input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              </div>
              <input className={styles.aloud} tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              {page?.questions.map((q) => <label key={q}>{q}<textarea rows={3} maxLength={1000} value={answers[q] ?? ''} onChange={(e) => setAnswers({ ...answers, [q]: e.target.value })} /></label>)}
              <button type="submit" className={styles.main} disabled={busy}>{busy ? 'Reserving your hour…' : 'Reserve My Hour'}</button>
            </form>
          )}
        </>
      )}

      {state === 'booked' && call && (
        <div className={styles.done}>
          <span className={styles.tick} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
          <h3>Your hour for the Logos Experience is booked</h3>
          <p className={styles.when}>{date(call.startsAt)}<br />{when(call.startsAt, call.endsAt)}</p>
          <p>We sent the invitation and the video call link to <b>{call.email}</b></p>
          <div className={styles.next}>
            <div><p className={styles.strong}>Take your free Logos assessment before the call</p><p>It takes about 45 minutes. We study your results to prepare for your hour.{assessmentUrl ? '' : ' We will email you a link to the free assessment.'}</p></div>
            {assessmentUrl && <a className={styles.main} href={assessmentUrl}>Take the Assessment</a>}
          </div>
          {sure
            ? <div className={styles.row}><button type="button" className={styles.soft} onClick={() => setSure(false)}>Keep My Call</button><button type="button" className={styles.stop} disabled={busy} onClick={() => void cancel()}>{busy ? 'Cancelling…' : 'Yes Cancel It'}</button></div>
            : <div className={styles.row}><button type="button" className={styles.soft} disabled={busy} onClick={() => void change()}>{busy ? 'Finding hours…' : 'Change Time'}</button><button type="button" className={styles.soft} onClick={() => setSure(true)}>Cancel Call</button></div>}
        </div>
      )}
    </div>
    </>
  )
}
