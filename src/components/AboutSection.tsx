import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const AboutSection: React.FC = () => {
  const stats = [
    { value: 250, label: 'Projets Réalisés', suffix: '+' },
    { value: 98, label: 'Clients Satisfaits', suffix: '%' },
    { value: 15, label: "Années d'Expérience", suffix: '+' },
    { value: 24, label: 'Prix & Distinctions', suffix: '' }
  ];

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring" as const,
        duration: 0.8,
      }
    }
  };

  return (
    <section id="à propos" className="py-20 bg-blue-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image avec animations */}
          <motion.div 
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-blue-600 rounded-3xl transform rotate-6"
                animate={{
                  rotate: [6, 2, 6],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              ></motion.div>
              <motion.div
                className="relative z-10 overflow-hidden rounded-3xl shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Notre équipe au travail"
                  className="w-full h-auto"
                />
              </motion.div>
              <motion.div
                className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-400 rounded-full opacity-70"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              ></motion.div>
              <motion.div
                className="absolute -top-8 -left-8 w-24 h-24 bg-blue-300 rounded-full opacity-60"
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              ></motion.div>
            </div>
          </motion.div>

          {/* Contenu textuel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Notre <span className="text-blue-600">Histoire</span> & Notre <span className="text-blue-600">Mission</span>
            </h2>
            
            <motion.div 
              className="h-1 w-20 bg-blue-600 mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.8 }}
            ></motion.div>
            
            <p className="text-lg text-gray-700 mb-6">
              Depuis plus de 15 ans, notre agence accompagne les entreprises dans leur transformation digitale avec passion et expertise. Nous avons développé une approche unique qui combine créativité et stratégie pour des résultats exceptionnels.
            </p>
            
            <p className="text-lg text-gray-700 mb-8">
              Notre mission est de créer des expériences web uniques et percutantes qui reflètent parfaitement l'identité de nos clients tout en maximisant leur impact commercial. Chaque projet est pour nous l'opportunité de repousser les limites de la création digitale.
            </p>

            <div className="flex flex-wrap mb-8 gap-4">
              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-gray-800 font-medium">Design Innovant</span>
              </motion.div>

              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-gray-800 font-medium">SEO Performant</span>
              </motion.div>

              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-gray-800 font-medium">Expérience Utilisateur</span>
              </motion.div>

              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-gray-800 font-medium">Support Premium</span>
              </motion.div>
            </div>

            <motion.a
              href="#contact"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrez notre équipe
            </motion.a>
          </motion.div>
        </div>

        {/* Statistiques avec animations */}
        <div className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2 flex justify-center">
                  <CountUp end={stat.value} duration={2.5} />
                  <span>{stat.suffix}</span>
                </div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
