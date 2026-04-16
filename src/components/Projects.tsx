import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShoppingCart, HeartPulse, Coffee, GraduationCap, Rocket } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Tina Mart",
      category: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with Flutter frontend and modern UI design.",
      icon: <ShoppingCart size={24} className="text-primary" />,
      tags: ["Flutter", "UI/UX", "Full-Stack"],
      image: "/images/tina_mart.png",
      link: "https://tinamart.com/"
    },
    {
      title: "Dermacare",
      category: "Healthcare",
      description: "Specialized platform for dermatologists and patients to manage treatments seamlessly.",
      icon: <HeartPulse size={24} className="text-chart-1" />,
      tags: ["React", "PostgreSQL", "Healthcare"],
      image: "/images/dermacare.png",
      link: "https://dermafrontend-khaki.vercel.app/"
    },
    {
      title: "Wos Caffe",
      category: "E-Commerce",
      description: "Digital storefront highlighting Ethiopian organic coffee exports to the world.",
      icon: <Coffee size={24} className="text-chart-4" />,
      tags: ["Next.js", "Tailwind", "E-commerce"],
      image: "/images/wos_coffe.png",
      link: "https://woscaffe2.vercel.app/"
    },
    {
      title: "Papira",
      category: "EdTech",
      description: "Learning management system featuring diverse online courses and interactive tools.",
      icon: <GraduationCap size={24} className="text-chart-2" />,
      tags: ["Vue.js", "Node.js", "Education"],
      image: "/images/papira.png",
      link: "https://avs-rho.vercel.app/"
    },
    {
      title: "Avs Platform",
      category: "Startup Incubation",
      description: "A comprehensive high-performance platform hosting multiple startups.",
      icon: <Rocket size={24} className="text-chart-3" />,
      tags: ["React", "Supabase", "Incubation"],
      image: "/images/avs.png",
      link: "https://avs-rho.vercel.app/"
    },
    {
      title: "Madeg Foundation",
      category: "Non-Profit",
      description: "Support platform dedicated to women and children's welfare initiatives.",
      icon: <HeartPulse size={24} className="text-primary" />,
      tags: ["React", "Social Impact"],
      image: "/images/madeg.png",
      link: "https://www.madeg.org/"
    },
    {
      title: "Hello World Organization",
      category: "Web Agency",
      description: "Design, build, and deploy focused organization website for local and global clients.",
      icon: <Rocket size={24} className="text-chart-5" />,
      tags: ["React", "Agency", "Business Website"],
      image: "/images/hello_world.png",
      link: "https://org-one-woad.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-background relative">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-sans font-extrabold mb-6 text-foreground tracking-tight">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A curated selection of professional projects and scalable solutions across diverse industries, built focusing on exceptional user experience.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group glass-card rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute top-4 left-4 glass p-3 rounded-2xl shadow-lg border border-white/10">
                  {project.icon}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{project.category}</p>
                    <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                  </div>
                  <div className="flex justify-end gap-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <a href={project.link} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-foreground">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 line-clamp-2 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 glass rounded-full text-muted-foreground border border-white/5">
                      {tag}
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

export default Projects;