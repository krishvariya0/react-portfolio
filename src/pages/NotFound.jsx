import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';
import './NotFound.css';

function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <motion.div
          className="not-found__content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Sorry, we couldn't find the page you're looking for.</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}

export default NotFound;
