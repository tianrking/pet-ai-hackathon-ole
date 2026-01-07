import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { AppState, FoodAnalysisResult } from '@/types';

interface AppStore extends AppState {
  // Actions
  setPetImage: (image: string) => void;
  setFoodImage: (image: string) => void;
  setAnalysisResult: (result: FoodAnalysisResult) => void;
  setCurrentStep: (step: 'capture' | 'analyzing' | 'result') => void;
  resetAnalysis: () => void;
  setPetType: (type: 'dog' | 'cat') => void;
}

export const useAppStore = create<AppStore>()(
  devtools(
    (set) => ({
      // Initial State
      petImage: null,
      foodImage: null,
      analysisResult: null,
      currentStep: 'capture',
      petType: 'dog',
      isAnalyzing: false,

      // Actions
      setPetImage: (image) => set({ petImage: image }),
      setFoodImage: (image) => set({ foodImage: image }),
      setAnalysisResult: (result) => set({ analysisResult: result }),
      setCurrentStep: (step) => set({ currentStep: step }),
      resetAnalysis: () => set({
        petImage: null,
        foodImage: null,
        analysisResult: null,
        currentStep: 'capture',
        isAnalyzing: false,
      }),
      setPetType: (type) => set({ petType: type }),
    }),
    {
      name: 'michelin-pet-chef-store',
    }
  )
);
