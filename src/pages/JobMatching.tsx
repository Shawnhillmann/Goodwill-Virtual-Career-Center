import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  Heart,
  Brain,
  Eye,
  Ear,
  Accessibility
} from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './JobMatching.css';

interface JobMatch {
  title: string;
  industry: string;
  matchScore: number;
  description: string;
  requiredSkills: string[];
  trainingNeeded: string[];
  salary: string;
  growth: string;
}

interface MatchingData {
  interests: string[];
  skills: string[];
  preferences: string[];
  accessibility: string[];
}

interface Option {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

const JobMatching: React.FC = () => {
  const { speak, language } = useAccessibility();
  const [currentStep, setCurrentStep] = useState(1);
  const [matchingData, setMatchingData] = useState<MatchingData>({
    interests: [],
    skills: [],
    preferences: [],
    accessibility: []
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);

  const interests: Option[] = [
    { id: 'people', label: language === 'es' ? 'Trabajar con Personas' : 'Working with People', icon: <Users size={24} /> },
    { id: 'technology', label: language === 'es' ? 'Tecnología y Computadoras' : 'Technology & Computers', icon: <Brain size={24} /> },
    { id: 'food', label: language === 'es' ? 'Comida y Cocina' : 'Food & Cooking', icon: <Heart size={24} /> },
    { id: 'cleaning', label: language === 'es' ? 'Limpieza y Organización' : 'Cleaning & Organization', icon: <CheckCircle size={24} /> },
    { id: 'sales', label: language === 'es' ? 'Ventas y Atención al Cliente' : 'Sales & Customer Service', icon: <Star size={24} /> },
    { id: 'office', label: language === 'es' ? 'Trabajo de Oficina' : 'Office Work', icon: <TrendingUp size={24} /> }
  ];

  const skills: Option[] = [
    { id: 'communication', label: language === 'es' ? 'Comunicación' : 'Communication' },
    { id: 'teamwork', label: language === 'es' ? 'Trabajo en Equipo' : 'Teamwork' },
    { id: 'organization', label: language === 'es' ? 'Organización' : 'Organization' },
    { id: 'computer', label: language === 'es' ? 'Computadoras' : 'Computer Skills' },
    { id: 'cooking', label: language === 'es' ? 'Cocina' : 'Cooking' },
    { id: 'cleaning', label: language === 'es' ? 'Limpieza' : 'Cleaning' },
    { id: 'customer_service', label: language === 'es' ? 'Atención al Cliente' : 'Customer Service' },
    { id: 'problem_solving', label: language === 'es' ? 'Resolución de Problemas' : 'Problem Solving' }
  ];

  const preferences: Option[] = [
    { id: 'indoor', label: language === 'es' ? 'Trabajo Interior' : 'Indoor Work' },
    { id: 'outdoor', label: language === 'es' ? 'Trabajo Exterior' : 'Outdoor Work' },
    { id: 'flexible', label: language === 'es' ? 'Horarios Flexibles' : 'Flexible Hours' },
    { id: 'part_time', label: language === 'es' ? 'Tiempo Parcial' : 'Part-Time' },
    { id: 'full_time', label: language === 'es' ? 'Tiempo Completo' : 'Full-Time' },
    { id: 'remote', label: language === 'es' ? 'Trabajo Remoto' : 'Remote Work' }
  ];

  const accessibility: Option[] = [
    { id: 'visual', label: language === 'es' ? 'Necesidades Visuales' : 'Visual Needs', icon: <Eye size={24} /> },
    { id: 'hearing', label: language === 'es' ? 'Necesidades Auditivas' : 'Hearing Needs', icon: <Ear size={24} /> },
    { id: 'mobility', label: language === 'es' ? 'Necesidades de Movilidad' : 'Mobility Needs', icon: <Accessibility size={24} /> },
    { id: 'cognitive', label: language === 'es' ? 'Necesidades Cognitivas' : 'Cognitive Needs', icon: <Brain size={24} /> }
  ];

  const steps = [
    {
      id: 1,
      title: language === 'es' ? '¿Qué te interesa?' : 'What interests you?',
      description: language === 'es' 
        ? 'Selecciona las áreas que más te gustan'
        : 'Select the areas that interest you most',
      type: 'interests',
      options: interests
    },
    {
      id: 2,
      title: language === 'es' ? '¿Qué habilidades tienes?' : 'What skills do you have?',
      description: language === 'es'
        ? 'Marca las habilidades que posees'
        : 'Check the skills you have',
      type: 'skills',
      options: skills
    },
    {
      id: 3,
      title: language === 'es' ? '¿Qué prefieres?' : 'What do you prefer?',
      description: language === 'es'
        ? 'Selecciona tus preferencias de trabajo'
        : 'Select your work preferences',
      type: 'preferences',
      options: preferences
    },
    {
      id: 4,
      title: language === 'es' ? 'Necesidades de Accesibilidad' : 'Accessibility Needs',
      description: language === 'es'
        ? 'Cuéntanos sobre tus necesidades de accesibilidad'
        : 'Tell us about your accessibility needs',
      type: 'accessibility',
      options: accessibility
    }
  ];

  const currentStepData = steps.find(step => step.id === currentStep);

  useEffect(() => {
    if (currentStepData) {
      speak(currentStepData.title);
    }
  }, [currentStepData, speak]);

  const toggleSelection = (type: keyof MatchingData, id: string) => {
    setMatchingData(prev => ({
      ...prev,
      [type]: prev[type].includes(id)
        ? prev[type].filter(item => item !== id)
        : [...prev[type], id]
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const analyzeMatches = async () => {
    setIsAnalyzing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate mock job matches based on selections
    const matches: JobMatch[] = generateJobMatches();
    setJobMatches(matches);
    setIsAnalyzing(false);
    speak(language === 'es' ? 'Hemos encontrado trabajos que coinciden con tu perfil' : 'We found jobs that match your profile');
  };

  const generateJobMatches = (): JobMatch[] => {
    const matches: JobMatch[] = [];
    
    if (matchingData.interests.includes('people') || matchingData.skills.includes('customer_service')) {
      matches.push({
        title: language === 'es' ? 'Representante de Atención al Cliente' : 'Customer Service Representative',
        industry: language === 'es' ? 'Servicio al Cliente' : 'Customer Service',
        matchScore: 95,
        description: language === 'es' 
          ? 'Ayudar a los clientes por teléfono o en persona con sus preguntas y problemas'
          : 'Help customers by phone or in person with their questions and issues',
        requiredSkills: [language === 'es' ? 'Comunicación' : 'Communication', language === 'es' ? 'Paciencia' : 'Patience'],
        trainingNeeded: [language === 'es' ? 'Sistema de computadora' : 'Computer system training'],
        salary: language === 'es' ? '$15-18 por hora' : '$15-18 per hour',
        growth: language === 'es' ? 'Oportunidades de supervisión' : 'Supervision opportunities'
      });
    }
    
    if (matchingData.interests.includes('food') || matchingData.skills.includes('cooking')) {
      matches.push({
        title: language === 'es' ? 'Cocinero de Línea' : 'Line Cook',
        industry: language === 'es' ? 'Servicio de Alimentos' : 'Food Service',
        matchScore: 88,
        description: language === 'es'
          ? 'Preparar alimentos en restaurantes, cafeterías o hospitales'
          : 'Prepare food in restaurants, cafeterias, or hospitals',
        requiredSkills: [language === 'es' ? 'Cocina básica' : 'Basic cooking', language === 'es' ? 'Seguridad alimentaria' : 'Food safety'],
        trainingNeeded: [language === 'es' ? 'Certificación de manipulador de alimentos' : 'Food handler certification'],
        salary: language === 'es' ? '$14-17 por hora' : '$14-17 per hour',
        growth: language === 'es' ? 'Chef principal' : 'Head chef'
      });
    }
    
    if (matchingData.interests.includes('cleaning') || matchingData.skills.includes('cleaning')) {
      matches.push({
        title: language === 'es' ? 'Limpieza de Oficinas' : 'Office Cleaner',
        industry: language === 'es' ? 'Limpieza' : 'Janitorial',
        matchScore: 92,
        description: language === 'es'
          ? 'Mantener oficinas y edificios limpios y organizados'
          : 'Keep offices and buildings clean and organized',
        requiredSkills: [language === 'es' ? 'Atención al detalle' : 'Attention to detail', language === 'es' ? 'Confiabilidad' : 'Reliability'],
        trainingNeeded: [language === 'es' ? 'Uso de productos de limpieza' : 'Cleaning product usage'],
        salary: language === 'es' ? '$13-16 por hora' : '$13-16 per hour',
        growth: language === 'es' ? 'Supervisor de limpieza' : 'Cleaning supervisor'
      });
    }
    
    return matches.sort((a, b) => b.matchScore - a.matchScore);
  };

  if (jobMatches.length > 0) {
    return (
      <div className="job-matching">
        <div className="container">
          <motion.div 
            className="matches-results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="results-header">
              <h1 className="results-title">
                <Target size={32} />
                {language === 'es' ? 'Tus Mejores Coincidencias de Trabajo' : 'Your Best Job Matches'}
              </h1>
              <p className="results-description">
                {language === 'es'
                  ? 'Basado en tus intereses y habilidades, aquí están los trabajos que mejor se adaptan a ti'
                  : 'Based on your interests and skills, here are the jobs that best fit you'
                }
              </p>
            </div>

            <div className="matches-grid">
              {jobMatches.map((match, index) => (
                <motion.div
                  key={match.title}
                  className="match-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="match-header">
                    <h3 className="match-title">{match.title}</h3>
                    <div className="match-score">
                      <span className="score-number">{match.matchScore}%</span>
                      <span className="score-label">{language === 'es' ? 'Coincidencia' : 'Match'}</span>
                    </div>
                  </div>
                  
                  <div className="match-industry">{match.industry}</div>
                  <p className="match-description">{match.description}</p>
                  
                  <div className="match-details">
                    <div className="detail-item">
                      <strong>{language === 'es' ? 'Habilidades Requeridas:' : 'Required Skills:'}</strong>
                      <ul>
                        {match.requiredSkills.map(skill => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="detail-item">
                      <strong>{language === 'es' ? 'Capacitación Necesaria:' : 'Training Needed:'}</strong>
                      <ul>
                        {match.trainingNeeded.map(training => (
                          <li key={training}>{training}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="detail-item">
                      <strong>{language === 'es' ? 'Salario:' : 'Salary:'}</strong>
                      <span>{match.salary}</span>
                    </div>
                    
                    <div className="detail-item">
                      <strong>{language === 'es' ? 'Crecimiento:' : 'Growth:'}</strong>
                      <span>{match.growth}</span>
                    </div>
                  </div>
                  
                  <div className="match-actions">
                    <button className="btn btn-primary">
                      {language === 'es' ? 'Crear CV para este Trabajo' : 'Create Resume for This Job'}
                    </button>
                    <button className="btn btn-secondary">
                      {language === 'es' ? 'Encontrar Capacitación' : 'Find Training'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="results-actions">
              <button 
                onClick={() => {
                  setJobMatches([]);
                  setCurrentStep(1);
                  setMatchingData({
                    interests: [],
                    skills: [],
                    preferences: [],
                    accessibility: []
                  });
                }} 
                className="btn btn-secondary"
              >
                {language === 'es' ? 'Hacer Otra Evaluación' : 'Take Another Assessment'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="job-matching">
      <div className="container">
        <div className="matching-header">
          <h1 className="page-title">
            <Target size={32} />
            {language === 'es' ? 'Coincidencia de Trabajos' : 'Job & Industry Skill Matching'}
          </h1>
          <p className="page-description">
            {language === 'es'
              ? 'Encuentra trabajos que coincidan con tus habilidades e intereses'
              : 'Find jobs that match your skills and interests'
            }
          </p>
        </div>

        <div className="matching-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
          <p className="progress-text">
            {language === 'es' ? 'Paso' : 'Step'} {currentStep} {language === 'es' ? 'de' : 'of'} {steps.length}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            className="matching-step"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="step-content">
              <h2 className="step-title">{currentStepData?.title}</h2>
              <p className="step-description">{currentStepData?.description}</p>

              <div className="options-grid">
                {currentStepData?.options.map(option => (
                  <button
                    key={option.id}
                    className={`option-card ${matchingData[currentStepData.type as keyof MatchingData].includes(option.id) ? 'selected' : ''}`}
                    onClick={() => toggleSelection(currentStepData.type as keyof MatchingData, option.id)}
                  >
                    {option.icon && <div className="option-icon">{option.icon}</div>}
                    <span className="option-label">{option.label}</span>
                    {matchingData[currentStepData.type as keyof MatchingData].includes(option.id) && (
                      <CheckCircle size={20} className="check-icon" />
                    )}
                  </button>
                ))}
              </div>

              <div className="step-actions">
                {currentStep > 1 && (
                  <button onClick={prevStep} className="btn btn-secondary">
                    <ArrowLeft size={20} />
                    {language === 'es' ? 'Anterior' : 'Previous'}
                  </button>
                )}
                
                {currentStep < steps.length ? (
                  <button 
                    onClick={nextStep} 
                    className="btn btn-primary"
                    disabled={currentStepData ? matchingData[currentStepData.type as keyof MatchingData].length === 0 : true}
                  >
                    {language === 'es' ? 'Siguiente' : 'Next'}
                    <ArrowRight size={20} />
                  </button>
                ) : (
                  <button 
                    onClick={analyzeMatches} 
                    className="btn btn-primary"
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="loading-spinner" />
                        {language === 'es' ? 'Analizando...' : 'Analyzing...'}
                      </>
                    ) : (
                      <>
                        <Target size={20} />
                        {language === 'es' ? 'Encontrar Mi Mejor Coincidencia' : 'Find My Best Job Match'}
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default JobMatching;
