import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('tous');
  
  const categories = [
    { id: 'tous', name: 'Tous' },
    { id: 'site-vitrine', name: 'Sites Vitrine' },
    { id: 'e-commerce', name: 'E-Commerce' },
    { id: 'application', name: 'Applications' },
  ];
  
  const projects = [
    {
      id: 1,
      title: 'Restaurant Gourmet',
      category: 'site-vitrine',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Responsive', 'Réservation en ligne']
    },
    {
      id: 2,
      title: 'Boutique Mode',
      category: 'e-commerce',
      image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Paiement sécurisé', 'Catalogue interactif']
    },
    {
      id: 3,
      title: 'Application Fitness',
      category: 'application',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Progressive Web App', 'Offline Mode']
    },
    {
      id: 4,
      title: 'Cabinet d\'Architecte',
      category: 'site-vitrine',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Portfolio interactif', '3D Viewer']
    },
    {
      id: 5,
      title: 'Marketplace Artisanat',
      category: 'e-commerce',
      image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Multi-vendeurs', 'Marketplace']
    },
    {
      id: 6,
      title: 'Dashboard Analytics',
      category: 'application',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['Visualisation données', 'Tableaux de bord']
    },
  ];
  
  const filteredProjects = activeCategory === 'tous' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Notre <span className="text-blue-600">Portfolio</span>
          </motion.h2>
          <motion.div 
            className="h-1 w-24 bg-blue-600 mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
          ></motion.div>
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Découvrez nos réalisations récentes qui démontrent notre expertise et notre créativité.
          </motion.p>
        </motion.div>
        
        {/* Filtres */}
        <div className="flex flex-wrap justify-center mb-12">
          <div className="flex space-x-2 p-1 bg-gray-100 rounded-lg">
            {categories.map(category => (
              <motion.button
                key={category.id}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeCategory === category.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-transparent text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Projets */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              className="group relative overflow-hidden bg-white rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              layout
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <motion.div 
                    className="p-6 w-full"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, index) => (
                        <span 
                          key={index} 
                          className="px-2 py-1 bg-blue-600/80 text-white text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.div 
                className="absolute -bottom-10 left-6 right-6 bg-white rounded-lg shadow-lg p-4 group-hover:bottom-6 transition-all duration-300"
              >
                <h3 className="font-bold text-gray-800">{project.title}</h3>
                <motion.a 
                  href="#" 
                  className="text-blue-600 text-sm font-medium flex items-center mt-2"
                  whileHover={{ x: 5 }}
                >
                  Voir le projet
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
