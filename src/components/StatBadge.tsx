import React from 'react';
import { motion } from 'framer-motion';

interface StatBadgeProps {
  value: string;
  label: string;
  index: number;
}

const StatBadge: React.FC<StatBadgeProps> = ({ value, label, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="text-center"
    >
      <div className="font-serif text-4xl font-bold text-[hsl(195,60%,55%)] mb-1">{value}</div>
      <div className="text-white/50 text-sm">{label}</div>
    </motion.div>
  );
};

export default StatBadge;