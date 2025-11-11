import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-scroll';
import { ParticlesBackground } from './ParticlesBackground';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <ParticlesBackground />
      
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 via-transparent to-transparent opacity-30"></div>
      
      <div className="container mx-auto px-4 md:px-6 py-20 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2 text-center md:text-left">
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-accent-blue/20 text-accent-blue animate-fade-in">
              Welcome to my portfolio
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block mb-2">Hi, I'm</span>
              <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-teal bg-clip-text text-transparent animate-gradient">
                Hemant Kumar
              </span>
            </h1>
            
            <div className="text-xl md:text-2xl lg:text-3xl font-medium text-text-secondary mb-8 h-[40px] md:h-[48px]">
              <TypeAnimation
                sequence={[
                  'Software Engineer',
                  2000,
                  'UI/UX Designer',
                  2000,
                  'Full Stack Developer',
                  2000,
                  'Problem Solver',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="bg-gradient-to-r from-white to-text-secondary bg-clip-text text-transparent"
              />
            </div>
            
            <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto md:mx-0">
              A passionate Software Engineer and Designer focused on creating intelligent, 
              visually appealing, and scalable digital experiences. Currently pursuing 
              B.E. in Computer Science at Atria Institute of Technology.
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center md:justify-start items-center">
              <Link
                to="portfolio"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                className="btn-primary group"
              >
                Explore My Work
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
              
              <div className="flex items-center gap-4">
                <a 
                  href="https://github.com/kumarHemant8897"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-blue/20 hover:scale-110 transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-purple/20 hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="mailto:hamentkumar.8449@gmail.com"
                  className="w-12 h-12 rounded-full bg-bg-card/60 flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-teal/20 hover:scale-110 transition-all duration-300"
                  aria-label="Email Contact"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative max-w-[420px] w-full">
              <div className="aspect-square rounded-full overflow-hidden glow-border relative z-10 animate-float">
                <img
                  src="https://i.postimg.cc/7ZfMfPdQ/Screenshot-2025-06-01-005140.png"
                  alt="Hemant Kumar"
                  className="w-full h-full object-cover object-[50%_10%] md:object-[50%_10%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/50 to-transparent"></div>
              </div>
              
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 glass-card py-3 px-6 rounded-full z-20 animate-fade-in-up whitespace-nowrap">
                <span className="text-accent-teal font-medium flex items-center">
                  <span className="w-2 h-2 bg-accent-teal rounded-full mr-2 animate-pulse"></span>
                  Available for opportunities
                </span>
              </div>
              
              <div className="absolute -z-10 w-full h-full top-0 left-0">
                <div className="absolute top-0 -left-4 w-24 h-24 bg-accent-blue/20 rounded-full filter blur-xl animate-pulse"></div>
                <div className="absolute bottom-0 -right-4 w-24 h-24 bg-accent-purple/20 rounded-full filter blur-xl animate-pulse delay-700"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Link
          to="about"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-accent-blue/20 text-white cursor-pointer hover:bg-accent-blue/30 transition-colors duration-300"
        >
          <ChevronDown size={24} />
        </Link>
      </div>
    </section>
  );
};