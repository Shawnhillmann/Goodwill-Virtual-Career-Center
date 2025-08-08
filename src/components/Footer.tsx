import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Goodwill Career Center</h3>
            <p className="footer-description">
              Empowering individuals to achieve their career goals through personalized support and innovative tools.
            </p>
            <div className="footer-contact">
              <div className="contact-item">
                <Phone size={16} />
                <span>1-800-GOODWILL</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>careers@goodwill.org</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Find a location near you</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Career Tools</h4>
            <ul className="footer-links">
              <li>
                <Link to="/resume-generator" className="footer-link">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link to="/job-matching" className="footer-link">
                  Job Matching
                </Link>
              </li>
              <li>
                <Link to="/career-coach" className="footer-link">
                  AI Career Coach
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li>
                <a href="#" className="footer-link">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Job Search Tips
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Career Planning
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li>
                <a href="#" className="footer-link">
                  Accessibility Help
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © 2024 Goodwill Industries International. Made with <Heart size={14} className="heart-icon" /> for our community.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                🐦
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                💼
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                📷
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
