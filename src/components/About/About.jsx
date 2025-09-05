import { motion } from 'framer-motion';
import './About.css';
import aboutData from './AboutData';

function About() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="about" id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about__container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about__content" variants={itemVariants}>
            <p className="about__description">{aboutData.description}</p>

            <div className="about__timeline">
              <h3 className="about__card-title">Experience</h3>
              {aboutData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  className="about__timeline-item"
                  variants={itemVariants}
                >
                  <h4 className="about__timeline-title">{exp.title}</h4>
                  <p className="about__timeline-subtitle">{exp.company}</p>
                  <p className="about__timeline-period">{exp.period}</p>
                  <p className="about__timeline-description">{exp.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="about__timeline">
              <h3 className="about__card-title">Education</h3>
              {aboutData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="about__timeline-item"
                  variants={itemVariants}
                >
                  <h4 className="about__timeline-title">{edu.degree}</h4>
                  <p className="about__timeline-subtitle">{edu.school}</p>
                  <p className="about__timeline-period">{edu.period}</p>
                  <p className="about__timeline-description">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="about__skills" variants={itemVariants}>
            <div className="about__skills-category">
              <h3>Frontend</h3>
              <ul className="about__skills-list">
                {aboutData.skills.frontend.map((skill, index) => (
                  <motion.li
                    key={index}
                    className="about__skills-item"
                    variants={itemVariants}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="about__skills-category">
              <h3>Backend</h3>
              <ul className="about__skills-list">
                {aboutData.skills.backend.map((skill, index) => (
                  <motion.li
                    key={index}
                    className="about__skills-item"
                    variants={itemVariants}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="about__skills-category">
              <h3>Tools</h3>
              <ul className="about__skills-list">
                {aboutData.skills.tools.map((skill, index) => (
                  <motion.li
                    key={index}
                    className="about__skills-item"
                    variants={itemVariants}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
