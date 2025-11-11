import React from 'react';
import { Link } from 'react-scroll';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-bg-dark py-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link
              to="home"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="text-2xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent cursor-pointer"
            >
              Hemant Kumar
            </Link>
            <p className="text-text-secondary mt-2 max-w-md">
              Software Engineer & UI/UX Designer focused on creating intelligent, 
              visually appealing, and scalable digital experiences.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a 
              href="https://github.com/kumarHemant8897" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              aria-label="Github"
            >
              <Github size={18} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a 
              href="mailto:hamentkumar.8449@gmail.com" 
              className="w-10 h-10 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-secondary text-sm">
            &copy; {currentYear} Hemant Kumar. All rights reserved.
          </p>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              to="home"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="text-text-secondary hover:text-white text-sm transition-colors duration-300 cursor-pointer"
            >
              Home
            </Link>
            <Link
              to="about"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="text-text-secondary hover:text-white text-sm transition-colors duration-300 cursor-pointer"
            >
              About
            </Link>
            <Link
              to="portfolio"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="text-text-secondary hover:text-white text-sm transition-colors duration-300 cursor-pointer"
            >
              Portfolio
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="text-text-secondary hover:text-white text-sm transition-colors duration-300 cursor-pointer"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};