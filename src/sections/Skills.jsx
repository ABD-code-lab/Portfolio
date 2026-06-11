import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { Icon } from '../components/Icons'
import { skills } from '../data/content'

const groups = ['Frontend', 'Backend', 'Tooling']

const groupTags = {
  Frontend: ['React', 'JavaScript', 'Redux', 'Tailwind', 'Framer Motion', 'HTML5', 'CSS3'],
  Backend: ['Django', 'FastAPI', 'SQLite', 'PostgreSQL', 'DRF'],
  Tooling: ['Git', 'Docker', 'Vite', 'Figma', 'CI/CD'],
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">
            My <span className="gradient-text">toolbox</span>
          </h2>
          <p className="section-sub">
            A blend of technologies I reach for to design, build, and ship modern web apps.
          </p>
        </div>

        <div className="skills__layout">
          <motion.div
            className="skills__bars"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {skills.map((skill) => (
              <motion.div key={skill.name} variants={fadeUp}>
                <div className="skill__row-top">
                  <span className="skill__name">{skill.name}</span>
                  <span className="skill__pct">{skill.level}%</span>
                </div>
                <div className="skill__track">
                  <motion.div
                    className="skill__fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="skills__cloud"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {groups.map((group) => (
              <motion.div key={group} className="skills__cloud-card glass" variants={fadeUp}>
                <h4>
                  <Icon name="sparkle" size={18} /> {group}
                </h4>
                <div className="skills__tags">
                  {groupTags[group].map((tag) => (
                    <span key={tag} className="skills__tag" data-cursor="hover">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
