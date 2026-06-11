import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            Where I&apos;ve <span className="gradient-text">made an impact</span>
          </h2>
          <p className="section-sub">
            A short timeline of the roles that shaped how I build software today.
          </p>
        </div>

        <motion.div
          className="timeline"
          variants={stagger(0.18)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {experience.map((job) => (
            <motion.div key={job.role + job.company} className="timeline__item" variants={fadeUp}>
              <span className="timeline__dot" />
              <div className="timeline__card glass">
                <span className="timeline__period">{job.period}</span>
                <h3 className="timeline__role">{job.role}</h3>
                <div className="timeline__company">{job.company}</div>
                <p className="timeline__desc">{job.description}</p>
                <div className="timeline__tags">
                  {job.tags.map((tag) => (
                    <span key={tag} className="timeline__tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
