import { Plus, Clock, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Workouts() {
  const categories = [
    { id: 'todos', label: 'Todos', active: true },
    { id: 'forca', label: 'Força', active: false },
    { id: 'cardio', label: 'Cardio', active: false },
    { id: 'flexibilidade', label: 'Flexibilidade', active: false },
  ];

  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Meus Treinos</h1>
        <Button className="bg-primary hover:bg-primary/90" data-testid="button-new-workout">
          <Plus size={20} className="mr-2" />
          Novo Treino
        </Button>
      </div>

      {/* Workout Categories */}
      <div className="flex space-x-3 mb-6 overflow-x-auto">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
              category.active 
                ? 'bg-primary text-white' 
                : 'bg-white text-gray-700 border border-gray-200 hover:border-primary/50'
            }`}
            data-testid={`category-${category.id}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Empty state for workouts */}
      <div className="bg-white rounded-xl p-8 shadow-sm text-center">
        <Dumbbell className="mx-auto text-gray-400 mb-4" size={64} />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum treino criado</h3>
        <p className="text-gray-600 mb-6" data-testid="text-no-workouts-message">
          Crie seu primeiro treino personalizado ou explore nossa biblioteca de exercícios
        </p>
        <div className="space-y-3">
          <Button className="w-full bg-primary hover:bg-primary/90" data-testid="button-create-first-workout">
            <Plus size={20} className="mr-2" />
            Criar Primeiro Treino
          </Button>
          <Button variant="outline" className="w-full" data-testid="button-browse-library">
            Explorar Biblioteca
          </Button>
        </div>
      </div>
    </div>
  );
}
