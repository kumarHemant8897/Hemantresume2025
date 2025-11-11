import React from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  color
}) => {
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
      className="group glass-card p-8 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/10"
    >
      <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
        {icon}
      </div>
      
      <h3 className="text-xl font-semibold mb-4 text-white">{title}</h3>
      
      <p className="text-text-secondary mb-6">{description}</p>
      
      <div className="h-1 w-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full transition-all duration-300 group-hover:w-24"></div>
    </motion.div>
  );
};