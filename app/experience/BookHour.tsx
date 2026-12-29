'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './book.module.css'

// The open hours, and the bookings, are kept in HQ (Logos, Calendar, Scheduling). Until the page is put on the website there,
// or whenever a calendar it depends on cannot be read, it answers "not live" and the visitor sees the email way instead.
const HQ = process.env.NEXT_PUBLIC_HQ_BOOKING ?? 'https://hq-eta.vercel.app/api/book'

type Call = { name: string; email: string; startsAt: string; endsAt: string; joinUrl: string | null }
type Facts = { video?: 'zoom' | 'google_meet'; about?: string; hosts?: string[] }
type Page = Facts & { minutes: number; questions: string[] }
type Answer = Facts & { live?: boolean; minutes?: number; questions?: string[]; hours?: string[]; token?: string; call?: Call; cancelled?: boolean; error?: string }

async function ask(body?: Record<string, unknown>): Promise<Answer> {
  try {
    const res = await fetch(HQ, { ...(body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(body ? 30000 : 12000) })
    return await res.json()
  } catch {
    return { error: 'We could not reach our calendar. Please check your connection and try again.' }
  }
}

const icon = (d: React.ReactNode) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
const CALENDAR = icon(<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>)
const CLOCK = icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>)
const CAMERA = icon(<><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></>)
const GLOBE = icon(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>)
const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('')
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} /></svg>
)

export default function BookHour({ heading, children, assessmentUrl }: { heading: string; children: React.ReactNode; assessmentUrl: string | null }) {
  const [page, setPage] = useState<Page | null>(null)
  const [facts, setFacts] = useState<Facts>({})
  const [state, setState] = useState<'loading' | 'closed' | 'choose' | 'details' | 'booked'>('loading')
  const [hours, setHours] = useState<string[]>([])
  const [zone, setZone] = useState('UTC')
  const [month, setMonth] = useState<string | null>(null)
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
    setPage({ minutes: r.minutes!, questions: r.questions! }); setFacts(r)
    setHours(r.hours); setMonth(null); setDay(null); setStart(null); setState('choose')
  }, [])

  useEffect(() => {
    const go = async () => {
      setZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
      // The link in the invitation: the visitor's own call, to change or cancel.
      const t = /^#call=([\w-]{20,60})$/.exec(window.location.hash)?.[1]
      if (t) {
        const r = await ask({ do: 'see', token: t })
        box.current?.scrollIntoView({ block: 'center' })
        if (r.call) { setToken(t); setCall(r.call); setFacts(r); setState('booked'); return }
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

  // The open hours by the visitor's own days.
  const byDay = useMemo(() => {
    const key = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
    const m = new Map<string, string[]>()
    for (const h of hours) { const k = key.format(new Date(h)); m.set(k, [...(m.get(k) ?? []), h]) }
    return m
  }, [hours, zone])
  const keys = [...byDay.keys()]
  const utc = (k: string) => new Date(`${k}T00:00:00Z`)
  const part = (k: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }).format(utc(k))
  const long = (k: string) => `${part(k, { weekday: 'long' })} ${part(k, { day: 'numeric' })} ${part(k, { month: 'long' })}`
  // It opens on the month of the first open hour, so nobody opens on an empty one.
  const shown = month ?? keys[0]?.slice(0, 7) ?? ''
  const cells = shown ? Array.from({ length: new Date(Date.UTC(+shown.slice(0, 4), +shown.slice(5), 0)).getUTCDate() }, (_, i) => `${shown}-${String(i + 1).padStart(2, '0')}`) : []
  const lead = shown ? (utc(`${shown}-01`).getUTCDay() + 6) % 7 : 0
  const turn = (n: number) => { setMonth(new Date(Date.UTC(+shown.slice(0, 4), +shown.slice(5) - 1 + n, 1)).toISOString().slice(0, 7)); setDay(null); setStart(null) }
  // The first open day of the month shows its times at once, so the calendar never shifts when a day is pressed.
  const on = day && byDay.has(day) ? day : keys.find((k) => k.slice(0, 7) === shown) ?? null
  const zoom = call?.joinUrl ? /zoom\.us/.test(call.joinUrl) : facts.video === 'zoom'
  const kind = zoom ? 'Zoom video call' : facts.video || call?.joinUrl ? 'Google Meet video call' : 'Video call'

  // On a phone the times stand under the month, so a pressed day brings them into view.
  const times = useRef<HTMLDivElement>(null)
  const pickDay = (k: string) => { setDay(k); setStart(null); setSaid(null); requestAnimationFrame(() => times.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })) }
  const stale = async (text: string) => { const r = token ? await ask({ do: 'hours', token }) : await ask(); if (r.hours) setHours(r.hours); setStart(null); setSaid({ text }); step('choose') }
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
    if (r.hours?.length) { setHours(r.hours); setMonth(null); setDay(null); setStart(null); step('choose') } else setSaid({ text: r.error ?? 'There are no other open hours just now.' })
  }
  const move = async () => {
    setBusy(true); setSaid(null)
    const r = await ask({ do: 'move', token, start })
    if (r.call) { setCall(r.call); setSaid({ good: true, text: 'Your call is moved to the new time.' }); step('booked') }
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

  const slot = (h: string) => h === start
    ? <div key={h} className={styles.two}><b>{time(h)}</b><button type="button" className={styles.go} onClick={() => { setSaid(null); step('details') }}>Next</button></div>
    : <button key={h} type="button" className={styles.slot} aria-label={`${date(h)} at ${time(h)}`} onClick={() => setStart(h)}>{time(h)}</button>
  const end = start && page ? new Date(Date.parse(start) + (call ? Date.parse(call.endsAt) - Date.parse(call.startsAt) : page.minutes * 60000)).toISOString()
    : start && call ? new Date(Date.parse(start) + Date.parse(call.endsAt) - Date.parse(call.startsAt)).toISOString() : null

  const side = (
    <div className={styles.facts}>
      {facts.hosts && facts.hosts.length > 0 && <div className={styles.who}>{facts.hosts.map((h) => <i key={h} aria-hidden="true">{initials(h)}</i>)}<span>{facts.hosts.join(' and ')}</span></div>}
      <ul>
        {state === 'details' && start && end && <li className={styles.at}>{CALENDAR}<span>{date(start)}<br />{time(start)} to {time(end)}<br />{city} time</span></li>}
        {state === 'choose' && page && <li>{CLOCK}{page.minutes} minutes</li>}
        <li>{CAMERA}{kind}</li>
      </ul>
      {facts.about && <p>{facts.about}</p>}
    </div>
  )

  return (
    <>
    {state !== 'booked' && title}
    <div ref={box} tabIndex={-1} className={`${styles.box} ${state === 'booked' ? styles.narrow : state === 'choose' ? styles.three : styles.pair}`}>
      {state === 'booked' ? note : note && <div className={styles.wide}>{note}</div>}
      {state === 'choose' && (
        <>
          {side}
          <div className={styles.cal}>
            <h4>{call ? 'Choose a new day and time for your call' : 'Choose a day and time for your call'}</h4>
            <div className={styles.month}>
              <b aria-live="polite">{shown && `${part(`${shown}-01`, { month: 'long' })} ${shown.slice(0, 4)}`}</b>
              <button type="button" className={styles.round} aria-label="Month before" disabled={!keys.some((k) => k.slice(0, 7) < shown)} onClick={() => turn(-1)}><Arrow back /></button>
              <button type="button" className={styles.round} aria-label="Month after" disabled={!keys.some((k) => k.slice(0, 7) > shown)} onClick={() => turn(1)}><Arrow /></button>
            </div>
            <div className={styles.grid}>
              {WEEKDAYS.map((d) => <span key={d}>{d}</span>)}
              {cells.map((k, i) => <button key={k} type="button" style={i ? undefined : { gridColumnStart: lead + 1 }} className={k === on ? styles.on : ''} aria-pressed={k === on} aria-label={long(k)} disabled={!byDay.has(k)} onClick={() => pickDay(k)}>{i + 1}</button>)}
            </div>
            <label className={styles.zone}>{GLOBE}
              <select aria-label="Your time zone" value={zone} onChange={(e) => { setZone(e.target.value); setMonth(null); setDay(null); setStart(null) }}>
                {[...new Set([zone, ...Intl.supportedValuesOf('timeZone')])].map((t) => <option key={t} value={t}>{t.split('/').pop()!.replace(/_/g, ' ')} time</option>)}
              </select>
            </label>
            {call && <button type="button" className={`${styles.soft} ${styles.keep}`} onClick={() => step('booked')}>Keep My Time</button>}
          </div>
          {on && <div ref={times} className={styles.times}><h5>{long(on)}</h5>{byDay.get(on)!.map(slot)}</div>}
        </>
      )}

      {state === 'details' && start && end && (
        <>
          {side}
          <div className={styles.form}>
            <button type="button" className={styles.back} onClick={() => step('choose')}><Arrow back />Change time</button>
            <h4>{call ? 'Is this the right new time for your call?' : `Tell us where to send your ${zoom ? 'Zoom' : 'video call'} link`}</h4>
          {call ? <button type="button" className={styles.main} disabled={busy} onClick={() => void move()}>{busy ? 'Moving your call…' : 'Move My Call'}</button> : (
            <form onSubmit={(e) => void book(e)}>
              <label>Your name<input required maxLength={120} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label>Your email<input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <input className={styles.aloud} tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              {page?.questions.map((q) => <label key={q}>{q}<textarea rows={3} maxLength={1000} value={answers[q] ?? ''} onChange={(e) => setAnswers({ ...answers, [q]: e.target.value })} /></label>)}
              <button type="submit" className={styles.main} disabled={busy}>{busy ? 'Reserving your hour…' : 'Reserve My Hour'}</button>
            </form>
          )}
          </div>
        </>
      )}

      {state === 'booked' && call && (
        <div className={styles.done}>
          <span className={styles.tick} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
          <h3>Your Logos Experience call is booked</h3>
          <p>We sent the calendar invitation to <b>{call.email}</b>.</p>
          <div className={styles.sum}>
            <div>{CALENDAR}<span><b>{date(call.startsAt)}</b><br />{time(call.startsAt)} to {time(call.endsAt)} {city} time</span></div>
            <div>{CAMERA}<span><b>{kind}</b>{call.joinUrl && <><br /><a href={call.joinUrl} target="_blank" rel="noreferrer">Open your {zoom ? 'Zoom' : 'Google Meet'} link</a></>}</span></div>
          </div>
          <div className={styles.next}>
            <div><p className={styles.strong}>Take your free Logos assessment before the call</p><p>It takes about 45 minutes. We study your results to prepare for your hour.{assessmentUrl ? '' : ' We will email you a link to the free assessment.'}</p></div>
            {assessmentUrl && <a className={styles.main} href={assessmentUrl}>Take the Assessment</a>}
          </div>
          {sure
            ? <div className={styles.row}><button type="button" className={styles.soft} onClick={() => setSure(false)}>Keep My Call</button><button type="button" className={styles.stop} disabled={busy} onClick={() => void cancel()}>{busy ? 'Cancelling…' : 'Cancel My Call'}</button></div>
            : <div className={styles.row}><button type="button" className={styles.soft} disabled={busy} onClick={() => void change()}>{busy ? 'Finding hours…' : 'Change Time'}</button><button type="button" className={styles.soft} onClick={() => setSure(true)}>Cancel Call</button></div>}
        </div>
      )}
    </div>
    </>
  )
}
