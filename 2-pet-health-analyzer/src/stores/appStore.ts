import { create } from "zustand";
import { SpecimenType, AnalysisResult, PoopPersonality } from "@/types";

interface AppState {
  // Current step in the flow
  currentStep: "mode-select" | "capture" | "analyzing" | "results";

  // Selected mode
  selectedMode: SpecimenType | null;

  // Captured image
  capturedImage: string | null;

  // Analysis state
  isAnalyzing: boolean;
  analysisProgress: number;
  analysisStage: string;

  // Results
  analysisResult: AnalysisResult | null;
  poopPersonality: PoopPersonality | null;
  poopMessage: string | null;

  // Actions
  setSelectedMode: (mode: SpecimenType) => void;
  setCapturedImage: (image: string) => void;
  setCurrentStep: (step: AppState["currentStep"]) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  setAnalysisProgress: (progress: number, stage: string) => void;
  setAnalysisResult: (result: AnalysisResult) => void;
  setPoopCharacter: (personality: PoopPersonality, message: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  currentStep: "mode-select",
  selectedMode: null,
  capturedImage: null,
  isAnalyzing: false,
  analysisProgress: 0,
  analysisStage: "",
  analysisResult: null,
  poopPersonality: null,
  poopMessage: null,

  // Actions
  setSelectedMode: (mode) => set({ selectedMode: mode }),
  setCapturedImage: (image) => set({ capturedImage: image }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  setAnalysisProgress: (progress, stage) =>
    set({ analysisProgress: progress, analysisStage: stage }),
  setAnalysisResult: (result) => set({ analysisResult: result }),
  setPoopCharacter: (personality, message) =>
    set({ poopPersonality: personality, poopMessage: message }),
  reset: () =>
    set({
      currentStep: "mode-select",
      selectedMode: null,
      capturedImage: null,
      isAnalyzing: false,
      analysisProgress: 0,
      analysisStage: "",
      analysisResult: null,
      poopPersonality: null,
      poopMessage: null,
    }),
}));
