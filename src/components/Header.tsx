import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX, Contrast, Type, Move } from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const location = useLocation();
  const { 
    textToSpeech, 
    toggleTextToSpeech, 
    highContrast, 
    toggleHighContrast,
    language,
    setLanguage,
    fontSize,
    setFontSize,
    reducedMotion,
    toggleReducedMotion
  } = useAccessibility();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleAccessibilityMenu = () => {
    setIsAccessibilityMenuOpen(!isAccessibilityMenuOpen);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo" aria-label="Go to homepage">
                             <div className="logo-text">
                   <span className="logo-title">Goodwill</span>
                   <span className="logo-subtitle">Virtual Career Center</span>
                 </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label="Main navigation">
            <ul className="nav-list">
              <li>
                <Link 
                  to="/" 
                  className={`nav-link ${isActive('/') ? 'active' : ''}`}
                  aria-current={isActive('/') ? 'page' : undefined}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/resume-generator" 
                  className={`nav-link ${isActive('/resume-generator') ? 'active' : ''}`}
                  aria-current={isActive('/resume-generator') ? 'page' : undefined}
                >
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link 
                  to="/job-matching" 
                  className={`nav-link ${isActive('/job-matching') ? 'active' : ''}`}
                  aria-current={isActive('/job-matching') ? 'page' : undefined}
                >
                  Job Matching
                </Link>
              </li>
              <li>
                <Link 
                  to="/career-coach" 
                  className={`nav-link ${isActive('/career-coach') ? 'active' : ''}`}
                  aria-current={isActive('/career-coach') ? 'page' : undefined}
                >
                  Virtual Career Coach
                </Link>
              </li>
            </ul>
          </nav>

          {/* Accessibility Controls */}
          <div className="accessibility-controls">
            {/* Text-to-Speech Toggle */}
            <button
              className="accessibility-btn"
              onClick={toggleTextToSpeech}
              aria-label={textToSpeech ? 'Disable text-to-speech' : 'Enable text-to-speech'}
              title={textToSpeech ? 'Disable text-to-speech' : 'Enable text-to-speech'}
            >
              {textToSpeech ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>

            {/* High Contrast Toggle */}
            <button
              className="accessibility-btn"
              onClick={toggleHighContrast}
              aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
              title={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
            >
              <Contrast size={20} />
            </button>

            {/* Accessibility Menu */}
            <div className="accessibility-menu-container">
              <button
                className="accessibility-btn"
                onClick={toggleAccessibilityMenu}
                aria-label="Accessibility options"
                title="Accessibility options"
                aria-expanded={isAccessibilityMenuOpen}
              >
                <Type size={20} />
              </button>

              {isAccessibilityMenuOpen && (
                <div className="accessibility-menu" role="menu">
                  {/* Language Toggle */}
                  <div className="menu-item">
                    <label htmlFor="language-select">Language:</label>
                    <select
                      id="language-select"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as 'en' | 'es')}
                      className="menu-select"
                    >
                      <option value="en">English</option>
                      <option value="es">Español</option>
                    </select>
                  </div>

                  {/* Font Size */}
                  <div className="menu-item">
                    <label htmlFor="font-size-select">Font Size:</label>
                                         <select
                       id="font-size-select"
                       value={fontSize}
                       onChange={(e) => setFontSize(e.target.value as 'normal' | 'large')}
                       className="menu-select"
                     >
                       <option value="normal">Normal</option>
                       <option value="large">Large</option>
                     </select>
                  </div>

                  {/* Reduced Motion */}
                  <div className="menu-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={reducedMotion}
                        onChange={toggleReducedMotion}
                        className="menu-checkbox"
                      />
                      <Move size={16} />
                      Reduced Motion
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={toggleMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile" aria-label="Mobile navigation">
            <ul className="nav-list-mobile">
              <li>
                <Link 
                  to="/" 
                  className={`nav-link-mobile ${isActive('/') ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive('/') ? 'page' : undefined}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/resume-generator" 
                  className={`nav-link-mobile ${isActive('/resume-generator') ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive('/resume-generator') ? 'page' : undefined}
                >
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link 
                  to="/job-matching" 
                  className={`nav-link-mobile ${isActive('/job-matching') ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive('/job-matching') ? 'page' : undefined}
                >
                  Job Matching
                </Link>
              </li>
              <li>
                <Link 
                  to="/career-coach" 
                  className={`nav-link-mobile ${isActive('/career-coach') ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive('/career-coach') ? 'page' : undefined}
                >
                  Virtual Career Coach
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
