import { motion } from 'framer-motion'
import { profile, navLinks } from '../data/content'
import { Icon } from '../components/Icons'
import './Footer.css'

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer__cta container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Have an idea? <span className="gradient-text">Let&apos;s make it real.</span>
        </motion.h2>
        <a href="#contact" onClick={(e) => go(e, '#contact')} className="btn btn-primary">
          Start a Conversation <Icon name="arrow-up-right" size={18} />
        </a>
      </div>

      <div className="footer__bar container">
        <a href="#home" onClick={(e) => go(e, '#home')} className="footer__logo">
          {profile.name}<span className="footer__dot">.</span>
        </a>

        <nav className="footer__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
          ))}
        </nav>

        <div className="footer__socials">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
              <Icon name={s.icon} size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__copy container">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Built with React, Vite &amp; Framer Motion 💜</span>
      </div>
    </footer>
  )
}
