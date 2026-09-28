import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export const PremiumDivider = ({ className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className={`flex items-center justify-center gap-4 py-2 ${className}`}>
      <motion.div
        className="h-px bg-gradient-to-r from-transparent to-gold-400/40"
        initial={{ width: 0 }}
        animate={isInView ? { width: 80 } : { width: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
      <motion.div
        className="w-1.5 h-1.5 rotate-45 border border-gold-400/50"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      />
      <motion.div
        className="h-px bg-gradient-to-l from-transparent to-gold-400/40"
        initial={{ width: 0 }}
        animate={isInView ? { width: 80 } : { width: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
};
