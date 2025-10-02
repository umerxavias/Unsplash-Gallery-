import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useGalleryStore = create(
  persist(
    (set, get) => ({
      // State
      photos: [],
      favorites: [],
      collections: [],
      currentPage: 1,
      hasNextPage: true,
      isLoading: false,
      error: null,
      searchQuery: '',
      selectedCategory: 'all',
      viewMode: 'grid', // grid, masonry, list
      theme: 'light',
      
      // Actions
      setPhotos: (photos) => set({ photos }),
      
      addPhotos: (newPhotos) => set((state) => ({
        photos: [...state.photos, ...newPhotos],
        currentPage: state.currentPage + 1,
        hasNextPage: newPhotos.length > 0
      })),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      setSearchQuery: (query) => set({ 
        searchQuery: query,
        photos: [], // Reset photos when searching
        currentPage: 1,
        hasNextPage: true
      }),
      
      setSelectedCategory: (category) => set({ 
        selectedCategory: category,
        photos: [],
        currentPage: 1,
        hasNextPage: true
      }),
      
      toggleFavorite: (photo) => set((state) => {
        const isFavorite = state.favorites.some(fav => fav.id === photo.id)
        return {
          favorites: isFavorite 
            ? state.favorites.filter(fav => fav.id !== photo.id)
            : [...state.favorites, photo]
        }
      }),
      
      addToCollection: (photo, collectionName) => set((state) => {
        const existingCollection = state.collections.find(col => col.name === collectionName)
        if (existingCollection) {
          return {
            collections: state.collections.map(col =>
              col.name === collectionName
                ? { ...col, photos: [...col.photos, photo] }
                : col
            )
          }
        } else {
          return {
            collections: [...state.collections, {
              id: Date.now(),
              name: collectionName,
              photos: [photo],
              createdAt: new Date().toISOString()
            }]
          }
        }
      }),
      
      createCollection: (name, description = '') => set((state) => ({
        collections: [...state.collections, {
          id: Date.now(),
          name,
          description,
          photos: [],
          createdAt: new Date().toISOString()
        }]
      })),
      
      deleteCollection: (collectionId) => set((state) => ({
        collections: state.collections.filter(col => col.id !== collectionId)
      })),
      
      setViewMode: (mode) => set({ viewMode: mode }),
      
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light'
      })),
      
      resetGallery: () => set({
        photos: [],
        currentPage: 1,
        hasNextPage: true,
        searchQuery: '',
        selectedCategory: 'all',
        error: null
      }),
      
      // Computed values
      getFavoritePhotos: () => get().favorites,
      getCollectionPhotos: (collectionId) => {
        const collection = get().collections.find(col => col.id === collectionId)
        return collection ? collection.photos : []
      },
      isPhotoFavorite: (photoId) => get().favorites.some(fav => fav.id === photoId),
    }),
    {
      name: 'lumina-gallery-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        collections: state.collections,
        theme: state.theme,
        viewMode: state.viewMode
      })
    }
  )
)
