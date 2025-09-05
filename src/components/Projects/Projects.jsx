import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';
import projectsData from './ProjectsData';

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>

        <motion.div
          className="projects__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((project) => (
            <motion.article
              key={project.id}
              className="projects__card"
              variants={cardVariants}
            >
              <div className="projects__image-container">
                <img
                  src={project.image}
                  alt={project.title}
                  className="projects__image"
                />
              </div>
              
              <div className="projects__content">
                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__description">{project.description}</p>
                
                <div className="projects__tech-stack">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="projects__tech">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="projects__links">
                  <a
                    href={project.githubUrl}
                    className="projects__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub size={18} />
                    Code
                  </a>
                  <a
                    href={project.demoUrl}
                    className="projects__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink size={18} />
                    Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
