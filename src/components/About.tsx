import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, GraduationCap, Briefcase, Award } from 'lucide-react';

export const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-bg-dark to-bg-card/40">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={variants}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title inline-block">About Me</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-lg overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg" 
                alt="About Hemant Kumar" 
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-accent-purple z-0"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-accent-blue z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex justify-center"
          >
            <a 
              href="/1.TECH Hament kumar resume.pdf"
              download="Hemant Kumar Resume.pdf"
              className="inline-flex items-center px-6 py-3 bg-accent-purple rounded-lg text-white font-medium hover:bg-accent-purple/90 transition-colors duration-300"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-white">Software Engineer & UI/UX Designer</h3>
            
            <p className="text-text-secondary mb-6">
              I'm a forward-thinking software engineer pursuing a Bachelor's in Computer Science and Engineering 
              at Atria Institute of Technology, Bangalore (Graduating 2027). With strong skills in C, C++, Java, 
              and modern web technologies, I specialize in building intelligent, visually appealing, and scalable 
              digital experiences.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center mr-3">
                  <GraduationCap className="text-accent-blue" size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Education</h4>
                  <p className="text-sm text-text-secondary">B.E. in CSE</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center mr-3">
                  <Briefcase className="text-accent-purple" size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Experience</h4>
                  <p className="text-sm text-text-secondary">Web Master at Rotaract Club</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-accent-teal/20 flex items-center justify-center mr-3">
                  <Award className="text-accent-teal" size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Board Member</h4>
                  <p className="text-sm text-text-secondary">Led AI & Web Initiatives</p>
                </div>
              </div>
            </div>
            
            <a 
              href="#" 
              className="flex items-center justify-center md:justify-start text-accent-blue hover:text-accent-purple transition-colors duration-300"
            >
              <Download size={18} className="mr-2" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};