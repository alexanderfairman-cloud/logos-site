import type { Metadata } from 'next'
import CTAButton from '@/components/CTAButton'
import { ExperienceFooter, ExperienceLogo, Placeholder } from '../ExperienceParts'
import { EXPERIENCE_PLACEHOLDERS as P } from '../placeholders'
import styles from '../experience.module.css'

export const metadata: Metadata = {
  title: 'Your session is booked',
  description: 'Complete your Logos assessment before your debrief with the founders.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
}

export default function ExperienceConfirmedPage() {
  return (
    <>
      <main className={`${styles.page} ${styles.confirmed}`}>
        <div className="container">
          <ExperienceLogo />
          <div className={styles.confirmedBody}>
            <h1 className="display-md">You&apos;re one step closer to discovering your Logos.</h1>
            <p className="body-lg">
              Your session with the founders is booked, and we&apos;re looking forward to exploring
              your Logos with you.
            </p>
            <p className="body-md">
              The next step is to complete your personality assessment. Set aside approximately 45
              minutes in a quiet space where you can give yourself the time to reflect and respond.
            </p>
            <p className="body-md">
              Please complete your assessment ahead of our scheduled conversation so we can prepare
              for your personal debrief.
            </p>
            <div className={styles.ctaBlock}>
              <CTAButton
                href={P.assessmentUrl ?? '#assessment-link'}
                size="lg"
                id="experience-confirmed-assessment"
              >
                Take My Logos Assessment
              </CTAButton>
              {!P.assessmentUrl && (
                <div id="assessment-link">
                  <Placeholder label="Complimentary assessment link, with no payment step" />
                </div>
              )}
              <p className="body-sm">
                Your booking confirmation and session details will also be sent to your email.
              </p>
            </div>
          </div>
        </div>
      </main>
      <ExperienceFooter />
    </>
  )
}
