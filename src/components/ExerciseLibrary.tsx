import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Exercise {
  id: number;
  name: string;
  category: string;
  image: string;
  duration: string;
  difficulty: string;
}

const exercises: Exercise[] = [
  {
    id: 1,
    name: 'Squats',
    category: 'Jambes',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80',
    duration: '30 min',
    difficulty: 'Facile',
  },
  {
    id: 2,
    name: 'Pompes',
    category: 'Haut du corps',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    duration: '20 min',
    difficulty: 'Moyen',
  },
  {
    id: 3,
    name: 'Planche',
    category: 'Abdos',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
    duration: '15 min',
    difficulty: 'Difficile',
  },
  {
    id: 4,
    name: 'Fentes',
    category: 'Jambes',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
    duration: '25 min',
    difficulty: 'Moyen',
  },
  {
    id: 5,
    name: 'Burpees',
    category: 'Cardio',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
    duration: '20 min',
    difficulty: 'Difficile',
  },
  {
    id: 6,
    name: 'Gainage',
    category: 'Abdos',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
    duration: '10 min',
    difficulty: 'Moyen',
  },
];

const categories = ['Tous', 'Jambes', 'Haut du corps', 'Abdos', 'Cardio'];

const ExerciseLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExercises = exercises.filter((exercise) => {
    const matchesCategory =
      selectedCategory === 'Tous' || exercise.category === selectedCategory;
    const matchesSearch =
      exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="bibliotheque"
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bibliothèque d'exercices
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez notre vaste collection d'exercices et créez des programmes
            personnalisés en quelques clics
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Rechercher un exercice..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-3 rounded-full border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
                    {exercise.difficulty}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">
                    {exercise.name}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {exercise.duration}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{exercise.category}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  Ajouter au programme
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExerciseLibrary;
