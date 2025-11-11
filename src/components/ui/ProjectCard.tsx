import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '../Portfolio';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const cardVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div
      variants={cardVariant}
      className="glass-card group overflow-hidden rounded-xl"
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/50 to-transparent opacity-70"></div>
        
        <div className="absolute bottom-0 w-full p-6">
          <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
          <p className="text-text-secondary mb-4">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, index) => (
              <span 
                key={index} 
                className="text-xs py-1 px-2 bg-accent-blue/20 text-accent-blue rounded-full"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs py-1 px-2 bg-accent-purple/20 text-accent-purple rounded-full">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={onClick}
              className="btn-primary py-2 px-4 text-sm"
            >
              View Details
            </button>
            
            <div className="flex items-center space-x-2">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-bg-card/80 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              >
                <Github size={16} />
              </a>
              
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-bg-card/80 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};