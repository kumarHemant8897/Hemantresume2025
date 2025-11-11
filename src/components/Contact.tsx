import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, Github, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: '', email: '', message: '' };
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
      valid = false;
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      valid = false;
    }
    
    setFormErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setFormStatus('submitting');
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset form status after 3 seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} className="text-accent-blue" />,
      title: "Email",
      value: "hamentkumar.8449@gmail.com",
      link: "mailto:hamentkumar.8449@gmail.com"
    },
    {
      icon: <Phone size={24} className="text-accent-purple" />,
      title: "Phone",
      value: "+91 84494 04041",
      link: "tel:+918449404041"
    },
    {
      icon: <Github size={24} className="text-accent-teal" />,
      title: "GitHub",
      value: "github.com/kumarHemant8897",
      link: "https://github.com/kumarHemant8897"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="py-20 bg-bg-card/40">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title inline-block">Get In Touch</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Have a project in mind or want to collaborate? Feel free to reach out.
            I'm always open to discussing new projects and creative ideas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            
            <div className="space-y-6 mb-10">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-bg-card flex items-center justify-center mr-4">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-white">{item.title}</h4>
                    <a 
                      href={item.link} 
                      className="text-text-secondary hover:text-accent-blue transition-colors duration-300"
                    >
                      {item.value}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4">Available For</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-bg-dark/60 p-4 rounded-lg text-center">
                  <h4 className="font-medium">Freelance Projects</h4>
                </div>
                <div className="bg-bg-dark/60 p-4 rounded-lg text-center">
                  <h4 className="font-medium">Full-time Opportunities</h4>
                </div>
                <div className="bg-bg-dark/60 p-4 rounded-lg text-center">
                  <h4 className="font-medium">Collaborations</h4>
                </div>
                <div className="bg-bg-dark/60 p-4 rounded-lg text-center">
                  <h4 className="font-medium">Consulting</h4>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-bg-dark/60 border ${
                      formErrors.name ? 'border-red-500' : 'border-white/10'
                    } rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50`}
                    placeholder="John Doe"
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.name}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-bg-dark/60 border ${
                      formErrors.email ? 'border-red-500' : 'border-white/10'
                    } rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50`}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full bg-bg-dark/60 border ${
                      formErrors.message ? 'border-red-500' : 'border-white/10'
                    } rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50`}
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                  {formErrors.message && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.message}</p>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  {formStatus === 'idle' && (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                  {formStatus === 'submitting' && (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  )}
                  {formStatus === 'success' && 'Message Sent!'}
                  {formStatus === 'error' && 'Error! Try Again'}
                </button>
                
                {formStatus === 'success' && (
                  <p className="text-center text-green-500 mt-2">
                    Your message has been sent successfully. I'll get back to you soon!
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};