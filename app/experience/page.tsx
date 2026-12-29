import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTAButton from '@/components/CTAButton'
import { ExperienceFooter, ExperienceLogo, Placeholder } from './ExperienceParts'
import { EXPERIENCE_PLACEHOLDERS as P } from './placeholders'
import styles from './experience.module.css'

export const metadata: Metadata = {
  title: 'The Logos Experience',
  description:
    'A personal invitation from the founders of Logos: a complimentary personality assessment and a recorded founder-led debrief.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
}

const discoveries = [
  {
    q: 'What is your unique zone of genius?',
    a: 'Discover the specific combination of traits that allows you to create value in ways that come particularly naturally to you.',
    img: '/images/radar_chart.png',
    alt: 'A Logos trait profile drawn as a radar chart',
  },
  {
    q: 'What truly drives you?',
    a: 'Explore the deeper motivations behind your ambitions and what brings you a genuine sense of fulfillment.',
    img: '/images/core_compass.png',
    alt: 'The Logos core compass, the illustration for your core motivations',
  },
  {
    q: 'How has your past shaped your present?',
    a: 'Gain insight into how your formative experiences may continue to influence your decisions, relationships and responses to life.',
    img: '/images/ego_mask.png',
    alt: 'The Logos mask illustration for patterns formed early in life',
  },
  {
    q: 'How do others experience you?',
    a: 'Explore what your personality suggests about the way you communicate, lead and connect with those around you.',
    img: '/70_points_face.png',
    alt: 'A face drawn from more than seventy connected points, one for each trait Logos measures',
    dark: true,
  },
  {
    q: 'Where does your greatest opportunity for growth lie?',
    a: 'Discover which aspects of your personality could be worth developing to support the next chapter of your life.',
    img: '/images/hiker_summit_2d.png',
    alt: 'A climber standing on a mountain summit',
  },
]

const steps = [
  {
    n: '01',
    title: 'Reserve your session',
    body: 'Choose a time for your personal debrief with the founders.',
  },
  {
    n: '02',
    title: 'Discover your Logos',
    body: 'Receive complimentary access to the assessment. Set aside approximately 45 minutes to complete it before our conversation.',
  },
  {
    n: '03',
    title: 'Explore your results',
    body: 'Join us for a recorded conversation where we bring your personality profile to life and explore what it means in the context of your own experiences, ambitions and relationships.',
  },
]

const topics = [
  { title: 'Career & Direction', q: "What's the right next move for me?", icon: 'compass' },
  { title: 'Relationships & Connection', q: 'Why do I keep experiencing the same relationship dynamics?', icon: 'rings' },
  { title: 'Leadership & Business', q: 'How could I become a more effective leader?', icon: 'peak' },
  { title: 'Personal Patterns & Blind Spots', q: "What's behind this recurring pattern in my life?", icon: 'loop' },
  { title: 'Motivation & Fulfillment', q: 'Why does something feel missing despite my success?', icon: 'spark' },
  { title: 'Personal Growth & Potential', q: 'Where is my greatest opportunity for growth?', icon: 'hex' },
] as const

function TopicIcon({ name }: { name: (typeof topics)[number]['icon'] }) {
  const common = { stroke: 'currentColor', strokeWidth: 1.4, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {name === 'compass' && (
        <>
          <circle cx="12" cy="12" r="9" {...common} />
          <path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" {...common} />
        </>
      )}
      {name === 'rings' && (
        <>
          <circle cx="9" cy="12" r="5.5" {...common} />
          <circle cx="15" cy="12" r="5.5" {...common} />
        </>
      )}
      {name === 'peak' && <path d="M3 19 10 7l3.5 6 2-3L21 19z" {...common} />}
      {name === 'loop' && (
        <path d="M12 12c-2-3-6-3-6 0s4 3 6 0 6-3 6 0-4 3-6 0z" {...common} />
      )}
      {name === 'spark' && (
        <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" {...common} />
      )}
      {name === 'hex' && <path d="M12 3 20 7.5v9L12 21 4 16.5v-9z" {...common} />}
    </svg>
  )
}

export default function ExperiencePage() {
  return (
    <>
      <main className={styles.page}>
        {/* SECTION 1: Hero */}
        <section className={styles.hero}>
          <div className="container">
            <ExperienceLogo />
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className="eyebrow">A personal invitation from the founders of Logos</p>
                <h1 className="display-lg">How deeply do you really know yourself?</h1>
                <p className="body-lg">
                  Imagine having a detailed map of your personality that reveals what drives you,
                  where your unique genius lies and how the patterns you&apos;ve developed throughout
                  your life continue to shape your experiences today.
                </p>
                <p className="body-lg">
                  We&apos;d love to invite you to discover your Logos and explore what it reveals
                  about you in a personal conversation with us, the founders.
                </p>
                <div className={styles.ctaBlock}>
                  <CTAButton href="#book" size="lg" id="experience-hero-cta">
                    Accept Your Invitation
                  </CTAButton>
                  <p className="body-sm">
                    Complimentary personality assessment &amp; recorded founder-led debrief.
                  </p>
                </div>
              </div>
              <div className={styles.heroVisual}>
                <Image
                  src="/70_points_face.png"
                  alt="A human profile drawn from more than seventy connected points, one for each trait Logos measures"
                  width={640}
                  height={640}
                  priority
                  sizes="(max-width: 900px) 80vw, 480px"
                />
              </div>
            </div>
            <ul className={styles.credibility} aria-label="About the Logos assessment">
              <li>
                <strong>70+</strong> personality traits measured
              </li>
              <li aria-hidden="true" className={styles.credDivider} />
              <li>
                <strong>40+</strong> scientific studies informing the model
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 2: Introducing Logos */}
        <section className={`${styles.section} ${styles.surface}`}>
          <div className={`container ${styles.split}`}>
            <div className={styles.splitCopy}>
              <p className="eyebrow">The architecture of human personality</p>
              <h2 className="display-md">
                Your personality is an extraordinary combination of interconnected traits,
                motivations and experiences.
              </h2>
              <p className="body-md">
                Logos is an in-depth personality assessment that integrates multiple psychological
                frameworks to explore how these dimensions interact and shape your individual
                experience of life.
              </p>
              <p className="body-md">
                From your earliest patterning to your unique zone of genius, Logos brings these
                insights together to help you better understand yourself and navigate your life
                with greater clarity.
              </p>
            </div>
            <div className={styles.splitVisual}>
              <div className="shell">
                <div className={`core ${styles.productShot}`}>
                  <Image
                    src="/images/radar_chart.png"
                    alt="A Logos trait profile across empathy, resilience, creativity, introversion, analytical thinking, intuition, ambition and openness"
                    width={640}
                    height={640}
                    sizes="(max-width: 900px) 90vw, 420px"
                  />
                </div>
              </div>
              <div className={`shell ${styles.productInset}`}>
                <div className="core">
                  <Image
                    src="/coaches/07-shadow-patterns.jpg"
                    alt="Integration patterns from an anonymized Logos report: The Sage in the Loop, The Cynical Sage and The Obsessive Explorer"
                    width={305}
                    height={426}
                    sizes="200px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: A personal invitation */}
        <section className={styles.section}>
          <div className="container">
            <article className={styles.letter}>
              <div className={styles.letterMedia}>
                {P.foundersVideoUrl ? (
                  <div className={styles.videoFrame}>
                    <iframe
                      src={P.foundersVideoUrl}
                      title="A welcome from the founders of Logos"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : P.foundersPhoto ? (
                  <Image
                    src={P.foundersPhoto}
                    alt="The founders of Logos"
                    width={800}
                    height={600}
                    className={styles.foundersPhoto}
                  />
                ) : (
                  <Placeholder label="Photograph of both founders, or their short welcome video" />
                )}
              </div>
              <div className={styles.letterBody}>
                <p className="eyebrow">A note from the founders</p>
                <h2 className="display-md">We want to bring the experience of self-discovery to life.</h2>
                <p className="body-md">
                  One of our favorite parts of building Logos has been sitting across from someone as
                  they begin to connect the dots between their personality and their lived
                  experiences.
                </p>
                <p className="body-md">
                  There&apos;s something remarkable about witnessing someone discover a new dimension
                  of themselves or finally find the language for something they&apos;ve experienced
                  their entire life.
                </p>
                <p className="body-md">We want to bring more of these conversations into the world.</p>
                <p className="body-md">
                  That&apos;s why we&apos;re personally inviting you to take the Logos assessment and
                  sit down with us to explore your results. We&apos;ll record our conversation with the
                  intention of sharing selected moments through our public content, inspiring others to
                  become curious about their own human potential.
                </p>
                <p className="body-md">
                  As part of this invitation, we&apos;d love to gift you the complete Logos assessment
                  and our time to explore it with you.
                </p>
                <p className="body-md">We&apos;re looking forward to discovering your Logos.</p>
                <p className={styles.signoff}>The Founders of Logos</p>
                {P.founderNames ? (
                  <p className="body-sm">{P.founderNames}</p>
                ) : (
                  <Placeholder label="Founder names and signatures" />
                )}
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 4: The discovery */}
        <section className={`${styles.section} ${styles.surface}`}>
          <div className="container">
            <h2 className={`display-md ${styles.centerHead}`}>What might your Logos reveal about you?</h2>
            <div className={styles.discoveryGrid}>
              {discoveries.map((d, i) => (
                <div key={d.q} className={`${styles.discoveryCard} ${styles[`dc${i + 1}`]}`}>
                  <div className={`${styles.discoveryImg} ${d.dark ? styles.dark : ''}`}>
                    <Image src={d.img} alt={d.alt} fill sizes="(max-width: 640px) 90vw, 400px" />
                  </div>
                  <div className={styles.discoveryText}>
                    <h3 className="headline">{d.q}</h3>
                    <p className="body-md">{d.a}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.centerCta}>
              <CTAButton href="#book" size="lg" id="experience-discovery-cta">
                Discover My Logos
              </CTAButton>
            </div>
          </div>
        </section>

        {/* SECTION 5: The experience and registration */}
        <section id="book" className={`${styles.section} ${styles.book}`}>
          <div className="container">
            <h2 className={`display-md ${styles.centerHead}`}>Your journey of discovery starts here.</h2>
            <ol className={styles.steps}>
              {steps.map((s) => (
                <li key={s.n} className={styles.step}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <h3 className="headline">{s.title}</h3>
                  <p className="body-md">{s.body}</p>
                  {s.n === '03' &&
                    (P.debriefDuration ? (
                      <p className="body-sm">Debrief length: {P.debriefDuration}</p>
                    ) : (
                      <Placeholder label="Debrief length, once confirmed" />
                    ))}
                </li>
              ))}
            </ol>
            <p className={`body-md ${styles.stepsNote}`}>
              Your personalized results are yours to explore and revisit.
            </p>

            <div className={styles.calendarWrap}>
              <h3 className="display-md">Accept Your Invitation</h3>
              {P.bookingEmbedUrl ? (
                <div className={styles.calendarFrame}>
                  <iframe src={P.bookingEmbedUrl} title="Book your debrief with the founders of Logos" />
                </div>
              ) : (
                <Placeholder label="Booking calendar (Calendly or Cal.com embed goes here)">
                  <p className="body-sm">The booking form asks for:</p>
                  <ul className={styles.placeholderList}>
                    <li>First name</li>
                    <li>Last name</li>
                    <li>Email address</li>
                    <li>
                      Optional: &quot;Is there a particular question, challenge or area of your life
                      you&apos;d love to explore during our conversation?&quot;
                    </li>
                  </ul>
                  <p className="body-sm">
                    After booking, it sends people to{' '}
                    <Link href="/experience/confirmed">/experience/confirmed</Link>.
                  </p>
                </Placeholder>
              )}
              <p className="body-sm">
                As part of this experience, our conversation will be recorded for potential use in
                Logos&apos; public content. Recording and publication permissions will be discussed
                with you beforehand. <Link href="/logos-privacy">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: Make the experience your own */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.ownHead}>
              <p className="eyebrow">Make the experience your own</p>
              <h2 className="display-md">What&apos;s happening in your life right now?</h2>
              <p className="body-md">
                One of the most powerful applications of Logos is exploring your results in the
                context of your own life.
              </p>
              <p className="body-md">
                During our conversation, you&apos;re welcome to bring a particular challenge, question
                or area of your life you&apos;d love to gain greater clarity around.
              </p>
            </div>
            <ul className={styles.topics}>
              {topics.map((t) => (
                <li key={t.title} className={styles.topic}>
                  <span className={styles.topicIcon}>
                    <TopicIcon name={t.icon} />
                  </span>
                  <p className={styles.topicTitle}>{t.title}</p>
                  <p className={styles.topicQ}>{t.q}</p>
                </li>
              ))}
            </ul>
            <p className={`body-md ${styles.closing}`}>
              You can also come with a genuine curiosity about yourself and see where the
              conversation takes us.
            </p>
            <div className={styles.centerCta}>
              <CTAButton href="#book" size="lg" id="experience-reserve-cta">
                Reserve My Session
              </CTAButton>
            </div>
          </div>
        </section>
      </main>
      <ExperienceFooter />
    </>
  )
}
