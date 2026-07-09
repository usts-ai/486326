import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { parcoursSteps } from '../data/mockData';

const icons: Record<string, React.ReactNode> = {
  user: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  chart: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  compass: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
};

const Parcours: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="parcours" ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#98FF98]/30 text-[#2D5A3D] text-sm font-semibold mb-4">
              Votre parcours
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D5A3D] mb-6 leading-tight">
              Un accompagnement{' '}
              <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">
                sur mesure
              </span>
            </h2>
            <p className="text-[#5A6A5A] text-base sm:text-lg mb-8 leading-relaxed">
              De l&apos;inscription à l&apos;orientation personnalisée, chaque étape est conçue
              pour vous offrir un soutien adapté à votre situation unique.
            </p>

            <div className="space-y-6">
              {parcoursSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                  className="flex gap-4 sm:gap-5 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E6E6FA] to-[#ADD8E6]/50 flex items-center justify-center text-[#5A4A8A] group-hover:from-[#98FF98] group-hover:to-[#7EE8A0] group-hover:text-[#1A3D2A] transition-all duration-300 shadow-md">
                    {icons[step.icon]}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-bold text-[#ADD8E6] tracking-widest">
                        ÉTAPE {step.step}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#2D5A3D] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[#5A6A5A] text-sm sm:text-base">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#ADD8E6]/30">
              <img
                src="https://images.unsplash.com/photo-1498837167922-ddd27525cd47?w=800&q=80"
                alt="Accompagnement bien-être"
                className="w-full h-72 sm:h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D5A3D]/60 via-transparent to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8"
              >
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-5 sm:p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-[#2D5A3D]">Progression globale</span>
                    <span className="text-2xl font-bold text-[#5A8A6A]">73%</span>
                  </div>
                  <div className="h-3 bg-[#F5F5F5] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '73%' } : {}}
                      transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]"
                    />
                  </div>
                  <div className="flex justify-between mt-3 text-xs text-[#5A6A5A]">
                    <span>Évaluation</span>
                    <span>Coaching</span>
                    <span>Bien-être</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#98FF98] to-[#7EE8A0] flex items-center justify-center shadow-xl"
            >
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#1A3D2A]">+87%</div>
                <div className="text-[10px] sm:text-xs text-[#2D5A3D] font-medium">Progrès</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Parcours;
