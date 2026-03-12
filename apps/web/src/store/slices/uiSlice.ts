import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Toast } from '@shopflow/types';

interface UIState {
  isDarkMode: boolean;
  isMobileMenuOpen: boolean;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  toasts: Toast[];
  isPageLoading: boolean;
}

const getInitialDarkMode = (): boolean => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('dark_mode') === 'true' ||
      (!localStorage.getItem('dark_mode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  return false;
};

const initialState: UIState = {
  isDarkMode: getInitialDarkMode(),
  isMobileMenuOpen: false,
  isCartDrawerOpen: false,
  isSearchOpen: false,
  toasts: [],
  isPageLoading: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem('dark_mode', String(state.isDarkMode));
      
      if (state.isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
      localStorage.setItem('dark_mode', String(action.payload));
      
      if (action.payload) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    
    toggleCartDrawer: (state) => {
      state.isCartDrawerOpen = !state.isCartDrawerOpen;
    },
    
    openCartDrawer: (state) => {
      state.isCartDrawerOpen = true;
    },
    
    closeCartDrawer: (state) => {
      state.isCartDrawerOpen = false;
    },
    
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen;
    },
    
    openSearch: (state) => {
      state.isSearchOpen = true;
    },
    
    closeSearch: (state) => {
      state.isSearchOpen = false;
    },
    
    addToast: (state, action: PayloadAction<Omit<Toast, 'id'>>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      state.toasts.push({ ...action.payload, id });
    },
    
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
    
    clearToasts: (state) => {
      state.toasts = [];
    },
    
    setPageLoading: (state, action: PayloadAction<boolean>) => {
      state.isPageLoading = action.payload;
    },
  },
});

export const {
  toggleDarkMode,
  setDarkMode,
  toggleMobileMenu,
  closeMobileMenu,
  toggleCartDrawer,
  openCartDrawer,
  closeCartDrawer,
  toggleSearch,
  openSearch,
  closeSearch,
  addToast,
  removeToast,
  clearToasts,
  setPageLoading,
} = uiSlice.actions;

export default uiSlice.reducer;

