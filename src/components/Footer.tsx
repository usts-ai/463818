import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const links = {
    company: [
      { name: 'À propos', href: '#à-propos' },
      { name: 'Équipe', href: '#équipe' },
      { name: 'Carrières', href: '#carrières' },
      { name: 'Blog', href: '#blog' },
    ],
    services: [
      { name: 'Sites web', href: '#sites-web' },
      { name: 'Design Graphique', href: '#design' },
      { name: 'Marketing Digital', href: '#marketing' },
      { name: 'Réseaux Sociaux', href: '#réseaux-sociaux' },
    ],
    legal: [
      { name: 'Mentions légales', href: '#mentions-légales' },
      { name: 'Politique de confidentialité', href: '#confidentialité' },
      { name: 'CGV', href: '#cgv' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6 relative overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-400"></div>
      <div className="absolute top-1 left-0 right-0 h-px bg-blue-400/20"></div>
      
      <motion.div 
        className="absolute top-10 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -30, 0],
        }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 12
        }}
      />
      
      <motion.div 
        className="absolute bottom-10 left-20 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 15
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Colonne 1 - Logo et infos */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
          >
            <div className="mb-6">
              <span className="text-2xl font-bold">
                <span className="bg-blue-600 text-white px-2 py-1 rounded">Web</span>
                <span className="text-white">Studio</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Créateur d'expériences digitales uniques et percutantes pour les marques ambitieuses.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="sr-only">{social}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Colonne 2 - Entreprise */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Entreprise</h3>
            <ul className="space-y-3">
              {links.company.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 3 - Services */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {links.services.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 4 - Newsletter */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Restez informé</h3>
            <p className="text-gray-400 mb-4">
              Abonnez-vous à notre newsletter pour recevoir nos dernières actualités.
            </p>
            <form className="flex mb-4">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <motion.button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </motion.button>
            </form>
            <p className="text-gray-500 text-sm">
              Nous respectons votre vie privée. Désabonnement à tout moment.
            </p>
          </motion.div>
        </div>

        {/* Séparateur */}
        <motion.div 
          className="h-px bg-gray-800 my-8"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.5 }}
        ></motion.div>

        {/* Pied de page */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div 
            className="text-gray-500 text-sm mb-4 md:mb-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            &copy; {currentYear} WebStudio. Tous droits réservés.
          </motion.div>
          <motion.div 
            className="flex space-x-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            {links.legal.map((link, index) => (
              <a key={index} href={link.href} className="text-gray-500 hover:text-blue-400 text-sm transition-colors">
                {link.name}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
