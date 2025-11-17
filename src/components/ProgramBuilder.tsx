import React from 'react';
import { motion } from 'framer-motion';

const ProgramBuilder: React.FC = () => {
  const programSteps = [
    {
      number: '01',
      title: 'Choisissez vos exercices',
      description:
        'Parcourez la bibliothèque et sélectionnez les exercices qui correspondent à vos objectifs',
      icon: '📚',
    },
    {
      number: '02',
      title: 'Glissez et déposez',
      description:
        'Organisez vos exercices dans l\'ordre souhaité avec une simple manipulation intuitive',
      icon: '🖱️',
    },
    {
      number: '03',
      title: 'Personnalisez',
      description:
        'Ajustez les durées, les répétitions et les paramètres de chaque exercice',
      icon: '⚙️',
    },
    {
      number: '04',
      title: 'Partagez',
      description:
        'Enregistrez et partagez vos programmes avec vos clients en un clic',
      icon: '📤',
    },
  ];

  return (
    <section
      id="creer"
      className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Créez vos programmes en 4 étapes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un processus simple et intuitif pour créer des programmes de sport
            sur mesure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4">{step.icon}</div>
                <div className="text-5xl font-bold text-gray-200 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              Interface de création intuitive
            </h3>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80"
                alt="Interface de création"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white text-lg font-semibold">
                  Glissez et déposez vos exercices pour créer des programmes
                  personnalisés
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramBuilder;
