import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CtaSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#98FF98] via-[#ADD8E6] to-[#E6E6FA]" />
          <div className="absolute inset-0 opacity-30">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/40"
                style={{
                  width: 80 + i * 40,
                  height: 80 + i * 40,
                  left: `${5 + i * 20}%`,
                  top: `${10 + (i % 2) * 40}%`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 4 + i, repeat: Infinity }}
              />
            ))}
          </div>

          <div className="relative z-10 px-6 py-16 sm:px-16 sm:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A3D2A] mb-4 sm:mb-6"
            >
              Prêt à commencer votre parcours ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-[#2D5A3D]/80 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10"
            >
              Rejoignez des milliers de personnes qui ont choisi Horizon 2.0 pour
              retrouver un équilibre de vie durable.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(45,90,61,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-[#2D5A3D] text-white font-bold text-base sm:text-lg shadow-xl"
              >
                Créer mon compte gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full border-2 border-[#2D5A3D]/30 text-[#1A3D2A] font-semibold text-base sm:text-lg bg-white/50 backdrop-blur-sm"
              >
                Prendre rendez-vous
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
