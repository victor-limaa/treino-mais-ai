import { Search, Star, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Library() {
  const categories = [
    { 
      name: 'Musculação', 
      exercises: '120',
      gradient: 'from-green-400 to-green-600',
      icon: '🏋️'
    },
    { 
      name: 'Peso Corporal', 
      exercises: '85',
      gradient: 'from-blue-400 to-blue-600',
      icon: '🤸'
    },
    { 
      name: 'Cardio', 
      exercises: '45',
      gradient: 'from-orange-400 to-orange-600',
      icon: '❤️'
    },
    { 
      name: 'Flexibilidade', 
      exercises: '30',
      gradient: 'from-purple-400 to-purple-600',
      icon: '🧘'
    },
  ];

  const popularExercises = [
    {
      name: 'Supino Reto',
      muscle: 'Peito, Tríceps',
      rating: '4.8',
      reviews: '1.2k',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100'
    },
    {
      name: 'Agachamento',
      muscle: 'Quadríceps, Glúteos',
      rating: '4.9',
      reviews: '980',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100'
    },
  ];

  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Biblioteca</h1>
        <button className="p-2 text-gray-600" data-testid="button-search">
          <Search size={24} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <Input 
          placeholder="Buscar exercícios..."
          className="pl-10"
          data-testid="input-search"
        />
      </div>

      {/* Categories */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Categorias</h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {categories.map((category, index) => (
          <div 
            key={index}
            className={`bg-gradient-to-br ${category.gradient} rounded-xl p-6 text-white cursor-pointer hover:scale-105 transition-transform`}
            data-testid={`category-${category.name.toLowerCase().replace(' ', '-')}`}
          >
            <div className="text-3xl mb-3">{category.icon}</div>
            <h3 className="font-semibold text-lg">{category.name}</h3>
            <p className="text-sm opacity-90">{category.exercises} exercícios</p>
          </div>
        ))}
      </div>

      {/* Popular Exercises */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Exercícios Populares</h2>
      <div className="space-y-3">
        {popularExercises.map((exercise, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl p-4 shadow-sm flex items-center cursor-pointer hover:shadow-md transition-shadow"
            data-testid={`exercise-${exercise.name.toLowerCase().replace(' ', '-')}`}
          >
            <div className="w-16 h-16 bg-gray-200 rounded-lg mr-4 overflow-hidden">
              <img 
                src={exercise.image} 
                alt={`${exercise.name} demonstração`} 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{exercise.name}</h3>
              <p className="text-sm text-gray-600">{exercise.muscle}</p>
              <div className="flex items-center mt-1">
                <Star className="text-yellow-400" size={12} />
                <span className="text-xs text-gray-600 ml-1">
                  {exercise.rating} ({exercise.reviews})
                </span>
              </div>
            </div>
            <ChevronRight className="text-primary" size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}
