import { motion } from 'framer-motion';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';
import Projects from '../components/Projects/Projects';

function ProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <main>
        <Projects />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}

export default ProjectsPage;
