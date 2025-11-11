import React from 'react';
import { motion } from 'framer-motion';

interface TimelineItemProps {
  title: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
  isLast: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  title,
  company,
  period,
  description,
  type,
  isLast
}) => {
  const itemVariant = {
    hidden: { opacity: 0, x: type === 'work' ? -20 : 20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  const dotColor = type === 'work' ? 'bg-accent-blue' : 'bg-accent-purple';
  const lineColor = type === 'work' ? 'bg-accent-blue/30' : 'bg-accent-purple/30';

  return (
    <motion.div
      variants={itemVariant}
      className="relative pl-8"
    >
      {/* Timeline dot */}
      <div className={`absolute left-0 top-0 w-5 h-5 rounded-full ${dotColor} z-10`}></div>
      
      {/* Timeline line */}
      {!isLast && (
        <div className={`absolute left-2 top-5 w-[1px] h-full ${lineColor}`}></div>
      )}
      
      <div className="glass-card p-6">
        <div className="flex flex-wrap justify-between items-start mb-2">
          <h4 className="text-lg font-semibold text-white">{title}</h4>
          <span className="text-xs py-1 px-3 bg-accent-blue/20 text-accent-blue rounded-full">
            {period}
          </span>
        </div>
        
        <h5 className="text-accent-teal mb-3">{company}</h5>
        
        <p className="text-text-secondary">{description}</p>
      </div>
    </motion.div>
  );
};