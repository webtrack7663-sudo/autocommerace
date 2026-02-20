import { create } from 'zustand';
import { User, Vehicle } from '@/types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('access_token'),
  isLoading: false,
  error: null,
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('access_token', token);
    } else {
      localStorage.removeItem('access_token');
    }
    set({ token });
  },
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  login: (user, token) => {
    localStorage.setItem('access_token', token);
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem('access_token');
    set({ user: null, token: null });
  },
}));

interface VehicleStore {
  vehicles: Vehicle[];
  favorites: number[];
  setVehicles: (vehicles: Vehicle[]) => void;
  setFavorites: (favorites: number[]) => void;
  addFavorite: (vehicleId: number) => void;
  removeFavorite: (vehicleId: number) => void;
}

export const useVehicleStore = create<VehicleStore>((set) => ({
  vehicles: [],
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  setVehicles: (vehicles) => set({ vehicles }),
  setFavorites: (favorites) => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
    set({ favorites });
  },
  addFavorite: (vehicleId) =>
    set((state) => {
      const newFavorites = [...state.favorites, vehicleId];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return { favorites: newFavorites };
    }),
  removeFavorite: (vehicleId) =>
    set((state) => {
      const newFavorites = state.favorites.filter((id) => id !== vehicleId);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return { favorites: newFavorites };
    }),
}));
