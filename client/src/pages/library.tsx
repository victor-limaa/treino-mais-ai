import { useState, useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Book, Grid, List, AlertCircle } from "lucide-react";
import { useExercises } from '@/hooks/use-exercises';
import { ExerciseCard } from '@/components/exercises/exercise-card';
import { ExerciseFilters } from '@/components/exercises/exercise-filters';
import { ExerciseDetailsModal } from '@/components/exercises/exercise-details-modal';
import type { Exercise } from '@shared/schema';

export default function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBodyPart, setSelectedBodyPart] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState('');
  const [selectedTarget, setSelectedTarget] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  
  const { data: exercises, isLoading, error } = useExercises();

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    if (!exercises) return [];
    
    return exercises.filter(exercise => {
      const matchesSearch = !searchTerm || 
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.bodyPart.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBodyPart = !selectedBodyPart || 
        exercise.bodyPart.toLowerCase() === selectedBodyPart.toLowerCase();
      
      const matchesEquipment = !selectedEquipment || 
        exercise.equipment.toLowerCase() === selectedEquipment.toLowerCase();
      
      const matchesTarget = !selectedTarget || 
        exercise.target.toLowerCase() === selectedTarget.toLowerCase();
      
      return matchesSearch && matchesBodyPart && matchesEquipment && matchesTarget;
    });
  }, [exercises, searchTerm, selectedBodyPart, selectedEquipment, selectedTarget]);

  const handleClearFilters = () => {
    setSelectedBodyPart('');
    setSelectedEquipment('');
    setSelectedTarget('');
    setSearchTerm('');
  };

  const handleViewExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
  };

  // Get exercise counts by body part for categories
  const exercisesByBodyPart = useMemo(() => {
    if (!exercises) return {};
    
    return exercises.reduce((acc, exercise) => {
      const bodyPart = exercise.bodyPart;
      acc[bodyPart] = (acc[bodyPart] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [exercises]);

  const categories = [
    { name: "chest", label: "Peito", icon: "💪" },
    { name: "back", label: "Costas", icon: "🏋️" },
    { name: "upper legs", label: "Pernas", icon: "🦵" },
    { name: "shoulders", label: "Ombros", icon: "👐" },
    { name: "upper arms", label: "Braços", icon: "💪" },
    { name: "waist", label: "Abdômen", icon: "🔥" },
  ];

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 flex items-center justify-center">
        <Card className="p-6 max-w-md mx-4">
          <CardContent className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-lg font-semibold mb-2">Erro ao carregar exercícios</h2>
            <p className="text-muted-foreground mb-4">
              Não foi possível carregar a biblioteca de exercícios. Verifique sua conexão.
            </p>
            <Button onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm border-b">
        <div className="px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Book className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Biblioteca</h1>
              <p className="text-gray-600">
                {exercises ? `${exercises.length} exercícios disponíveis` : 'Carregando exercícios...'}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2 items-center">
            <div className="flex-1">
              <ExerciseFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedBodyPart={selectedBodyPart}
                onBodyPartChange={setSelectedBodyPart}
                selectedEquipment={selectedEquipment}
                onEquipmentChange={setSelectedEquipment}
                selectedTarget={selectedTarget}
                onTargetChange={setSelectedTarget}
                onClearFilters={handleClearFilters}
                showFilters={showFilters}
                onToggleFilters={() => setShowFilters(!showFilters)}
              />
            </div>
            <div className="flex gap-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                data-testid="grid-view"
              >
                <Grid size={16} />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                data-testid="list-view"
              >
                <List size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Categories */}
        {!searchTerm && !selectedBodyPart && !selectedEquipment && !selectedTarget && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Categorias</h2>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <Card 
                  key={category.name} 
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedBodyPart(category.name)}
                >
                  <CardContent className="p-4">
                    <div className="text-center">
                      <div className="text-2xl mb-2">{category.icon}</div>
                      <h3 className="font-medium text-gray-900">{category.label}</h3>
                      <p className="text-sm text-gray-600">
                        {exercisesByBodyPart[category.name] || 0} exercícios
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Exercise Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">
              {searchTerm || selectedBodyPart || selectedEquipment || selectedTarget 
                ? 'Resultados da busca' 
                : 'Todos os exercícios'
              }
            </h2>
            <span className="text-sm text-gray-600">
              {filteredExercises.length} exercícios
            </span>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <LoadingSpinner size="lg" className="mx-auto mb-4" />
                <p className="text-gray-600">Carregando exercícios...</p>
              </div>
            </div>
          ) : filteredExercises.length === 0 ? (
            <Card className="p-8">
              <CardContent className="text-center">
                <Book className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Nenhum exercício encontrado
                </h3>
                <p className="text-gray-600 mb-4">
                  Tente ajustar os filtros ou termo de busca.
                </p>
                <Button onClick={handleClearFilters} variant="outline">
                  Limpar filtros
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'space-y-3'
            }>
              {filteredExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onViewDetails={handleViewExercise}
                  showAddButton={false}
                  compact={viewMode === 'list'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Exercise Details Modal */}
      <ExerciseDetailsModal
        exercise={selectedExercise}
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        showAddButton={false}
      />
    </div>
  );
}