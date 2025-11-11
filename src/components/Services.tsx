import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MonitorSmartphone, Code2, Palette, BrainCircuit } from 'lucide-react';
import { ServiceCard } from './ui/ServiceCard';

export const Services: React.FC = () => {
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

  const services = [
    {
      title: "UI/UX Design",
      description: "Creating intuitive and aesthetically pleasing user interfaces with a focus on usability and accessibility. From wireframes to high-fidelity mockups, I design comprehensive solutions that delight users.",
      icon: <Palette size={24} />,
      color: "from-accent-purple to-pink-500"
    },
    {
      title: "Web Development",
      description: "Building responsive, fast-loading websites and web applications that work across all devices. Specializing in modern frontend frameworks and backend technologies to create seamless digital experiences.",
      icon: <MonitorSmartphone size={24} />,
      color: "from-accent-blue to-blue-500"
    },
    {
      title: "Software Engineering",
      description: "Developing scalable, maintainable applications with clean architecture. I implement best practices in software design and focus on creating robust, efficient, and secure systems that solve real problems.",
      icon: <Code2 size={24} />,
      color: "from-accent-teal to-teal-500"
    },
    {
      title: "AI Solutions",
      description: "Integrating artificial intelligence to create smart, automated solutions. From chatbots to virtual assistants and automation tools, I implement AI to enhance user experience and business operations.",
      icon: <BrainCircuit size={24} />,
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-bg-card/40 to-bg-dark">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title inline-block">What I Offer</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            I provide comprehensive solutions tailored to meet your specific needs.
            Here are the services I specialize in.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              color={service.color}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};