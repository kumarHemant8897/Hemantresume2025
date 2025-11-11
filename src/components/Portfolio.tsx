import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ProjectCard } from './ui/ProjectCard';
import { ProjectModal } from './ui/ProjectModal';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  link: string;
  github: string;
  longDescription: string;
  features: string[];
}

export const Portfolio: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const projects: Project[] = [
    {
      id: 1,
      title: "Real-Time Bus Monitoring System",
      description: "GPS tracking and passenger data integration to improve city transport.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
      category: "iot",
      technologies: ["React", "Node.js", "MongoDB", "GPS API", "IoT"],
      link: "#",
      github: "https://github.com/kumarHemant8897/bus-monitoring",
      longDescription: "A comprehensive solution that integrates GPS tracking and passenger data to improve city transport efficiency. This system provides real-time information about bus locations, estimated arrival times, and passenger counts to optimize scheduling and routes.",
      features: [
        "Live GPS tracking of buses on interactive maps",
        "Estimated arrival time predictions using machine learning",
        "Smart scheduling based on historical data",
        "IoT integration for passenger counting and vehicle diagnostics",
        "Mobile app for passengers with real-time updates"
      ]
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      description: "A fully responsive e-commerce platform with secure payment integration.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg",
      category: "web",
      technologies: ["React", "Redux", "Node.js", "MongoDB", "Stripe API"],
      link: "#",
      github: "https://github.com/kumarHemant8897/ecommerce-platform",
      longDescription: "A modern e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product browsing, cart functionality, and secure payment processing with Stripe integration.",
      features: [
        "User authentication and profile management",
        "Product catalog with filtering and search",
        "Shopping cart and wishlist functionality",
        "Secure payment processing with Stripe",
        "Order tracking and history"
      ]
    },
    {
      id: 3,
      title: "Smart Home Control System",
      description: "IoT-based solution for controlling home appliances and security systems.",
      image: "https://images.pexels.com/photos/3183198/pexels-photo-3183198.jpeg",
      category: "iot",
      technologies: ["React Native", "Node.js", "MQTT", "MongoDB", "IoT Devices"],
      link: "#",
      github: "https://github.com/kumarHemant8897/smart-home",
      longDescription: "An IoT-based solution for controlling home appliances, lighting, temperature, and security systems. The system includes a mobile app for remote control and automation features based on user preferences and patterns.",
      features: [
        "Remote control of home appliances via mobile app",
        "Automated routines based on time, location, or conditions",
        "Energy usage monitoring and optimization",
        "Integration with popular smart home devices",
        "Voice control through virtual assistants"
      ]
    },
    {
      id: 4,
      title: "Portfolio Website Template",
      description: "A customizable portfolio website template for professionals.",
      image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
      category: "design",
      technologies: ["HTML", "CSS", "JavaScript", "Figma"],
      link: "#",
      github: "https://github.com/kumarHemant8897/portfolio-template",
      longDescription: "A modern, responsive portfolio website template designed for professionals in creative fields. The template includes sections for showcasing work, skills, experience, and contact information, with smooth animations and a clean, professional aesthetic.",
      features: [
        "Responsive design for all device sizes",
        "Customizable color schemes and layouts",
        "Portfolio gallery with filtering options",
        "Contact form with validation",
        "Smooth scrolling and animations"
      ]
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-bg-dark">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title inline-block">My Portfolio</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Explore my recent projects and creative works. Each project represents 
            my passion for creating efficient and visually appealing solutions.
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                filter === 'all' 
                  ? 'bg-accent-blue text-white' 
                  : 'bg-bg-card/60 text-text-secondary hover:bg-bg-card'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('web')}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                filter === 'web' 
                  ? 'bg-accent-blue text-white' 
                  : 'bg-bg-card/60 text-text-secondary hover:bg-bg-card'
              }`}
            >
              Web
            </button>
            <button
              onClick={() => setFilter('design')}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                filter === 'design' 
                  ? 'bg-accent-blue text-white' 
                  : 'bg-bg-card/60 text-text-secondary hover:bg-bg-card'
              }`}
            >
              Design
            </button>
            <button
              onClick={() => setFilter('iot')}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                filter === 'iot' 
                  ? 'bg-accent-blue text-white' 
                  : 'bg-bg-card/60 text-text-secondary hover:bg-bg-card'
              }`}
            >
              IoT
            </button>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>

        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};