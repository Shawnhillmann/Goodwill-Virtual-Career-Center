import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  FileText, 
  MapPin, 
  MessageCircle,
  Send,
  User,
  Bot,
  Star,
  TrendingUp,
  Users,
  Heart,
  Brain,
  Sparkles,
  Scissors,
  Briefcase,
  ShoppingBag,
  HelpCircle,
  Baby,
  Monitor,
  Phone,
  Utensils
} from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './IndustryDetail.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface Industry {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  overview: string;
  sampleJobs: string[];
  requiredSkills: string[];
  certifications: string[];
  salary: string;
  growth: string;
}

const IndustryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { speak, language } = useAccessibility();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const industries: Record<string, Industry> = {
    childcare: {
      id: 'childcare',
      name: language === 'es' ? 'Cuidado Infantil' : 'Child Care',
      description: language === 'es' ? 'Trabajar con niños y familias' : 'Working with children and families',
      icon: <Baby size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es' 
        ? 'El cuidado infantil involucra trabajar con niños en guarderías, escuelas, o en hogares. Puedes trabajar como asistente de maestro, cuidador, o en programas después de la escuela.'
        : 'Child care involves working with children in daycares, schools, or homes. You can work as a teacher assistant, caregiver, or in after-school programs.',
      sampleJobs: [
        language === 'es' ? 'Asistente de Maestro' : 'Teacher Assistant',
        language === 'es' ? 'Cuidador de Niños' : 'Child Care Worker',
        language === 'es' ? 'Asistente de Programa' : 'Program Assistant',
        language === 'es' ? 'Supervisor de Recreación' : 'Recreation Supervisor'
      ],
      requiredSkills: [
        language === 'es' ? 'Paciencia' : 'Patience',
        language === 'es' ? 'Comunicación' : 'Communication',
        language === 'es' ? 'Creatividad' : 'Creativity',
        language === 'es' ? 'Responsabilidad' : 'Responsibility'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Primeros Auxilios' : 'First Aid Certification',
        language === 'es' ? 'Certificación de Cuidado Infantil' : 'Child Care Certification'
      ],
      salary: language === 'es' ? '$12-18 por hora' : '$12-18 per hour',
      growth: language === 'es' ? 'Oportunidades de supervisión y educación' : 'Supervision and education opportunities'
    },
    computers: {
      id: 'computers',
      name: language === 'es' ? 'Computadoras / TI' : 'Computers / IT',
      description: language === 'es' ? 'Tecnología y sistemas informáticos' : 'Technology and computer systems',
      icon: <Monitor size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El trabajo en TI incluye soporte técnico, administración de sistemas, y desarrollo de software. Es una industria en crecimiento con muchas oportunidades.'
        : 'IT work includes technical support, system administration, and software development. It\'s a growing industry with many opportunities.',
      sampleJobs: [
        language === 'es' ? 'Soporte Técnico' : 'Technical Support',
        language === 'es' ? 'Administrador de Sistemas' : 'System Administrator',
        language === 'es' ? 'Desarrollador Web' : 'Web Developer',
        language === 'es' ? 'Analista de Datos' : 'Data Analyst'
      ],
      requiredSkills: [
        language === 'es' ? 'Conocimientos de Computadora' : 'Computer Skills',
        language === 'es' ? 'Resolución de Problemas' : 'Problem Solving',
        language === 'es' ? 'Atención al Detalle' : 'Attention to Detail',
        language === 'es' ? 'Aprendizaje Continuo' : 'Continuous Learning'
      ],
      certifications: [
        language === 'es' ? 'Certificación CompTIA A+' : 'CompTIA A+ Certification',
        language === 'es' ? 'Certificación Microsoft' : 'Microsoft Certification'
      ],
      salary: language === 'es' ? '$18-35 por hora' : '$18-35 per hour',
      growth: language === 'es' ? 'Crecimiento rápido en la industria' : 'Rapid industry growth'
    },
    customerservice: {
      id: 'customerservice',
      name: language === 'es' ? 'Servicio al Cliente' : 'Customer Service',
      description: language === 'es' ? 'Ayudar a los clientes por teléfono o en persona' : 'Helping customers by phone or in person',
      icon: <Phone size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El servicio al cliente involucra ayudar a los clientes con sus preguntas y problemas. Puedes trabajar en centros de llamadas, tiendas, o en línea.'
        : 'Customer service involves helping customers with their questions and issues. You can work in call centers, stores, or online.',
      sampleJobs: [
        language === 'es' ? 'Representante de Atención al Cliente' : 'Customer Service Representative',
        language === 'es' ? 'Especialista de Soporte' : 'Support Specialist',
        language === 'es' ? 'Asistente de Ventas' : 'Sales Assistant',
        language === 'es' ? 'Agente de Call Center' : 'Call Center Agent'
      ],
      requiredSkills: [
        language === 'es' ? 'Comunicación' : 'Communication',
        language === 'es' ? 'Paciencia' : 'Patience',
        language === 'es' ? 'Resolución de Problemas' : 'Problem Solving',
        language === 'es' ? 'Empatía' : 'Empathy'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Servicio al Cliente' : 'Customer Service Certification',
        language === 'es' ? 'Entrenamiento de Comunicación' : 'Communication Training'
      ],
      salary: language === 'es' ? '$15-22 por hora' : '$15-22 per hour',
      growth: language === 'es' ? 'Oportunidades de supervisión y gestión' : 'Supervision and management opportunities'
    },
    foodservice: {
      id: 'foodservice',
      name: language === 'es' ? 'Servicio de Alimentos' : 'Food Service',
      description: language === 'es' ? 'Preparar y servir alimentos' : 'Preparing and serving food',
      icon: <Utensils size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El servicio de alimentos incluye preparar, cocinar y servir comida en restaurantes, cafeterías, hospitales y escuelas.'
        : 'Food service includes preparing, cooking, and serving food in restaurants, cafeterias, hospitals, and schools.',
      sampleJobs: [
        language === 'es' ? 'Cocinero de Línea' : 'Line Cook',
        language === 'es' ? 'Servidor' : 'Server',
        language === 'es' ? 'Preparador de Alimentos' : 'Food Preparer',
        language === 'es' ? 'Cajero de Restaurante' : 'Restaurant Cashier'
      ],
      requiredSkills: [
        language === 'es' ? 'Habilidades Culinarias' : 'Culinary Skills',
        language === 'es' ? 'Trabajo en Equipo' : 'Teamwork',
        language === 'es' ? 'Atención al Cliente' : 'Customer Service',
        language === 'es' ? 'Higiene' : 'Hygiene'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Manipulador de Alimentos' : 'Food Handler Certification',
        language === 'es' ? 'Certificación de Seguridad Alimentaria' : 'Food Safety Certification'
      ],
      salary: language === 'es' ? '$12-20 por hora' : '$12-20 per hour',
      growth: language === 'es' ? 'Chef principal o gerente de restaurante' : 'Head chef or restaurant manager'
    },
    housekeeping: {
      id: 'housekeeping',
      name: language === 'es' ? 'Limpieza' : 'Housekeeping',
      description: language === 'es' ? 'Mantener espacios limpios y organizados' : 'Keeping spaces clean and organized',
      icon: <Sparkles size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'La limpieza involucra mantener hoteles, oficinas, hospitales y hogares limpios y organizados. Es un trabajo muy importante y respetado.'
        : 'Housekeeping involves keeping hotels, offices, hospitals, and homes clean and organized. It\'s very important and respected work.',
      sampleJobs: [
        language === 'es' ? 'Limpiador de Oficinas' : 'Office Cleaner',
        language === 'es' ? 'Limpiador de Hoteles' : 'Hotel Housekeeper',
        language === 'es' ? 'Limpiador de Hospitales' : 'Hospital Housekeeper',
        language === 'es' ? 'Limpiador Residencial' : 'Residential Cleaner'
      ],
      requiredSkills: [
        language === 'es' ? 'Atención al Detalle' : 'Attention to Detail',
        language === 'es' ? 'Confiabilidad' : 'Reliability',
        language === 'es' ? 'Organización' : 'Organization',
        language === 'es' ? 'Eficiencia' : 'Efficiency'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Limpieza' : 'Cleaning Certification',
        language === 'es' ? 'Entrenamiento de Productos' : 'Product Training'
      ],
      salary: language === 'es' ? '$13-18 por hora' : '$13-18 per hour',
      growth: language === 'es' ? 'Supervisor de limpieza o gerente' : 'Cleaning supervisor or manager'
    },
    humanservices: {
      id: 'humanservices',
      name: language === 'es' ? 'Servicios Humanos' : 'Human Services',
      description: language === 'es' ? 'Ayudar a personas que necesitan apoyo' : 'Helping people who need support',
      icon: <Heart size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'Los servicios humanos involucran ayudar a personas con necesidades especiales, adultos mayores, o personas en situaciones difíciles.'
        : 'Human services involve helping people with special needs, elderly adults, or people in difficult situations.',
      sampleJobs: [
        language === 'es' ? 'Asistente de Cuidado Personal' : 'Personal Care Assistant',
        language === 'es' ? 'Trabajador Social' : 'Social Worker',
        language === 'es' ? 'Asistente de Rehabilitación' : 'Rehabilitation Assistant',
        language === 'es' ? 'Coordinador de Casos' : 'Case Coordinator'
      ],
      requiredSkills: [
        language === 'es' ? 'Empatía' : 'Empathy',
        language === 'es' ? 'Comunicación' : 'Communication',
        language === 'es' ? 'Paciencia' : 'Patience',
        language === 'es' ? 'Compasión' : 'Compassion'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Cuidado Personal' : 'Personal Care Certification',
        language === 'es' ? 'Entrenamiento de Servicios Humanos' : 'Human Services Training'
      ],
      salary: language === 'es' ? '$14-22 por hora' : '$14-22 per hour',
      growth: language === 'es' ? 'Coordinador de servicios o supervisor' : 'Service coordinator or supervisor'
    },
    janitorial: {
      id: 'janitorial',
      name: language === 'es' ? 'Limpieza de Oficinas' : 'Janitorial',
      description: language === 'es' ? 'Limpieza y mantenimiento de edificios' : 'Cleaning and building maintenance',
      icon: <Scissors size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El trabajo de limpieza de oficinas incluye mantener edificios comerciales, escuelas y otros espacios públicos limpios y en buen estado.'
        : 'Janitorial work includes keeping commercial buildings, schools, and other public spaces clean and well-maintained.',
      sampleJobs: [
        language === 'es' ? 'Conserje' : 'Janitor',
        language === 'es' ? 'Limpiador de Edificios' : 'Building Cleaner',
        language === 'es' ? 'Mantenimiento' : 'Maintenance Worker',
        language === 'es' ? 'Limpiador de Escuelas' : 'School Custodian'
      ],
      requiredSkills: [
        language === 'es' ? 'Confiabilidad' : 'Reliability',
        language === 'es' ? 'Atención al Detalle' : 'Attention to Detail',
        language === 'es' ? 'Habilidades Manuales' : 'Manual Skills',
        language === 'es' ? 'Responsabilidad' : 'Responsibility'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Limpieza' : 'Cleaning Certification',
        language === 'es' ? 'Entrenamiento de Seguridad' : 'Safety Training'
      ],
      salary: language === 'es' ? '$12-17 por hora' : '$12-17 per hour',
      growth: language === 'es' ? 'Supervisor de mantenimiento' : 'Maintenance supervisor'
    },
    officework: {
      id: 'officework',
      name: language === 'es' ? 'Trabajo de Oficina' : 'Office Work',
      description: language === 'es' ? 'Trabajo administrativo y de oficina' : 'Administrative and office work',
      icon: <Briefcase size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El trabajo de oficina incluye tareas administrativas como contestar teléfonos, archivar documentos, usar computadoras y organizar información.'
        : 'Office work includes administrative tasks like answering phones, filing documents, using computers, and organizing information.',
      sampleJobs: [
        language === 'es' ? 'Asistente Administrativo' : 'Administrative Assistant',
        language === 'es' ? 'Recepcionista' : 'Receptionist',
        language === 'es' ? 'Clerk de Oficina' : 'Office Clerk',
        language === 'es' ? 'Asistente de Datos' : 'Data Entry Clerk'
      ],
      requiredSkills: [
        language === 'es' ? 'Organización' : 'Organization',
        language === 'es' ? 'Habilidades de Computadora' : 'Computer Skills',
        language === 'es' ? 'Comunicación' : 'Communication',
        language === 'es' ? 'Atención al Detalle' : 'Attention to Detail'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Microsoft Office' : 'Microsoft Office Certification',
        language === 'es' ? 'Entrenamiento Administrativo' : 'Administrative Training'
      ],
      salary: language === 'es' ? '$15-25 por hora' : '$15-25 per hour',
      growth: language === 'es' ? 'Gerente administrativo o supervisor' : 'Administrative manager or supervisor'
    },
    retail: {
      id: 'retail',
      name: language === 'es' ? 'Ventas Minoristas' : 'Retail Work',
      description: language === 'es' ? 'Vender productos en tiendas' : 'Selling products in stores',
      icon: <ShoppingBag size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'El trabajo minorista involucra vender productos, ayudar a los clientes y mantener las tiendas organizadas. Es una excelente manera de desarrollar habilidades de servicio al cliente.'
        : 'Retail work involves selling products, helping customers, and keeping stores organized. It\'s an excellent way to develop customer service skills.',
      sampleJobs: [
        language === 'es' ? 'Cajero' : 'Cashier',
        language === 'es' ? 'Vendedor' : 'Sales Associate',
        language === 'es' ? 'Asistente de Tienda' : 'Store Assistant',
        language === 'es' ? 'Reponedor' : 'Stock Clerk'
      ],
      requiredSkills: [
        language === 'es' ? 'Atención al Cliente' : 'Customer Service',
        language === 'es' ? 'Comunicación' : 'Communication',
        language === 'es' ? 'Organización' : 'Organization',
        language === 'es' ? 'Trabajo en Equipo' : 'Teamwork'
      ],
      certifications: [
        language === 'es' ? 'Certificación de Ventas' : 'Sales Certification',
        language === 'es' ? 'Entrenamiento de Servicio al Cliente' : 'Customer Service Training'
      ],
      salary: language === 'es' ? '$12-18 por hora' : '$12-18 per hour',
      growth: language === 'es' ? 'Gerente de tienda o supervisor' : 'Store manager or supervisor'
    },
    other: {
      id: 'other',
      name: language === 'es' ? 'Otros Trabajos' : 'Other Jobs',
      description: language === 'es' ? 'Explorar más opciones de carrera' : 'Explore more career options',
      icon: <HelpCircle size={32} />,
      color: 'var(--goodwill-blue)',
      overview: language === 'es'
        ? 'Hay muchas otras opciones de carrera disponibles. Te recomendamos hablar con un coach de carrera para explorar todas las posibilidades.'
        : 'There are many other career options available. We recommend talking to a career coach to explore all possibilities.',
      sampleJobs: [
        language === 'es' ? 'Conductor' : 'Driver',
        language === 'es' ? 'Trabajador de Almacén' : 'Warehouse Worker',
        language === 'es' ? 'Trabajador de Construcción' : 'Construction Worker',
        language === 'es' ? 'Trabajador de Manufactura' : 'Manufacturing Worker'
      ],
      requiredSkills: [
        language === 'es' ? 'Confiabilidad' : 'Reliability',
        language === 'es' ? 'Trabajo Físico' : 'Physical Work',
        language === 'es' ? 'Puntualidad' : 'Punctuality',
        language === 'es' ? 'Trabajo en Equipo' : 'Teamwork'
      ],
      certifications: [
        language === 'es' ? 'Licencia de Conducir' : 'Driver\'s License',
        language === 'es' ? 'Certificaciones Específicas' : 'Specific Certifications'
      ],
      salary: language === 'es' ? '$12-25 por hora' : '$12-25 per hour',
      growth: language === 'es' ? 'Oportunidades de supervisión' : 'Supervision opportunities'
    }
  };

  const industry = industries[id || 'other'];

  useEffect(() => {
    if (industry) {
      const welcomeText = language === 'es'
        ? `Bienvenido a la página de ${industry.name}. ¿Te gustaría saber más sobre este campo?`
        : `Welcome to the ${industry.name} page. Would you like to know more about this field?`;
      speak(welcomeText);
    }
  }, [industry, speak, language]);

  // Ensure page scrolls to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
    // Prevent any auto-scroll behavior
    document.body.style.scrollBehavior = 'auto';
    return () => {
      document.body.style.scrollBehavior = '';
    };
  }, []);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('trabajo') || lowerMessage.includes('job') || lowerMessage.includes('empleo')) {
      return language === 'es'
        ? `¡Excelente! En ${industry.name} hay muchas oportunidades. Los trabajos más comunes incluyen ${industry.sampleJobs.slice(0, 2).join(', ')}. ¿Te gustaría que te ayude a crear un CV para este campo?`
        : `Great! In ${industry.name} there are many opportunities. The most common jobs include ${industry.sampleJobs.slice(0, 2).join(', ')}. Would you like me to help you create a resume for this field?`;
    }
    
    if (lowerMessage.includes('habilidades') || lowerMessage.includes('skills')) {
      return language === 'es'
        ? `Las habilidades más importantes para ${industry.name} son: ${industry.requiredSkills.join(', ')}. ¿Tienes alguna de estas habilidades?`
        : `The most important skills for ${industry.name} are: ${industry.requiredSkills.join(', ')}. Do you have any of these skills?`;
    }
    
    if (lowerMessage.includes('salario') || lowerMessage.includes('salary') || lowerMessage.includes('pago')) {
      return language === 'es'
        ? `En ${industry.name}, el salario típico es ${industry.salary}. Esto puede variar según la experiencia y la ubicación. ¿Te parece bien este rango salarial?`
        : `In ${industry.name}, the typical salary is ${industry.salary}. This can vary based on experience and location. Does this salary range work for you?`;
    }
    
    return language === 'es'
      ? `¡Gracias por tu pregunta sobre ${industry.name}! ¿Te gustaría saber más sobre los trabajos disponibles, las habilidades necesarias, o el salario?`
      : `Thank you for your question about ${industry.name}! Would you like to know more about available jobs, required skills, or salary?`;
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    const aiResponse = await generateAIResponse(text);
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: aiResponse,
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
    speak(aiResponse);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  if (!industry) {
    return (
      <div className="industry-detail">
        <div className="container">
          <div className="error-message">
            <h1>{language === 'es' ? 'Industria no encontrada' : 'Industry not found'}</h1>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={20} />
              {language === 'es' ? 'Volver al Inicio' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="industry-detail">
      <div className="container">
        <div className="industry-header">
          <Link to="/" className="back-button">
            <ArrowLeft size={20} />
            {language === 'es' ? 'Volver' : 'Back'}
          </Link>
          
          <div className="industry-title">
            <div className="industry-icon" style={{ color: industry.color }}>
              {industry.icon}
            </div>
            <div>
              <h1>{industry.name}</h1>
              <p>{industry.description}</p>
            </div>
          </div>
        </div>

        <div className="industry-content">
          <div className="industry-info">
            <div className="info-section">
              <h2>{language === 'es' ? 'Descripción General' : 'Overview'}</h2>
              <p>{industry.overview}</p>
            </div>

            <div className="info-section">
              <h2>{language === 'es' ? 'Trabajos de Ejemplo' : 'Sample Jobs'}</h2>
              <div className="jobs-grid">
                {industry.sampleJobs.map((job, index) => (
                  <div key={index} className="job-item">
                    <Star size={16} />
                    <span>{job}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h2>{language === 'es' ? 'Habilidades Requeridas' : 'Required Skills'}</h2>
              <div className="skills-grid">
                {industry.requiredSkills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <TrendingUp size={16} />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h2>{language === 'es' ? 'Certificaciones Útiles' : 'Helpful Certifications'}</h2>
              <div className="certifications-grid">
                {industry.certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <FileText size={16} />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h2>{language === 'es' ? 'Información Salarial' : 'Salary Information'}</h2>
              <div className="salary-info">
                <div className="salary-item">
                  <strong>{language === 'es' ? 'Salario Típico:' : 'Typical Salary:'}</strong>
                  <span>{industry.salary}</span>
                </div>
                <div className="salary-item">
                  <strong>{language === 'es' ? 'Crecimiento:' : 'Growth:'}</strong>
                  <span>{industry.growth}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="industry-chat">
            <div className="chat-header">
              <h3>
                <MessageCircle size={24} />
                {language === 'es' ? 'Pregúntale al AI: ¿Es' : 'Ask the AI: Is'} {industry.name} {language === 'es' ? 'adecuado para mí?' : 'right for me?'}
              </h3>
            </div>

            <div className="chat-messages">
              {messages.map((message) => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div className="message-avatar">
                    {message.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className="message-content">
                    <div className="message-text">{message.text}</div>
                    <div className="message-time">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="message bot typing">
                  <div className="message-avatar">
                    <Bot size={20} />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="chat-input-form">
              <div className="chat-input-container">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={language === 'es' ? 'Escribe tu pregunta aquí...' : 'Type your question here...'}
                  className="chat-input"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  className="send-button"
                  disabled={!inputText.trim() || isTyping}
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="industry-actions">
          <Link to="/resume-generator" className="btn btn-primary">
            <FileText size={20} />
            {language === 'es' ? 'Crear CV para este Trabajo' : 'Create Resume for This Job'}
          </Link>
          <Link to="/career-coach" className="btn btn-secondary">
            <MessageCircle size={20} />
            {language === 'es' ? 'Hablar con un Coach' : 'Talk to a Coach'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IndustryDetail;
