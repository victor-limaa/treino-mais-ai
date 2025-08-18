import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Exercise } from '@shared/schema';

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = 'exercisedb.p.rapidapi.com';
const API_BASE_URL = `https://${RAPIDAPI_HOST}`;

// IndexedDB utilities for caching
const DB_NAME = 'TreinoAI_ExerciseDB';
const DB_VERSION = 1;
const STORE_NAME = 'exercises';

class ExerciseDB {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('bodyPart', 'bodyPart', { unique: false });
          store.createIndex('target', 'target', { unique: false });
          store.createIndex('equipment', 'equipment', { unique: false });
        }
      };
    });
  }

  async getExercises(): Promise<Exercise[]> {
    if (!this.db) return [];
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  async saveExercises(exercises: Exercise[]): Promise<void> {
    if (!this.db) return;
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      
      exercises.forEach(exercise => {
        store.put(exercise);
      });
    });
  }

  async clearExercises(): Promise<void> {
    if (!this.db) return;
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.clear();
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }
}

const exerciseDB = new ExerciseDB();

// API functions
async function fetchFromAPI(endpoint: string): Promise<any> {
  if (!RAPIDAPI_KEY) {
    throw new Error('ExerciseDB API key not configured');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': RAPIDAPI_HOST,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

async function fetchFromFallback(): Promise<Exercise[]> {
  const response = await fetch('/exercises.json');
  if (!response.ok) {
    throw new Error('Failed to load fallback exercises');
  }
  return response.json();
}

// Transform API response to our Exercise format
function transformAPIExercise(apiExercise: any): Exercise {
  return {
    id: apiExercise.id,
    name: apiExercise.name,
    bodyPart: apiExercise.bodyPart,
    equipment: apiExercise.equipment,
    gifUrl: apiExercise.gifUrl,
    target: apiExercise.target,
    secondaryMuscles: apiExercise.secondaryMuscles || [],
    instructions: apiExercise.instructions || [],
  };
}

// Main hook
export function useExercises() {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    exerciseDB.init().then(() => setIsInitialized(true));
  }, []);

  return useQuery({
    queryKey: ['exercises'],
    queryFn: async (): Promise<Exercise[]> => {
      try {
        // Try to get cached exercises first
        const cachedExercises = await exerciseDB.getExercises();
        if (cachedExercises.length > 0) {
          return cachedExercises;
        }

        // Try API first
        try {
          const apiExercises = await fetchFromAPI('/exercises');
          const exercises = apiExercises.map(transformAPIExercise);
          
          // Cache the exercises
          await exerciseDB.saveExercises(exercises);
          
          return exercises;
        } catch (apiError) {
          console.warn('API failed, using fallback:', apiError);
          
          // Fallback to local JSON
          const fallbackExercises = await fetchFromFallback();
          
          // Cache the fallback exercises
          await exerciseDB.saveExercises(fallbackExercises);
          
          return fallbackExercises;
        }
      } catch (error) {
        console.error('Failed to load exercises:', error);
        throw error;
      }
    },
    enabled: isInitialized,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
  });
}

export function useExercisesByBodyPart(bodyPart: string) {
  const { data: exercises, ...rest } = useExercises();
  
  return {
    ...rest,
    data: exercises?.filter(exercise => 
      exercise.bodyPart.toLowerCase() === bodyPart.toLowerCase()
    ) || [],
  };
}

export function useExercisesByEquipment(equipment: string) {
  const { data: exercises, ...rest } = useExercises();
  
  return {
    ...rest,
    data: exercises?.filter(exercise => 
      exercise.equipment.toLowerCase() === equipment.toLowerCase()
    ) || [],
  };
}

export function useExercisesByTarget(target: string) {
  const { data: exercises, ...rest } = useExercises();
  
  return {
    ...rest,
    data: exercises?.filter(exercise => 
      exercise.target.toLowerCase() === target.toLowerCase()
    ) || [],
  };
}

export function useSearchExercises(searchTerm: string) {
  const { data: exercises, ...rest } = useExercises();
  
  return {
    ...rest,
    data: exercises?.filter(exercise => 
      exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.bodyPart.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [],
  };
}

// Utility functions for getting filter options
export function useBodyParts() {
  const { data: exercises } = useExercises();
  
  const bodyParts = exercises?.reduce((acc, exercise) => {
    if (!acc.includes(exercise.bodyPart)) {
      acc.push(exercise.bodyPart);
    }
    return acc;
  }, [] as string[]) || [];
  
  return bodyParts.sort();
}

export function useEquipmentTypes() {
  const { data: exercises } = useExercises();
  
  const equipmentTypes = exercises?.reduce((acc, exercise) => {
    if (!acc.includes(exercise.equipment)) {
      acc.push(exercise.equipment);
    }
    return acc;
  }, [] as string[]) || [];
  
  return equipmentTypes.sort();
}

export function useTargetMuscles() {
  const { data: exercises } = useExercises();
  
  const targets = exercises?.reduce((acc, exercise) => {
    if (!acc.includes(exercise.target)) {
      acc.push(exercise.target);
    }
    return acc;
  }, [] as string[]) || [];
  
  return targets.sort();
}