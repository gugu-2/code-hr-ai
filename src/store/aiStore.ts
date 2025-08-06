import { create } from 'zustand';
import { AIHRHub } from '../lib/ai/hub';
import type { Employee, Candidate, Project } from '../types';

interface AIState {
  hub: AIHRHub;
  isProcessing: boolean;
  currentAnalysis: any | null;
  error: string | null;
  startRecruitment: (position: string, candidate: Candidate) => Promise<void>;
  trackPerformance: (employee: Employee) => Promise<void>;
  manageProject: (project: Project) => Promise<void>;
  handleCommunication: (type: 'announcement' | 'feedback' | 'review', content: string) => Promise<void>;
  generateReport: (entity: Employee | Project | Candidate) => Promise<void>;
}

export const useAIStore = create<AIState>((set, get) => ({
  hub: new AIHRHub(),
  isProcessing: false,
  currentAnalysis: null,
  error: null,

  startRecruitment: async (position, candidate) => {
    set({ isProcessing: true, error: null });
    try {
      const result = await get().hub.handleRecruitmentProcess(position, candidate);
      set({ currentAnalysis: result });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isProcessing: false });
    }
  },

  trackPerformance: async (employee) => {
    set({ isProcessing: true, error: null });
    try {
      const result = await get().hub.handlePerformanceTracking(employee);
      set({ currentAnalysis: result });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isProcessing: false });
    }
  },

  manageProject: async (project) => {
    set({ isProcessing: true, error: null });
    try {
      const result = await get().hub.handleProjectManagement(project);
      set({ currentAnalysis: result });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isProcessing: false });
    }
  },

  handleCommunication: async (type, content) => {
    set({ isProcessing: true, error: null });
    try {
      const result = await get().hub.handleCommunication(type, content);
      set({ currentAnalysis: result });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isProcessing: false });
    }
  },

  generateReport: async (entity) => {
    set({ isProcessing: true, error: null });
    try {
      const result = await get().hub.generateComprehensiveReport(entity);
      set({ currentAnalysis: result });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isProcessing: false });
    }
  },
}));