import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-background">
      {/* Minimal Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Subtle Glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-[2px] bg-primary rounded-full"></span>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Rebika Yihenew Tadele</span>
          </div>

          {/* Changed font to serif for an elegant, attractive look */}
          <h1 className="text-5xl lg:text-[4rem] font-serif tracking-tight leading-[1.1] mb-6 text-foreground">
            Building the <span className="text-gradient font-sans font-extrabold italic">Future</span> <br className="hidden md:block" /> 
            of Digital Experiences.
          </h1>
          
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed font-light">
            I am a full-stack developer and software engineer bringing elegant solutions to complex coding challenges. I specialize in scalable web and mobile applications with a deep focus on incredibly polished UI/UX design.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-14">
            <a href="#projects" className="bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors">
              View Projects <ArrowRight size={18} />
            </a>
            <Link to="/contact" className="px-7 py-3.5 rounded-full font-semibold text-foreground hover:bg-white/5 transition-colors border border-white/10">
              Get In Touch
            </Link>
          </div>
          
          {/* Social Links Replacing Stats */}
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 transition-colors group">
              <Github size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-[#0077b5]/80 transition-colors group">
              <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="mailto:rebeccayihenew@gmail.com" className="w-12 h-12 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary/80 transition-colors group">
              <Mail size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Full Image Showcase */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Reduced max width from 460px to 400px to make the image a little smaller */}
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-[2rem] p-3 glass-panel group">
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative bg-secondary">
              <img 
                src="/images/hero_image.jpg" 
                alt="Rebika Yihenew Tadele"
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
            
            <div className="absolute -top-3 -right-3 w-32 h-32 border-t-2 border-r-2 border-primary/40 rounded-tr-3xl transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
            <div className="absolute -bottom-3 -left-3 w-32 h-32 border-b-2 border-l-2 border-chart-2/40 rounded-bl-3xl transition-transform group-hover:-translate-x-2 group-hover:translate-y-2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;