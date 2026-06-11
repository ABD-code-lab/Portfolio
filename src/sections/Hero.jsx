import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profile, stats } from '../data/content'
import { Icon } from '../components/Icons'
import Typewriter from '../components/Typewriter'
import Counter from '../components/Counter'
import Magnetic from '../components/Magnetic'
import './Hero.css'

export default function Hero() {
  // Mouse-driven parallax tilt for the visual orb.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="home" className="hero" onMouseMove={onMove}>
      <div className="container hero__grid">
        <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
          <motion.span className="hero__badge glass" variants={item}>
            <span className="hero__badge-dot" />
            Available for new projects
          </motion.span>

          <motion.h1 className="hero__title" variants={item}>
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.div className="hero__role" variants={item}>
            <span>I&apos;m a </span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p className="hero__tagline" variants={item}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <Magnetic strength={0.35}>
              <a href="#projects" className="btn btn-primary"
                 onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
                View My Work <Icon name="arrow-up-right" size={18} />
              </a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a href="#contact" className="btn btn-ghost"
                 onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Get in Touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero__socials" variants={item}>
            {profile.socials.map((s) => (
              <Magnetic key={s.label} strength={0.5}>
                <a href={s.url} target="_blank" rel="noreferrer" className="hero__social" aria-label={s.label}>
                  <Icon name={s.icon} size={20} />
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        >
          <div className="hero__orb">
            <div className="hero__orb-core">
              <span className="hero__orb-emoji">👨‍💻</span>
            </div>
            <div className="hero__ring hero__ring--1" />
            <div className="hero__ring hero__ring--2" />
            <div className="hero__ring hero__ring--3" />
            {['React', 'Node', 'TS', 'UI', 'Vite'].map((chip, i) => (
              <motion.span
                key={chip}
                className="hero__chip"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                style={{
                  top: `${[8, 30, 70, 50, 86][i]}%`,
                  left: `${[15, 82, 6, 88, 60][i]}%`,
                }}
              >
                {chip}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero__stats container glass"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        {stats.map((s) => (
          <div key={s.label} className="hero__stat">
            <div className="hero__stat-value gradient-text">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="hero__stat-label">{s.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.a
        href="#about"
        className="hero__scroll"
        onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span>Scroll</span>
        <Icon name="arrow-down" size={18} />
      </motion.a>
    </section>
  )
}
