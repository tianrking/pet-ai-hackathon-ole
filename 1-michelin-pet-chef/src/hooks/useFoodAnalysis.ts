'use client';

import { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { mockAnalyzeFood } from '@/lib/mockData';
import type { AnalysisRequest } from '@/types';

export function useFoodAnalysis() {
  const { setAnalysisResult, setCurrentStep } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeFood = async (request: AnalysisRequest) => {
    setIsLoading(true);
    setError(null);
    setCurrentStep('analyzing');

    try {
      const result = await mockAnalyzeFood(request);
      setAnalysisResult(result);
      setCurrentStep('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : '分析失敗');
      setCurrentStep('capture');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    analyzeFood,
    isLoading,
    error,
  };
}
