import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { features } from '../data/mockData';

const Features: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="fonctionnalites" ref={ref} className="py-20 sm:py-28 bg-[#F5F5F5] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E6E6FA]/40 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#98FF98]/20 rounded-full blur-3xl translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E6E6FA] text-[#5A4A8A] text-sm font-semibold mb-4">
            Fonctionnalités clés
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D5A3D] mb-4">
            Tout pour votre{' '}
            <span className="bg-gradient-to-r from-[#5A8A6A] to-[#ADD8E6] bg-clip-text text-transparent">
              bien-être
            </span>
          </h2>
          <p className="text-[#5A6A5A] text-base sm:text-lg max-w-2xl mx-auto">
            Une plateforme complète qui combine technologie et accompagnement humain pour
            vous aider à surmonter l&apos;épuisement professionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-[#ADD8E6]/10 hover:shadow-2xl hover:shadow-[#ADD8E6]/20 transition-shadow"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-[#1A3D2A]"
                  style={{ backgroundColor: feature.color }}
                >
                  {feature.tag}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-[#2D5A3D] mb-3 group-hover:text-[#5A8A6A] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#5A6A5A] text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
                <motion.div
                  className="mt-5 flex items-center gap-2 text-[#5A8A6A] font-semibold text-sm cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  En savoir plus
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </div>
              <motion.div
                className="absolute bottom-0 left-0 h-1 rounded-full"
                style={{ backgroundColor: feature.color }}
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
