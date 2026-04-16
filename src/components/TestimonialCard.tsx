import React from 'react';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  role,
  company,
  avatarUrl,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="p-8 rounded-2xl border border-white/10 bg-white/5 flex flex-col gap-6"
    >
      <p className="text-white/70 text-sm leading-relaxed italic">"{quote}"</p>
      <div className="flex items-center gap-4 mt-auto">
        <img
          src={avatarUrl}
          alt={`Portrait of ${author}`}
          width={44}
          height={44}
          className="w-11 h-11 rounded-full object-cover border border-white/10"
        />
        <div>
          <div className="text-white text-sm font-semibold">{author}</div>
          <div className="text-white/40 text-xs">{role}, {company}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;