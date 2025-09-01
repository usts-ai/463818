import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fond avec effet parallax */}
      <div 
        className="absolute inset-0 z-0 bg-gradient-to-b from-blue-900 to-blue-600"
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 20,
          }}
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1533750516457-a7f992034fec?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80")',
            backgroundSize: '120% 120%',
            opacity: 0.15,
          }}
        />
      </div>

      {/* Forme abstraite flottante */}
      <motion.div 
        className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-400 rounded-full opacity-30 blur-3xl"
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut"
        }}
      />

      <motion.div 
        className="absolute bottom-1/3 -left-20 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Contenu principal */}
      <div className="container mx-auto px-6 z-10">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Texte principal */}
          <motion.div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0" variants={itemVariants}>
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6"
              variants={itemVariants}
            >
              Créons <span className="text-yellow-400">Ensemble</span> Votre <span className="relative">
                Présence Web
                <motion.span 
                  className="absolute bottom-0 left-0 w-full h-2 bg-yellow-400"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100 mb-8"
              variants={itemVariants}
            >
              Nous concevons et développons quatre sites uniques avec des designs sur mesure qui captiveront vos visiteurs et convertiront vos prospects.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
              variants={itemVariants}
            >
              <motion.a
                href="#contact"
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Démarrer un projet
              </motion.a>
              <motion.a
                href="#portfolio"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Voir nos réalisations
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div 
            className="md:w-1/2 relative"
            variants={itemVariants}
          >
            <motion.div 
              className="relative w-full max-w-lg mx-auto"
              animate={{ y: [0, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut"
              }}
            >
              <div className="w-full h-80 md:h-96 lg:h-[450px] relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Design web créatif" 
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                />
              </div>
              
              {/* Éléments décoratifs */}
              <motion.div 
                className="absolute top-6 -right-10 w-20 h-20 bg-yellow-400 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 180, 270, 360],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 10,
                }}
              />
              <motion.div 
                className="absolute -bottom-6 -left-10 w-16 h-16 bg-blue-300 rounded-lg"
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 12,
                  delay: 0.5
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicateur de défilement */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-1"
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut"
          }}
        >
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
