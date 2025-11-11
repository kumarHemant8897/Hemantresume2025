import React from 'react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
}

interface SkillCardProps {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
  inProgress?: boolean;
}

export const SkillCard: React.FC<SkillCardProps> = ({ 
  title, 
  icon, 
  skills, 
  color, 
  inProgress = false 
}) => {
  const cardVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const skillVariant = {
    hidden: { opacity: 0, width: 0 },
    visible: (i: number) => ({ 
      opacity: 1, 
      width: `${i}%`,
      transition: { 
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };

  return (
    <motion.div
      variants={cardVariant}
      className="glass-card p-6 h-full"
    >
      <div className="flex items-center mb-6">
        <div className={`w-10 h-10 rounded-md bg-gradient-to-r ${color} flex items-center justify-center mr-3`}>
          {icon}
        </div>
        <h3 className="text-xl font-medium">
          {title}
          {inProgress && (
            <span className="ml-2 text-xs py-1 px-2 bg-accent-purple/20 text-accent-purple rounded-full">
              In Progress
            </span>
          )}
        </h3>
      </div>

      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between">
              <span>{skill.name}</span>
              <span className="text-text-secondary">{skill.level}%</span>
            </div>
            <div className="h-2 w-full bg-bg-dark/60 rounded-full overflow-hidden">
              <motion.div
                custom={skill.level}
                variants={skillVariant}
                className={`h-full bg-gradient-to-r ${color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};