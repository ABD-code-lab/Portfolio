import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { Icon } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import { profile } from '../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // No backend wired up — open the user's mail client with the message.
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">
            Let&apos;s build something <span className="gradient-text">together</span>
          </h2>
          <p className="section-sub">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="contact__layout">
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.a className="contact__info-card glass" href={`mailto:${profile.email}`} variants={fadeUp}>
              <span className="contact__info-icon"><Icon name="mail" /></span>
              <div>
                <span>Email</span>
                <strong>{profile.email}</strong>
              </div>
            </motion.a>
            <motion.div className="contact__info-card glass" variants={fadeUp}>
              <span className="contact__info-icon"><Icon name="map-pin" /></span>
              <div>
                <span>Location</span>
                <strong>{profile.location}</strong>
              </div>
            </motion.div>
            <motion.div className="contact__info-card glass" variants={fadeUp}>
              <span className="contact__info-icon"><Icon name="sparkle" /></span>
              <div>
                <span>Status</span>
                <strong>Open to opportunities</strong>
              </div>
            </motion.div>

            <motion.div className="hero__socials" style={{ marginTop: 20 }} variants={fadeUp}>
              {profile.socials.map((s) => (
                <Magnetic key={s.label} strength={0.5}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="hero__social" aria-label={s.label}>
                    <Icon name={s.icon} size={20} />
                  </a>
                </Magnetic>
              ))}
            </motion.div>
          </motion.div>

          <motion.form
            className="form glass"
            onSubmit={submit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
          >
            <div className="form__row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={update} placeholder="Jane Doe" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="jane@email.com" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} value={form.message} onChange={update} placeholder="Tell me about your project..." required />
            </div>

            <Magnetic strength={0.25}>
              <button type="submit" className="btn btn-primary">
                Send Message <Icon name="send" size={18} />
              </button>
            </Magnetic>

            <AnimatePresence>
              {sent && (
                <motion.div
                  className="form__success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Icon name="check" size={18} /> Thanks! Your mail client should be opening.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
