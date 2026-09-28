import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = ({ onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase('complete');
          setTimeout(() => {
            setIsLoading(false);
            if (onComplete) onComplete();
          }, 800);
          return 100;
        }
        return prev + Math.random() * 12 + 3;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-onyx-950 flex flex-col items-center justify-center grain-texture"
        >
          {/* Background gradient orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-gold-400/3 rounded-full blur-[100px]"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center space-y-8 relative z-10"
          >
            {/* Logo */}
            <div className="space-y-2">
              <motion.h1
                className="font-serif text-4xl sm:text-5xl md:text-6xl text-sand-50 tracking-[0.2em] uppercase"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                Aura & Oak
              </motion.h1>
              <motion.p
                className="text-[10px] uppercase tracking-[0.6em] text-gold-400 font-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Atelier & Fine Furniture
              </motion.p>
            </div>

            {/* Progress bar */}
            <div className="space-y-4">
              <div className="w-56 h-[1px] bg-white/10 mx-auto relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>

              <motion.p
                className="text-[9px] uppercase tracking-[0.4em] text-sand-400/60 font-light"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {progress < 50 ? 'Curating Experience' : progress < 100 ? 'Preparing Your Sanctuary' : 'Welcome'}
              </motion.p>
            </div>
          </motion.div>

          {/* Corner decorative lines */}
          <motion.div
            className="absolute top-8 left-8 w-16 h-px bg-gradient-to-r from-gold-500/40 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ transformOrigin: 'left' }}
          />
          <motion.div
            className="absolute top-8 left-8 w-px h-16 bg-gradient-to-b from-gold-500/40 to-transparent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ transformOrigin: 'top' }}
          />
          <motion.div
            className="absolute bottom-8 right-8 w-16 h-px bg-gradient-to-l from-gold-500/40 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1 }}
            style={{ transformOrigin: 'right' }}
          />
          <motion.div
            className="absolute bottom-8 right-8 w-px h-16 bg-gradient-to-t from-gold-500/40 to-transparent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1, duration: 1 }}
            style={{ transformOrigin: 'bottom' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
