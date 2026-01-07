import { create } from "zustand";
import {
  Case,
  Evidence,
  DefenseArgument,
  Verdict,
  CaseStatus,
  AnalysisProgress,
} from "@/types";

interface CourtStore {
  // Current case state
  currentCase: Case | null;

  // Evidence
  evidence: Evidence | null;
  evidenceAnalysis: any | null;

  // Defense
  defenseArgument: DefenseArgument | null;

  // Verdict
  verdict: Verdict | null;

  // UI State
  currentStage:
    | "upload"
    | "analyze"
    | "defense"
    | "verdict"
    | "complete"
    | "file_case";
  isAnalyzing: boolean;
  progress: AnalysisProgress | null;

  // Audio
  isPlayingDefense: boolean;
  soundEnabled: boolean;

  // History
  caseHistory: Case[];

  // Actions
  setCurrentCase: (caseData: Case) => void;
  setEvidence: (evidence: Evidence) => void;
  setEvidenceAnalysis: (analysis: any) => void;
  setDefenseArgument: (defense: DefenseArgument) => void;
  setVerdict: (verdict: Verdict) => void;

  setStage: (
    stage:
      | "upload"
      | "analyze"
      | "defense"
      | "verdict"
      | "complete"
      | "file_case"
  ) => void;
  setAnalyzing: (analyzing: boolean) => void;
  setProgress: (progress: AnalysisProgress) => void;

  toggleDefensePlayback: () => void;
  toggleSound: () => void;

  addToHistory: (caseData: Case) => void;

  // Reset
  reset: () => void;
  resetCase: () => void;
}

export const useCourtStore = create<CourtStore>((set) => ({
  // Initial state
  currentCase: null,
  evidence: null,
  evidenceAnalysis: null,
  defenseArgument: null,
  verdict: null,
  currentStage: "file_case",
  isAnalyzing: false,
  progress: null,
  isPlayingDefense: false,
  soundEnabled: true,
  caseHistory: [],

  // Actions
  setCurrentCase: (caseData) => set({ currentCase: caseData }),
  setEvidence: (evidence) => set({ evidence }),
  setEvidenceAnalysis: (analysis) => set({ evidenceAnalysis: analysis }),
  setDefenseArgument: (defense) => set({ defenseArgument: defense }),
  setVerdict: (verdict) => set({ verdict }),

  setStage: (stage) => set({ currentStage: stage }),
  setAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),
  setProgress: (progress) => set({ progress }),

  toggleDefensePlayback: () =>
    set((state) => ({
      isPlayingDefense: !state.isPlayingDefense,
    })),
  toggleSound: () =>
    set((state) => ({
      soundEnabled: !state.soundEnabled,
    })),

  addToHistory: (caseData) =>
    set((state) => ({
      caseHistory: [caseData, ...state.caseHistory].slice(0, 10), // Keep last 10
    })),

  resetCase: () =>
    set({
      currentCase: null,
      evidence: null,
      evidenceAnalysis: null,
      defenseArgument: null,
      verdict: null,
      currentStage: "file_case",
      isAnalyzing: false,
      progress: null,
      isPlayingDefense: false,
    }),

  reset: () =>
    set({
      currentCase: null,
      evidence: null,
      evidenceAnalysis: null,
      defenseArgument: null,
      verdict: null,
      currentStage: "file_case",
      isAnalyzing: false,
      progress: null,
      isPlayingDefense: false,
      caseHistory: [],
    }),
}));