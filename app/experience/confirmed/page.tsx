import type { Metadata } from 'next'
import CTAButton from '@/components/CTAButton'
import { ExperienceFooter, ExperienceLogo } from '../ExperienceParts'
import { EXPERIENCE_PLACEHOLDERS as P } from '../placeholders'
import styles from '../experience.module.css'

export const metadata: Metadata = {
  title: 'Your hour is booked',
  description: 'Complete your Logos assessment before your hour with the founders.',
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
            <h1 className="display-md">Your hour with the founders of Logos is booked</h1>
            <p className="body-lg">
              We will meet you on a video call. Your next step is the Logos assessment. Finish it before
              the call, so we can study your results and prepare.
            </p>
            <p className="body-md">
              It takes about 45 minutes. Choose a quiet place where you will not be interrupted.
            </p>
            <div className={styles.ctaBlock}>
              {P.assessmentUrl ? (
                <CTAButton href={P.assessmentUrl} size="lg" id="experience-confirmed-assessment">
                  Take the Assessment
                </CTAButton>
              ) : (
                <p className="body-md">We will email your free link to the assessment. If you do not see it, write to{' '}<a href="mailto:support@welcometologos.com">support@welcometologos.com</a>.</p>
              )}
              <p className="body-sm">
                We record the hour. We will ask for your permission before anything is released
                publicly.
              </p>
            </div>
          </div>
        </div>
      </main>
      <ExperienceFooter />
    </>
  )
}
