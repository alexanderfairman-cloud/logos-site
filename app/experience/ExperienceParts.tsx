import Image from 'next/image'
import Link from 'next/link'
import styles from './experience.module.css'

export function ExperienceLogo() {
  return (
    <div className={styles.logoBar}>
      <Image src="/logos-icon.png" alt="Logos" width={36} height={36} priority />
    </div>
  )
}

export function ExperienceFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerBrand}>
          <Image src="/logos-icon.png" alt="Logos" width={32} height={32} />
          <p className={styles.footerTagline}>Know Thyself.</p>
        </div>
        <nav className={styles.footerLinks} aria-label="Legal and contact">
          <Link href="/logos-privacy">Privacy Policy</Link>
          <Link href="/logos-terms">Terms &amp; Conditions</Link>
          <a href="mailto:support@welcometologos.com">support@welcometologos.com</a>
        </nav>
      </div>
    </footer>
  )
}
