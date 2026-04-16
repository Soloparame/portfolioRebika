import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Code2, Github, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '#projects' },
    { name: 'Experience', path: '#experience' },
    { name: 'Skills', path: '#skills' },
  ];

  return (
    <header className="fixed top-6 w-full z-50 flex justify-center px-4">
      <nav 
        className={`relative flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-full max-w-5xl ${
          scrolled ? 'glass border border-white/10 shadow-2xl' : 'bg-transparent'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group z-10">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors border border-primary/30">
            <Code2 className="text-primary group-hover:text-primary-foreground transition-colors" size={20} />
          </div>
          <span className="font-sans text-xl font-bold tracking-tight text-foreground ml-2">REBIKA</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 glass px-8 py-3 rounded-full border border-white/5 space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100 rounded-full" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4 z-10">
          <a
            href="/CV.pdf"
            download="Rebecca-Yihenew-CV.pdf"
            className="bg-primary/90 hover:bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.6)] hover:scale-105"
          >
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground z-10 p-2 glass rounded-full" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[80px] left-4 right-4 glass-panel border border-white/10 rounded-3xl p-6 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold py-3 text-center border-b border-white/5 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/CV.pdf"
              download="Rebecca-Yihenew-CV.pdf"
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold py-3 text-center bg-primary/20 text-primary rounded-xl hover:bg-primary/30 transition-colors"
            >
              Resume
            </a>
            <div className="flex justify-center gap-6 pt-4">
              <Github className="text-muted-foreground hover:text-foreground transition-colors" size={24} />
              <Mail className="text-muted-foreground hover:text-foreground transition-colors" size={24} />
              <Phone className="text-muted-foreground hover:text-foreground transition-colors" size={24} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;