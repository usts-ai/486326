import React from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../data/mockData';

const footerLinks = [
  {
    title: 'Plateforme',
    links: ['Auto-évaluation', 'Parcours coaching', 'Espace membre', 'Tarifs'],
  },
  {
    title: 'Ressources',
    links: ['Blog bien-être', 'Guides pratiques', 'FAQ', 'Centre d\u2019aide'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'Politique de confidentialité', 'CGU', 'Cookies'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A3D2A] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#98FF98]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
                  <span className="text-[#1A3D2A] font-bold">H2</span>
                </div>
                <div>
                  <span className="font-bold text-lg">Horizon 2.0</span>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                Plateforme digitale dédiée à l&apos;accompagnement des personnes en épuisement
                professionnel. Retrouvez votre équilibre, à votre rythme.
              </p>
            </motion.div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#98FF98]/20 transition-colors group"
                  aria-label={social.label}
                >
                  <span className="text-xs font-bold text-white/70 group-hover:text-[#98FF98] transition-colors">
                    {social.label.charAt(0)}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#98FF98] mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#98FF98' }}
                      className="text-white/60 text-sm hover:text-[#98FF98] transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs sm:text-sm text-center sm:text-left">
            &copy; 2026 Horizon 2.0. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <span className="w-2 h-2 rounded-full bg-[#98FF98] animate-pulse" />
            Plateforme sécurisée et conforme RGPD
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
