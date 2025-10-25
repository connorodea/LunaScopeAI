import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AdviceRequest, AdviceResponse, Dream, CompatibilityAnalysis, AstrologyPreferences, ChartHistoryEntry } from '@types/index';

interface AppState {
  // User State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Advice State
  adviceRequests: AdviceRequest[];
  adviceResponses: AdviceResponse[];
  isGeneratingAdvice: boolean;
  
  // Dreams State
  dreams: Dream[];
  
  // Compatibility State
  compatibilityAnalyses: CompatibilityAnalysis[];
  
  // Astrology State
  userAstrologyPreferences: AstrologyPreferences | null;
  chartHistory: ChartHistoryEntry[];
  favoriteCharts: string[];
  
  // UI State
  theme: 'light' | 'dark' | 'auto';
  sidebarOpen: boolean;
  currentPage: string;
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setLoading: (loading: boolean) => void;
  addAdviceRequest: (request: AdviceRequest) => void;
  addAdviceResponse: (response: AdviceResponse) => void;
  setGeneratingAdvice: (generating: boolean) => void;
  addDream: (dream: Dream) => void;
  updateDream: (dreamId: string, updates: Partial<Dream>) => void;
  addCompatibilityAnalysis: (analysis: CompatibilityAnalysis) => void;
  setAstrologyPreferences: (preferences: AstrologyPreferences) => void;
  addChartToHistory: (entry: ChartHistoryEntry) => void;
  removeChartFromHistory: (chartId: string) => void;
  toggleFavoriteChart: (chartId: string) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrentPage: (page: string) => void;
  reset: () => void;
}

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  adviceRequests: [],
  adviceResponses: [],
  isGeneratingAdvice: false,
  dreams: [],
  compatibilityAnalyses: [],
  userAstrologyPreferences: null,
  chartHistory: [],
  favoriteCharts: [],
  theme: 'auto' as const,
  sidebarOpen: false,
  currentPage: '/',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      
      addAdviceRequest: (request) => 
        set((state) => ({ 
          adviceRequests: [...state.adviceRequests, request] 
        })),
      
      addAdviceResponse: (response) => 
        set((state) => ({ 
          adviceResponses: [...state.adviceResponses, response] 
        })),
      
      setGeneratingAdvice: (isGeneratingAdvice) => set({ isGeneratingAdvice }),
      
      addDream: (dream) => 
        set((state) => ({ 
          dreams: [...state.dreams, dream] 
        })),
      
      updateDream: (dreamId, updates) => 
        set((state) => ({
          dreams: state.dreams.map(dream => 
            dream.id === dreamId ? { ...dream, ...updates } : dream
          )
        })),
      
      addCompatibilityAnalysis: (analysis) => 
        set((state) => ({ 
          compatibilityAnalyses: [...state.compatibilityAnalyses, analysis] 
        })),

      setAstrologyPreferences: (preferences) => 
        set({ userAstrologyPreferences: preferences }),

      addChartToHistory: (entry) => 
        set((state) => ({
          chartHistory: [entry, ...state.chartHistory].slice(0, 50) // Keep only last 50 charts
        })),

      removeChartFromHistory: (chartId) => 
        set((state) => ({
          chartHistory: state.chartHistory.filter(chart => chart.id !== chartId),
          favoriteCharts: state.favoriteCharts.filter(id => id !== chartId)
        })),

      toggleFavoriteChart: (chartId) => 
        set((state) => {
          const isFavorite = state.favoriteCharts.includes(chartId);
          return {
            favoriteCharts: isFavorite 
              ? state.favoriteCharts.filter(id => id !== chartId)
              : [...state.favoriteCharts, chartId],
            chartHistory: state.chartHistory.map(chart => 
              chart.id === chartId ? { ...chart, isFavorite: !isFavorite } : chart
            )
          };
        }),
      
      setTheme: (theme) => set({ theme }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setCurrentPage: (currentPage) => set({ currentPage }),
      
      reset: () => set(initialState),
    }),
    {
      name: 'luna-scope-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        theme: state.theme,
        adviceRequests: state.adviceRequests,
        adviceResponses: state.adviceResponses,
        dreams: state.dreams,
        compatibilityAnalyses: state.compatibilityAnalyses,
        userAstrologyPreferences: state.userAstrologyPreferences,
        chartHistory: state.chartHistory,
        favoriteCharts: state.favoriteCharts,
      }),
    }
  )
);