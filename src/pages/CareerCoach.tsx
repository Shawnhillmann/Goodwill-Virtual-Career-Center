import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Send, 
  User, 
  Bot,
  Sparkles,
  Lightbulb,
  Target,
  Heart
} from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './CareerCoach.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const CareerCoach: React.FC = () => {
  const { speak, language } = useAccessibility();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    {
      text: language === 'es' ? '¿Cómo puedo empezar mi búsqueda de trabajo?' : 'How can I start my job search?',
      icon: <Target size={16} />
    },
    {
      text: language === 'es' ? '¿Qué habilidades son importantes para conseguir trabajo?' : 'What skills are important for getting a job?',
      icon: <Sparkles size={16} />
    },
    {
      text: language === 'es' ? '¿Cómo puedo mejorar mi CV?' : 'How can I improve my resume?',
      icon: <Heart size={16} />
    },
    {
      text: language === 'es' ? '¿Qué tipos de trabajos están disponibles?' : 'What types of jobs are available?',
      icon: <Lightbulb size={16} />
    }
  ];

  useEffect(() => {
    // Welcome message
    const welcomeMessage: Message = {
      id: '1',
      text: language === 'es' 
        ? '¡Hola! Soy tu coach de carrera de Goodwill. Estoy aquí para ayudarte a alcanzar tus metas profesionales. ¿En qué puedo ayudarte hoy?'
        : 'Hello! I\'m your Goodwill career coach. I\'m here to help you reach your career goals. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    speak(welcomeMessage.text);
  }, [speak, language]);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const lowerMessage = userMessage.toLowerCase();
    
    // Simple response logic - in a real app, this would connect to an AI service
    if (lowerMessage.includes('búsqueda') || lowerMessage.includes('search') || lowerMessage.includes('start')) {
      return language === 'es'
        ? '¡Excelente pregunta! Para empezar tu búsqueda de trabajo, te recomiendo estos pasos: 1) Identifica tus habilidades e intereses, 2) Crea un CV profesional, 3) Busca trabajos en tu área, 4) Practica para entrevistas. ¿Te gustaría que te ayude con alguno de estos pasos?'
        : 'Great question! To start your job search, I recommend these steps: 1) Identify your skills and interests, 2) Create a professional resume, 3) Search for jobs in your area, 4) Practice for interviews. Would you like help with any of these steps?';
    }
    
    if (lowerMessage.includes('habilidades') || lowerMessage.includes('skills')) {
      return language === 'es'
        ? '¡Las habilidades más importantes para cualquier trabajo son: comunicación, trabajo en equipo, puntualidad, responsabilidad, y una actitud positiva! También es importante ser confiable y tener ganas de aprender. ¿Cuáles de estas habilidades crees que tienes más fuertes?'
        : 'The most important skills for any job are: communication, teamwork, punctuality, responsibility, and a positive attitude! It\'s also important to be reliable and eager to learn. Which of these skills do you think are your strongest?';
    }
    
    if (lowerMessage.includes('cv') || lowerMessage.includes('resume') || lowerMessage.includes('mejorar')) {
      return language === 'es'
        ? '¡Perfecto! Para mejorar tu CV, asegúrate de incluir: información de contacto clara, experiencia laboral relevante, educación, y habilidades. Te recomiendo usar nuestro generador de CV que te guiará paso a paso. ¿Te gustaría que te ayude a crear uno ahora?'
        : 'Perfect! To improve your resume, make sure to include: clear contact information, relevant work experience, education, and skills. I recommend using our resume generator that will guide you step by step. Would you like me to help you create one now?';
    }
    
    if (lowerMessage.includes('tipos') || lowerMessage.includes('trabajos') || lowerMessage.includes('available') || lowerMessage.includes('jobs')) {
      return language === 'es'
        ? '¡Hay muchos tipos de trabajos disponibles! Algunos ejemplos incluyen: servicio al cliente, limpieza, preparación de alimentos, trabajo de oficina, ventas, y cuidado de niños. ¿Hay algún tipo de trabajo que te interese especialmente?'
        : 'There are many types of jobs available! Some examples include: customer service, cleaning, food preparation, office work, sales, and childcare. Is there a particular type of job that interests you?';
    }
    
    if (lowerMessage.includes('limpiador') || lowerMessage.includes('housekeeper') || lowerMessage.includes('cleaning')) {
      return language === 'es'
        ? '¡Excelente pregunta! Un limpiador mantiene espacios limpios y organizados. Las tareas incluyen limpiar oficinas, hospitales, escuelas o casas. Es un trabajo muy importante que requiere atención al detalle y confiabilidad. ¿Te interesa este tipo de trabajo?'
        : 'Great question! A housekeeper keeps spaces clean and organized. Tasks include cleaning offices, hospitals, schools, or homes. It\'s very important work that requires attention to detail and reliability. Are you interested in this type of work?';
    }
    
    if (lowerMessage.includes('alimentos') || lowerMessage.includes('food') || lowerMessage.includes('cooking')) {
      return language === 'es'
        ? '¡El servicio de alimentos es una industria emocionante! Puedes trabajar como cocinero, servidor, o en preparación de alimentos. Te recomiendo empezar con una certificación de manipulador de alimentos. ¿Te gustaría que te ayude a crear un CV para este campo?'
        : 'Food service is an exciting industry! You can work as a cook, server, or in food preparation. I recommend starting with a food handler certification. Would you like me to help you create a resume for this field?';
    }
    
    if (lowerMessage.includes('oficina') || lowerMessage.includes('office')) {
      return language === 'es'
        ? 'El trabajo de oficina incluye tareas administrativas como contestar teléfonos, archivar documentos, y usar computadoras. Las habilidades importantes son organización, comunicación y conocimientos básicos de computadora. ¿Tienes experiencia con computadoras?'
        : 'Office work includes administrative tasks like answering phones, filing documents, and using computers. Important skills are organization, communication, and basic computer knowledge. Do you have computer experience?';
    }
    
    // Default encouraging response
    return language === 'es'
      ? '¡Gracias por tu pregunta! Estoy aquí para ayudarte en tu camino profesional. ¿Te gustaría que exploremos opciones de trabajo, te ayude con tu CV, o que hablemos sobre capacitación?'
      : 'Thank you for your question! I\'m here to help you on your career journey. Would you like to explore job options, get help with your resume, or talk about training?';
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

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <div className="career-coach">
      <div className="container">
        <div className="coach-header">
          <h1 className="page-title">
            <MessageCircle size={32} />
            {language === 'es' ? 'Chat con Coach de Carrera' : 'Chat with AI Career Coach'}
          </h1>
          <p className="page-description">
            {language === 'es'
              ? 'Habla con un coach de carrera virtual sobre una variedad de temas'
              : 'Chat with a virtual career coach on a variety of topics'
            }
          </p>
        </div>

        <div className="chat-container">
          <div className="chat-messages">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                className={`message ${message.sender}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="message-avatar">
                  {message.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className="message-content">
                  <div className="message-text">{message.text}</div>
                  <div className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                className="message bot typing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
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
              </motion.div>
            )}
            
          </div>

          <div className="quick-questions">
            <h3 className="quick-questions-title">
              {language === 'es' ? 'Preguntas Rápidas:' : 'Quick Questions:'}
            </h3>
            <div className="quick-questions-grid">
              {quickQuestions.map((question, index) => (
                <motion.button
                  key={index}
                  className="quick-question-btn"
                  onClick={() => handleQuickQuestion(question.text)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {question.icon}
                  <span>{question.text}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="chat-input-form">
            <div className="chat-input-container">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={language === 'es' ? 'Escribe tu mensaje aquí...' : 'Type your message here...'}
                className="chat-input"
                disabled={isTyping}
              />
              <button
                type="submit"
                className="send-button"
                disabled={!inputText.trim() || isTyping}
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>

        <div className="coach-tips">
          <h3 className="tips-title">
            <Lightbulb size={24} />
            {language === 'es' ? 'Consejos del Coach' : 'Coach Tips'}
          </h3>
          <div className="tips-grid">
            <div className="tip-card">
              <h4>{language === 'es' ? 'Sé Específico' : 'Be Specific'}</h4>
              <p>
                {language === 'es'
                  ? 'Cuéntame exactamente qué tipo de trabajo te interesa o qué problemas estás enfrentando.'
                  : 'Tell me exactly what type of job interests you or what problems you\'re facing.'
                }
              </p>
            </div>
            <div className="tip-card">
              <h4>{language === 'es' ? 'Pregunta Todo' : 'Ask Everything'}</h4>
              <p>
                {language === 'es'
                  ? 'No hay preguntas tontas. Estoy aquí para ayudarte con cualquier duda sobre carreras.'
                  : 'There are no silly questions. I\'m here to help with any career-related questions.'
                }
              </p>
            </div>
            <div className="tip-card">
              <h4>{language === 'es' ? 'Mantén la Positividad' : 'Stay Positive'}</h4>
              <p>
                {language === 'es'
                  ? 'Cada paso hacia tu meta es un logro. Celebra tus pequeños éxitos.'
                  : 'Every step toward your goal is an achievement. Celebrate your small wins.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerCoach;
