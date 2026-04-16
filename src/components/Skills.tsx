import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Smartphone, Database, ShieldCheck, Settings, Palette } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Full-Stack Development",
      icon: <Layout className="text-primary" size={28} />,
      skills: ["React", "Vue.js", "Next.js", "Node.js", "Golang", "Python"],
      glow: "group-hover:shadow-[0_0_30px_rgba(var(--primary),0.3)] pointer-events-none"
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="text-chart-2" size={28} />,
      skills: ["Flutter", "Dart", "Android SDK", "Responsive Design"],
      glow: "group-hover:shadow-[0_0_30px_rgba(var(--chart-2),0.3)] pointer-events-none"
    },
    {
      title: "Backend & Database",
      icon: <Database className="text-chart-3" size={28} />,
      skills: ["PostgreSQL", "MongoDB", "GraphQL", "Supabase", "Docker"],
      glow: "group-hover:shadow-[0_0_30px_rgba(var(--chart-3),0.3)] pointer-events-none"
    },
    {
      title: "QA & Management",
      icon: <ShieldCheck className="text-chart-1" size={28} />,
      skills: ["Postman", "Project Management", "Quality Assurance", "Git"],
      glow: "group-hover:shadow-[0_0_30px_rgba(var(--chart-1),0.3)] pointer-events-none"
    },
    {
      title: "Design & UI/UX",
      icon: <Palette className="text-chart-4" size={28} />,
      skills: ["Figma", "Tailwind CSS", "Graphics Design", "Prototyping"],
      glow: "group-hover:shadow-[0_0_30px_rgba(var(--chart-4),0.3)] pointer-events-none"
    },
    {
      title: "Core Engineering",
      icon: <Settings className="text-foreground" size={28} />,
      skills: ["C++", "Problem Solving", "Teamwork", "Communication"],
      glow: "group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] pointer-events-none"
    }
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-radial from-secondary via-background to-background opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-sans font-extrabold mb-6 tracking-tight">
            Technical <span className="text-gradient">Toolkit</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A comprehensive suite of technologies and methodologies I use to bring complex, highly-scalable ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
              className={`group glass-card p-8 rounded-[2rem] relative overflow-hidden transition-all duration-500 hover:-translate-y-2`}
            >
              {/* Glow aura */}
              <div className={`absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem] ${cat.glow}`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/10 transition-colors">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-6 text-foreground tracking-tight">{cat.title}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-2 glass text-xs font-semibold rounded-xl text-muted-foreground group-hover:text-foreground transition-colors border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;