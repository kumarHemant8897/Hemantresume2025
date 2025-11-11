import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';
import type { Project } from '../Portfolio';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-bg-card w-full max-w-4xl rounded-xl overflow-hidden relative max-h-[90vh] flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white z-10 hover:bg-accent-blue/80 transition-colors duration-300"
          >
            <X size={20} />
          </button>
          
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent"></div>
            <div className="absolute bottom-0 w-full p-6">
              <h2 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h2>
            </div>
          </div>
          
          <div className="p-6 overflow-y-auto">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech, index) => (
                <span 
                  key={index} 
                  className="text-xs py-1 px-3 bg-accent-blue/20 text-accent-blue rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3">Overview</h3>
              <p className="text-text-secondary">{project.longDescription}</p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3">Features</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary">
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center gap-4 mt-8">
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary py-2 flex items-center"
              >
                <ExternalLink size={16} className="mr-2" />
                View Live
              </a>
              
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline py-2 flex items-center"
              >
                <Github size={16} className="mr-2" />
                Source Code
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};