import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Info, Play } from 'lucide-react';
import type { Exercise } from '@shared/schema';

interface ExerciseCardProps {
  exercise: Exercise;
  onAddToWorkout?: (exercise: Exercise) => void;
  onViewDetails?: (exercise: Exercise) => void;
  showAddButton?: boolean;
  compact?: boolean;
}

export function ExerciseCard({ 
  exercise, 
  onAddToWorkout, 
  onViewDetails,
  showAddButton = true,
  compact = false 
}: ExerciseCardProps) {
  const formatBodyPart = (bodyPart: string) => {
    const translations: Record<string, string> = {
      'chest': 'Peito',
      'back': 'Costas',
      'shoulders': 'Ombros',
      'upper arms': 'Braços',
      'lower arms': 'Antebraços',
      'upper legs': 'Pernas',
      'lower legs': 'Panturrilhas',
      'waist': 'Abdômen',
      'cardio': 'Cardio',
      'neck': 'Pescoço'
    };
    return translations[bodyPart.toLowerCase()] || bodyPart;
  };

  const formatEquipment = (equipment: string) => {
    const translations: Record<string, string> = {
      'body weight': 'Peso Corporal',
      'dumbbell': 'Halter',
      'barbell': 'Barra',
      'cable': 'Cabo',
      'leverage machine': 'Máquina',
      'assisted': 'Assistido',
      'band': 'Elástico',
      'kettlebell': 'Kettlebell'
    };
    return translations[equipment.toLowerCase()] || equipment;
  };

  const formatTarget = (target: string) => {
    const translations: Record<string, string> = {
      'pectorals': 'Peitoral',
      'biceps': 'Bíceps',
      'triceps': 'Tríceps',
      'delts': 'Deltóides',
      'lats': 'Latíssimo',
      'quads': 'Quadríceps',
      'hamstrings': 'Posterior',
      'glutes': 'Glúteos',
      'calves': 'Panturrilhas',
      'abs': 'Abdômen',
      'cardiovascular system': 'Sistema Cardiovascular',
      'erector spinae': 'Lombar',
      'upper back': 'Costas Superior'
    };
    return translations[target.toLowerCase()] || target;
  };

  if (compact) {
    return (
      <Card className="h-full hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {exercise.gifUrl && (
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                <img 
                  src={exercise.gifUrl} 
                  alt={exercise.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm capitalize truncate" data-testid={`exercise-name-${exercise.id}`}>
                {exercise.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {formatTarget(exercise.target)}
              </p>
              <div className="flex gap-1 mt-2">
                <Badge variant="secondary" className="text-xs">
                  {formatBodyPart(exercise.bodyPart)}
                </Badge>
              </div>
            </div>
            {showAddButton && onAddToWorkout && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onAddToWorkout(exercise)}
                data-testid={`add-exercise-${exercise.id}`}
              >
                <Plus className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        {exercise.gifUrl && (
          <div className="w-full h-48 rounded-lg overflow-hidden bg-gray-100">
            <img 
              src={exercise.gifUrl} 
              alt={exercise.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )}
        <div>
          <CardTitle className="text-lg capitalize" data-testid={`exercise-name-${exercise.id}`}>
            {exercise.name}
          </CardTitle>
          <CardDescription>
            {formatTarget(exercise.target)}
          </CardDescription>
        </div>
      </CardHeader>
      
      <CardContent className="pb-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">
            {formatBodyPart(exercise.bodyPart)}
          </Badge>
          <Badge variant="secondary">
            {formatEquipment(exercise.equipment)}
          </Badge>
        </div>
        
        {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
          <div className="mt-3">
            <p className="text-sm text-muted-foreground mb-1">Músculos secundários:</p>
            <div className="flex flex-wrap gap-1">
              {exercise.secondaryMuscles.slice(0, 2).map((muscle, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {formatTarget(muscle)}
                </Badge>
              ))}
              {exercise.secondaryMuscles.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{exercise.secondaryMuscles.length - 2}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex gap-2 pt-0">
        {onViewDetails && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(exercise)}
            className="flex-1"
            data-testid={`view-exercise-${exercise.id}`}
          >
            <Info className="h-4 w-4 mr-1" />
            Detalhes
          </Button>
        )}
        {showAddButton && onAddToWorkout && (
          <Button
            size="sm"
            onClick={() => onAddToWorkout(exercise)}
            className="flex-1"
            data-testid={`add-exercise-${exercise.id}`}
          >
            <Plus className="h-4 w-4 mr-1" />
            Adicionar
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}