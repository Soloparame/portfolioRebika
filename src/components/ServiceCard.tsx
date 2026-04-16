import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-[hsl(195,60%,45%)]/30 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-[hsl(195,60%,45%)]/15 flex items-center justify-center mb-6 group-hover:bg-[hsl(195,60%,45%)]/25 transition-colors duration-300">
        <Icon className="w-5 h-5 text-[hsl(195,60%,55%)]" />
      </div>
      <h3 className="font-serif text-lg font-semibold text-white mb-3">{title}</h3>
      <p className="text-white/55 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;