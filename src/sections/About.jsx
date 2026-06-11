import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { Icon } from '../components/Icons'
import { profile } from '../data/content'

const highlights = [
  'Clean, scalable code',
  'Pixel-perfect UI',
  'Performance obsessed',
  'Smooth animations',
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="about__grid"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div className="about__photo" variants={fadeUp}>
            <span className="about__photo-emoji">🧑‍🚀</span>
            <div className="about__photo-tag">
              <strong>{profile.name}</strong>
              <span>📍 {profile.location}</span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">
              Turning ideas into <span className="gradient-text">delightful</span> products
            </h2>
            <p className="about__lead">
              I&apos;m a developer who lives at the intersection of design and engineering.
            </p>
            <p className="about__text">
              For the past few years I&apos;ve been building web applications that are not
              only functional but genuinely enjoyable to use. I care deeply about the
              little details — the easing on a hover, the rhythm of spacing, the speed of
              a first paint.
            </p>
            <p className="about__text">
              Whether it&apos;s a slick landing page or a complex dashboard, my goal is the
              same: ship something fast, accessible, and beautiful.
            </p>

            <div className="about__chips">
              {highlights.map((h) => (
                <span className="about__chip" key={h}>
                  <Icon name="check" size={16} /> {h}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
