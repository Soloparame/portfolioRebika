import React from 'react';
import { Github, Linkedin, Twitter, Mail, Phone, MapPin, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background relative border-t border-white/5 pt-24 pb-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary/10 rounded-t-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30">
                <Code2 className="text-primary" size={24} />
              </div>
              <h2 className="text-3xl font-sans font-extrabold tracking-tight">REBIKA.Y</h2>
            </div>
            <p className="text-muted-foreground max-w-md mb-8 leading-relaxed text-lg">
              Software Engineer dedicated to building impactful digital solutions with a focus on innovation, extreme scalability, and user-centric design. Let's create something beautiful.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-primary transition-all duration-300 group hover:-translate-y-1">
                  <Icon size={20} className="text-muted-foreground group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-foreground text-xl mb-6">Navigation</h3>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Home</a></li>
              <li><a href="#projects" className="hover:text-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Projects</a></li>
              <li><a href="#experience" className="hover:text-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Experience</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Skills</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground text-xl mb-6">Let's Connect</h3>
            <ul className="space-y-5 text-muted-foreground font-medium">
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Phone size={18} className="text-primary" />
                </div>
                <span>+251 989 991 524</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail size={18} className="text-primary" />
                </div>
                <span>rebeccayihenew@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <MapPin size={18} className="text-primary" />
                </div>
                <span>Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-medium">
          <p>© {new Date().getFullYear()} Rebika Yihenew Tadele. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;