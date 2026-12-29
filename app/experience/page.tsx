import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTAButton from '@/components/CTAButton'
import { ExperienceFooter, ExperienceLogo } from './ExperienceParts'
import { EXPERIENCE_PLACEHOLDERS as P } from './placeholders'
import styles from './experience.module.css'

export const metadata: Metadata = {
  title: 'The Logos Experience',
  description:
    'A $500 gift for coaches and clients: the full Logos personality assessment and a one hour video call about your results with the founders.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
}

// Until the founders' booking calendar exists, people reserve by email (placeholders.ts, bookingEmbedUrl).
const RESERVE_BY_EMAIL =
  'mailto:support@welcometologos.com?subject=I%20accept%20your%20Logos%20Experience%20invitation&body=Hi%20Alex%20and%20Jara%2C%0A%0AI%20would%20love%20to%20take%20the%20assessment%20and%20spend%20an%20hour%20with%20you.%0A%0AMy%20name%3A%0AI%20am%20a%20coach%20or%20a%20client%3A%0ATimes%20that%20suit%20me%3A%0AWhat%20I%20would%20love%20to%20explore%3A%0A'

const discoveries = [
  {
    q: 'What are you naturally gifted at?',
    a: 'See the combination of traits behind the work that comes easily to you and is hard for others.',
    img: '/experience/gifted.webp',
    width: 350,
    height: 229,
    alt: 'A Logos report open at Expression, with Creative, Ideation, Uniqueness and Articulate scored highest',
  },
  {
    q: 'What truly drives you?',
    a: 'See the motivations behind your ambitions and what leaves you feeling fulfilled.',
    img: '/experience/drives.webp',
    width: 308,
    height: 151,
    alt: 'The Fulfillment card in a Logos report, describing what fulfills a sample client named Casey',
  },
  {
    q: 'How has your past shaped your present?',
    a: 'See how early experiences may still influence your decisions and your relationships.',
    img: '/experience/past.webp',
    width: 308,
    height: 173,
    alt: 'The Patterning card in a Logos report, describing what Casey learned growing up',
  },
  {
    q: 'How do others experience you?',
    a: 'See what your personality suggests about the way you communicate, lead and connect.',
    img: '/experience/others.webp',
    width: 350,
    height: 217,
    alt: 'A Logos report open at Relational, with Nurturing and Sociable scored highest',
  },
  {
    q: 'Where do you have the most room to grow?',
    a: 'See which parts of your personality are worth developing for the next chapter of your life.',
    img: '/experience/grow.webp',
    width: 358,
    height: 171,
    alt: 'The Growth Edges card in a Logos report, showing the three lowest traits as bars',
  },
]

const steps = [
  {
    n: '01',
    title: 'Reserve your hour',
    body: P.bookingEmbedUrl
      ? 'Choose a time for a video call with both founders.'
      : 'Email us and we will find a time that suits you for the video call.',
  },
  {
    n: '02',
    title: 'Take the assessment',
    body: 'We send you free access. Set aside about 45 minutes and finish it before we meet.',
  },
  {
    n: '03',
    title: 'Explore your results with us',
    body: 'We spend one hour on a video call about your profile and what it means for your life, your work and your relationships. We record the conversation.',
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
                <p className="eyebrow">A personal invitation for coaches and the people they coach</p>
                <h1 className="display-lg">A free Logos assessment and one hour with its founders</h1>
                <p className="body-lg">
                  Logos is an in-depth personality assessment. It shows what drives you, where your
                  natural gifts lie and which patterns from your past still shape your life today.
                </p>
                <p className="body-lg">
                  Take it as our guest. Then join the two of us on a one hour video call to talk through
                  what your results mean for you. Together, the assessment and the call are a $500 gift.
                </p>
                <div className={styles.ctaBlock}>
                  <CTAButton href="#book" size="lg" id="experience-hero-cta">
                    Reserve My Hour
                  </CTAButton>
                  <p className="body-sm">
                    We record the hour. We ask your permission before anything is released publicly.
                  </p>
                </div>
              </div>
              <div className={styles.heroFigure}>
                <div className={styles.heroVisual}>
                  <div className={styles.phone}>
                    <Image
                      src="/experience/hero.webp"
                      alt="A client's profile in the Logos app, with a one sentence portrait and their three core motivations"
                      width={390}
                      height={506}
                      priority
                      sizes="(max-width: 900px) 80vw, 380px"
                    />
                  </div>
                </div>
                <p className={styles.caption}>A sample client&rsquo;s profile in the Logos app</p>
              </div>
            </div>
            <ul className={styles.credibility} aria-label="About the Logos assessment">
              <li>
                <strong>70+</strong> personality traits measured
              </li>
              <li aria-hidden="true" className={styles.credDivider} />
              <li>
                <strong>40+</strong> scientific studies behind the assessment
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 2: Introducing Logos */}
        <section className={`${styles.section} ${styles.surface}`}>
          <div className={`container ${styles.split}`}>
            <div className={styles.splitCopy}>
              <p className="eyebrow">What the Logos assessment shows you</p>
              <h2 className="display-md">
                Your traits and your motivations work together and Logos shows you how
              </h2>
              <p className="body-md">
                Logos combines several established ways of understanding personality into one profile of
                you.
              </p>
              <p className="body-md">
                Your report runs from the patterns you formed early in life to the work you are
                naturally best at. It gives you clear language for who you are and what to do next.
              </p>
            </div>
            <div className={styles.splitVisual}>
              <Image
                src="/experience/traits.webp"
                alt="The Trait Analysis card in a Logos report, with seven groups of traits scored as colored bars"
                width={358}
                height={347}
                sizes="(max-width: 900px) 90vw, 460px"
                className={styles.screen}
              />
              <p className={styles.caption}>A sample client&rsquo;s scores. Each one is out of 30.</p>
            </div>
          </div>
        </section>

        {/* SECTION 3: A personal invitation */}
        <section className={styles.section}>
          <div className="container">
            <article className={`${styles.letter} ${P.foundersVideoUrl || P.foundersPhoto ? '' : styles.letterAlone}`}>
              {(P.foundersVideoUrl || P.foundersPhoto) && (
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
                  ) : null}
                </div>
              )}
              <div className={styles.letterBody}>
                <p className="eyebrow">A note from the founders</p>
                <h2 className="display-md">We are giving away this hour because conversations like these help other people</h2>
                <p className="body-md">
                  Our favorite part of building Logos is sitting with someone as they connect their
                  results to their own life. Often they find words for something they have felt for
                  years.
                </p>
                <p className="body-md">
                  We want more people to hear moments like that. So we are recording these
                  conversations and building a library of them. Think of it as a podcast about
                  personal transformation, made with coaches and clients.
                </p>
                <p className="body-md">
                  Here is the exchange. You receive the full Logos assessment and one hour with both
                  of us, a $500 gift. In return, you let us record the conversation.
                </p>
                <p className="body-md">
                  We will ask for your permission before anything
                  is released publicly, and without it the recording stays private.
                </p>
                <p className="body-md">
                  If you are a coach, you will also see how Logos works on your own profile before
                  you use it with a client.
                </p>
                <p className="body-md">We look forward to meeting you.</p>
                <p className={styles.signoff}>{P.founderNames}</p>
                <p className="body-sm">Founders of Logos</p>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 4: The discovery */}
        <section className={`${styles.section} ${styles.surface}`}>
          <div className="container">
            <div className={styles.ownHead}>
              <h2 className="display-md">Questions your results will help you answer</h2>
              <p className="body-md">
                These are real screens from the Logos app, filled in with sample clients. Traits are
                scored out of 30. The two cards about Casey are what a coach sees.
              </p>
            </div>
            <div className={styles.discoveries}>
              {discoveries.map((d) => (
                <div key={d.q} className={styles.discovery}>
                  <div className={styles.discoveryText}>
                    <h3 className="headline">{d.q}</h3>
                    <p className="body-md">{d.a}</p>
                  </div>
                  <div className={styles.discoveryImg}>
                    <Image
                      src={d.img}
                      alt={d.alt}
                      width={d.width}
                      height={d.height}
                      sizes="(max-width: 900px) 90vw, 400px"
                      className={styles.screen}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.centerCta}>
              <CTAButton href="#book" size="lg" id="experience-discovery-cta">
                Reserve My Hour
              </CTAButton>
            </div>
          </div>
        </section>

        {/* SECTION 5: The experience and registration */}
        <section className={`${styles.section} ${styles.book}`}>
          <div className="container">
            <h2 className={`display-md ${styles.centerHead}`}>How to get your free assessment and your hour with us</h2>
            <ol className={styles.steps}>
              {steps.map((s) => (
                <li key={s.n} className={styles.step}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <h3 className="headline">{s.title}</h3>
                  <p className="body-md">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className={`body-md ${styles.stepsNote}`}>
              Your full results are yours to keep.
            </p>

            <div id="book" className={styles.calendarWrap}>
              <h3 className="display-md">Reserve your hour with the founders</h3>
              {P.bookingEmbedUrl ? (
                <div className={styles.calendarFrame}>
                  <iframe src={P.bookingEmbedUrl} title="Book your hour with the founders of Logos" />
                </div>
              ) : (
                <>
                  <p className="body-md">
                    Tell us what you would love to explore and a few times that suit you. We will reply
                    with a time for the video call and a link to your free assessment.
                  </p>
                  <div className={styles.emailCta}>
                    <CTAButton href={RESERVE_BY_EMAIL} size="lg" id="experience-email-cta">
                      Email Us to Reserve
                    </CTAButton>
                  </div>
                  <p className="body-sm">
                    Or write to <a href={RESERVE_BY_EMAIL}>support@welcometologos.com</a>
                  </p>
                </>
              )}
              <p className="body-sm">
                We record the hour and publish it only with your permission.{' '}
                <Link href="/logos-privacy">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: Make the experience your own */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.ownHead}>
              <p className="eyebrow">What to bring to your hour</p>
              <h2 className="display-md">Bring a question from your life and we will explore it through your results</h2>
              <p className="body-md">
                The hour is most useful when it is about something real. These are the kinds of
                questions people bring.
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
              You can also come with no question at all. Being curious about yourself is enough.
            </p>
            <div className={styles.centerCta}>
              <CTAButton href="#book" size="lg" id="experience-reserve-cta">
                Reserve My Hour
              </CTAButton>
            </div>
          </div>
        </section>
      </main>
      <ExperienceFooter />
    </>
  )
}
