import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Target, 
  MessageCircle, 
  Baby,
  Monitor,
  Phone,
  Utensils,
  Sparkles,
  Heart,
  Briefcase,
  ShoppingBag,
  SprayCan
} from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import IndustryCard from '../components/IndustryCard';
import './HomePage.css';

const HomePage: React.FC = () => {
  const { speak, language } = useAccessibility();

  useEffect(() => {
    const welcomeText = language === 'es' 
      ? "Bienvenido al Centro de Carreras de Goodwill. ¿Cómo podemos ayudarte hoy?"
      : "Welcome to the Goodwill Career Center. How can we help your career today?";
    speak(welcomeText);
  }, [speak, language]);

  const careerTools = [
    {
      id: 'resume',
      title: language === 'es' ? 'Generador de CV' : 'Resume Generator',
      description: language === 'es' 
        ? 'Crea un CV profesional paso a paso con ayuda personalizada'
        : 'Create a professional resume step-by-step with personalized guidance',
      icon: <FileText size={48} />,
      color: 'var(--goodwill-blue)',
      link: '/resume-generator',
      cta: language === 'es' ? 'Crear Mi CV' : 'Create My Resume'
    },
    {
      id: 'matching',
      title: language === 'es' ? 'Coincidencia de Trabajos' : 'Job & Industry Skill Matching',
      description: language === 'es'
        ? 'Encuentra trabajos que coincidan con tus habilidades e intereses'
        : 'Find jobs that match your skills and interests',
      icon: <Target size={48} />,
      color: 'var(--goodwill-blue)',
      link: '/job-matching',
      cta: language === 'es' ? 'Encontrar Mi Mejor Coincidencia' : 'Find My Best Job Match'
    },
    {
      id: 'coach',
      title: language === 'es' ? 'Chat con Coach de Carrera' : 'Chat with an AI Career Coach',
      description: language === 'es'
        ? 'Habla con un coach de carrera amigable y alentador'
        : 'Chat with a friendly and encouraging career coach',
      icon: <MessageCircle size={48} />,
      color: 'var(--goodwill-blue)',
      link: '/career-coach',
      cta: language === 'es' ? 'Comenzar Chat Ahora' : 'Start Chatting Now'
    }
  ];

  const industries = [
    {
      id: 'childcare',
      name: language === 'es' ? 'Cuidado Infantil' : 'Child Care',
      description: language === 'es' ? 'Trabajar con niños y familias' : 'Working with children and families',
      icon: <Baby size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'computers',
      name: language === 'es' ? 'Computadoras / TI' : 'Computers / IT',
      description: language === 'es' ? 'Tecnología y sistemas informáticos' : 'Technology and computer systems',
      icon: <Monitor size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'customerservice',
      name: language === 'es' ? 'Servicio al Cliente' : 'Customer Service',
      description: language === 'es' ? 'Ayudar a los clientes por teléfono o en persona' : 'Helping customers by phone or in person',
      icon: <Phone size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'foodservice',
      name: language === 'es' ? 'Servicio de Alimentos' : 'Food Service',
      description: language === 'es' ? 'Preparar y servir alimentos' : 'Preparing and serving food',
      icon: <Utensils size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'housekeeping',
      name: language === 'es' ? 'Limpieza' : 'Housekeeping',
      description: language === 'es' ? 'Mantener espacios limpios y organizados' : 'Keeping spaces clean and organized',
      icon: <Sparkles size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'humanservices',
      name: language === 'es' ? 'Servicios Humanos' : 'Human Services',
      description: language === 'es' ? 'Ayudar a personas que necesitan apoyo' : 'Helping people who need support',
      icon: <Heart size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'janitorial',
      name: language === 'es' ? 'Limpieza de Oficinas' : 'Janitorial',
      description: language === 'es' ? 'Limpieza y mantenimiento de edificios' : 'Cleaning and building maintenance',
      icon: <SprayCan size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'officework',
      name: language === 'es' ? 'Trabajo de Oficina' : 'Office Work',
      description: language === 'es' ? 'Trabajo administrativo y de oficina' : 'Administrative and office work',
      icon: <Briefcase size={32} />,
      color: 'var(--goodwill-blue)'
    },
    {
      id: 'retail',
      name: language === 'es' ? 'Ventas Minoristas' : 'Retail Work',
      description: language === 'es' ? 'Vender productos en tiendas' : 'Selling products in stores',
      icon: <ShoppingBag size={32} />,
      color: 'var(--goodwill-blue)'
    },
    
  ];

  return (
    <div className="homepage">
      {/* Career Tools Section */}
      <section className="career-tools">
        <div className="container">
          <h2 className="section-title">
            {language === 'es' ? '¿Cómo podemos ayudarte con tu carrera hoy?' : 'How can we help your career today?'}
          </h2>
          <div className="tools-grid">
                         {careerTools.map((tool, index) => (
               <Link to={tool.link} key={tool.id}>
                 <motion.div
                   className="tool-card"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.6, delay: index * 0.1 }}
                   whileHover={{ y: -5 }}
                 >
                                 <div className="tool-icon" style={{ color: tool.color }}>
                   {tool.icon}
                 </div>
                 <h3 className="tool-title">{tool.title}</h3>
                                  <p className="tool-description">{tool.description}</p>
                 </motion.div>
               </Link>
             ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="industries">
        <div className="container">
                     <h2 className="section-title">
             {language === 'es' 
               ? 'Explorar Industrias de Carrera Comunes'
               : 'Explore Common Career Industries'
             }
           </h2>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <Link to={`/industry/${industry.id}`} key={industry.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <IndustryCard industry={industry} />
                </motion.div>
              </Link>
            ))}
          </div>
          
          {/* Other Jobs Button */}
          <div className="other-jobs-container">
            <Link to="/other-jobs" className="btn btn-secondary btn-large">
              {language === 'es' ? 'Explorar Más Opciones' : 'Explore More Options'}
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="cta-title">
              {language === 'es' 
                ? 'Encuentra tu centro de carreras más cercano'
                : 'Find your nearest career center'
              }
            </h2>
            <div className="cta-buttons">
              <Link to="/career-centers" className="btn btn-primary btn-large">
                {language === 'es' ? 'Ver Centros de Carreras' : 'View Career Centers'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
