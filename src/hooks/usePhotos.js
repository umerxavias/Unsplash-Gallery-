import { useEffect, useCallback } from 'react'
import { useGalleryStore } from '../stores/galleryStore'
import { unsplashApi } from '../services/unsplashApi'

export const usePhotos = () => {
  const {
    photos,
    currentPage,
    hasNextPage,
    isLoading,
    error,
    searchQuery,
    selectedCategory,
    setPhotos,
    addPhotos,
    setLoading,
    setError,
    resetGallery
  } = useGalleryStore()

  const loadPhotos = useCallback(async (reset = false) => {
    if (isLoading) return

    try {
      setLoading(true)
      setError(null)

      let newPhotos = []
      const page = reset ? 1 : currentPage

      if (searchQuery) {
        newPhotos = await unsplashApi.searchPhotos(searchQuery, page)
      } else if (selectedCategory !== 'all') {
        newPhotos = await unsplashApi.getPhotosByCategory(selectedCategory, page)
      } else {
        newPhotos = await unsplashApi.getPhotos(page)
      }

      if (reset) {
        setPhotos(newPhotos)
      } else {
        addPhotos(newPhotos)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [
    isLoading,
    currentPage,
    searchQuery,
    selectedCategory,
    setPhotos,
    addPhotos,
    setLoading,
    setError
  ])

  const loadMorePhotos = useCallback(() => {
    if (hasNextPage && !isLoading) {
      loadPhotos(false)
    }
  }, [hasNextPage, isLoading, loadPhotos])

  const refreshPhotos = useCallback(() => {
    resetGallery()
    loadPhotos(true)
  }, [resetGallery, loadPhotos])

  // Load initial photos
  useEffect(() => {
    if (photos.length === 0) {
      loadPhotos(true)
    }
  }, [searchQuery, selectedCategory]) // Reload when search or category changes

  return {
    photos,
    isLoading,
    error,
    hasNextPage,
    loadMorePhotos,
    refreshPhotos,
    loadPhotos
  }
}
