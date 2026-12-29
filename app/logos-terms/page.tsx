import type { ReactNode } from 'react'
import NavPill from '@/components/NavPill'
import Footer from '@/components/Footer'
import { TERMS } from '@/lib/terms'

export const metadata = {
  title: 'Logos Terms and Conditions',
  description: 'The terms for using Logos, from Chakra School LLC DBA Logos Insights.',
  openGraph: {
    title: 'Logos Terms and Conditions',
    description: 'The terms for using Logos, from Chakra School LLC DBA Logos Insights.',
    url: 'https://welcometologos.com/logos-terms',
  },
}

const link = { color: 'var(--blue-electric)', textDecoration: 'underline' }

/** Web addresses and the support email in the policy become links; every word stays as written. */
function linked(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s|,]+[^\s|,.]|[\w.+-]+@[\w-]+\.[\w.]+[a-z])/g).map((part, i) => {
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} style={link}>{part}</a>
    if (/^[\w.+-]+@[\w-]+\./.test(part)) return <a key={i} href={`mailto:${part}`} style={link}>{part}</a>
    return part
  })
}

const body = { color: 'var(--text-body)', lineHeight: 1.7 } as const
const h2 = {
  fontFamily: "'Clash Display', sans-serif",
  fontWeight: 600,
  fontSize: '1.25rem',
  color: 'var(--blue-deep)',
  letterSpacing: '-0.01em',
  borderTop: '1px solid var(--border-hairline)',
  paddingTop: '2rem',
  marginTop: '1rem',
} as const
const h3 = { fontWeight: 600, fontSize: '1rem', color: 'var(--blue-deep)', marginTop: '0.5rem' } as const

/** A clause such as "1.1 Who provides the Services." shows its number and title in bold. */
const CLAUSE = /^(\d+\.\d+(?:\.\d+)? [^.]{2,80}\.)\s([\s\S]*)$/

export default function TermsPage() {
  const nodes: ReactNode[] = []
  let list: ReactNode[] = []
  const flush = () => {
    if (list.length) nodes.push(<ul key={`ul${nodes.length}`} className="body-md" style={{ ...body, paddingLeft: '1.5rem', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>{list}</ul>)
    list = []
  }
  TERMS.forEach(([kind, text], i) => {
    if (kind !== 'li') flush()
    if (kind === 'title') nodes.push(<h1 key={i} className="display-lg">{text}</h1>)
    else if (kind === 'subtitle' || kind === 'updated') nodes.push(<p key={i} className="body-md" style={{ color: 'var(--text-muted)' }}>{text}</p>)
    else if (kind === 'h2') nodes.push(<h2 key={i} style={h2}>{text}</h2>)
    else if (kind === 'h3') nodes.push(<h3 key={i} style={h3}>{text}</h3>)
    else if (kind === 'li') list.push(<li key={i}>{linked(text)}</li>)
    else {
      const m = CLAUSE.exec(text)
      nodes.push(m
        ? <p key={i} className="body-md" style={body}><strong style={{ color: 'var(--blue-deep)' }}>{m[1]}</strong> {linked(m[2])}</p>
        : <p key={i} className="body-md" style={body}>{linked(text)}</p>)
    }
  })
  flush()

  return (
    <>
      <NavPill />
      <main
        style={{
          paddingTop: 'calc(4rem + 80px)',
          paddingBottom: 'var(--space-3xl)',
          background: 'var(--bg-ground)',
        }}
      >
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowWrap: 'anywhere' }}>{nodes}</div>
        </div>
      </main>
      <Footer />
    </>
  )
}
