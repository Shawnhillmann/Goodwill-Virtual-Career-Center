import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ResumeGenerator from './pages/ResumeGenerator';
import JobMatching from './pages/JobMatching';
import CareerCoach from './pages/CareerCoach';
import IndustryDetail from './pages/IndustryDetail';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import './App.css';

function App() {
  return (
    <AccessibilityProvider>
      <Router>
        <div className="App">
          <Header />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/resume-generator" element={<ResumeGenerator />} />
              <Route path="/job-matching" element={<JobMatching />} />
              <Route path="/career-coach" element={<CareerCoach />} />
              <Route path="/industry/:id" element={<IndustryDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;
