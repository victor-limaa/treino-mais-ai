import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Target, Dumbbell, Users } from 'lucide-react';
import type { Exercise } from '@shared/schema';

interface ExerciseDetailsModalProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToWorkout?: (exercise: Exercise) => void;
  showAddButton?: boolean;
}

export function ExerciseDetailsModal({ 
  exercise, 
  isOpen, 
  onClose, 
  onAddToWorkout,
  showAddButton = true 
}: ExerciseDetailsModalProps) {
  if (!exercise) return null;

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="capitalize text-xl" data-testid="exercise-modal-title">
            {exercise.name}
          </DialogTitle>
          <DialogDescription>
            Detalhes completos do exercício
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-6">
            {/* Exercise GIF/Image */}
            {exercise.gifUrl && (
              <div className="w-full h-64 rounded-lg overflow-hidden bg-gray-100">
                <img 
                  src={exercise.gifUrl} 
                  alt={exercise.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            )}

            {/* Exercise Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Músculo Principal</p>
                  <p className="text-sm text-muted-foreground">
                    {formatTarget(exercise.target)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Equipamento</p>
                  <p className="text-sm text-muted-foreground">
                    {formatEquipment(exercise.equipment)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Grupo Muscular</p>
                  <p className="text-sm text-muted-foreground">
                    {formatBodyPart(exercise.bodyPart)}
                  </p>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">
                {formatBodyPart(exercise.bodyPart)}
              </Badge>
              <Badge variant="secondary">
                {formatEquipment(exercise.equipment)}
              </Badge>
              <Badge variant="outline">
                {formatTarget(exercise.target)}
              </Badge>
            </div>

            {/* Secondary Muscles */}
            {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Músculos Secundários</h3>
                <div className="flex flex-wrap gap-2">
                  {exercise.secondaryMuscles.map((muscle, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {formatTarget(muscle)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            {exercise.instructions && exercise.instructions.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Como Executar</h3>
                <ol className="space-y-2">
                  {exercise.instructions.map((instruction, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {instruction}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Fechar
          </Button>
          {showAddButton && onAddToWorkout && (
            <Button 
              onClick={() => {
                onAddToWorkout(exercise);
                onClose();
              }} 
              className="flex-1"
              data-testid="add-to-workout-modal"
            >
              <Plus className="h-4 w-4 mr-2" />
              Adicionar ao Treino
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}