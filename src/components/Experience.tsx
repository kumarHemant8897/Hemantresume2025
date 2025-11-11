import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap } from 'lucide-react';
import { TimelineItem } from './ui/TimelineItem';

export const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const experiences = [
    {
      title: "Web Master",
      company: "Rotaract Club of Atria",
      period: "2023 - Present",
      description: "Managed website design and development, implemented UI/UX improvements, and coordinated technical aspects for club events.",
      type: "work"
    },
    {
      title: "Board Member",
      company: "Tech Innovation Committee",
      period: "2022 - 2023",
      description: "Led and contributed to major AI and web-based initiatives, organized tech workshops, and mentored junior members on software development.",
      type: "work"
    }
  ];

  const education = [
    {
      title: "Bachelor of Engineering",
      company: "Atria Institute of Technology, Bangalore",
      period: "2023 - 2027 (Expected)",
      description: "Pursuing Computer Science and Engineering with focus on AI, Machine Learning, and Full-Stack Development.",
      type: "education"
    },
    {
      title: "Higher Secondary Education",
      company: "Delhi Public School",
      period: "2021 - 2023",
      description: "Completed with distinction in Computer Science and Mathematics. Led the school's coding club and participated in national-level programming competitions.",
      type: "education"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-bg-dark to-bg-card/40">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title inline-block">Experience & Education</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            My professional journey and academic background that have shaped my expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center mr-4">
                <Briefcase className="text-accent-blue" size={24} />
              </div>
              <h3 className="text-2xl font-semibold">Work Experience</h3>
            </div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="space-y-6"
            >
              {experiences.map((item, index) => (
                <TimelineItem
                  key={index}
                  title={item.title}
                  company={item.company}
                  period={item.period}
                  description={item.description}
                  type="work"
                  isLast={index === experiences.length - 1}
                />
              ))}
            </motion.div>
          </div>
          
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center mr-4">
                <GraduationCap className="text-accent-purple" size={24} />
              </div>
              <h3 className="text-2xl font-semibold">Education</h3>
            </div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="space-y-6"
            >
              {education.map((item, index) => (
                <TimelineItem
                  key={index}
                  title={item.title}
                  company={item.company}
                  period={item.period}
                  description={item.description}
                  type="education"
                  isLast={index === education.length - 1}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};