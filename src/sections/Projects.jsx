import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { Icon } from '../components/Icons'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">
            Things I&apos;ve <span className="gradient-text">built</span>
          </h2>
          <p className="section-sub">
            A selection of products and experiments I&apos;m proud of. Hover to feel them lift.
          </p>
        </div>

        <motion.div
          className="projects__grid"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="project"
              variants={fadeUp}
              whileHover={{ y: -8 }}
            >
              <div className="project__top">
                <div className="project__glow" style={{ background: project.accent }} />
                <span className="project__index">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="project__body">
                <h3 className="project__title">
                  {project.title}
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label="Open project">
                    <Icon name="arrow-up-right" size={20} />
                  </a>
                </h3>
                <p className="project__desc">{project.description}</p>
                <div className="project__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project__tag">{tag}</span>
                  ))}
                </div>
                <div className="project__links">
                  <a href={project.repo} target="_blank" rel="noreferrer" className="project__link">
                    <Icon name="code" size={16} /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
