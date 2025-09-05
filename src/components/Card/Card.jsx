import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import './Card.css';

function Card({ children, className, ...props }) {
  return (
    <motion.div
      className={'card ' + (className || '')}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

export default Card;
