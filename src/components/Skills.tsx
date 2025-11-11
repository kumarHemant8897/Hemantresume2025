import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SkillCard } from './ui/SkillCard';
import { Code, Globe, Palette, BrainCircuit } from 'lucide-react';

export const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const programmingSkills = [
    { name: 'C', level: 90 },
    { name: 'C++', level: 85 },
    { name: 'Java', level: 80 },
    { name: 'Python', level: 75 }
  ];

  const webSkills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Node.js', level: 75 }
  ];

  const designSkills = [
    { name: 'Figma', level: 85 },
    { name: 'Adobe XD', level: 80 },
    { name: 'UI Design', level: 90 },
    { name: 'Wireframing', level: 85 }
  ];

  const aiSkills = [
    { name: 'Machine Learning', level: 65 },
    { name: 'Data Science', level: 60 },
    { name: 'NLP', level: 55 },
    { name: 'TensorFlow', level: 50 }
  ];

  return (
    <section id="skills" className="py-20 bg-bg-dark">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title inline-block">My Skills</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            I've developed expertise across various technologies and domains.
            Here's a comprehensive overview of my technical proficiencies.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <SkillCard 
            title="Programming Languages" 
            icon={<Code size={24} />}
            skills={programmingSkills}
            color="from-blue-500 to-blue-700"
          />
          
          <SkillCard 
            title="Web Development" 
            icon={<Globe size={24} />}
            skills={webSkills}
            color="from-purple-500 to-purple-700"
          />
          
          <SkillCard 
            title="UI/UX Design" 
            icon={<Palette size={24} />}
            skills={designSkills}
            color="from-teal-500 to-teal-700"
          />
          
          <SkillCard 
            title="AI & Machine Learning" 
            icon={<BrainCircuit size={24} />}
            skills={aiSkills}
            color="from-pink-500 to-pink-700"
            inProgress={true}
          />
        </motion.div>
      </div>
    </section>
  );
};