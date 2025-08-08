import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  ArrowLeft, 
  ArrowRight, 
  Download, 
  Printer, 
  Mail,
  User,
  Briefcase,
  Award,
  MapPin,
  Phone,
  Mail as MailIcon
} from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './ResumeGenerator.css';

interface ResumeData {
  jobTitle: string;
  workExperience: string;
  skills: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  certifications: string;
}

const ResumeGenerator: React.FC = () => {
  const { speak, language } = useAccessibility();
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState<ResumeData>({
    jobTitle: '',
    workExperience: '',
    skills: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    certifications: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeGenerated, setResumeGenerated] = useState(false);

  const steps = [
    {
      id: 1,
      title: language === 'es' ? '¿Para qué trabajo estás aplicando?' : 'What job are you applying for?',
      description: language === 'es' 
        ? 'Cuéntanos sobre el puesto que te interesa'
        : 'Tell us about the position you\'re interested in',
      field: 'jobTitle',
      placeholder: language === 'es' ? 'Ej: Cajero, Cocineros, Limpiador...' : 'e.g., Cashier, Cook, Cleaner...'
    },
    {
      id: 2,
      title: language === 'es' ? '¿Dónde has trabajado antes?' : 'Where have you worked before?',
      description: language === 'es'
        ? 'Describe tu experiencia laboral previa'
        : 'Describe your previous work experience',
      field: 'workExperience',
      placeholder: language === 'es' 
        ? 'Ej: Trabajé como cajero en Walmart por 2 años...'
        : 'e.g., I worked as a cashier at Walmart for 2 years...'
    },
    {
      id: 3,
      title: language === 'es' ? '¿Cuáles son tus mejores habilidades?' : 'What are your top skills?',
      description: language === 'es'
        ? 'Menciona las habilidades que tienes'
        : 'List the skills you have',
      field: 'skills',
      placeholder: language === 'es'
        ? 'Ej: Atención al cliente, trabajo en equipo, puntualidad...'
        : 'e.g., Customer service, teamwork, punctuality...'
    },
    {
      id: 4,
      title: language === 'es' ? 'Información Personal' : 'Personal Information',
      description: language === 'es'
        ? 'Completa tu información de contacto'
        : 'Complete your contact information',
      fields: ['name', 'email', 'phone', 'address']
    },
    {
      id: 5,
      title: language === 'es' ? 'Educación y Certificaciones' : 'Education & Certifications',
      description: language === 'es'
        ? 'Agrega tu educación y certificaciones'
        : 'Add your education and certifications',
      fields: ['education', 'certifications']
    }
  ];

  const currentStepData = steps.find(step => step.id === currentStep);

  useEffect(() => {
    if (currentStepData) {
      speak(currentStepData.title);
    }
  }, [currentStepData, speak]);

  const handleInputChange = (field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      [field]: value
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

  const generateResume = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    setResumeGenerated(true);
    speak(language === 'es' ? 'Tu CV ha sido generado exitosamente' : 'Your resume has been generated successfully');
  };

  const downloadResume = () => {
    const element = document.createElement('a');
    const file = new Blob([generateResumeText()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${resumeData.name || 'resume'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const printResume = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(generateResumeHTML());
      printWindow.document.close();
      printWindow.print();
    }
  };

  const emailResume = () => {
    const subject = encodeURIComponent('My Resume from Goodwill Career Center');
    const body = encodeURIComponent(generateResumeText());
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  const generateResumeText = () => {
    return `
${resumeData.name || 'Your Name'}
${resumeData.address || 'Your Address'}
${resumeData.phone || 'Your Phone'} | ${resumeData.email || 'Your Email'}

OBJECTIVE
Seeking a position as ${resumeData.jobTitle || 'a professional'} where I can utilize my skills and experience.

WORK EXPERIENCE
${resumeData.workExperience || 'Your work experience will appear here'}

SKILLS
${resumeData.skills || 'Your skills will appear here'}

EDUCATION
${resumeData.education || 'Your education will appear here'}

CERTIFICATIONS
${resumeData.certifications || 'Your certifications will appear here'}

Generated by Goodwill Career Center
    `.trim();
  };

  const generateResumeHTML = () => {
    return `
<!DOCTYPE html>
<html>
<head>
    <title>Resume - ${resumeData.name}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        h1 { color: #0066CC; border-bottom: 2px solid #0066CC; }
        .section { margin: 20px 0; }
        .contact { margin-bottom: 30px; }
    </style>
</head>
<body>
    <h1>${resumeData.name || 'Your Name'}</h1>
    <div class="contact">
        ${resumeData.address || 'Your Address'}<br>
        ${resumeData.phone || 'Your Phone'} | ${resumeData.email || 'Your Email'}
    </div>
    
    <div class="section">
        <h2>OBJECTIVE</h2>
        <p>Seeking a position as ${resumeData.jobTitle || 'a professional'} where I can utilize my skills and experience.</p>
    </div>
    
    <div class="section">
        <h2>WORK EXPERIENCE</h2>
        <p>${resumeData.workExperience || 'Your work experience will appear here'}</p>
    </div>
    
    <div class="section">
        <h2>SKILLS</h2>
        <p>${resumeData.skills || 'Your skills will appear here'}</p>
    </div>
    
    <div class="section">
        <h2>EDUCATION</h2>
        <p>${resumeData.education || 'Your education will appear here'}</p>
    </div>
    
    <div class="section">
        <h2>CERTIFICATIONS</h2>
        <p>${resumeData.certifications || 'Your certifications will appear here'}</p>
    </div>
    
    <div style="margin-top: 40px; font-size: 12px; color: #666;">
        Generated by Goodwill Career Center
    </div>
</body>
</html>
    `;
  };

  if (resumeGenerated) {
    return (
      <div className="resume-generator">
        <div className="container">
          <motion.div 
            className="resume-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="success-icon">
              <FileText size={64} />
            </div>
            <h1 className="success-title">
              {language === 'es' ? '¡Tu CV está listo!' : 'Your Resume is Ready!'}
            </h1>
            <p className="success-description">
              {language === 'es'
                ? 'Tu CV profesional ha sido generado. Puedes descargarlo, imprimirlo o enviarlo por correo.'
                : 'Your professional resume has been generated. You can download, print, or email it.'
              }
            </p>
            
            <div className="resume-preview">
              <pre className="resume-text">{generateResumeText()}</pre>
            </div>
            
            <div className="resume-actions">
              <button onClick={downloadResume} className="btn btn-primary">
                <Download size={20} />
                {language === 'es' ? 'Descargar' : 'Download'}
              </button>
              <button onClick={printResume} className="btn btn-secondary">
                <Printer size={20} />
                {language === 'es' ? 'Imprimir' : 'Print'}
              </button>
              <button onClick={emailResume} className="btn btn-secondary">
                <Mail size={20} />
                {language === 'es' ? 'Enviar por Email' : 'Email'}
              </button>
            </div>
            
            <button 
              onClick={() => {
                setResumeGenerated(false);
                setCurrentStep(1);
                setResumeData({
                  jobTitle: '',
                  workExperience: '',
                  skills: '',
                  name: '',
                  email: '',
                  phone: '',
                  address: '',
                  education: '',
                  certifications: ''
                });
              }} 
              className="btn btn-secondary"
            >
              {language === 'es' ? 'Crear Otro CV' : 'Create Another Resume'}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="resume-generator">
      <div className="container">
        <div className="resume-header">
          <h1 className="page-title">
            <FileText size={32} />
            {language === 'es' ? 'Generador de CV' : 'Resume Generator'}
          </h1>
          <p className="page-description">
            {language === 'es'
              ? 'Crea un CV profesional paso a paso con ayuda personalizada'
              : 'Create a professional resume step-by-step with personalized guidance'
            }
          </p>
        </div>

        <div className="resume-progress">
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
            className="resume-step"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="step-content">
              <h2 className="step-title">{currentStepData?.title}</h2>
              <p className="step-description">{currentStepData?.description}</p>

              <div className="step-form">
                {currentStepData?.field ? (
                  <div className="form-group">
                    <textarea
                      value={resumeData[currentStepData.field as keyof ResumeData]}
                      onChange={(e) => handleInputChange(currentStepData.field, e.target.value)}
                      placeholder={currentStepData.placeholder}
                      className="form-textarea"
                      rows={4}
                    />
                  </div>
                ) : currentStepData?.fields ? (
                  <div className="form-fields">
                    {currentStepData.fields.map(field => (
                      <div key={field} className="form-group">
                        <label className="form-label">
                          {field === 'name' && (language === 'es' ? 'Nombre Completo' : 'Full Name')}
                          {field === 'email' && (language === 'es' ? 'Correo Electrónico' : 'Email')}
                          {field === 'phone' && (language === 'es' ? 'Teléfono' : 'Phone')}
                          {field === 'address' && (language === 'es' ? 'Dirección' : 'Address')}
                          {field === 'education' && (language === 'es' ? 'Educación' : 'Education')}
                          {field === 'certifications' && (language === 'es' ? 'Certificaciones' : 'Certifications')}
                        </label>
                        <textarea
                          value={resumeData[field as keyof ResumeData]}
                          onChange={(e) => handleInputChange(field, e.target.value)}
                          placeholder={language === 'es' ? 'Ingresa tu información aquí...' : 'Enter your information here...'}
                          className="form-textarea"
                          rows={3}
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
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
                    disabled={!resumeData[currentStepData?.field as keyof ResumeData]}
                  >
                    {language === 'es' ? 'Siguiente' : 'Next'}
                    <ArrowRight size={20} />
                  </button>
                ) : (
                  <button 
                    onClick={generateResume} 
                    className="btn btn-primary"
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <>
                        <div className="loading-spinner" />
                        {language === 'es' ? 'Generando...' : 'Generating...'}
                      </>
                    ) : (
                      <>
                        <FileText size={20} />
                        {language === 'es' ? 'Generar Mi CV' : 'Generate My Resume'}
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

export default ResumeGenerator;
