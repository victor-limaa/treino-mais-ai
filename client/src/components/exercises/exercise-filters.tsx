import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Filter, X } from 'lucide-react';
import { useBodyParts, useEquipmentTypes, useTargetMuscles } from '@/hooks/use-exercises';

interface ExerciseFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedBodyPart: string;
  onBodyPartChange: (bodyPart: string) => void;
  selectedEquipment: string;
  onEquipmentChange: (equipment: string) => void;
  selectedTarget: string;
  onTargetChange: (target: string) => void;
  onClearFilters: () => void;
  showFilters: boolean;
  onToggleFilters: () => void;
}

export function ExerciseFilters({
  searchTerm,
  onSearchChange,
  selectedBodyPart,
  onBodyPartChange,
  selectedEquipment,
  onEquipmentChange,
  selectedTarget,
  onTargetChange,
  onClearFilters,
  showFilters,
  onToggleFilters,
}: ExerciseFiltersProps) {
  const bodyParts = useBodyParts();
  const equipmentTypes = useEquipmentTypes();
  const targetMuscles = useTargetMuscles();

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

  const hasActiveFilters = selectedBodyPart || selectedEquipment || selectedTarget;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Buscar exercícios..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
          data-testid="exercise-search"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onToggleFilters}
          className="flex items-center gap-2"
          data-testid="toggle-filters"
        >
          <Filter className="h-4 w-4" />
          Filtros
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-1">
              {[selectedBodyPart, selectedEquipment, selectedTarget].filter(Boolean).length}
            </Badge>
          )}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground"
            data-testid="clear-filters"
          >
            <X className="h-4 w-4 mr-1" />
            Limpar
          </Button>
        )}
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedBodyPart && (
            <Badge 
              variant="secondary" 
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => onBodyPartChange('')}
            >
              {formatBodyPart(selectedBodyPart)}
              <X className="h-3 w-3" />
            </Badge>
          )}
          {selectedEquipment && (
            <Badge 
              variant="secondary" 
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => onEquipmentChange('')}
            >
              {formatEquipment(selectedEquipment)}
              <X className="h-3 w-3" />
            </Badge>
          )}
          {selectedTarget && (
            <Badge 
              variant="secondary" 
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => onTargetChange('')}
            >
              {formatTarget(selectedTarget)}
              <X className="h-3 w-3" />
            </Badge>
          )}
        </div>
      )}

      {/* Filter Options */}
      {showFilters && (
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Grupo Muscular</label>
                <Select value={selectedBodyPart} onValueChange={onBodyPartChange}>
                  <SelectTrigger data-testid="body-part-filter">
                    <SelectValue placeholder="Todos os grupos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos os grupos</SelectItem>
                    {bodyParts.map((bodyPart) => (
                      <SelectItem key={bodyPart} value={bodyPart}>
                        {formatBodyPart(bodyPart)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Equipamento</label>
                <Select value={selectedEquipment} onValueChange={onEquipmentChange}>
                  <SelectTrigger data-testid="equipment-filter">
                    <SelectValue placeholder="Todos equipamentos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos equipamentos</SelectItem>
                    {equipmentTypes.map((equipment) => (
                      <SelectItem key={equipment} value={equipment}>
                        {formatEquipment(equipment)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Músculo Alvo</label>
                <Select value={selectedTarget} onValueChange={onTargetChange}>
                  <SelectTrigger data-testid="target-filter">
                    <SelectValue placeholder="Todos músculos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos músculos</SelectItem>
                    {targetMuscles.map((target) => (
                      <SelectItem key={target} value={target}>
                        {formatTarget(target)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}