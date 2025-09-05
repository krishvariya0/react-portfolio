import { useEffect, useState } from 'react';
import { FiArrowUp, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Footer.css';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: <FiGithub size={20} />
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: <FiLinkedin size={20} />
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/yourusername',
    icon: <FiTwitter size={20} />
  }
];

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__content">
          <Link to="/" className="footer__logo">
            Portfolio
          </Link>
          <p className="footer__copyright">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
        </div>

        <div className="footer__social">
          {socialLinks.map(({ name, url, icon }) => (
            <a
              key={name}
              href={url}
              className="footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      <button
        className={'footer__scroll-top ' + (showScrollTop ? 'visible' : '')}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FiArrowUp size={20} />
      </button>
    </footer>
  );
}

export default Footer;
