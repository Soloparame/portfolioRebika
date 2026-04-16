import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CONTACT_EMAIL = 'rebeccayihenew@gmail.com';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSendEmail = () => {
    const sub = 'Portfolio contact';
    const bodyLines = [
      name.trim() && `Name: ${name.trim()}`,
      email.trim() && `Reply-to: ${email.trim()}`,
      '',
      message.trim() || '(No message)',
    ].filter(Boolean);
    const body = bodyLines.join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-40 pb-32 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
          
          {/* Left Side: Typography and Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-[7rem] font-serif tracking-tighter mb-8 leading-none">
              Hello.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-16 max-w-md font-light leading-relaxed">
              Have a project idea? Need a developer? Reach out directly or use the form. Let's create something extraordinary together.
            </p>

            <div className="space-y-10 text-xl font-medium">
              <div>
                <span className="block text-xs text-muted-foreground mb-3 uppercase tracking-[0.2em] font-bold">Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors flex items-center gap-3 w-max group">
                  {CONTACT_EMAIL} 
                  <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
              
              <div className="grid grid-cols-2 gap-10">
                <div>
                  <span className="block text-xs text-muted-foreground mb-3 uppercase tracking-[0.2em] font-bold">Phone</span>
                  <a href="tel:+251989991524" className="hover:text-primary transition-colors block w-max">
                    +251 989 991 524
                  </a>
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground mb-3 uppercase tracking-[0.2em] font-bold">Location</span>
                  <p className="text-foreground">Bahir Dar, ET</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Ultra Minimalist Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:pt-8"
          >
            <form className="space-y-12">
              <div className="group relative">
                <input
                  type="text"
                  placeholder="What's your name?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent text-xl md:text-2xl outline-none placeholder:text-muted-foreground/30 border-b border-white/20 pb-4 focus:border-primary transition-colors"
                />
              </div>
              
              <div className="group relative">
                <input
                  type="email"
                  placeholder="Your email address?"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-xl md:text-2xl outline-none placeholder:text-muted-foreground/30 border-b border-white/20 pb-4 focus:border-primary transition-colors"
                />
              </div>
              
              <div className="group relative">
                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent text-xl md:text-2xl outline-none placeholder:text-muted-foreground/30 border-b border-white/20 pb-4 focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="group w-full md:w-auto px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-primary hover:text-white transition-all flex justify-center items-center gap-4 hover:shadow-[0_0_30px_rgba(var(--primary),0.4)]"
                >
                  Send Message 
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
