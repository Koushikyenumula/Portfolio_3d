import { create } from 'zustand';

const LITE_MODE_STORAGE_KEY = 'portfolio_lite_2d';

function getInitialLiteMode() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const stored = window.localStorage.getItem(LITE_MODE_STORAGE_KEY);
    if (stored === 'true') {
      return true;
    }
    if (stored === 'false') {
      return false;
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }

  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  return false;
}

function persistLiteMode(nextValue) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(LITE_MODE_STORAGE_KEY, String(nextValue));
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
}

export const usePortfolioStore = create((set) => ({
  activeLayerId: null,
  hoveredProjectId: null,
  activeSection: null,
  liteMode: getInitialLiteMode(),

  setActiveLayer: (layerId) => set({ activeLayerId: layerId }),
  setHoveredProject: (projectId) => set({ hoveredProjectId: projectId }),
  setActiveSection: (sectionId) => set({ activeSection: sectionId }),
  toggleLiteMode: () =>
    set((state) => {
      const nextLiteMode = !state.liteMode;
      persistLiteMode(nextLiteMode);
      return { liteMode: nextLiteMode };
    }),
}));
