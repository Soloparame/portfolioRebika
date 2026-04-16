import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, Award, ArrowRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "QA Engineer & Project Manager",
      company: "Askuala Link",
      period: "Remote Job",
      description: "Managing student-parent-teacher school management systems. Ensuring quality standards and project timelines.",
      icon: <Briefcase className="text-white" size={20} />,
      gradient: "from-primary to-chart-1"
    },
    {
      title: "Mobile Application Developer",
      company: "Tina Mart",
      period: "Paid Intern",
      description: "Flutter Frontend and UI Designer for a major e-commerce platform. Deployed full-stack solutions.",
      icon: <Briefcase className="text-white" size={20} />,
      gradient: "from-chart-2 to-chart-3"
    },
    {
      title: "Software Engineering Student",
      company: "Bahir Dar University",
      period: "2021 - Present",
      description: "Focusing on core engineering principles, algorithms, and modern software architecture.",
      icon: <GraduationCap className="text-white" size={20} />,
      gradient: "from-chart-4 to-primary"
    }
  ];

  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-sans font-extrabold mb-12 tracking-tight">
              Professional <br /><span className="text-gradient">Journey</span>
            </h2>
            <div className="space-y-10">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="flex gap-6 group"
                >
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center shrink-0 shadow-lg relative`}>
                      <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      {exp.icon}
                    </div>
                    {idx !== experiences.length - 1 && <div className="w-px h-full bg-gradient-to-b from-white/20 to-transparent mt-4 mb-2" />}
                  </div>
                  <div className="pb-8 group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="text-xs font-bold px-3 py-1 glass rounded-full text-muted-foreground uppercase tracking-wider mb-3 inline-block">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold mt-2 text-foreground">{exp.title}</h3>
                    <p className="text-primary font-semibold mb-3 mt-1">{exp.company}</p>
                    <p className="text-muted-foreground leading-relaxed md:text-lg">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-sans font-extrabold mb-12 tracking-tight">
              Accolades & <span className="text-gradient">Certs</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Responsive Web Design",
                "AI and Machine Learning",
                "Android Mobile App Dev",
                "Python Essentials 1",
                "Graphics Design"
              ].map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="p-5 glass-panel rounded-2xl flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group"
                >
                  <Award className="text-chart-1 shrink-0 group-hover:scale-110 transition-transform" size={24} />
                  <span className="font-bold text-sm text-muted-foreground group-hover:text-foreground transition-colors">{cert}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-10 bg-gradient-to-br from-primary via-primary/80 to-chart-2 rounded-[2.5rem] text-white relative overflow-hidden shadow-[0_20px_50px_rgba(var(--primary),0.3)] flex-grow flex flex-col justify-center"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] [mask-image:linear-gradient(to_bottom_right,white,transparent)]" />
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-sans font-extrabold mb-4 tracking-tight leading-tight">
                  Ready to craft something extraordinary?
                </h3>
                <p className="mb-8 text-white/80 text-lg leading-relaxed max-w-md">
                  I'm currently open to new opportunities and freelance projects. Let's build the future together.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex bg-white text-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform items-center gap-2 shadow-xl hover:shadow-2xl"
                >
                  Get In Touch <ArrowRight size={20} />
                </Link>
              </div>
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/20 rounded-full blur-3xl mix-blend-overlay" />
              <div className="absolute -left-20 -top-20 w-60 h-60 bg-chart-2/40 rounded-full blur-3xl mix-blend-overlay" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;